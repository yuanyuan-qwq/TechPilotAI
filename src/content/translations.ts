export type Locale = 'en' | 'zh-CN'

type Translation = {
  skipToContent: string
  header: {
    home: string
    services: string
    process: string
    portfolio: string
    letsBuild: string
    startProject: string
    openMenu: string
    closeMenu: string
    primaryNavigation: string
    mobileNavigation: string
    homeAria: string
    portfolioAria: string
    startProjectAria: string
    languageToggle: string
    languageLabel: string
  }
  home: {
    eyebrow: string
    title: string
    intro: string
    discussProject: string
    discussProjectAria: string
    emailStudio: string
    emailAria: string
    note: string
    metricsAria: string
    capabilityEyebrow: string
    capabilityTitle: string
    capabilityIntro: string
    exploreServices: string
    processEyebrow: string
    processTitle: string
    futureEyebrow: string
    futureTitle: string
    futureIntro: string
    viewPortfolio: string
    viewPortfolioAria: string
    futureMediaAria: string
    futureMediaTitle: string
    futureMediaDetail: string
    closingEyebrow: string
    closingTitle: string
    closingIntro: string
    startConversation: string
    startConversationAria: string
  }
  services: {
    eyebrow: string
    title: string
    intro: string
    detailsAria: string
    capability: string
    futureMedia: string
    futureMediaDetail: string
    helperEyebrow: string
    helperTitle: string
    helperIntro: string
    contactEyebrow: string
    contactTitle: string
    contactIntro: string
    startWhatsApp: string
    startWhatsAppAria: string
    emailStudio: string
    emailAria: string
  }
  footer: {
    intro: string
    navigation: string
    portfolio: string
    portfolioAria: string
    whatsapp: string
    whatsappAria: string
    email: string
    emailAria: string
    tagline: string
    socialAria: (label: string) => string
  }
  visual: {
    toolbar: string
    input: string
    clientLayer: string
    webMobile: string
    connectedExperiences: string
    intelligence: string
    aiWorkflow: string
    automation: string
    businessRail: string
    fintechOps: string
    dependableDelivery: string
    output: string
    architecture: string
    mapped: string
    productBuild: string
    focused: string
    deliveryPath: string
    clear: string
    caption: string
  }
}

export const translations: Record<Locale, Translation> = {
  en: {
    skipToContent: 'Skip to content',
    header: {
      home: 'Home', services: 'Services', process: 'Process', portfolio: 'Portfolio',
      letsBuild: "Let's build", startProject: 'Start a project', openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu', primaryNavigation: 'Primary navigation',
      mobileNavigation: 'Mobile navigation', homeAria: 'Tech Pilot AI home',
      portfolioAria: 'Portfolio (opens in a new tab)',
      startProjectAria: 'Start a project on WhatsApp (opens in a new tab)',
      languageToggle: 'Switch language to Chinese', languageLabel: '中文',
    },
    home: {
      eyebrow: 'Custom software · AI systems', title: 'Build the system behind your next move.',
      intro: 'Web platforms, mobile apps, AI automation and fintech workflows—designed to turn demanding operations into dependable products.',
      discussProject: 'Discuss your project', discussProjectAria: 'Discuss your project on WhatsApp (opens in a new tab)',
      emailStudio: 'Email the studio', emailAria: 'Email Tech Pilot AI',
      note: 'Direct scope. Practical build path. No inflated promises.', metricsAria: 'Project metrics',
      capabilityEyebrow: 'Build capability', capabilityTitle: 'Technical delivery, without the noise.',
      capabilityIntro: 'Focused engineering across customer products, operational systems and hands-on implementation support.',
      exploreServices: 'Explore all services', processEyebrow: 'Delivery sequence',
      processTitle: 'A clear route from problem to working product.', futureEyebrow: 'Field notes / reserved',
      futureTitle: 'The work will speak here.',
      futureIntro: 'This space is intentionally reserved for a future project walkthrough, product image or team story—once there is real evidence worth showing.',
      viewPortfolio: 'View current portfolio', viewPortfolioAria: 'View portfolio (opens in a new tab)',
      futureMediaAria: 'Reserved for future project media', futureMediaTitle: 'Reserved for future project media',
      futureMediaDetail: 'Project image · Product film · Build story', closingEyebrow: 'Next move',
      closingTitle: 'Have a system in mind?', closingIntro: 'Bring the problem. We’ll map a practical way to build it.',
      startConversation: 'Start a conversation', startConversationAria: 'Start a WhatsApp conversation (opens in a new tab)',
    },
    services: {
      eyebrow: 'Services / capability map', title: 'Technical capability, shaped around the work.',
      intro: 'Choose a focused build, connect a few capabilities, or bring in technical support at the point your project needs it.',
      detailsAria: 'Service details', capability: 'Capability', futureMedia: 'Future case study media and link',
      futureMediaDetail: 'Reserved — no placeholder claims', helperEyebrow: 'Project Helper / boundaries',
      helperTitle: 'Support that builds the work—and the person doing it.',
      helperIntro: 'Project Helper can extend delivery capacity, shape prototypes and provide implementation guidance. For academic projects, support is responsible and learning-focused: concepts, review and debugging help are welcome; completing assessed work on a learner’s behalf is not.',
      contactEyebrow: 'Talk through the system', contactTitle: 'Not sure which capability fits?',
      contactIntro: 'Start with the workflow or outcome. The technical route can follow.',
      startWhatsApp: 'Start a WhatsApp conversation', startWhatsAppAria: 'Start a WhatsApp conversation (opens in a new tab)',
      emailStudio: 'Email the studio', emailAria: 'Email Tech Pilot AI',
    },
    footer: {
      intro: 'Practical software systems, built with a clear next move in mind.', navigation: 'Footer navigation',
      portfolio: 'Portfolio', portfolioAria: 'Portfolio (opens in a new tab)', whatsapp: 'WhatsApp',
      whatsappAria: 'WhatsApp Tech Pilot AI (opens in a new tab)', email: 'Email', emailAria: 'Email Tech Pilot AI',
      tagline: 'Software · Mobile · AI · Fintech', socialAria: (label) => `${label} (opens in a new tab)`,
    },
    visual: {
      toolbar: 'Solution architecture / concept', input: 'Input', clientLayer: 'Client layer', webMobile: 'Web + Mobile',
      connectedExperiences: 'Connected experiences', intelligence: 'Intelligence', aiWorkflow: 'AI workflow',
      automation: 'Purpose-built automation', businessRail: 'Business rail', fintechOps: 'Fintech + Ops',
      dependableDelivery: 'Dependable delivery', output: 'Output', architecture: 'Architecture', mapped: 'Mapped',
      productBuild: 'Product build', focused: 'Focused', deliveryPath: 'Delivery path', clear: 'Clear',
      caption: 'Decorative product-system concept. This is not live product data.',
    },
  },
  'zh-CN': {
    skipToContent: '跳至主要内容',
    header: {
      home: '首页', services: '服务', process: '流程', portfolio: '作品集', letsBuild: '开始构建',
      startProject: '启动项目', openMenu: '打开导航菜单', closeMenu: '关闭导航菜单',
      primaryNavigation: '主导航', mobileNavigation: '移动端导航', homeAria: 'Tech Pilot AI 首页',
      portfolioAria: '作品集（在新标签页中打开）', startProjectAria: '通过 WhatsApp 启动项目（在新标签页中打开）',
      languageToggle: '切换至英文', languageLabel: 'EN',
    },
    home: {
      eyebrow: '定制软件 · AI 系统', title: '为下一步行动构建可靠系统。',
      intro: '网站平台、移动应用、AI 自动化与金融科技流程，帮助您将复杂运营转化为可靠产品。',
      discussProject: '讨论您的项目', discussProjectAria: '通过 WhatsApp 讨论您的项目（在新标签页中打开）',
      emailStudio: '发送邮件', emailAria: '发送邮件给 Tech Pilot AI',
      note: '范围清晰。路径务实。不作夸大承诺。', metricsAria: '项目数据',
      capabilityEyebrow: '交付能力', capabilityTitle: '专注技术交付，拒绝不必要的复杂。',
      capabilityIntro: '为客户产品、运营系统和实际落地支持提供专注的工程服务。',
      exploreServices: '探索全部服务', processEyebrow: '交付流程',
      processTitle: '从问题到可用产品的清晰路径。', futureEyebrow: '项目札记 / 预留',
      futureTitle: '成果将会在这里呈现。',
      futureIntro: '此区域预留给未来的项目案例、产品图像或团队故事——当有真实成果值得展示时。',
      viewPortfolio: '查看当前作品集', viewPortfolioAria: '查看作品集（在新标签页中打开）',
      futureMediaAria: '预留给未来项目素材', futureMediaTitle: '预留给未来项目素材',
      futureMediaDetail: '项目图像 · 产品影片 · 构建故事', closingEyebrow: '下一步',
      closingTitle: '已有系统构想？', closingIntro: '带着问题来，我们会规划务实的构建路径。',
      startConversation: '开始交流', startConversationAria: '通过 WhatsApp 开始交流（在新标签页中打开）',
    },
    services: {
      eyebrow: '服务 / 能力地图', title: '围绕实际工作塑造技术能力。',
      intro: '选择专注的构建服务、组合所需能力，或在项目需要时获得技术支持。',
      detailsAria: '服务详情', capability: '能力', futureMedia: '未来案例素材与链接',
      futureMediaDetail: '预留区域——不作占位承诺', helperEyebrow: '项目助手 / 服务边界',
      helperTitle: '支持项目，也支持执行项目的人。',
      helperIntro: '项目助手可扩充交付能力、构建原型并提供实施指导。对于学术项目，我们提供负责任、以学习为导向的支持：欢迎概念讲解、评审和调试协助；不会代替学习者完成评估作业。',
      contactEyebrow: '共同梳理系统', contactTitle: '不确定哪项能力适合您？',
      contactIntro: '先从工作流程或预期成果开始，技术路径会随之明确。',
      startWhatsApp: '通过 WhatsApp 开始交流', startWhatsAppAria: '通过 WhatsApp 开始交流（在新标签页中打开）',
      emailStudio: '发送邮件', emailAria: '发送邮件给 Tech Pilot AI',
    },
    footer: {
      intro: '务实的软件系统，为清晰的下一步而构建。', navigation: '页脚导航',
      portfolio: '作品集', portfolioAria: '作品集（在新标签页中打开）', whatsapp: 'WhatsApp',
      whatsappAria: '通过 WhatsApp 联系 Tech Pilot AI（在新标签页中打开）', email: '邮件', emailAria: '发送邮件给 Tech Pilot AI',
      tagline: '软件 · 移动应用 · AI · 金融科技', socialAria: (label) => `${label}（在新标签页中打开）`,
    },
    visual: {
      toolbar: '解决方案架构 / 概念', input: '输入', clientLayer: '客户端层', webMobile: '网站 + 移动端',
      connectedExperiences: '连接顺畅的体验', intelligence: '智能层', aiWorkflow: 'AI 工作流',
      automation: '按目标设计的自动化', businessRail: '业务基础', fintechOps: '金融科技 + 运营',
      dependableDelivery: '可靠交付', output: '输出', architecture: '架构', mapped: '已规划',
      productBuild: '产品构建', focused: '聚焦', deliveryPath: '交付路径', clear: '清晰',
      caption: '装饰性的产品系统概念图，并非实时产品数据。',
    },
  },
}
