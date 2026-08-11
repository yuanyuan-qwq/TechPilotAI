type Metric = {
  value: number
  label: string
}

type SiteContent = {
  metrics: readonly Metric[]
  links: {
    contact: string
    portfolio: string
  }
}

export const siteContent: SiteContent = {
  metrics: [
    { value: 10, label: 'Completed Projects' },
    { value: 3, label: 'Collaborative Projects' },
    { value: 2, label: 'Learners' },
  ],
  links: {
    contact: 'https://wa.link/btjeel',
    portfolio: 'https://yuan-yuan-vision-lab.vercel.app/',
  },
}
