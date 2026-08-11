import { describe, expect, it } from 'vitest'
import { siteContent } from './site-content'

describe('site content contract', () => {
  it('provides the fixed metrics and contact destinations', () => {
    expect(siteContent.metrics).toEqual([
      { value: 10, label: 'Completed Projects' },
      { value: 3, label: 'Collaborative Projects' },
      { value: 2, label: 'Learners' },
    ])
    expect(siteContent.links).toMatchObject({
      contact: 'https://wa.link/btjeel',
      email: 'mailto:yuanyuanitsolution@gmail.com',
      portfolio: 'https://yuan-yuan-vision-lab.vercel.app/',
    })
  })
})
