type Metric = {
  value: number
  label: string
}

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
  process: readonly {
    step: string
    title: string
    description: string
  }[]
  links: {
    contact: string
    email: string
    portfolio: string
    socials: readonly {
      label: string
      url: string
    }[]
  }
}

export const siteContent: SiteContent = {
  metrics: [
    { value: 10, label: 'Completed Projects' },
    { value: 3, label: 'Collaborative Projects' },
    { value: 2, label: 'Learners' },
  ],
  services: [
    {
      title: 'Web Platforms',
      icon: 'browser',
      summary: 'Purpose-built websites and web applications for real business workflows.',
      detail:
        'From focused marketing sites to role-based operational platforms, the build starts with the job the product needs to do and scales from there.',
      deliverables: ['Responsive interfaces', 'Application architecture', 'API and data integration'],
    },
    {
      title: 'Mobile Apps',
      icon: 'mobile',
      summary: 'Useful mobile experiences designed for the people carrying the work.',
      detail:
        'Mobile products are shaped around clear journeys, practical device constraints and maintainable delivery across the platforms the audience uses.',
      deliverables: ['Cross-platform delivery', 'Product flow design', 'Backend integration'],
    },
    {
      title: 'AI & Automation',
      icon: 'sparkles',
      summary: 'Applied AI and automation that remove friction from repeatable work.',
      detail:
        'AI is introduced where it can support a defined outcome: faster handling, better retrieval, clearer decisions or less repetitive administration.',
      deliverables: ['Workflow automation', 'AI-assisted tools', 'Responsible integration'],
    },
    {
      title: 'Fintech Workflows',
      icon: 'wallet',
      summary: 'Clear product journeys for payment, finance and transaction-led ideas.',
      detail:
        'Fintech concepts are translated into understandable user flows and dependable software foundations, with integrations and risk points made explicit.',
      deliverables: ['Transaction journeys', 'Third-party integrations', 'Operational dashboards'],
    },
    {
      title: 'Internal Business Systems',
      icon: 'workflow',
      summary: 'Operational software that gives teams one clearer way to work.',
      detail:
        'Disconnected forms, spreadsheets and hand-offs become focused internal tools with the right permissions, records and process visibility.',
      deliverables: ['Admin workspaces', 'Workflow mapping', 'Reporting foundations'],
    },
    {
      title: 'Outsourced Project Helper',
      icon: 'helper',
      summary:
        'Flexible technical delivery, prototypes, implementation guidance and responsible project support.',
      detail:
        'Add focused technical capacity for prototypes, implementation and troubleshooting. Academic support stays learning-led: explanation, review and debugging guidance, while assessed work remains the learner’s own.',
      deliverables: ['Rapid prototypes', 'Implementation guidance', 'Learning-focused technical support'],
    },
  ],
  process: [
    {
      step: '01',
      title: 'Discover',
      description: 'Clarify the problem, users, constraints and the smallest useful outcome.',
    },
    {
      step: '02',
      title: 'Build',
      description: 'Shape the solution, implement in focused stages and keep decisions visible.',
    },
    {
      step: '03',
      title: 'Launch & Support',
      description: 'Ship with a practical handover and support the next reliable iteration.',
    },
  ],
  links: {
    contact: 'https://wa.link/btjeel',
    email: 'mailto:yuanyuanitsolution@gmail.com',
    portfolio: 'https://yuan-yuan-vision-lab.vercel.app/',
    socials: [
      { label: 'GitHub', url: 'https://github.com/yuanyuan-qwq' },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/lum-fu-yuan-328578170/',
      },
      { label: 'Facebook', url: 'https://www.facebook.com/share/1L5JDAyPru/' },
      {
        label: 'Instagram',
        url: 'https://www.instagram.com/techpilotai?igsh=Z3hmNGVjcXRmdHd6&utm_source=ig_contact_invite',
      },
      { label: 'RedNote', url: 'http://xhslink.com/m/5KJdHunDzcu' },
    ],
  },
}
