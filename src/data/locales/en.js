import { RELEASE, REPO_URL } from '../links.js';

export default {
  site: {
    name: 'FanControl',
    repoUrl: REPO_URL,
    skipLink: 'Skip to content',
  },

  meta: {
    title: 'FanControl — fan control for Apple Silicon Macs',
    description:
      'FanControl is a free macOS menu bar app that watches your Apple Silicon CPU temperature and spins up the fans when it gets hot.',
    ogLocale: 'en_US',
  },

  language: {
    label: 'Site language',
    names: { uk: 'Українська', ru: 'Русский', en: 'English' },
  },

  cookies: {
    label: 'Cookies',
    title: 'We use cookies',
    text: 'Only to remember your language. No analytics, no ads, no tracking.',
    accept: 'Accept',
    decline: 'Essential only',
  },

  header: {
    homeLabel: 'FanControl — back to top',
    navLabel: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    cta: { label: 'GitHub', href: REPO_URL, ariaLabel: 'FanControl source code on GitHub' },
    links: [
      { href: '#features', label: 'Features' },
      { href: '#interface', label: 'Interface' },
      { href: '#modes', label: 'Modes' },
      { href: '#requirements', label: 'Requirements' },
      { href: '#install', label: 'Install' },
      { href: '#faq', label: 'FAQ' },
    ],
  },

  hero: {
    kicker: 'macOS menu bar · Apple Silicon',
    title: 'FanControl',
    subtitle: 'A macOS menu bar app that spins up the fans when your CPU gets hot',
    commandLabel: 'Or build from source in one line',
    command: 'git clone https://github.com/ssaddist/FanControl.git && cd FanControl && ./build.sh --install',
    copyLabel: 'Copy the install command',
    primaryCta: { label: 'Download for Mac', href: RELEASE.dmgUrl },
    downloadNote: `Version ${RELEASE.version} · .dmg · 2 MB · Apple Silicon`,
    secondaryCta: { label: 'Source code on GitHub', href: REPO_URL },
    meta: ['Free', 'MIT', 'Swift', 'macOS 13+'],
    screenshot: {
      src: '/screens/cooling.webp',
      alt: 'FanControl window in the black-and-orange style: CPU at 84 °C, Auto mode, fans spun up to 5100 rpm',
    },
  },

  specs: {
    label: 'Key numbers',
    items: [
      { value: '50–95', unit: '°C', label: 'Trigger threshold' },
      { value: '5100', unit: 'rpm', label: 'Default Auto fan speed' },
      { value: '10', unit: 's', label: 'Temperature smoothing' },
      { value: '60', unit: 's', label: 'Minimum run time once on' },
    ],
  },

  modes: [
    {
      id: 'system',
      label: 'System',
      summary: 'macOS controls the fans',
      description:
        'Business as usual: the system decides how fast the fans spin. FanControl just shows the temperature and fan speed.',
      chartCaption: 'macOS keeps the fans slow and ramps them up reluctantly, so the CPU has time to heat up.',
    },
    {
      id: 'auto',
      label: 'Auto',
      summary: 'Kicks in above the threshold',
      description:
        'When the temperature crosses the threshold, the fans spin up to the set speed (5100 rpm by default). Once the CPU cools down by 5 °C, control goes back to macOS.',
      chartCaption:
        'Threshold crossed: the fans go to 5100 rpm and run for at least 60 seconds, until the CPU has cooled by 5 °C.',
    },
    {
      id: 'max',
      label: 'Max',
      summary: 'Always at full speed',
      description: 'The fans run at full speed all the time — for rendering, builds and long, heavy workloads.',
      chartCaption: 'Full speed without waiting for heat: the temperature barely rises, even under load.',
    },
  ],

  features: {
    index: '01',
    eyebrow: 'Features',
    title: 'A tiny window that knows everything about heat',
    lead: 'FanControl lives in the menu bar, shows what your CPU is up to, and steps in only when it really has to.',
    items: [
      {
        title: 'Live temperature',
        text: 'Averaged across all core sensors — the same way CleanMyMac does it — with a 3-minute chart. The history stays intact even while the window is closed.',
      },
      {
        title: 'Both fans’ speed',
        text: 'Each fan icon spins faster the faster the fan itself is running.',
      },
      {
        title: 'Three modes',
        text: 'System, Auto and Max — switch with a single click right from the menu bar.',
      },
      {
        title: 'Threshold and speed',
        text: 'A 50–95 °C trigger threshold and the Auto fan speed, set with two sliders.',
      },
      {
        title: 'No flapping',
        text: 'The temperature is smoothed over 10 seconds, and once the fans kick in they run for at least a minute.',
      },
      {
        title: 'Two looks',
        text: 'Classic purple and the new black-and-orange. Switch with the dots in the window corner — the app icon changes along with the style.',
      },
      {
        title: 'Easy on the battery',
        text: 'While the window is closed, the app reads the sensors every 15 seconds, and the service checks a cool CPU less often.',
      },
      {
        title: 'Runs in the background',
        text: 'The service starts with your Mac and keeps watching the temperature even when the app window is closed.',
      },
    ],
  },

  gallery: {
    index: '02',
    eyebrow: 'Interface',
    title: 'A new look. Everything on one screen.',
    lead: 'A black-and-orange style that matches this site: monospaced numbers, one accent colour, nothing extra. The classic purple style is still there — one dot over. The app interface is in Russian.',
    label: 'FanControl screenshots',
    shots: [
      {
        src: '/screens/auto.webp',
        title: 'Auto, idle',
        text: 'The CPU is cool, so macOS is in charge of the fans. The orange dot on the gauge is your threshold.',
        alt: 'FanControl window: 63 °C, Auto mode, 80 °C threshold, fans at 2300 rpm',
      },
      {
        src: '/screens/max.webp',
        title: 'Max',
        text: 'Both fans flat out. The gauge and status turn orange while cooling is on.',
        alt: 'FanControl window: 71 °C, Max mode, fans at 6500 rpm',
      },
      {
        src: '/screens/system.webp',
        title: 'System',
        text: 'Business as usual, with the temperature and fan speed in front of you. The sliders are disabled.',
        alt: 'FanControl window: 56 °C, System mode, fans stopped',
      },
    ],
  },

  modesSection: {
    index: '03',
    eyebrow: 'Modes',
    title: 'Three modes. One click.',
    lead: 'Choose who controls the fans. The chart shows how each mode behaves under load.',
    tabsLabel: 'FanControl modes',
    chart: {
      ariaLabel: (mode) => `Chart: CPU temperature and fan speed in ${mode} mode`,
      temp: 'Temperature',
      fans: 'Fans',
      threshold: '80 °C threshold',
      load: 'Load',
      timeStart: '0:00',
      timeEnd: '4:00',
    },
  },

  requirements: {
    index: '04',
    eyebrow: 'Requirements',
    title: 'Built for Apple Silicon',
    lead: 'FanControl writes directly to the SMC system controller, so it only works on M-series Macs that have fans.',
    rows: [
      { term: 'Chip', value: 'Apple Silicon — M-series', note: 'Tested on a MacBook Pro with M3 Pro', accent: true },
      { term: 'Computers', value: 'MacBook Pro, Mac mini, Mac Studio, iMac' },
      { term: 'Not supported', value: 'MacBook Air', note: 'it has no fans', negative: true },
      { term: '', value: 'Intel Macs', note: 'their fans work differently', negative: true },
      { term: 'System', value: 'macOS 13 Ventura or later' },
      { term: 'To build', value: 'Xcode or Command Line Tools' },
      { term: 'Permissions', value: 'Administrator password', note: 'once, for the background service' },
    ],
  },

  install: {
    index: '05',
    eyebrow: 'Install',
    title: 'Download it or build it yourself',
    lead: 'The ready-made build installs in a minute. Prefer building from source? That’s three steps.',
    download: {
      title: 'Ready-made build',
      text: 'Open the .dmg and drag FanControl into Applications. Then click the fan icon in the menu bar and «Включить управление» (Enable control).',
      href: RELEASE.dmgUrl,
      button: `Download FanControl ${RELEASE.version}`,
      note: '.dmg · 2 MB · macOS 13+ · Apple Silicon',
      releases: { label: 'All releases on GitHub', href: RELEASE.pageUrl },
    },
    sourceTitle: 'Or build from source',
    steps: [
      {
        title: 'Build tools',
        text: 'You need Xcode or the Command Line Tools. If you don’t have them yet, install them:',
        command: 'xcode-select --install',
        copyLabel: 'Copy the Command Line Tools install command',
      },
      {
        title: 'Build and install',
        text: 'The app builds, installs into Applications and launches — a fan icon appears in the menu bar.',
        terminalTitle: 'zsh',
        commands: ['git clone https://github.com/ssaddist/FanControl.git', 'cd FanControl', './build.sh --install'],
        copyLabel: 'Copy the build commands',
      },
      {
        title: 'Turn on fan control',
        text: 'Click the fan icon, then «Включить управление» (Enable control), and enter your administrator password. The fancontrold background service installs, and you’re done.',
      },
    ],
    gatekeeper: {
      title: 'macOS won’t open the app?',
      text: 'The app isn’t signed with an Apple developer certificate, so macOS warns you the first time you open the downloaded version. Right-click FanControl in Applications → Open. On macOS 15 and later: System Settings → Privacy & Security → Open Anyway. If you built the app yourself, there’s no warning.',
    },
  },

  copyButton: {
    idle: 'Copy',
    copied: 'Copied',
    failed: 'Error',
    announceCopied: 'Copied to clipboard',
    announceFailed: 'Couldn’t copy. Select the text manually.',
  },

  faq: {
    index: '06',
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Does FanControl work on a MacBook Air?',
        a: 'No. The MacBook Air has no fans — it’s passively cooled, so there’s nothing to control. MacBook Pro, Mac mini, Mac Studio and iMac with Apple Silicon are supported.',
      },
      {
        q: 'Why does macOS block the app?',
        a: 'The app isn’t signed with a paid Apple developer certificate. If you downloaded the .dmg, right-click FanControl → Open the first time (on macOS 15 and later: System Settings → Privacy & Security → Open Anyway). You only need to do this once. A copy you built yourself opens without asking.',
      },
      {
        q: 'Does the app work in the background?',
        a: 'Yes. When you click «Включить управление» (Enable control), the fancontrold service is installed. It starts with your Mac, checks the temperature every 2 seconds and controls the fans even when the app window is closed.',
      },
      {
        q: 'Why does it need an administrator password?',
        a: 'macOS doesn’t let regular apps change fan speed. The password is needed once, to install the background service with root privileges.',
      },
      {
        q: 'How do I undo everything?',
        a: 'Pick System mode, or click «Удалить» (Remove) at the bottom of the app window: the service is removed and the fans go straight back to macOS control.',
      },
      {
        q: 'Is it safe?',
        a: 'Apple doesn’t officially allow fan control: the app writes directly to the SMC, and a macOS update could break that. Use it at your own risk — System mode restores the default behaviour at any time.',
      },
    ],
  },

  finalCta: {
    title: 'Keep your Mac cool.',
    text: 'Free, open source and nothing extra — just the temperature, the fans and your threshold.',
    primary: { label: 'Download for Mac', href: RELEASE.dmgUrl },
    secondary: { label: 'Open on GitHub', href: REPO_URL },
  },

  footer: {
    navLabel: 'Project links',
    links: [
      { label: 'GitHub', href: REPO_URL },
      { label: 'MIT License', href: `${REPO_URL}/blob/main/LICENSE` },
      { label: 'Report an issue', href: `${REPO_URL}/issues` },
    ],
  },
};
