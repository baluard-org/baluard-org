#!/bin/sh
# Baluard CLI installer/updater.
#
# One-liner:  curl -fsSL https://baluard.app/install.sh | bash
# Optional pinned version: ... | bash -s -- 0.18.0
#
# Supports Linux amd64 and macOS Apple Silicon. Installs baluard and
# baluard-daemon, updating an existing CLI install in place.
set -eu

REPO="baluard-org/baluard"
BASE="https://github.com/${REPO}/releases"

os="$(uname -s)"
arch="$(uname -m)"
case "${os}:${arch}" in
  Linux:x86_64) asset="Baluard-cli-amd64.zip" ;;
  Darwin:arm64) asset="Baluard-macos-aarch64.zip" ;;
  *)
    echo "baluard-install: unsupported platform ${os} ${arch}" >&2
    echo "  prebuilt CLIs ship for Linux amd64 and macOS Apple Silicon." >&2
    exit 1 ;;
esac

tag="${1:-latest}"
if [ "${tag}" = "latest" ]; then
  url="${BASE}/latest/download/${asset}"
  sums_url="${BASE}/latest/download/SHA256SUMS"
else
  url="${BASE}/download/${tag}/${asset}"
  sums_url="${BASE}/download/${tag}/SHA256SUMS"
fi

tmp="$(mktemp -d)"
trap 'rm -rf "${tmp}"' EXIT

echo "==> Downloading baluard ${tag} for ${os} (${arch})..."
curl -fsSL -o "${tmp}/${asset}" "${url}"
curl -fsSL -o "${tmp}/SHA256SUMS" "${sums_url}"

want="$(grep " ${asset}\$" "${tmp}/SHA256SUMS" | awk '{print $1}')"
if command -v sha256sum >/dev/null 2>&1; then
  got="$(sha256sum "${tmp}/${asset}" | awk '{print $1}')"
elif command -v shasum >/dev/null 2>&1; then
  got="$(shasum -a 256 "${tmp}/${asset}" | awk '{print $1}')"
else
  echo "baluard-install: no sha256 tool found; skipping checksum" >&2
  got="${want}"
fi
if [ "${got}" != "${want}" ]; then
  echo "baluard-install: checksum mismatch for ${asset}" >&2
  echo "  expected ${want}" >&2
  echo "  got      ${got}" >&2
  exit 1
fi

# Where does the CLI go? An existing standalone install is updated in
# place; a symlink (e.g. into the desktop app bundle) is never written
# through, because the app owns that binary.
target_dir=""
if [ -n "${BALUARD_INSTALL_DIR:-}" ]; then
  target_dir="${BALUARD_INSTALL_DIR}"
  mkdir -p "${target_dir}"
elif command -v baluard >/dev/null 2>&1; then
  existing="$(command -v baluard)"
  if [ ! -L "${existing}" ]; then
    target_dir="$(dirname "${existing}")"
  fi
fi
if [ -z "${target_dir}" ]; then
  target_dir="${HOME}/.local/bin"
  mkdir -p "${target_dir}"
fi

extract() {
  if command -v unzip >/dev/null 2>&1; then
    unzip -oq "${tmp}/${asset}" -d "${tmp}/out"
  else
    python3 -m zipfile -e "${tmp}/${asset}" "${tmp}/out/"
  fi
}
extract

if [ "${os}" = "Darwin" ]; then
  cli="${tmp}/out/Baluard.app/Contents/MacOS/baluard"
  daemon="${tmp}/out/Baluard.app/Contents/MacOS/baluard-daemon"
else
  cli="${tmp}/out/baluard"
  daemon="${tmp}/out/baluard-daemon"
fi
[ -f "${cli}" ] || { echo "baluard-install: archive layout unexpected; missing ${cli##*/}" >&2; exit 1; }

install -m 0755 "${cli}" "${target_dir}/baluard"
[ -f "${daemon}" ] && install -m 0755 "${daemon}" "${target_dir}/baluard-daemon"

case ":${PATH}:" in
  *":${target_dir}:"*) ;;
  *) echo "baluard-install: NOTE ${target_dir} is not on your PATH; add it to use 'baluard' directly." ;;
esac

# The daemon binary changed; a systemd-managed daemon keeps running the old
# code until the unit restarts. Never restart it from a piped script.
if systemctl --user is-active baluard-daemon.service >/dev/null 2>&1; then
  echo "baluard-install: NOTE the systemd user unit baluard-daemon.service is running; restart it to use the new daemon:"
  echo "    systemctl --user restart baluard-daemon.service"
fi

echo "==> Installed baluard $("${target_dir}/baluard" --version 2>/dev/null || echo '(unknown)') to ${target_dir}"
echo "    Run 'baluard --help' to get started. Re-run this command any time to update."
