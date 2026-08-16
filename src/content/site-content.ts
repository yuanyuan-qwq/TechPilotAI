import type { Locale } from './translations'

type Metric = { value: number; label: string }

export type Service = {
  title: string
  icon: 'browser' | 'mobile' | 'sparkles' | 'wallet' | 'workflow' | 'helper'
  summary: string
  detail: string
  deliverables: readonly string[]
}

type SiteContent = {
  metrics: readonly Metric[]
  services: readonly Service[]
  process: readonly { step: string; title: string; description: string }[]
  links: {
    contact: string
    email: string
    portfolio: string
    socials: readonly { label: string; url: string }[]
  }
}

const links = {
  contact: 'https://wa.link/btjeel',
  email: 'mailto:yuanyuanitsolution@gmail.com',
  portfolio: 'https://yuan-yuan-vision-lab.vercel.app/',
  socials: [
    { label: 'GitHub', url: 'https://github.com/yuanyuan-qwq' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/lum-fu-yuan-328578170/' },
    { label: 'Facebook', url: 'https://www.facebook.com/share/1L5JDAyPru/' },
    { label: 'Instagram', url: 'https://www.instagram.com/techpilotai?igsh=Z3hmNGVjcXRmdHd6&utm_source=ig_contact_invite' },
    { label: 'RedNote', url: 'http://xhslink.com/m/5KJdHunDzcu' },
  ],
} as const

const englishContent: Omit<SiteContent, 'links'> = {
  metrics: [
    { value: 10, label: 'Completed Projects' }, { value: 3, label: 'Collaborative Projects' }, { value: 2, label: 'Learners' },
  ],
  services: [
    { title: 'Web Platforms', icon: 'browser', summary: 'Purpose-built websites and web applications for real business workflows.', detail: 'From focused marketing sites to role-based operational platforms, the build starts with the job the product needs to do and scales from there.', deliverables: ['Responsive interfaces', 'Application architecture', 'API and data integration'] },
    { title: 'Mobile Apps', icon: 'mobile', summary: 'Useful mobile experiences designed for the people carrying the work.', detail: 'Mobile products are shaped around clear journeys, practical device constraints and maintainable delivery across the platforms the audience uses.', deliverables: ['Cross-platform delivery', 'Product flow design', 'Backend integration'] },
    { title: 'AI & Automation', icon: 'sparkles', summary: 'Applied AI and automation that remove friction from repeatable work.', detail: 'AI is introduced where it can support a defined outcome: faster handling, better retrieval, clearer decisions or less repetitive administration.', deliverables: ['Workflow automation', 'AI-assisted tools', 'Responsible integration'] },
    { title: 'Fintech Workflows', icon: 'wallet', summary: 'Clear product journeys for payment, finance and transaction-led ideas.', detail: 'Fintech concepts are translated into understandable user flows and dependable software foundations, with integrations and risk points made explicit.', deliverables: ['Transaction journeys', 'Third-party integrations', 'Operational dashboards'] },
    { title: 'Internal Business Systems', icon: 'workflow', summary: 'Operational software that gives teams one clearer way to work.', detail: 'Disconnected forms, spreadsheets and hand-offs become focused internal tools with the right permissions, records and process visibility.', deliverables: ['Admin workspaces', 'Workflow mapping', 'Reporting foundations'] },
    { title: 'Outsourced Project Helper', icon: 'helper', summary: 'Flexible technical delivery, prototypes, implementation guidance and responsible project support.', detail: 'Add focused technical capacity for prototypes, implementation and troubleshooting. Academic support stays learning-led: explanation, review and debugging guidance, while assessed work remains the learner’s own.', deliverables: ['Rapid prototypes', 'Implementation guidance', 'Learning-focused technical support'] },
  ],
  process: [
    { step: '01', title: 'Discover', description: 'Clarify the problem, users, constraints and the smallest useful outcome.' },
    { step: '02', title: 'Build', description: 'Shape the solution, implement in focused stages and keep decisions visible.' },
    { step: '03', title: 'Launch & Support', description: 'Ship with a practical handover and support the next reliable iteration.' },
  ],
}

const chineseContent: Omit<SiteContent, 'links'> = {
  metrics: [
    { value: 10, label: '已完成项目' }, { value: 3, label: '协作项目' }, { value: 2, label: '学习者' },
  ],
  services: [
    { title: '网站平台', icon: 'browser', summary: '为真实业务流程量身打造的网站与 Web 应用。', detail: '从聚焦的营销网站到基于角色的运营平台，构建始终从产品需要完成的任务出发，并按需求扩展。', deliverables: ['响应式界面', '应用架构', 'API 与数据集成'] },
    { title: '移动应用', icon: 'mobile', summary: '为承担实际工作的人设计实用的移动端体验。', detail: '移动产品围绕清晰的用户旅程、实际设备限制与跨平台可维护的交付方式构建。', deliverables: ['跨平台交付', '产品流程设计', '后端集成'] },
    { title: 'AI 与自动化', icon: 'sparkles', summary: '利用 AI 和自动化，减少重复工作中的阻力。', detail: 'AI 只会用于支持明确成果的场景：更快处理、更好检索、更清晰决策或更少重复管理。', deliverables: ['工作流自动化', 'AI 辅助工具', '负责任的集成'] },
    { title: '金融科技流程', icon: 'wallet', summary: '为支付、金融与交易驱动的构想设计清晰产品旅程。', detail: '将金融科技概念转化为易理解的用户流程与可靠的软件基础，同时明确集成需求与风险点。', deliverables: ['交易流程', '第三方集成', '运营仪表盘'] },
    { title: '内部业务系统', icon: 'workflow', summary: '让团队拥有更清晰工作方式的运营软件。', detail: '将分散的表单、表格与交接流程整合为专注的内部工具，并提供适当权限、记录和流程可见性。', deliverables: ['管理工作区', '工作流梳理', '报表基础'] },
    { title: '外包项目助手', icon: 'helper', summary: '提供灵活的技术交付、原型、实施指导与负责任的项目支持。', detail: '为原型、实施和故障排查补充专注的技术能力。学术支持以学习为导向：提供解释、评审和调试指导，评估作业仍由学习者本人完成。', deliverables: ['快速原型', '实施指导', '以学习为导向的技术支持'] },
  ],
  process: [
    { step: '01', title: '发现问题', description: '明确问题、用户、限制条件和最小可行成果。' },
    { step: '02', title: '构建方案', description: '塑造解决方案，分阶段实施，并让决策保持清晰可见。' },
    { step: '03', title: '上线与支持', description: '通过务实交接上线，并支持下一次可靠迭代。' },
  ],
}

export function getSiteContent(locale: Locale): SiteContent {
  return { ...(locale === 'zh-CN' ? chineseContent : englishContent), links }
}

export const siteContent = getSiteContent('en')
