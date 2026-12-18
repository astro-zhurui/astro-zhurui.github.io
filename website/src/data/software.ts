export interface BilingualText {
  en: string;
  zh: string;
}

export interface SoftwareScreenshot {
  src: string;
  width: number;
  height: number;
  alt: BilingualText;
  caption: BilingualText;
}

export interface SoftwareHighlight {
  title: BilingualText;
  description: BilingualText;
}

export interface SoftwareInstallStep {
  title: BilingualText;
  note?: BilingualText;
  code: string;
}

export interface SoftwareSpec {
  label: BilingualText;
  value: string;
  href?: string;
}

export interface SoftwareItem {
  slug: string;
  name: BilingualText;
  shortTag: string;
  platform: BilingualText;
  version: string;
  license: string;
  icon: string;
  repo: string;
  download?: {
    url: string;
    label: BilingualText;
  };
  menuSummary: BilingualText;
  summary: BilingualText;
  screenshots?: SoftwareScreenshot[];
  highlights: SoftwareHighlight[];
  install?: SoftwareInstallStep[];
  specs: SoftwareSpec[];
  attribution?: BilingualText;
}

export interface PortalItem {
  slug: string;
  href: string;
  name: BilingualText;
  shortTag: string;
  badge: string;
  icon: string;
  menuSummary: BilingualText;
  summary: BilingualText;
}

export const portalItems: PortalItem[] = [
  {
    slug: 'fxtc',
    href: '/fxtc/',
    name: {
      en: 'FXTC Counterpart Query Portal',
      zh: 'FXTC 光学对应体查询门户',
    },
    shortTag: 'Web',
    badge: 'WEB PORTAL · NWAY',
    icon: '/software/fxtc/icon.png',
    menuSummary: {
      en: 'Optical counterparts for X-ray sources via NWAY',
      zh: '基于 NWAY 的 X 射线源光学对应体在线查询',
    },
    summary: {
      en: 'Online cross-identification portal for finding candidate optical counterparts to EP–FXT and other X-ray sources in LS11 and Gaia DR3 using NWAY with machine-learned priors.',
      zh: '基于 NWAY 与机器学习先验的在线交叉认证门户，用于在 LS11 与 Gaia DR3 中检索 EP–FXT 及其他 X 射线源的光学对应体候选体。',
    },
  },
];

export const softwareItems: SoftwareItem[] = [
  {
    slug: 'pulsarbar',
    name: { en: 'PulsarBar', zh: 'PulsarBar' },
    shortTag: 'macOS',
    platform: { en: 'macOS 14+ · Menu bar app', zh: 'macOS 14+ · 菜单栏应用' },
    version: 'v1.0.0',
    license: 'MIT',
    icon: '/software/pulsarbar/icon.png',
    repo: 'https://github.com/astro-zhurui/PulsarBar',
    download: {
      url: 'https://github.com/astro-zhurui/PulsarBar/releases/latest',
      label: { en: 'Download latest (arm64)', zh: '下载最新版 (arm64)' },
    },
    menuSummary: {
      en: 'AI agent quotas, local Mac & GPU server telemetry',
      zh: 'AI 编程助手额度、本机与远程 GPU 监控',
    },
    summary: {
      en: 'A lightweight, native macOS menu bar dashboard for AI coding agent quotas, unprivileged local Mac system telemetry, and optional remote Linux / GPU server monitoring.',
      zh: '轻量级原生 macOS 菜单栏看板，在单进程内整合 AI 编程助手额度监控、零子进程本机硬件遥测，以及可选的远程 Linux / NVIDIA GPU 服务器实时状态。',
    },
    screenshots: [
      {
        src: '/software/pulsarbar/usage.webp',
        width: 904,
        height: 1112,
        alt: {
          en: 'PulsarBar AI coding agent quota popover showing Antigravity, Codex, and Claude usage bars',
          zh: 'PulsarBar 用量看板界面，显示 Antigravity、Codex 和 Claude 的实时额度条',
        },
        caption: {
          en: 'AI coding agent quotas · Dual-bar compact mode',
          zh: 'AI 编程助手额度看板 · 双条紧凑模式',
        },
      },
      {
        src: '/software/pulsarbar/system.webp',
        width: 904,
        height: 1112,
        alt: {
          en: 'PulsarBar system popover showing local Mac CPU, memory, network and disk sparklines alongside a remote multi-GPU Linux server',
          zh: 'PulsarBar 系统监控界面，展示本机 CPU、内存、实时网速与磁盘读写折线图，以及远程多卡 GPU 服务器状态',
        },
        caption: {
          en: 'Local Mac telemetry & remote multi-GPU SSH monitoring',
          zh: '本机遥测与远程多卡 GPU 服务器实时监控',
        },
      },
    ],
    highlights: [
      {
        title: { en: 'Dual independent menu bar items', zh: '双独立菜单栏项' },
        description: {
          en: 'A single process renders AI coding agent quotas across 5 switchable layouts alongside fixed-width local CPU, memory, and live network throughput columns.',
          zh: '单进程同时呈现 AI 额度条（支持 5 种切换样式）与固定宽度的本机 CPU、内存和实时网速列，按住 Command 可独立拖动排列位置。',
        },
      },
      {
        title: { en: 'Native, unprivileged Mac telemetry', zh: '零子进程本机遥测' },
        description: {
          en: 'Reads CPU load, Activity Monitor-aligned memory pressure, physical NIC throughput, and IOKit block storage I/O directly via macOS APIs with 30-second live sparklines.',
          zh: '直接调用 macOS 内核接口读取 CPU 负载、与活动监视器一致的内存压力、物理网卡吞吐与磁盘 I/O，展开面板即切为 1 秒实时折线图。',
        },
      },
      {
        title: { en: 'Remote Linux & GPU servers', zh: '远程 Linux / GPU 监控' },
        description: {
          en: 'Optional htop-style segmented CPU, memory, and multi-GPU NVIDIA bars over passwordless SSH, streaming at 1 second while open and pausing immediately on close.',
          zh: '通过免密 SSH 展示类 htop 分段 CPU、显存与多卡 NVIDIA GPU 状态条，支持磁盘余量与个人进程数统计，打开面板实时流式刷新，关闭即停。',
        },
      },
    ],
    install: [
      {
        title: {
          en: 'Option 1: Download Prebuilt App (Apple Silicon, macOS 14+)',
          zh: '方式一：下载预编译版（Apple Silicon，macOS 14+）',
        },
        note: {
          en: 'Download PulsarBar-1.0.0-macos-arm64.zip from GitHub Releases, drag PulsarBar.app into /Applications, and clear the quarantine flag once before first launch:',
          zh: '从 GitHub Releases 下载 zip 包，解压并将 PulsarBar.app 拖入 /Applications。因未购买付费 Apple 公证，首次打开前请执行一次移除隔离属性命令：',
        },
        code: 'xattr -cr /Applications/PulsarBar.app',
      },
      {
        title: {
          en: 'Option 2: Build from Source (macOS 14+)',
          zh: '方式二：本地源码编译（macOS 14+）',
        },
        note: {
          en: 'Zero third-party Swift package dependencies, compiling in about 12 seconds with Apple Command Line Tools:',
          zh: '无第三方 Swift 包依赖，仅需 Apple Command Line Tools 即可在约 12 秒内完成编译与安装：',
        },
        code: './Scripts/fetch_engine.sh\n./Scripts/build_app.sh --relaunch',
      },
    ],
    specs: [
      {
        label: { en: 'Platform', zh: '运行环境' },
        value: 'macOS 14+ (Apple Silicon)',
      },
      {
        label: { en: 'Built with', zh: '实现技术' },
        value: 'Swift · AppKit · IOKit',
      },
      {
        label: { en: 'Latest release', zh: '当前版本' },
        value: 'v1.0.0',
        href: 'https://github.com/astro-zhurui/PulsarBar/releases/latest',
      },
      {
        label: { en: 'License', zh: '开源协议' },
        value: 'MIT License',
        href: 'https://github.com/astro-zhurui/PulsarBar/blob/main/LICENSE',
      },
      {
        label: { en: 'Repository', zh: '代码仓库' },
        value: 'astro-zhurui/PulsarBar',
        href: 'https://github.com/astro-zhurui/PulsarBar',
      },
    ],
    attribution: {
      en: 'PulsarBar is open-source under the MIT License. Its embedded quota-probing engine (CodexBarCLI) and monochrome provider icons are derived from Peter Steinberger’s CodexBar (MIT).',
      zh: 'PulsarBar 基于 MIT 协议开源，内置额度探测引擎（CodexBarCLI）与单色服务商图标衍生自 Peter Steinberger 的 CodexBar（MIT）。',
    },
  },
];
