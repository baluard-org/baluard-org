(function () {
  'use strict';

  var TRANSLATIONS = {
    en: {
      'nav-arch': 'How It Works',
      'nav-features': 'Features',
      'nav-security': 'Security Model',
      'nav-download': 'Download',
      'nav-source': 'Source',
      'nav-get-baluard': 'Get Baluard',

      'hero-title': 'No one can take it away. Including us.',
      'hero-pitch': 'Your passwords stay encrypted on your own devices and sync through private storage you own (like GitHub) or directly between your devices. No central server to breach, no account to lock, and safe secret sharing for AI tools.',
      'hero-btn-download': 'Download',
      'hero-btn-paper': 'Security White Paper &rarr;',
      'trust-offline': '100% Offline Capable',
      'trust-noserver': 'Zero Central Servers',
      'trust-license': 'GPL-3.0-or-later Free Software',

      'arch-heading': 'Why the architecture is the security model.',
      'arch-lede': "Most password managers store everyone's vaults in one giant cloud database. If that company gets breached or sold to another company or a private equity firm, your encrypted passwords and unencrypted metadata end up in new hands. Hands that might not care about your data safety or independence. Baluard works like a personal safe in your home: your passwords stay on your own hardware, so there is no central database to break into.",
      'arch-node-h4-1': 'A Safe in Your Home',
      'arch-node-p-1': 'Your vault stays on your physical phone and computer, encrypted with a key only you hold. Every entry is padded to identical size so observers cannot guess what is inside.',
      'arch-node-h4-2': 'Keys Exchanged in Person',
      'arch-node-p-2': 'Your phone and computer pair directly with each other like two people swapping keys face-to-face. No central account, no corporate sign-in, and no company server in the middle.',
      'arch-node-h4-3': 'Your Private Storage, or Direct Sync',
      'arch-node-p-3': '<a href="/what-the-git/">Sync through a private Git repository (like GitHub or GitLab)</a>, your home server, or a USB drive—or skip the host and sync directly between your devices. Both paths move signed, encrypted updates only.',

      'cap-heading': 'Simple to use. Built to stay yours.',
      'cap-lede': 'Everyday autofill and family sharing, backed by hardware keys, AI guardrails, and full offline control.',
      'cap1-title': 'Safe for AI Tools',
      'cap1-desc': 'Let AI coding tools and assistants run commands that need a password or API key without ever seeing the secret. Baluard injects the credential only for that command and scrubs any leaked secret from the output, always with your approval.',
      'cap1-s1': 'Process-bound, 15-minute default grants (configurable) with explicit human approval',
      'cap1-s2': 'Tamper-evident local audit log records every command and grant',
      'cap2-title': 'Security Key Lock',
      'cap2-desc': 'Pair a YubiKey or FIDO2 security key to lock your vault. Even if someone learns your master password, your vault stays locked without a physical touch on your key.',
      'cap2-s1': 'Hardware challenge-response via FIDO2 hmac-secret',
      'cap2-s2': 'Canary verification validates authentication state without exposing master keys',
      'cap3-title': 'Family &amp; Team Sharing',
      'cap3-desc': 'Share specific folders or vaults with family or teammates without a central account. Uses one-time invite codes and device-to-device keys.',
      'cap3-s1': 'Emergency recovery kit and Legacy Contact support for family continuity',
      'cap3-s2': 'Role-based access: Owner, Admin, Editor, and Viewer',
      'cap4-title': 'Browser Extension &amp; Autofill',
      'cap4-desc': 'Autofill passwords, save new logins, and sign in with passkeys in Firefox, Chrome, and Chromium-based browsers. Connects to your Baluard desktop app on your own computer, or works standalone on a borrowed computer with temporary approval from your phone.',
      'cap4-s1': 'Talks directly to your local app (or your GitHub vault on a borrowed computer) with zero telemetry',
      'cap4-s2': 'Full commit history preservation for audit and rollback',
      'cap-merge-title': 'Safe Offline Editing &amp; Conflict Resolution',
      'cap-merge-desc': '<a href="/what-the-git/">Because Baluard is built on Git</a>, editing on two offline devices never silently overwrites your data. If both devices change the same entry, Baluard lets you compare and choose field by field.',

      'cli-heading': 'Full command-line control when you want it.',
      'cli-lede': 'The <code>baluard</code> CLI gives you 45 commands and an offline <code>--direct</code> fallback. Built for dev environments, headless servers, and CI pipelines.',

      'sec-heading': 'Read the Security White Paper',
      'sec-lede': 'Baluard publishes its complete cryptographic architecture and threat model. Everything claimed on this site can be verified in public source code and audited directly.',
      'sec-btn': 'Read the White Paper (Full 13 Sections) &rarr;',
      'spec-t1': 'Vault Cipher',
      'spec-t2': 'Key Derivation (KDF)',
      'spec-t3': 'Asymmetric Sealing',
      'spec-t4': 'Commit Integrity',
      'spec-t5': 'Memory Hygiene',
      'calm-title': 'Safe, secure, calm.',
      'calm-caption': 'Your vault stays with you, encrypted on your own hardware, with no central server to worry about.',

      'dl-heading': 'Get Baluard for your platforms.',
      'dl-lede': 'Download the app for your devices. No account required, no cloud sign-up. Every release includes signed checksums for verification.',
      'dl-appimage-tag': 'AppImage',
      'dl-appimage-name': 'Linux',
      'dl-appimage-desc': 'Universal app file for most Linux distributions—no installation needed.',
      'dl-windows-tag': 'Installer',
      'dl-windows-name': 'Windows',
      'dl-windows-desc': 'Standard installer for Windows 11 (64-bit). Includes the desktop app and CLI.',
      'dl-winportable-tag': 'Portable',
      'dl-winportable-name': 'Windows',
      'dl-winportable-desc': 'No install and no admin rights: unzip anywhere, even a USB drive, and run. Vaults live in the folder; updates in-app.',
      'winportable-summary': 'Need Windows without installing? (Portable zip, no admin rights)',
      'winportable-open': 'View portable download &darr;',
      'dl-macos-tag': '.app',
      'dl-macos-name': 'macOS',
      'dl-macos-desc': 'Zip for Apple Silicon Macs on macOS 15+. Signed and notarized by Apple; opens without a Gatekeeper warning.',
      'dl-android-tag': 'Google Play',
      'dl-android-name': 'Android',
      'dl-android-desc': 'Native Android app with system-wide autofill and encrypted vault sync.',
      'dl-win-modal-title': 'Heads up: Windows SmartScreen',
      'dl-win-modal-hint': 'The installer is unsigned, so Windows SmartScreen may show &ldquo;Windows protected your PC&rdquo; on first run. Choose More info, then Run anyway. Your download has started.',
      'dl-win-modal-link': 'Full walkthrough in the docs &rarr;',
      'dl-win-modal-close': 'Got it',
      'dl-winportable-modal-title': 'Heads up: Windows SmartScreen',
      'dl-winportable-modal-hint': 'The portable zip is unsigned, so Windows SmartScreen may show &ldquo;Windows protected your PC&rdquo; on first run. Choose More info, then Run anyway. Your download has started.',
      'dl-macos-modal-hint': 'The app is ad-hoc signed and not notarized, so macOS may say it &ldquo;cannot be opened&rdquo; or that it &ldquo;cannot check it for malicious software&rdquo; on first launch. Use System Settings &gt; Privacy &amp; Security &gt; Open Anyway, or remove the quarantine flag from the terminal. Your download has started.',
      'dl-macos-modal-link': 'Full walkthrough in the docs &rarr;',
      'dl-macos-modal-close': 'Got it',
      'dl-linux-modal-title': 'Heads up: Linux AppImage',
      'dl-linux-modal-hint': 'Browsers may save the file without the execute bit, and the AppImage needs FUSE (libfuse2) to start. It does not add itself to your app menu; AppManager or Gear Lever do that. Your download has started.',
      'dl-linux-modal-link': 'Full walkthrough in the docs &rarr;',
      'dl-ios-tag': 'In development',
      'dl-ios-name': 'iOS',
      'dl-ios-desc': 'Native iOS app with the same encrypted vault format.',
      'dl-coming-soon': 'Coming soon',
      'dl-card-download': 'Download &darr;',
      'dl-note': 'Builds for Linux (deb, rpm, Arch) and the CLI tarball (Linux & macOS) also live in the <a href="https://github.com/baluard-org/baluard/releases" style="color: #38bdf8;">GitHub releases</a>.',

      'repo-summary': 'Prefer system updates via your package manager? (Ubuntu, Debian, Fedora, Arch)',
      'repo-open': 'View repository instructions &darr;',
      'cli-summary': 'Prefer the terminal? Install or update the CLI with one command (Linux & macOS)',
      'cli-open': 'View the CLI command &darr;',
      'cli-intro': 'One command installs baluard and baluard-daemon, and updates an existing CLI install to the latest release.',
      'cli-label': 'Linux (amd64) and macOS (Apple Silicon):',
      'cli-note': 'Installs to ~/.local/bin, or updates in place where the CLI already lives. Downloads are verified against the release checksums. To pin a version: curl -fsSL https://baluard.app/install.sh | bash -s -- 0.18.0',
      'repo-intro': 'Install from the official repository to pull updates directly through your system package manager.',
      'repo-apt-label': 'Ubuntu / Debian (APT):',
      'repo-apt-note': 'Uses the deb822 format (default on Ubuntu 24.04+ and Debian 13+). The armored key is used directly, no dearmor step.',
      'repo-dnf-label': 'Fedora (DNF):',
      'repo-dnf-note': 'Fedora 41+ (dnf 5). On RHEL and clones (dnf 4): <code style="color: #94a3b8;">sudo dnf config-manager --add-repo=https://packages.baluard.app/baluard.repo</code>',
      'repo-arch-label': 'Arch Linux (pacman):',
      'repo-arch-note': 'Pacman verifies the repository database and package signatures before installing. Requires pacman 6 or newer.',

      'repo-fingerprint': 'Repository signing key fingerprint: <code style="color: #b3e55c;">2233 10EA BF1A B6FE E6BD DF3E 2A53 1D54 E6D7 4804</code>. Always verify this fingerprint before trusting repository imports.',

      'fd-summary': 'On Android? The free and open-source build lives on F-Droid.',
      'fd-open': 'View F-Droid instructions &darr;',
      'fd-intro': 'The F-Droid distribution is free and open-source software: the build is compiled and signed by the F-Droid repository infrastructure, and updates arrive through the F-Droid client itself.',
      'fd-label': 'Android (F-Droid):',
      'fd-link-line': 'With F-Droid installed, open <a href="https://packages.baluard.app/fdroid/repo/">https://packages.baluard.app/fdroid/repo/</a> on your phone and tap <strong>Add to F-Droid</strong>.',
      'fd-manual': 'Or add it by hand: in F-Droid, open Settings &gt; Repositories, tap <strong>+</strong>, paste the URL, and enter the fingerprint below so the repository shows as verified.',
      'fd-fingerprint': 'Repository fingerprint: <code style="color: #b3e55c;">1CE90DCFE0FB1003F2F66999257B5E6F074E46EE453FB0D44F8CF8E13E6EEAAB</code>',

      'ext-heading': 'Browser Extensions',
      'ext-lede': 'Browser add-ons for Firefox, Chrome, and Chromium-based browsers. Connect to the Baluard app on your computer, or unlock temporarily on a borrowed computer with approval from your phone.',
      'ext-ff-name': 'Firefox Add-on',
      'ext-ff-desc': 'Autofill, passkeys, and instant login capture in Firefox. Works with the desktop app or standalone.',
      'ext-ff-status': 'Install from Mozilla Add-ons &rarr;',
      'ext-ch-name': 'Chromium Extension',
      'ext-ch-desc': 'Autofill, passkeys, and instant login capture in Chrome, Brave, Edge, and Vivaldi. Works with the desktop app or standalone.',
      'ext-ch-status': 'Install from Chrome Web Store &rarr;',
      'ext-note': 'Every release includes a <a href="https://github.com/baluard-org/baluard/releases/latest/download/SHA256SUMS" target="_blank" rel="noopener noreferrer" data-dl-type="manifest">signed SHA256SUMS manifest</a> with cryptographic signatures.',

      'copy-btn': 'Copy',
      'copy-btn-copied': 'Copied \u2713',

      'footer-desc': "Git-native and peer-to-peer password manager with padded-bucket encryption and device-identity bootstrapping. Built so your credentials stay on your machines, where no one can take them away. Synced under your terms.",
      'footer-col-project': 'Project',
      'footer-link-dl': 'Download Release',
      'footer-link-sec': 'Security White Paper',
      'footer-link-git': 'What the Git?',
      'footer-link-support': 'Support',
      'footer-link-team': 'Team',
      'footer-link-donate': 'Donate',
      'footer-link-docs': 'Documentation',
      'footer-link-ai': 'AI Instructions',
      'footer-link-changelog': 'Changelog',

      'changelog-title': 'Changelog',
      'changelog-sub': 'Notable user-facing changes for every release, synced live from the source repository.',
      'changelog-loading': 'Loading the changelog from GitHub…',
      'changelog-error': 'Could not load the changelog from GitHub.',
      'changelog-error-link': 'Read it there instead →',
      'changelog-view-full': 'View the full changelog on GitHub →',
      'changelog-m1-title': 'First Beta.',
      'changelog-m2-title': 'The Baluard project begins.',
      'changelog-back-all': '← All releases',
      'changelog-not-found': 'Release not found in the changelog.',
      'changelog-not-found-link': 'View all releases →',
      'changelog-card-desc': 'Every release is built from the main <code>baluard</code> repository and documented in <code>CHANGELOG.md</code>.',
      'changelog-card-releases': 'GitHub Releases',
      'changelog-card-source': 'Source Changelog',
      'footer-link-src': 'Source Code (GitHub)',
      'footer-link-rel': 'Release Notes &amp; Checksums',
      'footer-col-integrity': 'Integrity &amp; Freedom',
      'footer-link-privacy': 'Privacy Policy',
      'footer-link-tos': 'Terms of Service',
      'footer-link-lic': 'License (GPL-3.0-or-later)',
      'footer-link-vuln': 'Vulnerability Reporting',
      'footer-link-pkg': 'Linux Packages (apt, dnf, pacman)',
      'footer-bottom-lic': 'Free software under <a href="https://github.com/baluard-org/baluard/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">GPL-3.0-or-later</a>. No trackers, no telemetry, no cloud lock-in.',
      'footer-built-by': 'An <a href="https://actitud.xyz" target="_blank" rel="noopener noreferrer">EstebanForge</a> Project'
    },

    es: {
      'nav-arch': 'Cómo funciona',
      'nav-features': 'Características',
      'nav-security': 'Modelo de Seguridad',
      'nav-download': 'Descargar',
      'nav-source': 'Código',
      'nav-get-baluard': 'Obtener Baluard',

      'hero-title': 'Nadie te lo puede quitar. Ni siquiera nosotros.',
      'hero-pitch': 'Tus contraseñas se quedan cifradas en tus propios dispositivos y se sincronizan mediante almacenamiento privado que tú controlas (como GitHub) o directamente entre tus dispositivos. Sin servidor central que vulnerar, sin cuenta que bloquear y con controles seguros para herramientas de IA.',
      'hero-btn-download': 'Descargar',
      'hero-btn-paper': 'Libro Blanco de Seguridad &rarr;',
      'trust-offline': '100% Funcional sin conexión',
      'trust-noserver': 'Cero Servidores Centrales',
      'trust-license': 'Software Libre GPL-3.0-or-later',

      'arch-heading': 'Por qué la arquitectura es el modelo de seguridad.',
      'arch-lede': 'La mayoría de los gestores guardan las bóvedas de todos en una base de datos central en la nube. Si esa empresa sufre un ataque o la venden a otra compañía o a un fondo de capital privado, tus contraseñas cifradas y tus metadatos sin cifrar terminan en otras manos. Manos que quizá no se preocupen por la seguridad de tus datos ni por tu independencia. Baluard funciona como una caja fuerte en tu propia casa: tus contraseñas se quedan en tu hardware, por lo que no existe una base de datos central que vulnerar.',
      'arch-node-h4-1': 'Una Caja Fuerte en tu Casa',
      'arch-node-p-1': 'Tu bóveda permanece en tu teléfono y computadora físicos, cifrada con una clave que solo tú tienes. Cada entrada se estandariza a un tamaño idéntico para que nadie pueda adivinar qué hay dentro.',
      'arch-node-h4-2': 'Intercambio de Claves en Persona',
      'arch-node-p-2': 'Tu teléfono y tu computadora se vinculan directamente entre sí, como dos personas intercambiando llaves en persona. Sin cuenta central, sin inicio de sesión corporativo y sin servidores en el medio.',
      'arch-node-h4-3': 'Tu almacenamiento privado o sincronización directa',
      'arch-node-p-3': '<a href="/what-the-git/">Sincroniza mediante un repositorio Git privado (como GitHub o GitLab)</a>, tu servidor doméstico o una unidad USB, o evita el servidor y sincroniza directamente entre tus dispositivos. Ambos caminos mueven solo actualizaciones firmadas y cifradas.',

      'cap-heading': 'Fácil de usar. Diseñado para seguir siendo tuyo.',
      'cap-lede': 'Autocompletado diario y uso compartido en familia, respaldados por llaves de seguridad, controles para IA y control total sin conexión.',
      'cap1-title': 'Seguro para herramientas de IA',
      'cap1-desc': 'Permite que herramientas y asistentes de IA ejecuten comandos que necesitan una contraseña o clave API sin ver jamás el secreto. Baluard inyecta la credencial solo para ese comando y limpia cualquier secreto filtrado de la salida, siempre con tu aprobación.',
      'cap1-s1': 'Permisos de 15 minutos por defecto (configurables) vinculados al proceso con aprobación humana explícita',
      'cap1-s2': 'Registro de auditoría local a prueba de manipulaciones para cada comando y permiso',
      'cap2-title': 'Bloqueo con llave de seguridad',
      'cap2-desc': 'Vincula una YubiKey o una llave de seguridad FIDO2 para proteger tu bóveda. Aunque alguien consiga tu contraseña maestra, la bóveda permanece bloqueada sin un toque físico en tu llave.',
      'cap2-s1': 'Desafío-respuesta de hardware vía FIDO2 hmac-secret',
      'cap2-s2': 'La verificación canary valida la autenticación sin exponer las claves maestras',
      'cap3-title': 'Uso compartido en familia y equipo',
      'cap3-desc': 'Comparte carpetas o bóvedas específicas con tu familia o equipo sin una cuenta central. Usa códigos de invitación de un solo uso y claves de dispositivo a dispositivo.',
      'cap3-s1': 'Kit de recuperación de emergencia y contacto de legado para continuidad familiar',
      'cap3-s2': 'Acceso por rol: Propietario, Administrador, Editor y Lector',
      'cap4-title': 'Extensión de Navegador y Autocompletado',
      'cap4-desc': 'Autocompleta contraseñas, guarda nuevos inicios de sesión y entra con passkeys en Firefox, Chrome y navegadores basados en Chromium. Se conecta a tu app de escritorio en tu equipo o funciona de forma independiente en una computadora prestada con aprobación temporal desde tu teléfono.',
      'cap4-s1': 'Se comunica directamente con tu app local (o tu bóveda en GitHub en un equipo prestado) sin telemetría',
      'cap4-s2': 'Conservación del historial completo de commits para auditoría y reversión',
      'cap-merge-title': 'Edición segura sin conexión y resolución de conflictos',
      'cap-merge-desc': '<a href="/what-the-git/">Como Baluard está construido sobre Git</a>, editar en dos dispositivos sin conexión nunca sobrescribe tus datos en silencio. Si ambos cambian la misma entrada, Baluard te deja comparar y elegir campo por campo.',

      'cli-heading': 'Control total por línea de comandos cuando lo necesitas.',
      'cli-lede': 'El CLI <code>baluard</code> te ofrece 45 comandos y un modo sin conexión <code>--direct</code>. Pensado para entornos de desarrollo, servidores sin interfaz y pipelines de CI.',

      'sec-heading': 'Lee el Libro Blanco de Seguridad',
      'sec-lede': 'Baluard publica su arquitectura criptográfica completa y modelo de amenazas. Todo lo afirmado en este sitio puede verificarse en el código fuente público y auditarse directamente.',
      'sec-btn': 'Leer el Libro Blanco (13 Secciones Completas) &rarr;',
      'spec-t1': 'Cifrado de Bóveda',
      'spec-t2': 'Derivación de Claves (KDF)',
      'spec-t3': 'Sellado Asimétrico',
      'spec-t4': 'Integridad de Commits',
      'spec-t5': 'Higiene de Memoria',
      'calm-title': 'Seguro, protegido, tranquilo.',
      'calm-caption': 'Tu bóveda se queda contigo, cifrada en tu propio hardware, sin ningún servidor central del que preocuparte.',

      'dl-heading': 'Obtén Baluard para tus plataformas.',
      'dl-lede': 'Descarga la app para tus dispositivos. Sin crear cuentas ni registro en la nube. Cada versión incluye sumas de verificación firmadas.',
      'dl-appimage-tag': 'AppImage',
      'dl-appimage-name': 'Linux',
      'dl-appimage-desc': 'Archivo universal para la mayoría de distribuciones Linux, sin instalación.',
      'dl-windows-tag': 'Instalador',
      'dl-windows-name': 'Windows',
      'dl-windows-desc': 'Instalador estándar para Windows 11 (64 bits). Incluye la app de escritorio y el CLI.',
      'dl-winportable-tag': 'Portable',
      'dl-winportable-name': 'Windows',
      'dl-winportable-desc': 'Sin instalación ni permisos de administrador: descomprime en cualquier lugar, incluso en una memoria USB, y ejecuta. Las bóvedas se quedan en la carpeta; las actualizaciones llegan dentro de la app.',
      'winportable-summary': '¿Necesitas Windows sin instalar? (zip portable, sin permisos de administrador)',
      'winportable-open': 'Ver descarga portable &darr;',
      'dl-macos-tag': '.app',
      'dl-macos-name': 'macOS',
      'dl-macos-desc': 'Zip para Macs con Apple Silicon en macOS 15+. Firmado y notarizado por Apple; se abre sin aviso de Gatekeeper.',
      'dl-android-tag': 'Google Play',
      'dl-android-name': 'Android',
      'dl-android-desc': 'Aplicación Android nativa con autocompletado en todo el sistema y sincronización cifrada.',
      'dl-win-modal-title': 'Aviso: Windows SmartScreen',
      'dl-win-modal-hint': 'El instalador no está firmado, así que Windows SmartScreen puede mostrar &ldquo;Windows protegió tu PC&rdquo; al abrirlo por primera vez. Elige Más información y luego Ejecutar de todas formas. Tu descarga ya comenzó.',
      'dl-win-modal-link': 'Guía completa en la documentación &rarr;',
      'dl-win-modal-close': 'Entendido',
      'dl-winportable-modal-title': 'Aviso: Windows SmartScreen',
      'dl-winportable-modal-hint': 'El zip portable no está firmado, así que Windows SmartScreen puede mostrar &ldquo;Windows protegió tu PC&rdquo; al abrirlo por primera vez. Elige Más información y luego Ejecutar de todas formas. Tu descarga ya comenzó.',
      'dl-macos-modal-title': 'Aviso: Gatekeeper de macOS',
      'dl-macos-modal-hint': 'La app tiene firma ad-hoc y no está notarizada, así que macOS puede decir que &ldquo;no se puede abrir&rdquo; o que &ldquo;no se puede verificar si contiene software malicioso&rdquo; al abrirla por primera vez. Usa Ajustes del Sistema &gt; Privacidad y seguridad &gt; Abrir, o quita la cuarentena desde la terminal. Tu descarga ya comenzó.',
      'dl-macos-modal-link': 'Guía completa en la documentación &rarr;',
      'dl-macos-modal-close': 'Entendido',
      'dl-linux-modal-title': 'Aviso: AppImage de Linux',
      'dl-linux-modal-hint': 'El navegador puede guardar el archivo sin el bit de ejecución, y el AppImage necesita FUSE (libfuse2) para arrancar. No se agrega solo al menú de aplicaciones; eso lo hacen AppManager o Gear Lever. Tu descarga ya comenzó.',
      'dl-linux-modal-link': 'Guía completa en la documentación &rarr;',
      'dl-ios-tag': 'En desarrollo',
      'dl-ios-name': 'iOS',
      'dl-ios-desc': 'Aplicación iOS nativa con el mismo formato de bóveda cifrado.',
      'dl-coming-soon': 'Próximamente',
      'dl-card-download': 'Descargar &darr;',
      'dl-note': 'Las compilaciones para Linux (deb, rpm, Arch) y el tarball del CLI (Linux y macOS) también están disponibles en las <a href="https://github.com/baluard-org/baluard/releases" style="color: #38bdf8;">releases de GitHub</a>.',

      'repo-summary': '¿Prefieres actualizaciones del sistema mediante tu gestor de paquetes? (Ubuntu, Debian, Fedora, Arch)',
      'repo-open': 'Ver instrucciones del repositorio &darr;',
      'cli-summary': '¿Prefieres la terminal? Instala o actualiza la CLI con un comando (Linux y macOS)',
      'cli-open': 'Ver el comando de la CLI &darr;',
      'cli-intro': 'Un comando instala baluard y baluard-daemon, y actualiza una instalación existente de la CLI a la última versión.',
      'cli-label': 'Linux (amd64) y macOS (Apple Silicon):',
      'cli-note': 'Instala en ~/.local/bin, o actualiza en el lugar donde ya viva la CLI. Las descargas se verifican contra las sumas de la versión. Para fijar una versión: curl -fsSL https://baluard.app/install.sh | bash -s -- 0.18.0',
      'repo-intro': 'Instala desde el repositorio oficial para recibir actualizaciones directamente en tu gestor de paquetes del sistema.',
      'repo-apt-label': 'Ubuntu / Debian (APT):',
      'repo-apt-note': 'Usa el formato deb822 (predeterminado en Ubuntu 24.04+ y Debian 13+). La clave blindada se usa directamente, sin paso de dearmor.',
      'repo-dnf-label': 'Fedora (DNF):',
      'repo-dnf-note': 'Fedora 41+ (dnf 5). En RHEL y clones (dnf 4): <code style="color: #94a3b8;">sudo dnf config-manager --add-repo=https://packages.baluard.app/baluard.repo</code>',
      'repo-arch-label': 'Arch Linux (pacman):',
      'repo-arch-note': 'Pacman verifica las firmas de la base de datos y de los paquetes antes de instalar. Requiere pacman 6 o superior.',

      'repo-fingerprint': 'Huella digital de la clave de firma del repositorio: <code style="color: #b3e55c;">2233 10EA BF1A B6FE E6BD DF3E 2A53 1D54 E6D7 4804</code>. Verifica siempre esta huella antes de confiar en importaciones de repositorios.',

      'fd-summary': '¿En Android? La compilación libre y de código abierto está disponible en F-Droid.',
      'fd-open': 'Ver instrucciones de F-Droid &darr;',
      'fd-intro': 'La distribución de F-Droid es software libre y de código abierto: la compilación la realiza y firma la infraestructura del repositorio de F-Droid, y las actualizaciones llegan a través del propio cliente de F-Droid.',
      'fd-label': 'Android (F-Droid):',
      'fd-link-line': 'Con F-Droid instalado, abre <a href="https://packages.baluard.app/fdroid/repo/">https://packages.baluard.app/fdroid/repo/</a> en tu teléfono y toca <strong>Add to F-Droid</strong>.',
      'fd-manual': 'O agrégala a mano: en F-Droid, abre Ajustes &gt; Repositorios, toca <strong>+</strong>, pega la URL e ingresa la huella digital de abajo para que el repositorio aparezca como verificado.',
      'fd-fingerprint': 'Huella digital del repositorio: <code style="color: #b3e55c;">1CE90DCFE0FB1003F2F66999257B5E6F074E46EE453FB0D44F8CF8E13E6EEAAB</code>',

      'ext-heading': 'Extensiones de Navegador',
      'ext-lede': 'Complementos para Firefox, Chrome y navegadores basados en Chromium. Conéctalos a la app de escritorio en tu equipo o desbloquéalos temporalmente en una computadora prestada con aprobación desde tu teléfono.',
      'ext-ff-name': 'Complemento de Firefox',
      'ext-ff-desc': 'Autocompletado, passkeys y captura instantánea de inicios de sesión en Firefox. Funciona con la app de escritorio o de forma independiente.',
      'ext-ff-status': 'Instalar desde Mozilla Add-ons &rarr;',
      'ext-ch-name': 'Extensión Chromium',
      'ext-ch-desc': 'Autocompletado, passkeys y captura instantánea de inicios de sesión en Chrome, Brave, Edge y Vivaldi. Funciona con la app de escritorio o de forma independiente.',
      'ext-ch-status': 'Instalar desde Chrome Web Store &rarr;',
      'ext-note': 'Cada release incluye un <a href="https://github.com/baluard-org/baluard/releases/latest/download/SHA256SUMS" target="_blank" rel="noopener noreferrer" data-dl-type="manifest">manifiesto SHA256SUMS firmado</a> con firmas criptográficas.',

      'copy-btn': 'Copiar',
      'copy-btn-copied': 'Copiado \u2713',

      'footer-desc': 'Gestor de contraseñas soberano, nativo en git y entre pares (peer-to-peer), con cifrado en buckets con relleno y arranque por identidad de dispositivo. Construido para que tus credenciales permanezcan en tus máquinas, donde nadie te las puede quitar. Sincronizado bajo tus términos.',
      'footer-col-project': 'Proyecto',
      'footer-link-dl': 'Descargar Versión',
      'footer-link-sec': 'Libro Blanco de Seguridad',
      'footer-link-git': '¿Qué es Git?',
      'footer-link-support': 'Soporte',
      'footer-link-team': 'Equipo',
      'footer-link-donate': 'Donar',
      'footer-link-docs': 'Documentación',
      'footer-link-ai': 'Instrucciones para IA',
      'footer-link-changelog': 'Novedades',

      'changelog-title': 'Novedades',
      'changelog-sub': 'Cambios notables para los usuarios en cada versión, sincronizados desde el repositorio fuente.',
      'changelog-loading': 'Cargando el registro de cambios desde GitHub…',
      'changelog-error': 'No se pudo cargar el registro de cambios desde GitHub.',
      'changelog-error-link': 'Léelo allí directamente →',
      'changelog-view-full': 'Ver el registro de cambios completo en GitHub →',
      'changelog-m1-title': 'Primera Beta.',
      'changelog-m2-title': 'Comienza el proyecto Baluard.',
      'changelog-back-all': '← Todas las versiones',
      'changelog-not-found': 'Versión no encontrada en el registro de cambios.',
      'changelog-not-found-link': 'Ver todas las versiones →',
      'changelog-card-desc': 'Cada versión se compila desde el repositorio principal <code>baluard</code> y se documenta en <code>CHANGELOG.md</code>.',
      'changelog-card-releases': 'Versiones en GitHub',
      'changelog-card-source': 'Changelog original',
      'footer-link-src': 'Código Fuente (GitHub)',
      'footer-link-rel': 'Notas de Versión y Checksums',
      'footer-col-integrity': 'Integridad y Libertad',
      'footer-link-privacy': 'Política de Privacidad',
      'footer-link-tos': 'Términos del Servicio',
      'footer-link-lic': 'Licencia (GPL-3.0-or-later)',
      'footer-link-vuln': 'Reporte de Vulnerabilidades',
      'footer-link-pkg': 'Paquetes Linux (apt, dnf, pacman)',
      'footer-bottom-lic': 'Software libre bajo <a href="https://github.com/baluard-org/baluard/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">GPL-3.0-or-later</a>. Sin rastreadores, sin telemetría, sin dependencia de la nube.',
      'footer-built-by': 'Un proyecto de <a href="https://actitud.xyz" target="_blank" rel="noopener noreferrer">EstebanForge</a>'
    },

    fr: {
      'nav-arch': 'Fonctionnement',
      'nav-features': 'Fonctionnalités',
      'nav-security': 'Modèle de Sécurité',
      'nav-download': 'Télécharger',
      'nav-source': 'Code Source',
      'nav-get-baluard': 'Obtenir Baluard',

      'hero-title': 'Personne ne peut vous le retirer. Même pas nous.',
      'hero-pitch': 'Vos mots de passe restent chiffrés sur vos appareils et se synchronisent via un stockage privé qui vous appartient (comme GitHub) ou directement entre vos appareils. Aucun serveur central à pirater, aucun compte à verrouiller, et des contrôles sûrs pour vos outils d\'IA.',
      'hero-btn-download': 'Télécharger',
      'hero-btn-paper': 'Livre Blanc de Sécurité &rarr;',
      'trust-offline': '100% Utilisable Hors Ligne',
      'trust-noserver': 'Zéro Serveur Central',
      'trust-license': 'Logiciel Libre GPL-3.0-or-later',

      'arch-heading': 'Pourquoi l\'architecture est le modèle de sécurité.',
      'arch-lede': 'La plupart des gestionnaires stockent tous les coffres dans une base de données cloud unique. Si cette entreprise est piratée ou rachetée par une autre société ou un fonds de capital-investissement, vos mots de passe chiffrés et vos métadonnées non chiffrées se retrouvent entre de nouvelles mains. Des mains qui ne se soucient peut-être pas de la sécurité de vos données ni de votre indépendance. Baluard fonctionne comme un coffre-fort chez vous : vos mots de passe restent sur votre propre matériel, sans base de données centrale à compromettre.',
      'arch-node-h4-1': 'Un Coffre-Fort Chez Vous',
      'arch-node-p-1': 'Votre coffre reste sur vos appareils physiques, chiffré par une clé que vous êtes seul à détenir. Chaque entrée a une taille identique pour empêcher quiconque de deviner son contenu.',
      'arch-node-h4-2': 'Échange de Clés en Main Propre',
      'arch-node-p-2': 'Votre téléphone et votre ordinateur s\'associent directement entre eux, comme deux personnes échangeant une clé en face à face. Aucun compte central, aucune connexion d\'entreprise et aucun serveur intermédiaire.',
      'arch-node-h4-3': 'Votre stockage privé ou synchro directe',
      'arch-node-p-3': '<a href="/what-the-git/">Synchronisez via un dépôt Git privé (comme GitHub ou GitLab)</a>, votre serveur personnel ou une clé USB, ou passez directement d\'un appareil à l\'autre sans hébergeur. Les deux voies n\'échangent que des mises à jour signées et chiffrées.',

      'cap-heading': 'Simple à utiliser. Conçu pour rester vôtre.',
      'cap-lede': 'Remplissage automatique et partage familial au quotidien, appuyés par des clés matérielles, des garde-fous pour l\'IA et un contrôle hors ligne complet.',
      'cap1-title': 'Sûr pour les outils d\'IA',
      'cap1-desc': 'Laissez vos outils et assistants d\'IA exécuter des commandes nécessitant un mot de passe ou une clé API sans jamais voir le secret. Baluard injecte l\'identifiant uniquement pour cette commande et nettoie tout secret qui fuiterait dans la sortie, toujours avec votre accord.',
      'cap1-s1': 'Autorisations par défaut de 15 minutes (configurables) liées au processus avec approbation humaine explicite',
      'cap1-s2': 'Journal d\'audit local inviolable enregistrant chaque commande et autorisation',
      'cap2-title': 'Verrouillage par clé de sécurité',
      'cap2-desc': 'Associez une YubiKey ou une clé de sécurité FIDO2 pour verrouiller votre coffre. Même si quelqu\'un découvre votre mot de passe maître, votre coffre reste verrouillé sans un contact physique sur votre clé.',
      'cap2-s1': 'Challenge-response matériel via FIDO2 hmac-secret',
      'cap2-s2': 'La vérification canary valide l\'authentification sans exposer les clés maîtresses',
      'cap3-title': 'Partage familial et d\'équipe',
      'cap3-desc': 'Partagez des dossiers ou des coffres précis avec votre famille ou votre équipe sans compte central. Utilise des codes d\'invitation à usage unique et des clés d\'appareil à appareil.',
      'cap3-s1': 'Kit de récupération d\'urgence et contact légataire pour la continuité familiale',
      'cap3-s2': 'Accès par rôle : Propriétaire, Administrateur, Éditeur et Lecteur',
      'cap4-title': 'Extension Navigateur et Remplissage Automatique',
      'cap4-desc': 'Remplissez vos mots de passe, enregistrez vos nouvelles connexions et connectez-vous avec des passkeys dans Firefox, Chrome et les navigateurs Chromium. Se connecte à l\'app sur votre ordinateur, ou fonctionne de façon autonome sur un ordinateur emprunté avec approbation temporaire depuis votre téléphone.',
      'cap4-s1': 'Communique directement avec votre app locale (ou votre coffre GitHub sur un ordinateur emprunté) sans aucune télémétrie',
      'cap4-s2': 'Conservation de l\'historique complet des commits pour audit et retour arrière',
      'cap-merge-title': 'Édition hors ligne sûre et résolution des conflits',
      'cap-merge-desc': '<a href="/what-the-git/">Baluard étant construit sur Git</a>, modifier sur deux appareils hors ligne n\'écrase jamais vos données en silence. Si les deux changent la même entrée, Baluard vous laisse comparer et choisir champ par champ.',

      'cli-heading': 'Contrôle complet en ligne de commande quand vous le souhaitez.',
      'cli-lede': 'Le CLI <code>baluard</code> offre 45 commandes et un mode hors ligne <code>--direct</code>. Pensé pour les environnements dev, serveurs headless et pipelines CI.',

      'sec-heading': 'Lisez le Livre Blanc de Sécurité',
      'sec-lede': 'Baluard publie son architecture cryptographique complète et son modèle de menaces. Tout ce qui est présenté ici peut être audité directement dans le code source public.',
      'sec-btn': 'Lire le Livre Blanc (13 Sections Complètes) &rarr;',
      'spec-t1': 'Chiffrement du Coffre',
      'spec-t2': 'Dérivation de Clés (KDF)',
      'spec-t3': 'Scellement Asymétrique',
      'spec-t4': 'Intégrité des Commits',
      'spec-t5': 'Hygiène de la Mémoire',
      'calm-title': 'Sûr, sécurisé, serein.',
      'calm-caption': 'Votre coffre reste avec vous, chiffré sur votre propre matériel, sans aucun serveur central dont vous soucier.',

      'dl-heading': 'Obtenez Baluard pour vos plateformes.',
      'dl-lede': 'Téléchargez l\'application pour vos appareils. Aucun compte requis, aucune inscription cloud. Chaque version inclut des sommes de contrôle signées.',
      'dl-appimage-tag': 'AppImage',
      'dl-appimage-name': 'Linux',
      'dl-appimage-desc': 'Fichier universel pour la plupart des distributions Linux, sans installation.',
      'dl-windows-tag': 'Installateur',
      'dl-windows-name': 'Windows',
      'dl-windows-desc': 'Installateur standard pour Windows 11 (64 bits). Inclut l\'app de bureau et le CLI.',
      'dl-winportable-tag': 'Portable',
      'dl-winportable-name': 'Windows',
      'dl-winportable-desc': 'Sans installation ni droits administrateur : décompressez n\'importe où, même sur une clé USB, et lancez. Les coffres restent dans le dossier ; les mises à jour arrivent dans l\'app.',
      'winportable-summary': 'Besoin de Windows sans installation ? (zip portable, sans droits administrateur)',
      'winportable-open': 'Voir le téléchargement portable &darr;',
      'dl-macos-tag': '.app',
      'dl-macos-name': 'macOS',
      'dl-macos-desc': 'Zip pour Mac Apple Silicon sous macOS 15+. Signé et notarié par Apple ; s\'ouvre sans avertissement du Gatekeeper.',
      'dl-android-tag': 'Google Play',
      'dl-android-name': 'Android',
      'dl-android-desc': 'Application Android native avec remplissage automatique dans tout le système et synchronisation chiffrée.',
      'dl-win-modal-title': 'Note : Windows SmartScreen',
      'dl-win-modal-hint': 'L\'installateur n\'est pas signé : Windows SmartScreen peut afficher &ldquo;Windows a protégé votre PC&rdquo; au premier lancement. Choisissez Plus d\'infos, puis Exécuter quand même. Votre téléchargement a commencé.',
      'dl-win-modal-link': 'Guide complet dans la documentation &rarr;',
      'dl-win-modal-close': 'Compris',
      'dl-winportable-modal-title': 'Note : Windows SmartScreen',
      'dl-winportable-modal-hint': 'Le zip portable n\'est pas signé : Windows SmartScreen peut afficher &ldquo;Windows a protégé votre PC&rdquo; au premier lancement. Choisissez Plus d\'infos, puis Exécuter quand même. Votre téléchargement a commencé.',
      'dl-macos-modal-hint': 'L\'app est signée ad hoc et non notariée : macOS peut dire qu\'elle &ldquo;ne peut pas être ouverte&rdquo; ou qu\'elle &ldquo;ne peut pas être vérifiée&rdquo; au premier lancement. Utilisez Réglages Système &gt; Confidentialité et sécurité &gt; Ouvrir, ou retirez la quarantaine depuis le terminal. Votre téléchargement a commencé.',
      'dl-macos-modal-link': 'Guide complet dans la documentation &rarr;',
      'dl-macos-modal-close': 'Compris',
      'dl-linux-modal-title': 'Note : AppImage Linux',
      'dl-linux-modal-hint': 'Les navigateurs peuvent enregistrer le fichier sans le droit d\'exécution, et l\'AppImage a besoin de FUSE (libfuse2) pour démarrer. Il ne s\'ajoute pas seul au menu d\'applications ; AppManager ou Gear Lever le font. Votre téléchargement a commencé.',
      'dl-linux-modal-link': 'Guide complet dans la documentation &rarr;',
      'dl-ios-tag': 'En développement',
      'dl-ios-name': 'iOS',
      'dl-ios-desc': 'Application iOS native avec le même format de coffre chiffré.',
      'dl-coming-soon': 'Bientôt disponible',
      'dl-card-download': 'Télécharger &darr;',
      'dl-note': 'Les builds pour Linux (deb, rpm, Arch) et l\'archive CLI (Linux et macOS) sont aussi disponibles dans les <a href="https://github.com/baluard-org/baluard/releases" style="color: #38bdf8;">releases GitHub</a>.',

      'repo-summary': 'Vous préférez les mises à jour système via votre gestionnaire de paquets ? (Ubuntu, Debian, Fedora, Arch)',
      'repo-open': 'Voir les instructions du dépôt &darr;',
      'cli-summary': 'Vous préférez le terminal ? Installez ou mettez à jour la CLI en une commande (Linux et macOS)',
      'cli-open': 'Voir la commande CLI &darr;',
      'cli-intro': 'Une commande installe baluard et baluard-daemon, et met à jour une installation existante de la CLI vers la dernière version.',
      'cli-label': 'Linux (amd64) et macOS (Apple Silicon) :',
      'cli-note': 'Installe dans ~/.local/bin, ou met à jour sur place là où la CLI vit déjà. Les téléchargements sont vérifiés contre les sommes de contrôle de la version. Pour épingler une version : curl -fsSL https://baluard.app/install.sh | bash -s -- 0.18.0',
      'repo-intro': 'Installez depuis le dépôt officiel pour recevoir les mises à jour bêta directement dans votre gestionnaire de paquets système.',
      'repo-apt-label': 'Ubuntu / Debian (APT) :',
      'repo-apt-note': 'Utilise le format deb822 (par défaut sur Ubuntu 24.04+ et Debian 13+). La clé blindée est utilisée directement, sans étape dearmor.',
      'repo-dnf-label': 'Fedora (DNF) :',
      'repo-dnf-note': 'Fedora 41+ (dnf 5). Sur RHEL et ses clones (dnf 4) : <code style="color: #94a3b8;">sudo dnf config-manager --add-repo=https://packages.baluard.app/baluard.repo</code>',
      'repo-arch-label': 'Arch Linux (pacman) :',
      'repo-arch-note': 'Pacman vérifie les signatures de la base de données et des paquets avant l\'installation. Nécessite pacman 6 ou supérieur.',

      'repo-fingerprint': 'Empreinte de la clé de signature du dépôt : <code style="color: #b3e55c;">2233 10EA BF1A B6FE E6BD DF3E 2A53 1D54 E6D7 4804</code>. Vérifiez toujours cette empreinte avant de faire confiance à des imports de dépôt.',

      'fd-summary': 'Sur Android ? Le build libre et open source est disponible sur F-Droid.',
      'fd-open': 'Voir les instructions F-Droid &darr;',
      'fd-intro': 'La distribution F-Droid est un logiciel libre et open source : le build est compilé et signé par l\'infrastructure du dépôt F-Droid, et les mises à jour arrivent via le client F-Droid lui-même.',
      'fd-label': 'Android (F-Droid) :',
      'fd-link-line': 'Avec F-Droid installé, ouvrez <a href="https://packages.baluard.app/fdroid/repo/">https://packages.baluard.app/fdroid/repo/</a> sur votre téléphone et touchez <strong>Add to F-Droid</strong>.',
      'fd-manual': 'Ou ajoutez-le manuellement : dans F-Droid, ouvrez Paramètres &gt; Dépôts, touchez <strong>+</strong>, collez l\'URL et saisissez l\'empreinte ci-dessous pour que le dépôt apparaisse comme vérifié.',
      'fd-fingerprint': 'Empreinte du dépôt : <code style="color: #b3e55c;">1CE90DCFE0FB1003F2F66999257B5E6F074E46EE453FB0D44F8CF8E13E6EEAAB</code>',

      'ext-heading': 'Extensions Navigateur',
      'ext-lede': 'Modules pour Firefox, Chrome et les navigateurs Chromium. Connectez-les à l\'app sur votre ordinateur, ou déverrouillez temporairement sur un ordinateur emprunté avec l\'accord de votre téléphone.',
      'ext-ff-name': 'Module Firefox',
      'ext-ff-desc': 'Remplissage automatique, passkeys et capture instantanée dans Firefox. Fonctionne avec l\'app de bureau ou de façon autonome.',
      'ext-ff-status': 'Installer depuis Mozilla Add-ons &rarr;',
      'ext-ch-name': 'Extension Chromium',
      'ext-ch-desc': 'Remplissage automatique, passkeys et capture instantanée dans Chrome, Brave, Edge et Vivaldi. Fonctionne avec l\'app de bureau ou de façon autonome.',
      'ext-ch-status': 'Installer depuis le Chrome Web Store &rarr;',
      'ext-note': 'Chaque release inclut un <a href="https://github.com/baluard-org/baluard/releases/latest/download/SHA256SUMS" target="_blank" rel="noopener noreferrer" data-dl-type="manifest">manifeste SHA256SUMS signé</a> avec signatures cryptographiques.',

      'copy-btn': 'Copier',
      'copy-btn-copied': 'Copi\u00e9 \u2713',

      'footer-desc': 'Gestionnaire de mots de passe souverain, natif sous git et pair-à-pair, avec chiffrement par compartiments à taille constante (padded buckets) et identité par appareil. Conçu pour que vos identifiants restent sur vos machines, où nul ne peut vous les enlever. Synchronisé selon vos propres conditions.',
      'footer-col-project': 'Projet',
      'footer-link-dl': 'Télécharger la Version',
      'footer-link-sec': 'Livre Blanc de Sécurité',
      'footer-link-git': "Qu'est-ce que Git ?",
      'footer-link-support': 'Support',
      'footer-link-team': 'Équipe',
      'footer-link-donate': 'Faire un don',
      'footer-link-docs': 'Documentation',
      'footer-link-ai': "Instructions pour l'IA",
      'footer-link-changelog': 'Nouveautés',

      'changelog-title': 'Nouveautés',
      'changelog-sub': 'Les changements notables de chaque version, synchronisés depuis le dépôt source.',
      'changelog-loading': 'Chargement du journal des modifications depuis GitHub…',
      'changelog-error': 'Impossible de charger le journal des modifications depuis GitHub.',
      'changelog-error-link': 'Lisez-le directement ici →',
      'changelog-view-full': 'Voir le journal des modifications complet sur GitHub →',
      'changelog-m1-title': 'Première Bêta.',
      'changelog-m2-title': 'Le projet Baluard commence.',
      'changelog-back-all': '← Toutes les versions',
      'changelog-not-found': 'Version introuvable dans le journal des modifications.',
      'changelog-not-found-link': 'Voir toutes les versions →',
      'changelog-card-desc': 'Chaque version est compilée depuis le dépôt principal <code>baluard</code> et documentée dans <code>CHANGELOG.md</code>.',
      'changelog-card-releases': 'Releases GitHub',
      'changelog-card-source': 'Changelog source',
      'footer-link-src': 'Code Source (GitHub)',
      'footer-link-rel': 'Notes de Version &amp; Sommes de Contrôle',
      'footer-col-integrity': 'Intégrité et Liberté',
      'footer-link-privacy': 'Politique de Confidentialité',
      'footer-link-tos': 'Conditions d\'Utilisation',
      'footer-link-lic': 'Licence (GPL-3.0-or-later)',
      'footer-link-vuln': 'Signalement de Vulnérabilités',
      'footer-link-pkg': 'Paquets Linux (apt, dnf, pacman)',
      'footer-bottom-lic': 'Logiciel libre sous <a href="https://github.com/baluard-org/baluard/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">GPL-3.0-or-later</a>. Aucun traqueur, aucune télémétrie, aucun verrouillage cloud.',
      'footer-built-by': 'Un projet <a href="https://actitud.xyz" target="_blank" rel="noopener noreferrer">EstebanForge</a>'
    },

    pt: {
      'nav-arch': 'Como funciona',
      'nav-features': 'Recursos',
      'nav-security': 'Modelo de Segurança',
      'nav-download': 'Baixar',
      'nav-source': 'Código',
      'nav-get-baluard': 'Obter Baluard',

      'hero-title': 'Ninguém pode tirar de você. Nem mesmo nós.',
      'hero-pitch': 'Suas senhas ficam criptografadas nos seus próprios dispositivos e sincronizam por um armazenamento privado que você controla (como o GitHub) ou diretamente entre seus dispositivos. Sem servidor central para invadir, sem conta para bloquear e com controles seguros para ferramentas de IA.',
      'hero-btn-download': 'Baixar',
      'hero-btn-paper': 'Relatório de Segurança &rarr;',
      'trust-offline': '100% Funcional Offline',
      'trust-noserver': 'Zero Servidores Centrais',
      'trust-license': 'Software Livre GPL-3.0-or-later',

      'arch-heading': 'Por que a arquitetura é o modelo de segurança.',
      'arch-lede': 'A maioria dos gerenciadores guarda os cofres de todos em um banco de dados central na nuvem. Se essa empresa é invadida ou vendida para outra empresa ou para um fundo de private equity, suas senhas criptografadas e seus metadados não criptografados acabam em outras mãos. Mãos que talvez não se importem com a segurança dos seus dados nem com a sua independência. O Baluard funciona como um cofre na sua casa: suas senhas ficam no seu próprio hardware, portanto não existe um banco de dados central para violar.',
      'arch-node-h4-1': 'Um Cofre na Sua Casa',
      'arch-node-p-1': 'Seu cofre fica no seu celular e computador físicos, criptografado com uma chave que apenas você possui. Cada registro é preenchido com tamanho idêntico para que ninguém descubra o que há dentro.',
      'arch-node-h4-2': 'Troca de Chaves Pessoalmente',
      'arch-node-p-2': 'Seu celular e computador se conectam diretamente um ao outro, como duas pessoas trocando uma chave em mãos. Sem conta central, sem login corporativo e sem servidor da empresa no meio.',
      'arch-node-h4-3': 'Seu armazenamento privado ou sincronização direta',
      'arch-node-p-3': '<a href="/what-the-git/">Sincronize por um repositório Git privado (como GitHub ou GitLab)</a>, seu servidor doméstico ou um pendrive USB, ou dispense o servidor e sincronize diretamente entre seus dispositivos. Os dois caminhos movem apenas atualizações assinadas e criptografadas.',

      'cap-heading': 'Simples de usar. Feito para continuar seu.',
      'cap-lede': 'Preenchimento automático diário e compartilhamento em família, com chaves de segurança, controles para IA e controle total offline.',
      'cap1-title': 'Seguro para ferramentas de IA',
      'cap1-desc': 'Deixe ferramentas e assistentes de IA executarem comandos que precisam de senha ou chave de API sem nunca ver o segredo. O Baluard injeta a credencial apenas para aquele comando e limpa qualquer segredo vazado da saída, sempre com sua aprovação.',
      'cap1-s1': 'Concessões padrão de 15 minutos (configuráveis) vinculadas ao processo com aprovação humana explícita',
      'cap1-s2': 'Registro de auditoria local à prova de adulteração para cada comando e concessão',
      'cap2-title': 'Bloqueio por chave de segurança',
      'cap2-desc': 'Vincule uma YubiKey ou chave de segurança FIDO2 para proteger seu cofre. Mesmo que alguém descubra sua senha mestra, seu cofre continua bloqueado sem um toque físico na sua chave.',
      'cap2-s1': 'Challenge-response de hardware via FIDO2 hmac-secret',
      'cap2-s2': 'A verificação canary valida a autenticação sem expor as chaves-mestras',
      'cap3-title': 'Compartilhamento em família e equipe',
      'cap3-desc': 'Compartilhe pastas ou cofres específicos com sua família ou equipe sem conta central. Usa códigos de convite de uso único e chaves de dispositivo para dispositivo.',
      'cap3-s1': 'Kit de recuperação de emergência e Contato de Legado para continuidade familiar',
      'cap3-s2': 'Acesso por papel: Proprietário, Administrador, Editor e Leitor',
      'cap4-title': 'Extensão para Navegador e Preenchimento Automático',
      'cap4-desc': 'Preencha senhas, salve novos logins e entre com passkeys no Firefox, Chrome e navegadores Chromium. Conecta ao app no seu computador ou funciona de forma independente em um computador emprestado com aprovação temporária do seu celular.',
      'cap4-s1': 'Comunica-se diretamente com seu app local (ou seu cofre no GitHub em um computador emprestado) sem telemetria',
      'cap4-s2': 'Preservação do histórico completo de commits para auditoria e reversão',
      'cap-merge-title': 'Edição offline segura e resolução de conflitos',
      'cap-merge-desc': '<a href="/what-the-git/">Como o Baluard é construído sobre o Git</a>, editar em dois dispositivos offline nunca sobrescreve seus dados em silêncio. Se os dois mudarem o mesmo registro, o Baluard permite comparar e escolher campo por campo.',

      'cli-heading': 'Controle completo por linha de comando quando você quiser.',
      'cli-lede': 'O CLI <code>baluard</code> oferece 45 comandos e um modo offline <code>--direct</code>. Pensado para ambientes de desenvolvimento, servidores headless e pipelines de CI.',

      'sec-heading': 'Leia o Relatório de Segurança',
      'sec-lede': 'O Baluard publica sua arquitetura criptográfica completa e modelo de ameaças. Tudo afirmado neste site pode ser verificado em código-fonte público e auditado diretamente.',
      'sec-btn': 'Ler o Relatório (13 Seções Completas) &rarr;',
      'spec-t1': 'Cifra do Cofre',
      'spec-t2': 'Derivação de Chaves (KDF)',
      'spec-t3': 'Selamento Assimétrico',
      'spec-t4': 'Integridade dos Commits',
      'spec-t5': 'Higiene de Memória',
      'calm-title': 'Seguro, protegido, tranquilo.',
      'calm-caption': 'Seu cofre fica com você, criptografado no seu próprio hardware, sem nenhum servidor central para se preocupar.',

      'dl-heading': 'Obtenha o Baluard para suas plataformas.',
      'dl-lede': 'Baixe o aplicativo para seus dispositivos. Sem criação de conta, sem cadastro na nuvem. Cada versão inclui checksums assinados para verificação.',
      'dl-appimage-tag': 'AppImage',
      'dl-appimage-name': 'Linux',
      'dl-appimage-desc': 'Arquivo universal para a maioria das distribuições Linux, sem instalação.',
      'dl-windows-tag': 'Instalador',
      'dl-windows-name': 'Windows',
      'dl-windows-desc': 'Instalador padrão para Windows 11 (64 bits). Inclui o app para desktop e o CLI.',
      'dl-winportable-tag': 'Portátil',
      'dl-winportable-name': 'Windows',
      'dl-winportable-desc': 'Sem instalação nem permissões de administrador: descompacte em qualquer lugar, até em um pendrive, e execute. Os cofres ficam na pasta; as atualizações chegam dentro do app.',
      'winportable-summary': 'Precisa do Windows sem instalar? (zip portátil, sem permissões de administrador)',
      'winportable-open': 'Ver download portátil &darr;',
      'dl-macos-tag': '.app',
      'dl-macos-name': 'macOS',
      'dl-macos-desc': 'Zip para Macs com Apple Silicon no macOS 15+. Assinado e notarizado pela Apple; abre sem aviso do Gatekeeper.',
      'dl-android-tag': 'Google Play',
      'dl-android-name': 'Android',
      'dl-android-desc': 'Aplicativo Android nativo com preenchimento automático em todo o sistema e sincronização criptografada.',
      'dl-win-modal-title': 'Aviso: Windows SmartScreen',
      'dl-win-modal-hint': 'O instalador não é assinado, então o Windows SmartScreen pode mostrar &ldquo;O Windows protegeu o seu PC&rdquo; na primeira execução. Escolha Mais informações e depois Executar assim mesmo. Seu download já começou.',
      'dl-win-modal-link': 'Guia completo na documentação &rarr;',
      'dl-win-modal-close': 'Entendi',
      'dl-winportable-modal-title': 'Aviso: Windows SmartScreen',
      'dl-winportable-modal-hint': 'O zip portátil não é assinado, então o Windows SmartScreen pode mostrar &ldquo;O Windows protegeu o seu PC&rdquo; na primeira execução. Escolha Mais informações e depois Executar assim mesmo. Seu download já começou.',
      'dl-macos-modal-hint': 'O app tem assinatura ad-hoc e não é notarizado, então o macOS pode dizer que ele &ldquo;não pode ser aberto&rdquo; ou que &ldquo;não pôde verificar se contém software malicioso&rdquo; na primeira abertura. Use Ajustes do Sistema &gt; Privacidade e Segurança &gt; Abrir assim mesmo, ou remova a quarentena pelo terminal. Seu download já começou.',
      'dl-macos-modal-link': 'Guia completo na documentação &rarr;',
      'dl-macos-modal-close': 'Entendi',
      'dl-linux-modal-title': 'Aviso: AppImage do Linux',
      'dl-linux-modal-hint': 'Os navegadores podem salvar o arquivo sem permissão de execução, e o AppImage precisa do FUSE (libfuse2) para iniciar. Ele não se adiciona sozinho ao menu de aplicativos; AppManager ou Gear Lever fazem isso. Seu download já começou.',
      'dl-linux-modal-link': 'Guia completo na documentação &rarr;',
      'dl-ios-tag': 'Em desenvolvimento',
      'dl-ios-name': 'iOS',
      'dl-ios-desc': 'Aplicativo iOS nativo com o mesmo formato de cofre criptografado.',
      'dl-coming-soon': 'Em breve',
      'dl-card-download': 'Baixar &darr;',
      'dl-note': 'Os builds para Linux (deb, rpm, Arch) e o tarball do CLI (Linux e macOS) também estão disponíveis nas <a href="https://github.com/baluard-org/baluard/releases" style="color: #38bdf8;">releases do GitHub</a>.',

      'repo-summary': 'Prefere atualizações do sistema pelo gerenciador de pacotes? (Ubuntu, Debian, Fedora, Arch)',
      'repo-open': 'Ver instruções do repositório &darr;',
      'cli-summary': 'Prefere o terminal? Instale ou atualize a CLI com um comando (Linux e macOS)',
      'cli-open': 'Ver o comando da CLI &darr;',
      'cli-intro': 'Um comando instala baluard e baluard-daemon e atualiza uma instalação existente da CLI para a versão mais recente.',
      'cli-label': 'Linux (amd64) e macOS (Apple Silicon):',
      'cli-note': 'Instala em ~/.local/bin ou atualiza onde a CLI já vive. Os downloads são verificados contra as somas de verificação da versão. Para fixar uma versão: curl -fsSL https://baluard.app/install.sh | bash -s -- 0.18.0',
      'repo-intro': 'Instale pelo repositório oficial para receber atualizações diretamente no seu gerenciador de pacotes do sistema.',
      'repo-apt-label': 'Ubuntu / Debian (APT):',
      'repo-apt-note': 'Usa o formato deb822 (padrão no Ubuntu 24.04+ e Debian 13+). A chave blindada é usada diretamente, sem etapa de dearmor.',
      'repo-dnf-label': 'Fedora (DNF):',
      'repo-dnf-note': 'Fedora 41+ (dnf 5). No RHEL e clones (dnf 4): <code style="color: #94a3b8;">sudo dnf config-manager --add-repo=https://packages.baluard.app/baluard.repo</code>',
      'repo-arch-label': 'Arch Linux (pacman):',
      'repo-arch-note': 'O pacman verifica as assinaturas do banco de dados e dos pacotes antes de instalar. Requer pacman 6 ou superior.',

      'repo-fingerprint': 'Impressão digital da chave de assinatura do repositório: <code style="color: #b3e55c;">2233 10EA BF1A B6FE E6BD DF3E 2A53 1D54 E6D7 4804</code>. Verifique sempre esta impressão antes de confiar em importações de repositório.',

      'fd-summary': 'No Android? O build livre e de código aberto está disponível no F-Droid.',
      'fd-open': 'Ver instruções do F-Droid &darr;',
      'fd-intro': 'A distribuição F-Droid é software livre e de código aberto: o build é compilado e assinado pela infraestrutura do repositório F-Droid, e as atualizações chegam pelo próprio cliente F-Droid.',
      'fd-label': 'Android (F-Droid):',
      'fd-link-line': 'Com o F-Droid instalado, abra <a href="https://packages.baluard.app/fdroid/repo/">https://packages.baluard.app/fdroid/repo/</a> no seu celular e toque em <strong>Add to F-Droid</strong>.',
      'fd-manual': 'Ou adicione manualmente: no F-Droid, abra Configurações &gt; Repositórios, toque em <strong>+</strong>, cole a URL e informe a impressão digital abaixo para que o repositório apareça como verificado.',
      'fd-fingerprint': 'Impressão digital do repositório: <code style="color: #b3e55c;">1CE90DCFE0FB1003F2F66999257B5E6F074E46EE453FB0D44F8CF8E13E6EEAAB</code>',

      'ext-heading': 'Extensões para Navegador',
      'ext-lede': 'Complementos para Firefox, Chrome e navegadores Chromium. Conecte ao app no seu computador ou desbloqueie temporariamente em um computador emprestado com aprovação do seu celular.',
      'ext-ff-name': 'Extensão do Firefox',
      'ext-ff-desc': 'Preenchimento automático, passkeys e captura instantânea no Firefox. Funciona com o app de desktop ou de forma independente.',
      'ext-ff-status': 'Instalar pela Mozilla Add-ons &rarr;',
      'ext-ch-name': 'Extensão Chromium',
      'ext-ch-desc': 'Preenchimento automático, passkeys e captura instantânea no Chrome, Brave, Edge e Vivaldi. Funciona com o app de desktop ou de forma independente.',
      'ext-ch-status': 'Instalar pela Chrome Web Store &rarr;',
      'ext-note': 'Cada release inclui um <a href="https://github.com/baluard-org/baluard/releases/latest/download/SHA256SUMS" target="_blank" rel="noopener noreferrer" data-dl-type="manifest">manifesto SHA256SUMS assinado</a> com assinaturas criptográficas.',

      'copy-btn': 'Copiar',
      'copy-btn-copied': 'Copiado \u2713',

      'footer-desc': 'Gerenciador de senhas soberano, nativo em git e entre pares (peer-to-peer), com criptografia em buckets preenchidos (padding) e inicialização por identidade de dispositivo. Construído para que suas credenciais permaneçam em suas máquinas, onde ninguém pode tirá-las. Sincronizado sob seus próprios termos.',
      'footer-col-project': 'Projeto',
      'footer-link-dl': 'Baixar Versão',
      'footer-link-sec': 'Relatório de Segurança',
      'footer-link-git': 'O que é Git?',
      'footer-link-support': 'Suporte',
      'footer-link-team': 'Equipe',
      'footer-link-donate': 'Doar',
      'footer-link-docs': 'Documentação',
      'footer-link-ai': 'Instruções para IA',
      'footer-link-changelog': 'Novidades',

      'changelog-title': 'Novidades',
      'changelog-sub': 'Mudanças notáveis para cada versão, sincronizadas do repositório-fonte.',
      'changelog-loading': 'Carregando o registro de alterações do GitHub…',
      'changelog-error': 'Não foi possível carregar o registro de alterações do GitHub.',
      'changelog-error-link': 'Leia-o diretamente lá →',
      'changelog-view-full': 'Ver o registro de alterações completo no GitHub →',
      'changelog-m1-title': 'Primeiro Beta.',
      'changelog-m2-title': 'Começa o projeto Baluard.',
      'changelog-back-all': '← Todas as versões',
      'changelog-not-found': 'Versão não encontrada no registro de alterações.',
      'changelog-not-found-link': 'Ver todas as versões →',
      'changelog-card-desc': 'Cada versão é compilada a partir do repositório principal <code>baluard</code> e documentada em <code>CHANGELOG.md</code>.',
      'changelog-card-releases': 'Releases no GitHub',
      'changelog-card-source': 'Changelog original',
      'footer-link-src': 'Código Fonte (GitHub)',
      'footer-link-rel': 'Notas de Versão e Checksums',
      'footer-col-integrity': 'Integridade e Liberdade',
      'footer-link-privacy': 'Política de Privacidade',
      'footer-link-tos': 'Termos de Serviço',
      'footer-link-lic': 'Licença (GPL-3.0-or-later)',
      'footer-link-vuln': 'Relatório de Vulnerabilidades',
      'footer-link-pkg': 'Pacotes Linux (apt, dnf, pacman)',
      'footer-bottom-lic': 'Software livre sob licença <a href="https://github.com/baluard-org/baluard/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">GPL-3.0-or-later</a>. Sem rastreadores, sem telemetria, sem dependência de nuvem.',
      'footer-built-by': 'Um projeto <a href="https://actitud.xyz" target="_blank" rel="noopener noreferrer">EstebanForge</a>'
    }
  };

  var STORAGE_KEY = 'baluard_lang';
  var SUPPORTED = ['en', 'es', 'fr', 'pt'];

  function getSavedLanguage() {
    var early = window.__baluardLang;
    if (early && SUPPORTED.indexOf(early) !== -1) {
      return early;
    }

    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (e) {}

    var navLang = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
    if (SUPPORTED.indexOf(navLang) !== -1) {
      return navLang;
    }
    return 'en';
  }

  function setLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    var elements = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    }

    var options = document.querySelectorAll('.lang-option');
    for (var j = 0; j < options.length; j++) {
      var opt = options[j];
      var optLang = opt.getAttribute('data-lang');
      var isCurrent = (optLang === lang);
      opt.classList.toggle('active', isCurrent);
      opt.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    }

    document.documentElement.classList.remove('i18n-pending');
  }

  function initLangSwitcher() {
    var btn = document.getElementById('lang-btn');
    var dropdown = document.getElementById('lang-dropdown');
    if (!btn || !dropdown) return;

    function openDropdown() {
      btn.setAttribute('aria-expanded', 'true');
      dropdown.classList.add('is-open');
    }

    function closeDropdown() {
      btn.setAttribute('aria-expanded', 'false');
      dropdown.classList.remove('is-open');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    dropdown.addEventListener('click', function (e) {
      var option = e.target.closest('.lang-option');
      if (!option) return;
      var lang = option.getAttribute('data-lang');
      if (lang) {
        setLanguage(lang);
        closeDropdown();
        btn.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
        closeDropdown();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        closeDropdown();
        btn.focus();
      }
    });

    var current = getSavedLanguage();
    setLanguage(current);
    try { sessionStorage.removeItem('baluard_latest_release_cache'); } catch (e) {}
  }

  // Dynamic labels (copy buttons) read the active dictionary at call time.
  window.__baluardI18nDict = function () {
    return TRANSLATIONS[getSavedLanguage()] || TRANSLATIONS.en;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLangSwitcher);
  } else {
    initLangSwitcher();
  }
})();
