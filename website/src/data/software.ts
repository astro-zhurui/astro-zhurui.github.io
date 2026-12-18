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

export interface SoftwareBanner {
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

export interface SoftwareLink {
  url: string;
  label: BilingualText;
}

export interface SoftwareItem {
  slug: string;
  name: BilingualText;
  shortTag: string;
  badge: string;
  platform: BilingualText;
  version: string;
  released: string;
  license: string;
  icon: string;
  emblemLight?: boolean;
  repo: string;
  primaryLink?: SoftwareLink;
  secondaryLinks?: SoftwareLink[];
  menuSummary: BilingualText;
  summary: BilingualText;
  tags: BilingualText;
  banner?: SoftwareBanner;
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
  released: string;
  icon: string;
  menuSummary: BilingualText;
  summary: BilingualText;
  tags: BilingualText;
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
    released: '2026.11',
    icon: '/software/fxtc/icon.png',
    menuSummary: {
      en: 'Optical counterparts for X-ray sources via NWAY',
      zh: '基于 NWAY 的 X 射线源光学对应体在线查询',
    },
    summary: {
      en: 'Online cross-identification portal for finding candidate optical counterparts to EP–FXT and other X-ray sources in LS11 and Gaia DR3 using NWAY with machine-learned priors.',
      zh: '基于 NWAY 与机器学习先验的在线交叉认证门户，用于在 LS11 与 Gaia DR3 中检索 EP–FXT 及其他 X 射线源的光学对应体候选体。',
    },
    tags: {
      en: 'EP–FXT X-ray · LS11 & Gaia DR3 · Learned Priors',
      zh: 'EP–FXT X 射线源 · LS11 & Gaia DR3 · 机器学习先验',
    },
  },
];

export const softwareItems: SoftwareItem[] = [
  {
    slug: 'astrokit',
    name: { en: 'AstroKit', zh: 'AstroKit' },
    shortTag: 'Python',
    badge: 'PYTHON · v0.1.1 · MIT',
    platform: { en: 'Python 3.12+ · Astronomy toolkit', zh: 'Python 3.12+ · 天文科研工具包' },
    version: 'v0.1.1',
    released: '2025.05',
    license: 'MIT',
    icon: '/software/astrokit/icon.png',
    emblemLight: true,
    repo: 'https://github.com/astro-zhurui/astrokit',
    primaryLink: {
      url: 'https://astrokit.readthedocs.io/en/latest/',
      label: { en: 'Documentation', zh: '在线文档' },
    },
    secondaryLinks: [
      {
        url: 'https://pypi.org/project/astrokit/',
        label: { en: 'PyPI', zh: 'PyPI' },
      },
      {
        url: 'https://doi.org/10.5281/zenodo.15321579',
        label: { en: 'Zenodo DOI', zh: 'Zenodo DOI' },
      },
    ],
    menuSummary: {
      en: 'Survey datasets, astro wrappers & ApJ plotting',
      zh: '巡天星表检索、天文软件封装与科研绘图',
    },
    summary: {
      en: 'An open-source Python toolkit for astronomical data analysis, uniting local Legacy Survey DR11 and Gaia DR3/DR4 catalog matching, wrappers for GALFIT(M), STILTS, EAZY, SExtractor, and NWAY, and compact publication-ready plotting.',
      zh: '面向天文巡天数据分析的开源 Python 工具包，整合本地 Legacy Survey DR11 与 Gaia DR3/DR4 星表高效检索、GALFIT(M)、STILTS、EAZY、SExtractor 与 NWAY 封装以及紧凑期刊风格绘图工具。',
    },
    tags: {
      en: 'LS11 & Gaia DR3/DR4 · Astro Wrappers · ApJ Plotting · Zenodo',
      zh: 'LS11 & Gaia DR3/DR4 · 经典软件封装 · 期刊绘图 · Zenodo',
    },
    banner: {
      src: '/software/astrokit/banner.webp',
      width: 1600,
      height: 460,
      alt: {
        en: 'AstroKit v1 logo featuring a cosmic toolbox icon and AstroKit wordmark with a stylized black-hole accretion disk',
        zh: 'AstroKit v1 品牌标志，包含宇宙工具箱图标与黑洞吸积盘造型的 AstroKit 字标',
      },
      caption: {
        en: 'AstroKit · Open-source Python package for astronomical data analysis (PyPI & Zenodo)',
        zh: 'AstroKit · 面向天文数据分析的开源 Python 工具包（已发布于 PyPI 与 Zenodo）',
      },
    },
    highlights: [
      {
        title: { en: 'Survey datasets & fast matching', zh: '巡天星表与高效检索' },
        description: {
          en: 'Indexed local cone searches and cross-matching for Legacy Survey DR11 and Gaia DR3/DR4 Parquet shards, alongside HSC-SSP retrieval, dust extinction, and SED template libraries.',
          zh: '支持本地 Legacy Survey DR11 与 Gaia DR3/DR4 Parquet 分片锥形检索与批量交叉匹配，并内置 HSC-SSP 数据拉取、尘埃消光与 SED 模板库。',
        },
      },
      {
        title: { en: 'Classical astronomy wrappers', zh: '经典天文软件封装' },
        description: {
          en: 'Pythonic interfaces for GALFIT, GALFITM, STILTS, EAZY, SExtractor, and NWAY, integrated with simqso tools for simulating quasar spectra and synthetic photometry.',
          zh: '为 GALFIT、GALFITM、STILTS、EAZY、SExtractor 与 NWAY 提供统一 Python 接口，并集成 simqso 类星体模拟光谱与测光工具。',
        },
      },
      {
        title: { en: 'Publication plotting & utilities', zh: '期刊绘图与科研实用工具' },
        description: {
          en: 'Lazy-loaded toolkit with compact ApJ-style matplotlib defaults, lossless 64-bit FITS table readers, observational planning helpers, and SMTP job-completion notifications.',
          zh: '全模块延迟加载，内置紧凑 ApJ 期刊风格绘图配置、无损 64 位整型 FITS 读取、观测辅助计算以及脚本终态邮件通知。',
        },
      },
    ],
    install: [
      {
        title: {
          en: 'Option 1: Install from PyPI (Python 3.12+)',
          zh: '方式一：通过 PyPI 安装（Python 3.12+）',
        },
        note: {
          en: 'Install the published release via pip, then create ~/.astrokit_config.yaml from .astrokit_config_template.yaml for optional external tool paths:',
          zh: '通过 pip 安装公开发行版，如需调用外部天文软件或邮件通知，可参考仓库中的 .astrokit_config_template.yaml 创建 ~/.astrokit_config.yaml：',
        },
        code: 'pip install astrokit',
      },
      {
        title: {
          en: 'Option 2: Install Latest from GitHub',
          zh: '方式二：从 GitHub 安装最新开发版',
        },
        note: {
          en: 'Clone the repository in editable mode to access recent additions such as Gaia DR4, Legacy Survey DR11, and notification emails:',
          zh: '以可编辑模式安装仓库最新版，获取 Gaia DR4、Legacy Survey DR11 与通知邮件等最新功能：',
        },
        code: 'git clone https://github.com/astro-zhurui/astrokit.git\ncd astrokit && pip install -e .',
      },
    ],
    specs: [
      {
        label: { en: 'Platform', zh: '运行环境' },
        value: 'Python 3.12+ (macOS / Linux)',
      },
      {
        label: { en: 'First released', zh: '首次发布' },
        value: '2025.05',
      },
      {
        label: { en: 'Version', zh: '当前版本' },
        value: 'v0.1.1 (PyPI v0.1.0)',
        href: 'https://pypi.org/project/astrokit/',
      },
      {
        label: { en: 'Documentation', zh: '在线文档' },
        value: 'astrokit.readthedocs.io',
        href: 'https://astrokit.readthedocs.io/en/latest/',
      },
      {
        label: { en: 'Zenodo DOI', zh: 'Zenodo 引用' },
        value: '10.5281/zenodo.15321579',
        href: 'https://doi.org/10.5281/zenodo.15321579',
      },
      {
        label: { en: 'NASA ADS', zh: 'ADS 收录' },
        value: '2025zndo..15321579Z',
        href: 'https://ui.adsabs.harvard.edu/abs/2025zndo..15321579Z/abstract',
      },
      {
        label: { en: 'License', zh: '开源协议' },
        value: 'MIT License',
        href: 'https://github.com/astro-zhurui/astrokit/blob/master/LICENSE',
      },
      {
        label: { en: 'Repository', zh: '代码仓库' },
        value: 'astro-zhurui/astrokit',
        href: 'https://github.com/astro-zhurui/astrokit',
      },
    ],
    attribution: {
      en: 'AstroKit is open-source under the MIT License and builds upon public astronomical community resources including EAZY filter curves, LePhare and SDSS templates, HSC-SSP access tools, sfdmap2, and simqso.',
      zh: 'AstroKit 基于 MIT 协议开源，并参考与整合了 EAZY 滤光片曲线、LePhare 与 SDSS 光谱模板、HSC-SSP 数据工具、sfdmap2 与 simqso 等公开天文社区资源。',
    },
  },
  {
    slug: 'pulsarbar',
    name: { en: 'PulsarBar', zh: 'PulsarBar' },
    shortTag: 'macOS',
    badge: 'MACOS 14+ · v1.0.1 · MIT',
    platform: { en: 'macOS 14+ · Menu bar app', zh: 'macOS 14+ · 菜单栏应用' },
    version: 'v1.0.1',
    released: '2026.12',
    license: 'MIT',
    icon: '/software/pulsarbar/icon.png',
    repo: 'https://github.com/astro-zhurui/PulsarBar',
    primaryLink: {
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
    tags: {
      en: 'Swift & AppKit · AI Quotas · Local Telemetry · Remote GPU SSH',
      zh: 'Swift 原生 · AI 额度监控 · 本机遥测 · 远程多卡 GPU',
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
          en: 'Download the latest arm64 zip archive from GitHub Releases, drag PulsarBar.app into /Applications, and clear the quarantine flag once before first launch:',
          zh: '从 GitHub Releases 下载最新 zip 包，解压并将 PulsarBar.app 拖入 /Applications。因未购买付费 Apple 公证，首次打开前请执行一次移除隔离属性命令：',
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
        label: { en: 'First released', zh: '首次发布' },
        value: '2026.12',
      },
      {
        label: { en: 'Built with', zh: '实现技术' },
        value: 'Swift · AppKit · IOKit',
      },
      {
        label: { en: 'Latest release', zh: '当前版本' },
        value: 'v1.0.1',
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
