// textes du site en 5 langues. Le français reste aussi écrit dans le HTML (rendu sans JS, moteurs de recherche).
const LANGS = { fr: "Français", en: "English", es: "Español", de: "Deutsch", pt: "Português" };

const TEXTS = {
  fr: {
    title: "SolvarixLauncher – Launcher Minecraft Java gratuit avec mods et shaders",
    desc: "SolvarixLauncher, le launcher Minecraft Java gratuit pour Windows, Linux et macOS : mods, shaders, packs de ressources, serveur modé, boost FPS et mise à jour automatique.",
    keywords: "SolvarixLauncher, launcher Minecraft, Minecraft Java, launcher Minecraft gratuit, mods Minecraft, shaders Minecraft, serveur modé, instances Minecraft, Windows, Linux, macOS",
    ogTitle: "SolvarixLauncher – Launcher Minecraft Java gratuit",
    ogDesc: "Mods, shaders, instances, serveur modé et mise à jour automatique. Pour Windows, Linux et macOS.",
    ogLocale: "fr_FR",
    logoAlt: "Logo SolvarixLauncher",

    navMenu: `Menu`,

    verLabel: `Dernière version`,

    verReady: `Prêt à jouer`,

    stRel: `versions publiées`,

    wfEye: `Le workflow Solvarix`,

    wfTitle: `Tout ce dont tes mondes ont besoin.`,

    wfLead: `Pensé pour les joueurs qui veulent la puissance d’un setup moddé sans la corvée de maintenance.`,

    wf1t: `Chaque config, un seul launcher`,

    wf1p: `Crée des instances séparées avec la version de Minecraft, le loader, la mémoire et les arguments JVM de ton choix.`,

    wf2t: `Ton serveur modé en un clic`,

    wf2p: `Le launcher met le jeu et les mods à jour avant de te connecter : plus de version qui ne correspond pas.`,

    wf3t: `Pilote le jeu depuis ton téléphone`,

    wf3p: `L’application Android lance Minecraft sur ton PC et affiche l’écran du jeu, avec joystick et boutons d’action.`,

    wf4t: `Toujours à jour`,

    wf4p: `Le launcher se met à jour tout seul, et le site t’envoie une notification dès qu’une version sort.`,

    mkPlay: `Jouer`,

    newsEye: `Actualités`,

    newsTitle: `Dernières versions`,

    ctaFTitle: `Prêt quand tu l’es.`,

    ctaFLead: `Un launcher Minecraft simple, gratuit et riche en fonctionnalités.`,

    colExplore: `Explorer`,

    colRes: `Ressources`,

    disclaim: `Ce n’est pas un produit Minecraft officiel. Non approuvé par Mojang ni par Microsoft.`,

    apkPageTitle: `Application Android – SolvarixLauncher`,

    apkH1: `Application Android`,

    apkLead: `Pilote Solvarix depuis ton téléphone : lance Minecraft sur ton PC, installe des mods, regarde l’état du jeu… L’application fonctionne à distance tant que Solvarix est ouvert sur ton PC.`,

    latestSearch: `Recherche de la dernière version…`,

    apkInstH: `Installer l’application`,

    apkI1: `<b>Télécharge l’APK</b> avec le bouton ci-dessus, directement sur ton téléphone.`,

    apkI2: `<b>Ouvre le fichier téléchargé.</b> Android demande d’autoriser l’installation depuis ton navigateur : accepte (c’est normal pour une application qui n’est pas sur le Play Store).`,

    apkI3: `<b>Ouvre Solvarix</b> sur le téléphone : l’écran de connexion s’affiche.`,

    apkI4: `<b>Sur ton PC</b>, dans Solvarix : Paramètres > <i>Contrôle à distance (MCP)</i> > active le MCP et « Autoriser les appareils du réseau local ». Copie le <i>lien de connexion</i> et colle-le dans l’application.`,

    apkKnowH: `Ce qu’il faut savoir`,

    apkK1: `Le PC doit être allumé, avec <b>Solvarix ouvert</b>.`,

    apkK2: `Chez toi, tu peux utiliser le <b>même Wi-Fi</b> que le PC. En dehors, utilise l’accès Internet du launcher (ou <a href="https://tailscale.com/download" target="_blank" rel="noopener">Tailscale</a>).`,

    apkK3: `L’application a <b>le même design</b> que le launcher : lancer ou arrêter le jeu, gérer les instances, les mods et les mondes, lire le journal, les actualités, les serveurs et les statistiques.`,

    apkK4: `<b>Jouer depuis ton téléphone</b> : l’onglet Écran affiche la fenêtre de Minecraft (seulement elle) avec joystick, regard tactile et boutons d’action. L’image s’adapte à ta connexion.`,

    apkK5: `<b>Sans Wi-Fi</b> : active « Accès depuis Internet » dans les Paramètres du launcher, puis utilise le lien de connexion Internet : ça marche en 4G/5G.`,

    apkK6: `<b>Mises à jour automatiques</b> : l’application vérifie toute seule s’il existe une nouvelle version (publiée en même temps que celle du launcher) et te propose de l’installer.`,

    apkK7: `Le lien de connexion contient ton jeton : ne le partage pas. Tu peux en générer un nouveau à tout moment dans les Paramètres du launcher.`,

    apkNoneT: `Bientôt disponible`,

    apkNoneP: `L’application Android arrive avec la prochaine version de Solvarix.`,

    apkAllVer: `Voir toutes les versions`,

    apkCardT: `Solvarix pour Android`,

    apkVer: `Version {v} · {mb} Mo · publiée le {d}`,

    apkDl: `Télécharger l’APK`,

    ldrPageTitle: `Solvarix Loader (BETA) – SolvarixLauncher`,

    ldrH1: `Solvarix Loader (BETA)`,

    ldrLead: `Le loader Solvarix charge tes mods comme Fabric et embarque SolvarixSync, qui relie Minecraft au launcher (écrans de skins et de musique…). Il est en BETA : des bugs sont possibles.`,

    ldrEasyH: `Avec le launcher Solvarix (le plus simple)`,

    ldrE1: `Installe <a href="/#telecharger">SolvarixLauncher</a>.`,

    ldrE2: `Crée une instance, choisis ta version de Minecraft et le type <b>Solvarix (BETA)</b>.`,

    ldrE3: `Clique sur JOUER : le launcher installe et met à jour le loader tout seul.`,

    ldrManH: `À la main, comme Fabric`,

    ldrM1: `Installe <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> pour ta version de Minecraft.`,

    ldrM2: `Télécharge ci-dessus le fichier <code>solvarix-loader</code> de <b>la même version de Minecraft</b>.`,

    ldrM3: `Copie-le dans le dossier <code>mods</code> de ton installation Minecraft (<code>.minecraft/mods</code>).`,

    ldrM4: `Lance Minecraft avec le profil Fabric : le loader Solvarix se charge avec tes autres mods.`,

    ldrNoneP: `Le loader Solvarix sera proposé ici dès sa publication. En attendant, le launcher l’installe pour toi.`,

    ldrNoneBtn: `Télécharger le launcher`,

    ldrMeta: `Version {v} · publiée le {d}. Choisis ta version de Minecraft :`,

    navHow: `Démarrer`,

    badge: `Launcher Minecraft Java · gratuit`,

    ctaFeat: `Découvrir les fonctions`,

    stSys: `systèmes`,

    stFree: `gratuit`,

    stAds: `pub, zéro pisteur`,

    stUpd: `mises à jour`,

    statDl: `téléchargements`,

    eyTrust: `Confiance`,

    eyDl: `Téléchargement`,

    featLead: `Tout ce qu’il faut pour jouer, moddé ou en vanilla, sans jongler entre plusieurs outils.`,

    st1h: `Télécharge`,

    st2h: `Crée ton instance`,

    st3h: `Joue`,

    osMine: `Ton système`,

    extras: `<a href="/apk">Application Android (APK)</a> · <a href="/loader">Loader Solvarix (BETA)</a> : pilote le launcher depuis ton téléphone, ou installe le loader sans le launcher.`,
    ldDesc: "Launcher Minecraft Java gratuit : mods, shaders, packs de ressources, instances, serveur modé, boost FPS et mise à jour automatique.",
    ldLang: "fr-FR",
    trTitle: "Ici, tu es chez toi", trLead: "Un launcher propre et sans surprise. Voilà ce que tu peux vérifier toi-même.",
    tr1t: "Gratuit, sans compte", tr1p: "Tu télécharges et tu joues. Aucun compte Solvarix à créer.",
    tr2t: "Pas de pub, pas de pisteur", tr2p: "Ce site n’affiche aucune publicité et n’embarque aucun outil de suivi.",
    tr3t: "Connexion officielle", tr3p: "Dans le launcher, ton compte passe par Microsoft. Ton mot de passe n’y est jamais saisi.",
    tr4t: "Notifications : ton choix", tr4p: "Tu n’en reçois que si tu les actives, et tu peux les couper quand tu veux.",
    tr5t: "Historique public", tr5p: "Chaque version est listée avec ses nouveautés sur la page Versions.",
    tr6t: "Un avertissement à l’installation ?", tr6p: "Windows ou macOS peut en afficher un. La FAQ explique quoi faire, pas à pas.",
    dmEy: "Démarrage", dmH: "Prêt en 3 étapes", dmS1: "Télécharge", dmD1: "Choisis ton système ci-dessus. L'installateur fait le reste.", dmS2: "Crée une instance", dmD2: "Choisis la version de Minecraft et ajoute tes mods.", dmS3: "Joue", dmD3: "Un clic sur JOUER : le launcher met tout à jour tout seul.", navFeatures: "Fonctions", navFaq: "FAQ", navVersions: "Versions", navDownload: "Télécharger", navHome: "Accueil",
    h1: "Un launcher Minecraft pour tes mods et ton serveur",
    sub: "Mods, instances, serveur modé et mise à jour automatique. Pour Windows, Linux et macOS.",
    searching: "Recherche de la version la plus récente…",
    mobnote: "Le launcher s’installe sur ordinateur : ouvre cette page depuis ton PC ou ton Mac.",
    featTitle: "Ce que le launcher sait faire",
    f1t: "Mods, packs et shaders", f1p: "Installe mods, resource packs, shaders et skins sans quitter le launcher.",
    f2t: "Instances sur mesure", f2p: "Version, loader, mémoire (RAM), arguments JVM et sauvegarde des mondes pour chaque instance.",
    f3t: "Serveur modé", f3p: "Rejoins ton serveur modé : le launcher met le jeu à jour avant de le lancer.",
    f4t: "Mise à jour automatique", f4p: "Le launcher se met à jour tout seul au démarrage, et te prévient quand une version sort.",
    f5t: "Boost FPS", f5p: "Réglages de performances et profils JVM pour un jeu plus fluide.",
    f6t: "Thèmes de couleur", f6p: "Choisis ta couleur d’accent : le fond et l’interface s’adaptent.",
    howTitle: "Pour commencer",
    s1p: "Choisis ta version pour Windows, Linux ou macOS : c’est gratuit.",
    s2p: "Crée une instance, choisis la version et le loader, ajoute mods, shaders et packs.",
    s3p: "Un clic sur Jouer : le launcher prépare tout et rejoint ton serveur modé si tu veux.",
    dlTitle: "Télécharger SolvarixLauncher", dlLead: "Gratuit, sur Windows, Linux et macOS.", ldrTitle: "Loader Solvarix seul", ldrLead: "Pour jouer avec un autre launcher : le loader (SolvarixSync inclus), un fichier par version de Minecraft. Le launcher ci-dessus l’installe et le met à jour tout seul.",
    nAll: `<a href="/versions">Toutes les versions</a> : télécharge une ancienne version, avec les nouveautés de chacune.`,
    nWin: `<b>Windows 10/11</b> : l’installateur place SolvarixLauncher dans ton menu Démarrer et crée automatiquement un raccourci sur le bureau. Si SmartScreen s’affiche, clique sur « Informations complémentaires » puis « Exécuter quand même ».`,
    nMac: `<b>macOS</b> : au premier lancement, clic droit sur l’application puis « Ouvrir ».`,
    nLinux: `<b>Linux</b> : deux fichiers pour les PC 64 bits : l’archive <code>x86_64</code> au format <code>.tar.gz</code> (rends le binaire exécutable avec <code>chmod +x</code> puis lance-le) ou le paquet <code>amd64</code> au format <code>.deb</code> pour Debian / Ubuntu (<code>sudo apt install ./fichier.deb</code>).`,
    faqTitle: "Questions fréquentes", faqLead: "Tout ce qu’il faut savoir avant de télécharger.",
    faq1q: "SolvarixLauncher est-il gratuit ?",
    faq1a: "Oui, SolvarixLauncher est gratuit et disponible pour Windows, Linux et macOS.",
    faq2q: "Comment installer des mods, des shaders ou des packs de ressources ?",
    faq2a: "Crée une instance, choisis la version de Minecraft et le loader, puis ajoute mods, shaders et packs de ressources sans quitter le launcher.",
    faq3q: "Comment SolvarixLauncher se met-il à jour ?",
    faq3a: "Le launcher se met à jour tout seul au démarrage. Le site peut aussi t’envoyer une notification dès qu’une nouvelle version sort, même quand il est fermé.",
    faq4q: "Comment être prévenu d’une nouvelle version ?",
    faq4a: "Active les notifications juste en dessous : tu reçois une alerte sur ton appareil à chaque nouvelle version, sans garder le site ouvert.",
    faq5q: "Windows ou macOS bloque l’installation, que faire ?",
    faq5a: "Sous Windows, si SmartScreen s’affiche, clique sur « Informations complémentaires » puis « Exécuter quand même ». Sous macOS, fais un clic droit sur l’application puis « Ouvrir ».",
    alTitle: "Être prévenu des nouvelles versions",
    alText: `Active les notifications : tu reçois une alerte sur ton appareil dès qu’une version sort, <b>même quand le site est fermé</b>.`,
    btnNotifOff: "Activer les notifications", btnNotifOn: "Notifications activées", alTest: "Envoyer un test",
    whatsNew: "Nouveautés",
    dlFor: "Télécharger pour {os}", dlSee: "Voir les téléchargements", dlBtn: "Télécharger",
    setup: "Installateur (.exe)", soon: "Bientôt disponible",
    published: "Publiée le {date}", dlCount: "{n} téléchargements",
    readFail: "Impossible de lire la version pour l’instant.",
    mb: "Mo", kb: "Ko",
    nIos: "Sur iPhone et iPad : touche Partager puis « Sur l’écran d’accueil », ouvre l’app SolvarixLauncher depuis l’écran d’accueil, puis reviens ici pour activer les alertes.",
    nNoPush: "Ton navigateur ne gère pas les notifications push.",
    nDenied: "Les notifications sont bloquées pour ce site : autorise-les dans les réglages du navigateur (icône à gauche de l’adresse), puis recharge la page.",
    nLocal: "Activé tant que le site est ouvert. Pour être prévenu aussi site fermé, ton navigateur doit autoriser le push (Brave : réglages > Confidentialité > « Utiliser les services Google pour la messagerie push »), puis réactive.",
    nOn: "C’est activé : tu seras prévenu à chaque nouvelle version, même site fermé.",
    tOff: "Notifications désactivées", tOn: "Notifications activées",
    tOnLocal: "Notifications activées (site ouvert)", tRefused: "Notifications refusées par le navigateur",
    nTitle: "SolvarixLauncher {tag} est disponible", nBody: "Touche pour télécharger la nouvelle version.",
    nTest: "Test réussi : tu seras prévenu à chaque nouvelle version.",
    vTitle: "Toutes les versions – SolvarixLauncher",
    vDesc: "Télécharge toutes les versions de SolvarixLauncher (Windows, Linux, macOS) avec les nouveautés de chacune.",
    vH1: "Toutes les versions", vLatest: "Dernière version",
    vLead: "Télécharge la dernière version ou une plus ancienne, avec les nouveautés de chacune. Les versions « beta » sont les anciennes versions de test.",
    vLoading: "Chargement…", vNone: "Aucune version disponible pour le moment.",
    vFail: "Impossible de charger les versions. Réessaie dans un instant.",
    vVersion: "Version {label}", beta: "Beta",
    vNoFiles: "Aucun fichier à télécharger pour cette version.", vNoNotes: "Pas de notes pour cette version.", vBy: "par {name}",
    lblSetup: "Windows (installateur)", lblPortable: "Windows (portable)",
    notesFr: "",
  },

  en: {
    title: "SolvarixLauncher – Free Minecraft Java launcher with mods and shaders",
    desc: "SolvarixLauncher, the free Minecraft Java launcher for Windows, Linux and macOS: mods, shaders, resource packs, modded server, FPS boost and automatic updates.",
    keywords: "SolvarixLauncher, Minecraft launcher, Minecraft Java, free Minecraft launcher, Minecraft mods, Minecraft shaders, modded server, Minecraft instances, Windows, Linux, macOS",
    ogTitle: "SolvarixLauncher – Free Minecraft Java launcher",
    ogDesc: "Mods, shaders, instances, modded server and automatic updates. For Windows, Linux and macOS.",
    ogLocale: "en_US",
    logoAlt: "SolvarixLauncher logo",

    navMenu: `Menu`,

    verLabel: `Latest version`,

    verReady: `Ready to play`,

    stRel: `releases published`,

    wfEye: `The Solvarix workflow`,

    wfTitle: `Everything your worlds need.`,

    wfLead: `Built for players who want the power of a modded setup without the maintenance chore.`,

    wf1t: `Every setup, one launcher`,

    wf1p: `Create separate instances with the Minecraft version, loader, memory and JVM arguments you want.`,

    wf2t: `Your modded server in one click`,

    wf2p: `The launcher updates the game and mods before connecting you: no more version mismatch.`,

    wf3t: `Control the game from your phone`,

    wf3p: `The Android app launches Minecraft on your PC and shows the game screen, with a joystick and action buttons.`,

    wf4t: `Always up to date`,

    wf4p: `The launcher updates itself, and the site sends you a notification as soon as a version is out.`,

    mkPlay: `Play`,

    newsEye: `News`,

    newsTitle: `Latest releases`,

    ctaFTitle: `Ready when you are.`,

    ctaFLead: `A simple, free, feature-rich Minecraft launcher.`,

    colExplore: `Explore`,

    colRes: `Resources`,

    disclaim: `Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.`,

    apkPageTitle: `Android app – SolvarixLauncher`,

    apkH1: `Android app`,

    apkLead: `Control Solvarix from your phone: launch Minecraft on your PC, install mods, check the game status… The app works remotely as long as Solvarix is open on your PC.`,

    latestSearch: `Looking for the latest version…`,

    apkInstH: `Install the app`,

    apkI1: `<b>Download the APK</b> with the button above, directly on your phone.`,

    apkI2: `<b>Open the downloaded file.</b> Android asks you to allow installation from your browser: accept (this is normal for an app that is not on the Play Store).`,

    apkI3: `<b>Open Solvarix</b> on your phone: the connection screen appears.`,

    apkI4: `<b>On your PC</b>, in Solvarix: Settings > <i>Remote control (MCP)</i> > turn on MCP and “Allow local network devices”. Copy the <i>connection link</i> and paste it into the app.`,

    apkKnowH: `Good to know`,

    apkK1: `Your PC must be on, with <b>Solvarix open</b>.`,

    apkK2: `At home, you can use the <b>same Wi-Fi</b> as the PC. Away from home, use the launcher’s Internet access (or <a href="https://tailscale.com/download" target="_blank" rel="noopener">Tailscale</a>).`,

    apkK3: `The app has <b>the same design</b> as the launcher: start or stop the game, manage instances, mods and worlds, read the log, news, servers and statistics.`,

    apkK4: `<b>Play from your phone</b>: the Screen tab shows the Minecraft window (only that) with a joystick, touch look and action buttons. The image adapts to your connection.`,

    apkK5: `<b>Without Wi-Fi</b>: turn on “Access from the Internet” in the launcher Settings, then use the Internet connection link: it works on 4G/5G.`,

    apkK6: `<b>Automatic updates</b>: the app checks by itself for a new version (published together with the launcher’s) and offers to install it.`,

    apkK7: `The connection link contains your token: do not share it. You can generate a new one at any time in the launcher Settings.`,

    apkNoneT: `Coming soon`,

    apkNoneP: `The Android app is coming with the next Solvarix version.`,

    apkAllVer: `See all versions`,

    apkCardT: `Solvarix for Android`,

    apkVer: `Version {v} · {mb} MB · published on {d}`,

    apkDl: `Download the APK`,

    ldrPageTitle: `Solvarix Loader (BETA) – SolvarixLauncher`,

    ldrH1: `Solvarix Loader (BETA)`,

    ldrLead: `The Solvarix loader loads your mods like Fabric and ships with SolvarixSync, which links Minecraft to the launcher (skins and music screens…). It is in BETA: bugs are possible.`,

    ldrEasyH: `With the Solvarix launcher (easiest)`,

    ldrE1: `Install <a href="/#telecharger">SolvarixLauncher</a>.`,

    ldrE2: `Create an instance, choose your Minecraft version and the <b>Solvarix (BETA)</b> type.`,

    ldrE3: `Click PLAY: the launcher installs and updates the loader by itself.`,

    ldrManH: `Manually, like Fabric`,

    ldrM1: `Install <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> for your Minecraft version.`,

    ldrM2: `Download the <code>solvarix-loader</code> file above for <b>the same Minecraft version</b>.`,

    ldrM3: `Copy it into the <code>mods</code> folder of your Minecraft installation (<code>.minecraft/mods</code>).`,

    ldrM4: `Start Minecraft with the Fabric profile: the Solvarix loader loads together with your other mods.`,

    ldrNoneP: `The Solvarix loader will be offered here as soon as it is published. Meanwhile, the launcher installs it for you.`,

    ldrNoneBtn: `Download the launcher`,

    ldrMeta: `Version {v} · published on {d}. Choose your Minecraft version:`,

    navHow: `Get started`,

    badge: `Minecraft Java launcher · free`,

    ctaFeat: `Discover the features`,

    stSys: `systems`,

    stFree: `free`,

    stAds: `no ads, no trackers`,

    stUpd: `updates`,

    statDl: `downloads`,

    eyTrust: `Trust`,

    eyDl: `Download`,

    featLead: `Everything you need to play, modded or vanilla, without juggling several tools.`,

    st1h: `Download`,

    st2h: `Create your instance`,

    st3h: `Play`,

    osMine: `Your system`,

    extras: `<a href="/apk">Android app (APK)</a> · <a href="/loader">Solvarix Loader (BETA)</a>: control the launcher from your phone, or install the loader without the launcher.`,
    ldDesc: "Free Minecraft Java launcher: mods, shaders, resource packs, instances, modded server, FPS boost and automatic updates.",
    ldLang: "en",
    trTitle: "You’re at home here", trLead: "A clean launcher with no surprises. Here is what you can check for yourself.",
    tr1t: "Free, no account", tr1p: "Download and play. There is no Solvarix account to create.",
    tr2t: "No ads, no trackers", tr2p: "This site shows no ads and embeds no tracking tools.",
    tr3t: "Official sign-in", tr3p: "In the launcher, your account goes through Microsoft. Your password is never typed into it.",
    tr4t: "Notifications: your call", tr4p: "You only get them if you turn them on, and you can switch them off any time.",
    tr5t: "Public history", tr5p: "Every version is listed with its changes on the Versions page.",
    tr6t: "A warning when installing?", tr6p: "Windows or macOS may show one. The FAQ walks you through what to do.",
    dmEy: "Getting started", dmH: "Ready in 3 steps", dmS1: "Download", dmD1: "Pick your system above. The installer does the rest.", dmS2: "Create an instance", dmD2: "Choose your Minecraft version and add your mods.", dmS3: "Play", dmD3: "One click on PLAY: the launcher keeps everything up to date automatically.", navFeatures: "Features", navFaq: "FAQ", navVersions: "Versions", navDownload: "Download", navHome: "Home",
    h1: "A Minecraft launcher for your mods and your server",
    sub: "Mods, instances, modded server and automatic updates. For Windows, Linux and macOS.",
    searching: "Looking for the latest version…",
    mobnote: "The launcher installs on a computer: open this page from your PC or Mac.",
    featTitle: "What the launcher does",
    f1t: "Mods, packs and shaders", f1p: "Install mods, resource packs, shaders and skins without leaving the launcher.",
    f2t: "Custom instances", f2p: "Version, loader, memory (RAM), JVM arguments and world backups for each instance.",
    f3t: "Modded server", f3p: "Join your modded server: the launcher updates the game before starting it.",
    f4t: "Automatic updates", f4p: "The launcher updates itself on startup and lets you know when a new version is out.",
    f5t: "FPS boost", f5p: "Performance settings and JVM profiles for a smoother game.",
    f6t: "Color themes", f6p: "Pick your accent color: the background and interface adapt to it.",
    howTitle: "Getting started",
    s1p: "Pick your version for Windows, Linux or macOS: it’s free.",
    s2p: "Create an instance, choose the version and loader, add mods, shaders and packs.",
    s3p: "One click on Play: the launcher prepares everything and joins your modded server if you want.",
    dlTitle: "Download SolvarixLauncher", dlLead: "Free, on Windows, Linux and macOS.", ldrTitle: "Solvarix Loader only", ldrLead: "To play with another launcher: the loader (SolvarixSync included), one file per Minecraft version. The launcher above installs and updates it by itself.",
    nAll: `<a href="/versions">All versions</a>: download an older version, with the release notes for each.`,
    nWin: `<b>Windows 10/11</b>: the installer adds SolvarixLauncher to your Start menu and creates a desktop shortcut. If SmartScreen appears, click “More info” then “Run anyway”.`,
    nMac: `<b>macOS</b>: on first launch, right-click the app then choose “Open”.`,
    nLinux: `<b>Linux</b>: two files for 64-bit PCs: the <code>x86_64</code> archive in <code>.tar.gz</code> format (make the binary executable with <code>chmod +x</code>, then run it) or the <code>amd64</code> package in <code>.deb</code> format for Debian / Ubuntu (<code>sudo apt install ./file.deb</code>).`,
    faqTitle: "Frequently asked questions", faqLead: "Everything you need to know before downloading.",
    faq1q: "Is SolvarixLauncher free?",
    faq1a: "Yes, SolvarixLauncher is free and available for Windows, Linux and macOS.",
    faq2q: "How do I install mods, shaders or resource packs?",
    faq2a: "Create an instance, choose the Minecraft version and the loader, then add mods, shaders and resource packs without leaving the launcher.",
    faq3q: "How does SolvarixLauncher update?",
    faq3a: "The launcher updates itself on startup. The site can also send you a notification as soon as a new version is out, even when it’s closed.",
    faq4q: "How do I get notified about a new version?",
    faq4a: "Turn on notifications just below: you get an alert on your device for every new version, without keeping the site open.",
    faq5q: "Windows or macOS blocks the installation, what should I do?",
    faq5a: "On Windows, if SmartScreen appears, click “More info” then “Run anyway”. On macOS, right-click the app then choose “Open”.",
    alTitle: "Get notified about new versions",
    alText: `Turn on notifications: you get an alert on your device as soon as a version is out, <b>even when the site is closed</b>.`,
    btnNotifOff: "Enable notifications", btnNotifOn: "Notifications enabled", alTest: "Send a test",
    whatsNew: "What’s new",
    dlFor: "Download for {os}", dlSee: "See downloads", dlBtn: "Download",
    setup: "Installer (.exe)", soon: "Coming soon",
    published: "Released on {date}", dlCount: "{n} downloads",
    readFail: "Couldn’t read the version for now.",
    mb: "MB", kb: "KB",
    nIos: "On iPhone and iPad: tap Share, then “Add to Home Screen”, open the SolvarixLauncher app from your home screen, then come back here to turn on alerts.",
    nNoPush: "Your browser doesn’t support push notifications.",
    nDenied: "Notifications are blocked for this site: allow them in your browser settings (icon left of the address bar), then reload the page.",
    nLocal: "Enabled while the site is open. To be notified when it’s closed too, your browser must allow push (Brave: Settings > Privacy > “Use Google services for push messaging”), then enable again.",
    nOn: "It’s on: you’ll be notified of every new version, even when the site is closed.",
    tOff: "Notifications turned off", tOn: "Notifications enabled",
    tOnLocal: "Notifications enabled (site open)", tRefused: "Notifications refused by the browser",
    nTitle: "SolvarixLauncher {tag} is available", nBody: "Tap to download the new version.",
    nTest: "Test successful: you’ll be notified of every new version.",
    vTitle: "All versions – SolvarixLauncher",
    vDesc: "Download every version of SolvarixLauncher (Windows, Linux, macOS) with the release notes for each.",
    vH1: "All versions", vLatest: "Latest version",
    vLead: "Download the latest version or an older one, with the release notes for each. “Beta” versions are the old test versions.",
    vLoading: "Loading…", vNone: "No version available at the moment.",
    vFail: "Couldn’t load the versions. Try again in a moment.",
    vVersion: "Version {label}", beta: "Beta",
    vNoFiles: "No file to download for this version.", vNoNotes: "No notes for this version.", vBy: "by {name}",
    lblSetup: "Windows (installer)", lblPortable: "Windows (portable)",
    notesFr: "Release notes are written in French.",
  },

  es: {
    title: "SolvarixLauncher – Launcher de Minecraft Java gratis con mods y shaders",
    desc: "SolvarixLauncher, el launcher de Minecraft Java gratis para Windows, Linux y macOS: mods, shaders, paquetes de recursos, servidor con mods, mejora de FPS y actualización automática.",
    keywords: "SolvarixLauncher, launcher de Minecraft, Minecraft Java, launcher de Minecraft gratis, mods de Minecraft, shaders de Minecraft, servidor con mods, instancias de Minecraft, Windows, Linux, macOS",
    ogTitle: "SolvarixLauncher – Launcher de Minecraft Java gratis",
    ogDesc: "Mods, shaders, instancias, servidor con mods y actualización automática. Para Windows, Linux y macOS.",
    ogLocale: "es_ES",
    logoAlt: "Logo de SolvarixLauncher",

    navMenu: `Menú`,

    verLabel: `Última versión`,

    verReady: `Listo para jugar`,

    stRel: `versiones publicadas`,

    wfEye: `El flujo de Solvarix`,

    wfTitle: `Todo lo que tus mundos necesitan.`,

    wfLead: `Pensado para jugadores que quieren la potencia de un setup con mods sin el trabajo de mantenimiento.`,

    wf1t: `Cada configuración, un solo launcher`,

    wf1p: `Crea instancias separadas con la versión de Minecraft, el loader, la memoria y los argumentos JVM que quieras.`,

    wf2t: `Tu servidor con mods en un clic`,

    wf2p: `El launcher actualiza el juego y los mods antes de conectarte: se acabaron las versiones que no coinciden.`,

    wf3t: `Controla el juego desde tu teléfono`,

    wf3p: `La aplicación Android inicia Minecraft en tu PC y muestra la pantalla del juego, con joystick y botones de acción.`,

    wf4t: `Siempre al día`,

    wf4p: `El launcher se actualiza solo y el sitio te envía una notificación en cuanto sale una versión.`,

    mkPlay: `Jugar`,

    newsEye: `Novedades`,

    newsTitle: `Últimas versiones`,

    ctaFTitle: `Listo cuando tú lo estés.`,

    ctaFLead: `Un launcher de Minecraft sencillo, gratuito y lleno de funciones.`,

    colExplore: `Explorar`,

    colRes: `Recursos`,

    disclaim: `No es un producto oficial de Minecraft. No está aprobado por Mojang ni por Microsoft.`,

    apkPageTitle: `Aplicación Android – SolvarixLauncher`,

    apkH1: `Aplicación Android`,

    apkLead: `Controla Solvarix desde tu teléfono: inicia Minecraft en tu PC, instala mods, consulta el estado del juego… La aplicación funciona a distancia mientras Solvarix esté abierto en tu PC.`,

    latestSearch: `Buscando la última versión…`,

    apkInstH: `Instalar la aplicación`,

    apkI1: `<b>Descarga el APK</b> con el botón de arriba, directamente en tu teléfono.`,

    apkI2: `<b>Abre el archivo descargado.</b> Android te pide permitir la instalación desde tu navegador: acepta (es normal en una aplicación que no está en Play Store).`,

    apkI3: `<b>Abre Solvarix</b> en el teléfono: aparece la pantalla de conexión.`,

    apkI4: `<b>En tu PC</b>, en Solvarix: Ajustes > <i>Control remoto (MCP)</i> > activa el MCP y «Permitir dispositivos de la red local». Copia el <i>enlace de conexión</i> y pégalo en la aplicación.`,

    apkKnowH: `Lo que debes saber`,

    apkK1: `El PC debe estar encendido, con <b>Solvarix abierto</b>.`,

    apkK2: `En casa puedes usar la <b>misma red Wi-Fi</b> que el PC. Fuera, usa el acceso por Internet del launcher (o <a href="https://tailscale.com/download" target="_blank" rel="noopener">Tailscale</a>).`,

    apkK3: `La aplicación tiene <b>el mismo diseño</b> que el launcher: iniciar o detener el juego, gestionar instancias, mods y mundos, leer el registro, las noticias, los servidores y las estadísticas.`,

    apkK4: `<b>Jugar desde el teléfono</b>: la pestaña Pantalla muestra la ventana de Minecraft (solo ella) con joystick, cámara táctil y botones de acción. La imagen se adapta a tu conexión.`,

    apkK5: `<b>Sin Wi-Fi</b>: activa «Acceso desde Internet» en los Ajustes del launcher y usa el enlace de conexión por Internet: funciona con 4G/5G.`,

    apkK6: `<b>Actualizaciones automáticas</b>: la aplicación comprueba sola si hay una versión nueva (publicada a la vez que la del launcher) y te propone instalarla.`,

    apkK7: `El enlace de conexión contiene tu token: no lo compartas. Puedes generar uno nuevo en cualquier momento en los Ajustes del launcher.`,

    apkNoneT: `Próximamente`,

    apkNoneP: `La aplicación Android llegará con la próxima versión de Solvarix.`,

    apkAllVer: `Ver todas las versiones`,

    apkCardT: `Solvarix para Android`,

    apkVer: `Versión {v} · {mb} MB · publicada el {d}`,

    apkDl: `Descargar el APK`,

    ldrPageTitle: `Solvarix Loader (BETA) – SolvarixLauncher`,

    ldrH1: `Solvarix Loader (BETA)`,

    ldrLead: `El loader de Solvarix carga tus mods como Fabric e incluye SolvarixSync, que conecta Minecraft con el launcher (pantallas de skins y de música…). Está en BETA: puede haber errores.`,

    ldrEasyH: `Con el launcher de Solvarix (lo más sencillo)`,

    ldrE1: `Instala <a href="/#telecharger">SolvarixLauncher</a>.`,

    ldrE2: `Crea una instancia, elige tu versión de Minecraft y el tipo <b>Solvarix (BETA)</b>.`,

    ldrE3: `Haz clic en JUGAR: el launcher instala y actualiza el loader solo.`,

    ldrManH: `A mano, como Fabric`,

    ldrM1: `Instala <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> para tu versión de Minecraft.`,

    ldrM2: `Descarga arriba el archivo <code>solvarix-loader</code> de <b>la misma versión de Minecraft</b>.`,

    ldrM3: `Cópialo en la carpeta <code>mods</code> de tu instalación de Minecraft (<code>.minecraft/mods</code>).`,

    ldrM4: `Inicia Minecraft con el perfil de Fabric: el loader de Solvarix se carga junto con tus otros mods.`,

    ldrNoneP: `El loader de Solvarix se ofrecerá aquí en cuanto se publique. Mientras tanto, el launcher lo instala por ti.`,

    ldrNoneBtn: `Descargar el launcher`,

    ldrMeta: `Versión {v} · publicada el {d}. Elige tu versión de Minecraft:`,

    navHow: `Empezar`,

    badge: `Launcher de Minecraft Java · gratis`,

    ctaFeat: `Descubrir las funciones`,

    stSys: `sistemas`,

    stFree: `gratis`,

    stAds: `sin anuncios ni rastreadores`,

    stUpd: `actualizaciones`,

    statDl: `descargas`,

    eyTrust: `Confianza`,

    eyDl: `Descarga`,

    featLead: `Todo lo que necesitas para jugar, con mods o en vanilla, sin cambiar de herramienta.`,

    st1h: `Descarga`,

    st2h: `Crea tu instancia`,

    st3h: `Juega`,

    osMine: `Tu sistema`,

    extras: `<a href="/apk">Aplicación Android (APK)</a> · <a href="/loader">Loader Solvarix (BETA)</a>: controla el launcher desde tu teléfono o instala el loader sin el launcher.`,
    ldDesc: "Launcher de Minecraft Java gratis: mods, shaders, paquetes de recursos, instancias, servidor con mods, mejora de FPS y actualización automática.",
    ldLang: "es",
    trTitle: "Aquí estás en casa", trLead: "Un launcher limpio y sin sorpresas. Esto es lo que puedes comprobar tú mismo.",
    tr1t: "Gratis y sin cuenta", tr1p: "Descargas y juegas. No hay que crear ninguna cuenta de Solvarix.",
    tr2t: "Sin anuncios ni rastreadores", tr2p: "Este sitio no muestra publicidad ni incluye herramientas de seguimiento.",
    tr3t: "Inicio de sesión oficial", tr3p: "En el launcher, tu cuenta pasa por Microsoft. Tu contraseña nunca se escribe en él.",
    tr4t: "Notificaciones: tú decides", tr4p: "Solo las recibes si las activas, y puedes desactivarlas cuando quieras.",
    tr5t: "Historial público", tr5p: "Cada versión aparece con sus novedades en la página Versiones.",
    tr6t: "¿Un aviso al instalar?", tr6p: "Windows o macOS pueden mostrar uno. La FAQ te explica qué hacer, paso a paso.",
    dmEy: "Inicio", dmH: "Listo en 3 pasos", dmS1: "Descarga", dmD1: "Elige tu sistema arriba. El instalador hace el resto.", dmS2: "Crea una instancia", dmD2: "Elige la versión de Minecraft y añade tus mods.", dmS3: "Juega", dmD3: "Un clic en JUGAR: el launcher se actualiza solo.", navFeatures: "Funciones", navFaq: "FAQ", navVersions: "Versiones", navDownload: "Descargar", navHome: "Inicio",
    h1: "Un launcher de Minecraft para tus mods y tu servidor",
    sub: "Mods, instancias, servidor con mods y actualización automática. Para Windows, Linux y macOS.",
    searching: "Buscando la versión más reciente…",
    mobnote: "El launcher se instala en un ordenador: abre esta página desde tu PC o tu Mac.",
    featTitle: "Qué hace el launcher",
    f1t: "Mods, paquetes y shaders", f1p: "Instala mods, paquetes de recursos, shaders y skins sin salir del launcher.",
    f2t: "Instancias a tu medida", f2p: "Versión, loader, memoria (RAM), argumentos de la JVM y copia de seguridad de los mundos para cada instancia.",
    f3t: "Servidor con mods", f3p: "Únete a tu servidor con mods: el launcher actualiza el juego antes de iniciarlo.",
    f4t: "Actualización automática", f4p: "El launcher se actualiza solo al arrancar y te avisa cuando sale una versión nueva.",
    f5t: "Mejora de FPS", f5p: "Ajustes de rendimiento y perfiles de la JVM para un juego más fluido.",
    f6t: "Temas de color", f6p: "Elige tu color de acento: el fondo y la interfaz se adaptan.",
    howTitle: "Para empezar",
    s1p: "Elige tu versión para Windows, Linux o macOS: es gratis.",
    s2p: "Crea una instancia, elige la versión y el loader, y añade mods, shaders y paquetes.",
    s3p: "Un clic en Jugar: el launcher lo prepara todo y entra en tu servidor con mods si quieres.",
    dlTitle: "Descargar SolvarixLauncher", dlLead: "Gratis, en Windows, Linux y macOS.", ldrTitle: "Solo el loader de Solvarix", ldrLead: "Para jugar con otro launcher: el loader (con SolvarixSync), un archivo por versión de Minecraft. El launcher de arriba lo instala y lo actualiza solo.",
    nAll: `<a href="/versions">Todas las versiones</a>: descarga una versión anterior, con las novedades de cada una.`,
    nWin: `<b>Windows 10/11</b>: el instalador coloca SolvarixLauncher en tu menú Inicio y crea un acceso directo en el escritorio. Si aparece SmartScreen, haz clic en «Más información» y después en «Ejecutar de todas formas».`,
    nMac: `<b>macOS</b>: la primera vez, haz clic derecho en la aplicación y elige «Abrir».`,
    nLinux: `<b>Linux</b>: dos archivos para PC de 64 bits: el archivo <code>x86_64</code> en formato <code>.tar.gz</code> (haz el binario ejecutable con <code>chmod +x</code> y ejecútalo) o el paquete <code>amd64</code> en formato <code>.deb</code> para Debian / Ubuntu (<code>sudo apt install ./archivo.deb</code>).`,
    faqTitle: "Preguntas frecuentes", faqLead: "Todo lo que conviene saber antes de descargar.",
    faq1q: "¿SolvarixLauncher es gratis?",
    faq1a: "Sí, SolvarixLauncher es gratis y está disponible para Windows, Linux y macOS.",
    faq2q: "¿Cómo instalo mods, shaders o paquetes de recursos?",
    faq2a: "Crea una instancia, elige la versión de Minecraft y el loader, y añade mods, shaders y paquetes de recursos sin salir del launcher.",
    faq3q: "¿Cómo se actualiza SolvarixLauncher?",
    faq3a: "El launcher se actualiza solo al arrancar. El sitio también puede enviarte una notificación en cuanto sale una versión nueva, incluso con el sitio cerrado.",
    faq4q: "¿Cómo me avisan de una versión nueva?",
    faq4a: "Activa las notificaciones justo debajo: recibirás un aviso en tu dispositivo con cada versión nueva, sin tener el sitio abierto.",
    faq5q: "Windows o macOS bloquea la instalación, ¿qué hago?",
    faq5a: "En Windows, si aparece SmartScreen, haz clic en «Más información» y después en «Ejecutar de todas formas». En macOS, haz clic derecho en la aplicación y elige «Abrir».",
    alTitle: "Entérate de las versiones nuevas",
    alText: `Activa las notificaciones: recibirás un aviso en tu dispositivo en cuanto salga una versión, <b>incluso con el sitio cerrado</b>.`,
    btnNotifOff: "Activar notificaciones", btnNotifOn: "Notificaciones activadas", alTest: "Enviar una prueba",
    whatsNew: "Novedades",
    dlFor: "Descargar para {os}", dlSee: "Ver las descargas", dlBtn: "Descargar",
    setup: "Instalador (.exe)", soon: "Próximamente",
    published: "Publicada el {date}", dlCount: "{n} descargas",
    readFail: "No se pudo leer la versión por ahora.",
    mb: "MB", kb: "KB",
    nIos: "En iPhone y iPad: toca Compartir y después «Añadir a pantalla de inicio», abre la app SolvarixLauncher desde la pantalla de inicio y vuelve aquí para activar los avisos.",
    nNoPush: "Tu navegador no admite las notificaciones push.",
    nDenied: "Las notificaciones están bloqueadas para este sitio: permítelas en los ajustes del navegador (icono a la izquierda de la dirección) y recarga la página.",
    nLocal: "Activadas mientras el sitio esté abierto. Para recibir avisos también con el sitio cerrado, tu navegador debe permitir el push (Brave: Ajustes > Privacidad > «Usar los servicios de Google para mensajería push»); después vuelve a activarlas.",
    nOn: "Activadas: te avisaremos con cada versión nueva, incluso con el sitio cerrado.",
    tOff: "Notificaciones desactivadas", tOn: "Notificaciones activadas",
    tOnLocal: "Notificaciones activadas (sitio abierto)", tRefused: "El navegador ha rechazado las notificaciones",
    nTitle: "SolvarixLauncher {tag} ya está disponible", nBody: "Toca para descargar la nueva versión.",
    nTest: "Prueba correcta: te avisaremos con cada versión nueva.",
    vTitle: "Todas las versiones – SolvarixLauncher",
    vDesc: "Descarga todas las versiones de SolvarixLauncher (Windows, Linux, macOS) con las novedades de cada una.",
    vH1: "Todas las versiones", vLatest: "Última versión",
    vLead: "Descarga la última versión o una anterior, con las novedades de cada una. Las versiones «beta» son las antiguas versiones de prueba.",
    vLoading: "Cargando…", vNone: "No hay ninguna versión disponible por el momento.",
    vFail: "No se pudieron cargar las versiones. Inténtalo de nuevo en un momento.",
    vVersion: "Versión {label}", beta: "Beta",
    vNoFiles: "No hay archivos para descargar de esta versión.", vNoNotes: "Sin notas para esta versión.", vBy: "por {name}",
    lblSetup: "Windows (instalador)", lblPortable: "Windows (portable)",
    notesFr: "Las notas de versión están escritas en francés.",
  },

  de: {
    title: "SolvarixLauncher – Kostenloser Minecraft-Java-Launcher mit Mods und Shadern",
    desc: "SolvarixLauncher, der kostenlose Minecraft-Java-Launcher für Windows, Linux und macOS: Mods, Shader, Ressourcenpakete, Mod-Server, FPS-Boost und automatische Updates.",
    keywords: "SolvarixLauncher, Minecraft Launcher, Minecraft Java, kostenloser Minecraft Launcher, Minecraft Mods, Minecraft Shader, Mod-Server, Minecraft Instanzen, Windows, Linux, macOS",
    ogTitle: "SolvarixLauncher – Kostenloser Minecraft-Java-Launcher",
    ogDesc: "Mods, Shader, Instanzen, Mod-Server und automatische Updates. Für Windows, Linux und macOS.",
    ogLocale: "de_DE",
    logoAlt: "SolvarixLauncher-Logo",

    navMenu: `Menü`,

    verLabel: `Neueste Version`,

    verReady: `Spielbereit`,

    stRel: `veröffentlichte Versionen`,

    wfEye: `Der Solvarix-Workflow`,

    wfTitle: `Alles, was deine Welten brauchen.`,

    wfLead: `Gemacht für Spieler, die die Power eines Mod-Setups ohne den Wartungsaufwand wollen.`,

    wf1t: `Jede Konfiguration, ein Launcher`,

    wf1p: `Erstelle getrennte Instanzen mit Minecraft-Version, Loader, Speicher und JVM-Argumenten deiner Wahl.`,

    wf2t: `Dein Mod-Server mit einem Klick`,

    wf2p: `Der Launcher aktualisiert Spiel und Mods, bevor er dich verbindet: nie wieder falsche Versionen.`,

    wf3t: `Steuere das Spiel vom Handy aus`,

    wf3p: `Die Android-App startet Minecraft auf deinem PC und zeigt den Spielbildschirm mit Joystick und Aktionstasten.`,

    wf4t: `Immer aktuell`,

    wf4p: `Der Launcher aktualisiert sich selbst, und die Website benachrichtigt dich, sobald eine Version erscheint.`,

    mkPlay: `Spielen`,

    newsEye: `Neuigkeiten`,

    newsTitle: `Neueste Versionen`,

    ctaFTitle: `Bereit, wenn du es bist.`,

    ctaFLead: `Ein einfacher, kostenloser und funktionsreicher Minecraft-Launcher.`,

    colExplore: `Entdecken`,

    colRes: `Ressourcen`,

    disclaim: `Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt.`,

    apkPageTitle: `Android-App – SolvarixLauncher`,

    apkH1: `Android-App`,

    apkLead: `Steuere Solvarix von deinem Handy aus: starte Minecraft auf deinem PC, installiere Mods, sieh den Spielstatus nach… Die App funktioniert aus der Ferne, solange Solvarix auf deinem PC geöffnet ist.`,

    latestSearch: `Suche nach der neuesten Version…`,

    apkInstH: `App installieren`,

    apkI1: `<b>Lade die APK herunter</b> mit der Schaltfläche oben, direkt auf dein Handy.`,

    apkI2: `<b>Öffne die heruntergeladene Datei.</b> Android fragt, ob die Installation aus deinem Browser erlaubt werden soll: bestätige (das ist bei Apps normal, die nicht im Play Store sind).`,

    apkI3: `<b>Öffne Solvarix</b> auf dem Handy: der Verbindungsbildschirm erscheint.`,

    apkI4: `<b>Auf deinem PC</b>, in Solvarix: Einstellungen > <i>Fernsteuerung (MCP)</i> > aktiviere MCP und „Geräte im lokalen Netzwerk zulassen“. Kopiere den <i>Verbindungslink</i> und füge ihn in die App ein.`,

    apkKnowH: `Gut zu wissen`,

    apkK1: `Der PC muss eingeschaltet sein, mit <b>geöffnetem Solvarix</b>.`,

    apkK2: `Zu Hause kannst du dasselbe <b>WLAN</b> wie der PC nutzen. Unterwegs nutzt du den Internetzugang des Launchers (oder <a href="https://tailscale.com/download" target="_blank" rel="noopener">Tailscale</a>).`,

    apkK3: `Die App hat <b>dasselbe Design</b> wie der Launcher: Spiel starten oder beenden, Instanzen, Mods und Welten verwalten, Protokoll, Neuigkeiten, Server und Statistiken ansehen.`,

    apkK4: `<b>Vom Handy aus spielen</b>: Der Tab Bildschirm zeigt das Minecraft-Fenster (nur dieses) mit Joystick, Touch-Blicksteuerung und Aktionstasten. Das Bild passt sich deiner Verbindung an.`,

    apkK5: `<b>Ohne WLAN</b>: Aktiviere „Zugriff über das Internet“ in den Launcher-Einstellungen und nutze dann den Internet-Verbindungslink: funktioniert mit 4G/5G.`,

    apkK6: `<b>Automatische Updates</b>: Die App prüft selbstständig, ob es eine neue Version gibt (zusammen mit der des Launchers veröffentlicht), und bietet die Installation an.`,

    apkK7: `Der Verbindungslink enthält deinen Token: teile ihn nicht. Du kannst jederzeit in den Launcher-Einstellungen einen neuen erzeugen.`,

    apkNoneT: `Bald verfügbar`,

    apkNoneP: `Die Android-App kommt mit der nächsten Solvarix-Version.`,

    apkAllVer: `Alle Versionen ansehen`,

    apkCardT: `Solvarix für Android`,

    apkVer: `Version {v} · {mb} MB · veröffentlicht am {d}`,

    apkDl: `APK herunterladen`,

    ldrPageTitle: `Solvarix Loader (BETA) – SolvarixLauncher`,

    ldrH1: `Solvarix Loader (BETA)`,

    ldrLead: `Der Solvarix-Loader lädt deine Mods wie Fabric und bringt SolvarixSync mit, das Minecraft mit dem Launcher verbindet (Skin- und Musikbildschirme…). Er ist in der BETA: Fehler sind möglich.`,

    ldrEasyH: `Mit dem Solvarix-Launcher (am einfachsten)`,

    ldrE1: `Installiere <a href="/#telecharger">SolvarixLauncher</a>.`,

    ldrE2: `Erstelle eine Instanz, wähle deine Minecraft-Version und den Typ <b>Solvarix (BETA)</b>.`,

    ldrE3: `Klicke auf SPIELEN: Der Launcher installiert und aktualisiert den Loader von selbst.`,

    ldrManH: `Von Hand, wie bei Fabric`,

    ldrM1: `Installiere den <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> für deine Minecraft-Version.`,

    ldrM2: `Lade oben die Datei <code>solvarix-loader</code> für <b>dieselbe Minecraft-Version</b> herunter.`,

    ldrM3: `Kopiere sie in den Ordner <code>mods</code> deiner Minecraft-Installation (<code>.minecraft/mods</code>).`,

    ldrM4: `Starte Minecraft mit dem Fabric-Profil: Der Solvarix-Loader wird zusammen mit deinen anderen Mods geladen.`,

    ldrNoneP: `Der Solvarix-Loader wird hier angeboten, sobald er veröffentlicht ist. Bis dahin installiert ihn der Launcher für dich.`,

    ldrNoneBtn: `Launcher herunterladen`,

    ldrMeta: `Version {v} · veröffentlicht am {d}. Wähle deine Minecraft-Version:`,

    navHow: `Loslegen`,

    badge: `Minecraft-Java-Launcher · kostenlos`,

    ctaFeat: `Funktionen entdecken`,

    stSys: `Systeme`,

    stFree: `kostenlos`,

    stAds: `keine Werbung, kein Tracking`,

    stUpd: `Updates`,

    statDl: `Downloads`,

    eyTrust: `Vertrauen`,

    eyDl: `Download`,

    featLead: `Alles, was du zum Spielen brauchst, mit Mods oder Vanilla, ohne zwischen mehreren Tools zu wechseln.`,

    st1h: `Herunterladen`,

    st2h: `Erstelle deine Instanz`,

    st3h: `Spielen`,

    osMine: `Dein System`,

    extras: `<a href="/apk">Android-App (APK)</a> · <a href="/loader">Solvarix Loader (BETA)</a>: steuere den Launcher vom Handy aus oder installiere den Loader ohne Launcher.`,
    ldDesc: "Kostenloser Minecraft-Java-Launcher: Mods, Shader, Ressourcenpakete, Instanzen, Mod-Server, FPS-Boost und automatische Updates.",
    ldLang: "de",
    trTitle: "Hier bist du zu Hause", trLead: "Ein sauberer Launcher ohne Überraschungen. Das kannst du selbst überprüfen.",
    tr1t: "Kostenlos, ohne Konto", tr1p: "Herunterladen und spielen. Ein Solvarix-Konto musst du nicht anlegen.",
    tr2t: "Keine Werbung, keine Tracker", tr2p: "Diese Seite zeigt keine Werbung und bindet keine Tracking-Tools ein.",
    tr3t: "Offizielle Anmeldung", tr3p: "Im Launcher läuft dein Konto über Microsoft. Dein Passwort wird dort nie eingegeben.",
    tr4t: "Benachrichtigungen: deine Wahl", tr4p: "Du bekommst sie nur, wenn du sie aktivierst, und kannst sie jederzeit ausschalten.",
    tr5t: "Öffentlicher Verlauf", tr5p: "Jede Version steht mit ihren Neuerungen auf der Seite “Versionen”.",
    tr6t: "Eine Warnung bei der Installation?", tr6p: "Windows oder macOS zeigen manchmal eine an. Die FAQ erklärt Schritt für Schritt, was zu tun ist.",
    dmEy: "Start", dmH: "In 3 Schritten startklar", dmS1: "Herunterladen", dmD1: "Wähle oben dein System. Der Installer erledigt den Rest.", dmS2: "Instanz erstellen", dmD2: "Wähle deine Minecraft-Version und füge deine Mods hinzu.", dmS3: "Spielen", dmD3: "Ein Klick auf SPIELEN: der Launcher aktualisiert alles automatisch.", navFeatures: "Funktionen", navFaq: "FAQ", navVersions: "Versionen", navDownload: "Herunterladen", navHome: "Startseite",
    h1: "Ein Minecraft-Launcher für deine Mods und deinen Server",
    sub: "Mods, Instanzen, Mod-Server und automatische Updates. Für Windows, Linux und macOS.",
    searching: "Suche nach der neuesten Version…",
    mobnote: "Der Launcher wird auf einem Computer installiert: Öffne diese Seite auf deinem PC oder Mac.",
    featTitle: "Was der Launcher kann",
    f1t: "Mods, Pakete und Shader", f1p: "Installiere Mods, Ressourcenpakete, Shader und Skins, ohne den Launcher zu verlassen.",
    f2t: "Individuelle Instanzen", f2p: "Version, Loader, Arbeitsspeicher (RAM), JVM-Argumente und Weltsicherung für jede Instanz.",
    f3t: "Mod-Server", f3p: "Tritt deinem Mod-Server bei: Der Launcher aktualisiert das Spiel vor dem Start.",
    f4t: "Automatische Updates", f4p: "Der Launcher aktualisiert sich beim Start selbst und sagt dir Bescheid, wenn eine neue Version erscheint.",
    f5t: "FPS-Boost", f5p: "Leistungseinstellungen und JVM-Profile für ein flüssigeres Spiel.",
    f6t: "Farbthemen", f6p: "Wähle deine Akzentfarbe: Hintergrund und Oberfläche passen sich an.",
    howTitle: "Erste Schritte",
    s1p: "Wähle deine Version für Windows, Linux oder macOS, sie ist kostenlos.",
    s2p: "Erstelle eine Instanz, wähle Version und Loader und füge Mods, Shader und Pakete hinzu.",
    s3p: "Ein Klick auf Spielen: Der Launcher bereitet alles vor und tritt auf Wunsch deinem Mod-Server bei.",
    dlTitle: "SolvarixLauncher herunterladen", dlLead: "Kostenlos, für Windows, Linux und macOS.", ldrTitle: "Nur der Solvarix-Loader", ldrLead: "Zum Spielen mit einem anderen Launcher: der Loader (mit SolvarixSync), eine Datei pro Minecraft-Version. Der Launcher oben installiert und aktualisiert ihn selbst.",
    nAll: `<a href="/versions">Alle Versionen</a>: Lade eine ältere Version herunter, samt den Neuerungen jeder Version.`,
    nWin: `<b>Windows 10/11</b>: Das Installationsprogramm legt SolvarixLauncher in dein Startmenü und erstellt automatisch eine Desktop-Verknüpfung. Wenn SmartScreen erscheint, klicke auf “Weitere Informationen” und dann auf “Trotzdem ausführen”.`,
    nMac: `<b>macOS</b>: Beim ersten Start mit Rechtsklick auf die App und “Öffnen” wählen.`,
    nLinux: `<b>Linux</b>: zwei Dateien für 64-Bit-PCs: das Archiv <code>x86_64</code> im Format <code>.tar.gz</code> (Binärdatei mit <code>chmod +x</code> ausführbar machen und starten) oder das Paket <code>amd64</code> im Format <code>.deb</code> für Debian / Ubuntu (<code>sudo apt install ./datei.deb</code>).`,
    faqTitle: "Häufige Fragen", faqLead: "Alles, was du vor dem Download wissen solltest.",
    faq1q: "Ist SolvarixLauncher kostenlos?",
    faq1a: "Ja, SolvarixLauncher ist kostenlos und für Windows, Linux und macOS verfügbar.",
    faq2q: "Wie installiere ich Mods, Shader oder Ressourcenpakete?",
    faq2a: "Erstelle eine Instanz, wähle die Minecraft-Version und den Loader und füge dann Mods, Shader und Ressourcenpakete hinzu, ohne den Launcher zu verlassen.",
    faq3q: "Wie aktualisiert sich SolvarixLauncher?",
    faq3a: "Der Launcher aktualisiert sich beim Start selbst. Die Website kann dir auch eine Benachrichtigung schicken, sobald eine neue Version erscheint, selbst wenn sie geschlossen ist.",
    faq4q: "Wie erfahre ich von einer neuen Version?",
    faq4a: "Aktiviere unten die Benachrichtigungen: Du erhältst bei jeder neuen Version eine Meldung auf deinem Gerät, ohne die Website offen zu lassen.",
    faq5q: "Windows oder macOS blockiert die Installation, was tun?",
    faq5a: "Unter Windows klickst du bei SmartScreen auf “Weitere Informationen” und dann auf “Trotzdem ausführen”. Unter macOS machst du einen Rechtsklick auf die App und wählst “Öffnen”.",
    alTitle: "Über neue Versionen informiert werden",
    alText: `Aktiviere die Benachrichtigungen: Du bekommst eine Meldung auf deinem Gerät, sobald eine Version erscheint, <b>auch wenn die Website geschlossen ist</b>.`,
    btnNotifOff: "Benachrichtigungen aktivieren", btnNotifOn: "Benachrichtigungen aktiviert", alTest: "Test senden",
    whatsNew: "Neuerungen",
    dlFor: "Für {os} herunterladen", dlSee: "Downloads ansehen", dlBtn: "Herunterladen",
    setup: "Installer (.exe)", soon: "Demnächst verfügbar",
    published: "Veröffentlicht am {date}", dlCount: "{n} Downloads",
    readFail: "Die Version konnte vorerst nicht gelesen werden.",
    mb: "MB", kb: "KB",
    nIos: "Auf iPhone und iPad: Tippe auf Teilen und dann auf “Zum Home-Bildschirm”, öffne die App SolvarixLauncher vom Home-Bildschirm und kehre dann hierher zurück, um die Benachrichtigungen zu aktivieren.",
    nNoPush: "Dein Browser unterstützt keine Push-Benachrichtigungen.",
    nDenied: "Benachrichtigungen sind für diese Website blockiert: Erlaube sie in den Browsereinstellungen (Symbol links neben der Adresse) und lade die Seite neu.",
    nLocal: "Aktiv, solange die Website geöffnet ist. Damit du auch bei geschlossener Website benachrichtigt wirst, muss dein Browser Push erlauben (Brave: Einstellungen > Datenschutz > “Google-Dienste für Push-Nachrichten verwenden”); aktiviere sie danach erneut.",
    nOn: "Aktiviert: Du wirst bei jeder neuen Version benachrichtigt, auch bei geschlossener Website.",
    tOff: "Benachrichtigungen deaktiviert", tOn: "Benachrichtigungen aktiviert",
    tOnLocal: "Benachrichtigungen aktiviert (Website geöffnet)", tRefused: "Benachrichtigungen vom Browser abgelehnt",
    nTitle: "SolvarixLauncher {tag} ist verfügbar", nBody: "Tippe, um die neue Version herunterzuladen.",
    nTest: "Test erfolgreich: Du wirst bei jeder neuen Version benachrichtigt.",
    vTitle: "Alle Versionen – SolvarixLauncher",
    vDesc: "Lade alle Versionen von SolvarixLauncher (Windows, Linux, macOS) herunter, samt den Neuerungen jeder Version.",
    vH1: "Alle Versionen", vLatest: "Neueste Version",
    vLead: "Lade die neueste oder eine ältere Version herunter, samt den Neuerungen jeder Version. “Beta”-Versionen sind die alten Testversionen.",
    vLoading: "Wird geladen…", vNone: "Im Moment ist keine Version verfügbar.",
    vFail: "Die Versionen konnten nicht geladen werden. Versuche es gleich noch einmal.",
    vVersion: "Version {label}", beta: "Beta",
    vNoFiles: "Für diese Version gibt es keine Dateien zum Herunterladen.", vNoNotes: "Keine Hinweise zu dieser Version.", vBy: "von {name}",
    lblSetup: "Windows (Installer)", lblPortable: "Windows (portabel)",
    notesFr: "Die Versionshinweise sind auf Französisch verfasst.",
  },

  pt: {
    title: "SolvarixLauncher – Launcher gratuito de Minecraft Java com mods e shaders",
    desc: "SolvarixLauncher, o launcher gratuito de Minecraft Java para Windows, Linux e macOS: mods, shaders, pacotes de recursos, servidor com mods, boost de FPS e atualização automática.",
    keywords: "SolvarixLauncher, launcher de Minecraft, Minecraft Java, launcher de Minecraft gratuito, mods de Minecraft, shaders de Minecraft, servidor com mods, instâncias de Minecraft, Windows, Linux, macOS",
    ogTitle: "SolvarixLauncher – Launcher gratuito de Minecraft Java",
    ogDesc: "Mods, shaders, instâncias, servidor com mods e atualização automática. Para Windows, Linux e macOS.",
    ogLocale: "pt_BR",
    logoAlt: "Logo do SolvarixLauncher",

    navMenu: `Menu`,

    verLabel: `Última versão`,

    verReady: `Pronto a jogar`,

    stRel: `versões publicadas`,

    wfEye: `O fluxo do Solvarix`,

    wfTitle: `Tudo o que os teus mundos precisam.`,

    wfLead: `Pensado para jogadores que querem a potência de um setup com mods sem o trabalho de manutenção.`,

    wf1t: `Cada configuração, um só launcher`,

    wf1p: `Cria instâncias separadas com a versão do Minecraft, o loader, a memória e os argumentos JVM que quiseres.`,

    wf2t: `O teu servidor com mods num clique`,

    wf2p: `O launcher atualiza o jogo e os mods antes de te ligar: acabaram-se as versões que não coincidem.`,

    wf3t: `Controla o jogo a partir do telemóvel`,

    wf3p: `A aplicação Android inicia o Minecraft no teu PC e mostra o ecrã do jogo, com joystick e botões de ação.`,

    wf4t: `Sempre atualizado`,

    wf4p: `O launcher atualiza-se sozinho e o site envia-te uma notificação assim que sai uma versão.`,

    mkPlay: `Jogar`,

    newsEye: `Novidades`,

    newsTitle: `Últimas versões`,

    ctaFTitle: `Pronto quando estiveres.`,

    ctaFLead: `Um launcher de Minecraft simples, grátis e cheio de funcionalidades.`,

    colExplore: `Explorar`,

    colRes: `Recursos`,

    disclaim: `Não é um produto oficial do Minecraft. Não aprovado pela Mojang nem pela Microsoft.`,

    apkPageTitle: `Aplicação Android – SolvarixLauncher`,

    apkH1: `Aplicação Android`,

    apkLead: `Controla o Solvarix a partir do telemóvel: inicia o Minecraft no teu PC, instala mods, vê o estado do jogo… A aplicação funciona à distância enquanto o Solvarix estiver aberto no teu PC.`,

    latestSearch: `A procurar a versão mais recente…`,

    apkInstH: `Instalar a aplicação`,

    apkI1: `<b>Descarrega o APK</b> com o botão acima, diretamente no telemóvel.`,

    apkI2: `<b>Abre o ficheiro descarregado.</b> O Android pede para autorizar a instalação a partir do browser: aceita (é normal numa aplicação que não está na Play Store).`,

    apkI3: `<b>Abre o Solvarix</b> no telemóvel: aparece o ecrã de ligação.`,

    apkI4: `<b>No teu PC</b>, no Solvarix: Definições > <i>Controlo remoto (MCP)</i> > ativa o MCP e «Permitir dispositivos da rede local». Copia a <i>ligação de conexão</i> e cola-a na aplicação.`,

    apkKnowH: `O que deves saber`,

    apkK1: `O PC tem de estar ligado, com o <b>Solvarix aberto</b>.`,

    apkK2: `Em casa podes usar o <b>mesmo Wi-Fi</b> do PC. Fora de casa, usa o acesso pela Internet do launcher (ou <a href="https://tailscale.com/download" target="_blank" rel="noopener">Tailscale</a>).`,

    apkK3: `A aplicação tem <b>o mesmo design</b> do launcher: iniciar ou parar o jogo, gerir instâncias, mods e mundos, ler o registo, as novidades, os servidores e as estatísticas.`,

    apkK4: `<b>Jogar a partir do telemóvel</b>: o separador Ecrã mostra a janela do Minecraft (só ela) com joystick, olhar tátil e botões de ação. A imagem adapta-se à tua ligação.`,

    apkK5: `<b>Sem Wi-Fi</b>: ativa «Acesso pela Internet» nas Definições do launcher e usa a ligação de conexão pela Internet: funciona em 4G/5G.`,

    apkK6: `<b>Atualizações automáticas</b>: a aplicação verifica sozinha se existe uma versão nova (publicada ao mesmo tempo que a do launcher) e propõe instalá-la.`,

    apkK7: `A ligação de conexão contém o teu token: não a partilhes. Podes gerar uma nova a qualquer momento nas Definições do launcher.`,

    apkNoneT: `Brevemente disponível`,

    apkNoneP: `A aplicação Android chega com a próxima versão do Solvarix.`,

    apkAllVer: `Ver todas as versões`,

    apkCardT: `Solvarix para Android`,

    apkVer: `Versão {v} · {mb} MB · publicada em {d}`,

    apkDl: `Descarregar o APK`,

    ldrPageTitle: `Solvarix Loader (BETA) – SolvarixLauncher`,

    ldrH1: `Solvarix Loader (BETA)`,

    ldrLead: `O loader do Solvarix carrega os teus mods como o Fabric e inclui o SolvarixSync, que liga o Minecraft ao launcher (ecrãs de skins e de música…). Está em BETA: podem existir erros.`,

    ldrEasyH: `Com o launcher Solvarix (o mais simples)`,

    ldrE1: `Instala o <a href="/#telecharger">SolvarixLauncher</a>.`,

    ldrE2: `Cria uma instância, escolhe a tua versão do Minecraft e o tipo <b>Solvarix (BETA)</b>.`,

    ldrE3: `Clica em JOGAR: o launcher instala e atualiza o loader sozinho.`,

    ldrManH: `À mão, como o Fabric`,

    ldrM1: `Instala o <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> para a tua versão do Minecraft.`,

    ldrM2: `Descarrega acima o ficheiro <code>solvarix-loader</code> da <b>mesma versão do Minecraft</b>.`,

    ldrM3: `Copia-o para a pasta <code>mods</code> da tua instalação do Minecraft (<code>.minecraft/mods</code>).`,

    ldrM4: `Inicia o Minecraft com o perfil Fabric: o loader do Solvarix carrega-se com os teus outros mods.`,

    ldrNoneP: `O loader do Solvarix será disponibilizado aqui assim que for publicado. Entretanto, o launcher instala-o por ti.`,

    ldrNoneBtn: `Descarregar o launcher`,

    ldrMeta: `Versão {v} · publicada em {d}. Escolhe a tua versão do Minecraft:`,

    navHow: `Começar`,

    badge: `Launcher de Minecraft Java · grátis`,

    ctaFeat: `Descobrir os recursos`,

    stSys: `sistemas`,

    stFree: `grátis`,

    stAds: `sem anúncios nem rastreadores`,

    stUpd: `atualizações`,

    statDl: `downloads`,

    eyTrust: `Confiança`,

    eyDl: `Download`,

    featLead: `Tudo o que precisas para jogar, com mods ou vanilla, sem alternar entre várias ferramentas.`,

    st1h: `Descarrega`,

    st2h: `Cria a tua instância`,

    st3h: `Joga`,

    osMine: `O teu sistema`,

    extras: `<a href="/apk">Aplicação Android (APK)</a> · <a href="/loader">Loader Solvarix (BETA)</a>: controla o launcher a partir do telemóvel ou instala o loader sem o launcher.`,
    ldDesc: "Launcher gratuito de Minecraft Java: mods, shaders, pacotes de recursos, instâncias, servidor com mods, boost de FPS e atualização automática.",
    ldLang: "pt-BR",
    trTitle: "Aqui, você está em casa", trLead: "Um launcher limpo e sem surpresas. Veja o que você mesmo pode conferir.",
    tr1t: "Grátis e sem conta", tr1p: "Você baixa e joga. Não é preciso criar nenhuma conta Solvarix.",
    tr2t: "Sem anúncios nem rastreadores", tr2p: "Este site não exibe publicidade e não inclui ferramentas de rastreamento.",
    tr3t: "Login oficial", tr3p: "No launcher, sua conta passa pela Microsoft. Sua senha nunca é digitada nele.",
    tr4t: "Notificações: você decide", tr4p: "Você só as recebe se ativá-las e pode desativá-las quando quiser.",
    tr5t: "Histórico público", tr5p: "Cada versão aparece com as novidades na página Versões.",
    tr6t: "Um aviso na instalação?", tr6p: "O Windows ou o macOS podem exibir um. A FAQ explica o que fazer, passo a passo.",
    dmEy: "Início", dmH: "Pronto em 3 passos", dmS1: "Baixe", dmD1: "Escolha seu sistema acima. O instalador faz o resto.", dmS2: "Crie uma instância", dmD2: "Escolha a versão do Minecraft e adicione seus mods.", dmS3: "Jogue", dmD3: "Um clique em JOGAR: o launcher atualiza tudo sozinho.", navFeatures: "Recursos", navFaq: "FAQ", navVersions: "Versões", navDownload: "Baixar", navHome: "Início",
    h1: "Um launcher de Minecraft para os seus mods e o seu servidor",
    sub: "Mods, instâncias, servidor com mods e atualização automática. Para Windows, Linux e macOS.",
    searching: "Procurando a versão mais recente…",
    mobnote: "O launcher é instalado em um computador: abra esta página no seu PC ou Mac.",
    featTitle: "O que o launcher faz",
    f1t: "Mods, pacotes e shaders", f1p: "Instale mods, pacotes de recursos, shaders e skins sem sair do launcher.",
    f2t: "Instâncias sob medida", f2p: "Versão, loader, memória (RAM), argumentos da JVM e backup dos mundos para cada instância.",
    f3t: "Servidor com mods", f3p: "Entre no seu servidor com mods: o launcher atualiza o jogo antes de iniciá-lo.",
    f4t: "Atualização automática", f4p: "O launcher se atualiza sozinho ao iniciar e avisa quando uma nova versão sai.",
    f5t: "Boost de FPS", f5p: "Ajustes de desempenho e perfis da JVM para um jogo mais fluido.",
    f6t: "Temas de cor", f6p: "Escolha sua cor de destaque: o fundo e a interface se adaptam.",
    howTitle: "Para começar",
    s1p: "Escolha sua versão para Windows, Linux ou macOS: é grátis.",
    s2p: "Crie uma instância, escolha a versão e o loader e adicione mods, shaders e pacotes.",
    s3p: "Um clique em Jogar: o launcher prepara tudo e entra no seu servidor com mods, se você quiser.",
    dlTitle: "Baixar o SolvarixLauncher", dlLead: "Grátis, no Windows, Linux e macOS.", ldrTitle: "Só o loader da Solvarix", ldrLead: "Para jogar com outro launcher: o loader (com SolvarixSync), um arquivo por versão do Minecraft. O launcher acima instala e atualiza sozinho.",
    nAll: `<a href="/versions">Todas as versões</a>: baixe uma versão anterior, com as novidades de cada uma.`,
    nWin: `<b>Windows 10/11</b>: o instalador coloca o SolvarixLauncher no menu Iniciar e cria um atalho na área de trabalho. Se o SmartScreen aparecer, clique em “Mais informações” e depois em “Executar assim mesmo”.`,
    nMac: `<b>macOS</b>: na primeira abertura, clique com o botão direito no aplicativo e escolha “Abrir”.`,
    nLinux: `<b>Linux</b>: dois arquivos para PCs de 64 bits: o arquivo <code>x86_64</code> em formato <code>.tar.gz</code> (torne o binário executável com <code>chmod +x</code> e execute-o) ou o pacote <code>amd64</code> em formato <code>.deb</code> para Debian / Ubuntu (<code>sudo apt install ./arquivo.deb</code>).`,
    faqTitle: "Perguntas frequentes", faqLead: "Tudo o que você precisa saber antes de baixar.",
    faq1q: "O SolvarixLauncher é gratuito?",
    faq1a: "Sim, o SolvarixLauncher é gratuito e está disponível para Windows, Linux e macOS.",
    faq2q: "Como instalo mods, shaders ou pacotes de recursos?",
    faq2a: "Crie uma instância, escolha a versão do Minecraft e o loader e adicione mods, shaders e pacotes de recursos sem sair do launcher.",
    faq3q: "Como o SolvarixLauncher se atualiza?",
    faq3a: "O launcher se atualiza sozinho ao iniciar. O site também pode enviar uma notificação assim que uma nova versão sai, mesmo com ele fechado.",
    faq4q: "Como saber quando sai uma nova versão?",
    faq4a: "Ative as notificações logo abaixo: você recebe um alerta no seu dispositivo a cada nova versão, sem manter o site aberto.",
    faq5q: "O Windows ou o macOS bloqueia a instalação, o que fazer?",
    faq5a: "No Windows, se o SmartScreen aparecer, clique em “Mais informações” e depois em “Executar assim mesmo”. No macOS, clique com o botão direito no aplicativo e escolha “Abrir”.",
    alTitle: "Receba aviso das novas versões",
    alText: `Ative as notificações: você recebe um alerta no seu dispositivo assim que uma versão sai, <b>mesmo com o site fechado</b>.`,
    btnNotifOff: "Ativar notificações", btnNotifOn: "Notificações ativadas", alTest: "Enviar um teste",
    whatsNew: "Novidades",
    dlFor: "Baixar para {os}", dlSee: "Ver os downloads", dlBtn: "Baixar",
    setup: "Instalador (.exe)", soon: "Em breve",
    published: "Publicada em {date}", dlCount: "{n} downloads",
    readFail: "Não foi possível ler a versão por enquanto.",
    mb: "MB", kb: "KB",
    nIos: "No iPhone e no iPad: toque em Compartilhar e depois em “Adicionar à Tela de Início”, abra o app SolvarixLauncher pela tela de início e volte aqui para ativar os alertas.",
    nNoPush: "Seu navegador não oferece suporte a notificações push.",
    nDenied: "As notificações estão bloqueadas para este site: permita-as nas configurações do navegador (ícone à esquerda do endereço) e recarregue a página.",
    nLocal: "Ativadas enquanto o site estiver aberto. Para receber avisos também com o site fechado, seu navegador precisa permitir push (Brave: Configurações > Privacidade > “Usar serviços do Google para mensagens push”); depois ative novamente.",
    nOn: "Ativadas: você será avisado a cada nova versão, mesmo com o site fechado.",
    tOff: "Notificações desativadas", tOn: "Notificações ativadas",
    tOnLocal: "Notificações ativadas (site aberto)", tRefused: "Notificações recusadas pelo navegador",
    nTitle: "O SolvarixLauncher {tag} está disponível", nBody: "Toque para baixar a nova versão.",
    nTest: "Teste concluído: você será avisado a cada nova versão.",
    vTitle: "Todas as versões – SolvarixLauncher",
    vDesc: "Baixe todas as versões do SolvarixLauncher (Windows, Linux, macOS) com as novidades de cada uma.",
    vH1: "Todas as versões", vLatest: "Última versão",
    vLead: "Baixe a última versão ou uma mais antiga, com as novidades de cada uma. As versões “beta” são as antigas versões de teste.",
    vLoading: "Carregando…", vNone: "Nenhuma versão disponível no momento.",
    vFail: "Não foi possível carregar as versões. Tente novamente em instantes.",
    vVersion: "Versão {label}", beta: "Beta",
    vNoFiles: "Nenhum arquivo para baixar nesta versão.", vNoNotes: "Sem notas para esta versão.", vBy: "por {name}",
    lblSetup: "Windows (instalador)", lblPortable: "Windows (portátil)",
    notesFr: "As notas de versão são escritas em francês.",
  },
};

const i18n = (() => {
  const KEY = "solvarix_lang";
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const doc = document;
  let lang = "fr";
  let ldBase = null;

  function detect() {
    const asked = new URLSearchParams(location.search).get("lang");
    for (const c of [asked, get(KEY), ...(navigator.languages || [navigator.language])]) {
      const l = String(c || "").slice(0, 2).toLowerCase();
      if (TEXTS[l]) return l;
    }
    return "en";
  }

  function t(key, vars = {}) {
    const s = TEXTS[lang][key] ?? TEXTS.en[key] ?? TEXTS.fr[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
  }

  // données structurées : le HTML contient le français, on les réécrit pour les autres langues
  function structured() {
    const el = doc.getElementById("ld");
    if (!el) return;
    ldBase ??= JSON.parse(el.textContent);
    const g = JSON.parse(JSON.stringify(ldBase));
    if (lang !== "fr") {
      const [site, app, faq] = g["@graph"];
      site.inLanguage = app.inLanguage = t("ldLang");
      app.description = t("ldDesc");
      faq.mainEntity.forEach((q, i) => {
        q.name = t(`faq${i + 1}q`);
        q.acceptedAnswer.text = t(`faq${i + 1}a`);
      });
    }
    el.textContent = JSON.stringify(g);
  }

  function apply() {
    doc.documentElement.lang = lang;
    for (const e of doc.querySelectorAll("[data-i18n]")) e.textContent = t(e.dataset.i18n);
    for (const e of doc.querySelectorAll("[data-i18n-html]")) e.innerHTML = t(e.dataset.i18nHtml);
    for (const e of doc.querySelectorAll("[data-i18n-tail]")) e.lastChild.nodeValue = t(e.dataset.i18nTail);
    for (const e of doc.querySelectorAll("[data-i18n-attr]")) {
      for (const pair of e.dataset.i18nAttr.split(";")) {
        const [attr, key] = pair.split(":");
        e.setAttribute(attr, t(key));
      }
    }
    for (const sel of doc.querySelectorAll("select.lang")) sel.value = lang;
    structured();
    doc.dispatchEvent(new Event("i18n"));
  }

  function set(l) {
    if (!TEXTS[l] || l === lang) return;
    lang = l;
    put(KEY, l);
    // le service worker lit la langue dans ce cache pour traduire ses notifications
    if (window.caches) caches.open("solvarix").then((c) => c.put("lang", new Response(l))).catch(() => {});
    apply();
  }

  lang = detect();
  for (const sel of doc.querySelectorAll("select.lang")) {
    sel.innerHTML = Object.entries(LANGS).map(([k, n]) => `<option value="${k}">${n}</option>`).join("");
    sel.onchange = () => set(sel.value);
  }
  apply();

  return {
    t, set,
    lang: () => lang,
    date: (iso) => new Date(iso).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" }),
    num: (n) => Number(n).toLocaleString(lang),
  };
})();
