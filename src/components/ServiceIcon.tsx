import {
  Bot,
  BriefcaseBusiness,
  PanelsTopLeft,
  Smartphone,
  WalletCards,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { Service } from '../content/site-content'

const icons: Record<Service['icon'], LucideIcon> = {
  browser: PanelsTopLeft,
  mobile: Smartphone,
  sparkles: Bot,
  wallet: WalletCards,
  workflow: Workflow,
  helper: BriefcaseBusiness,
}

export function ServiceIcon({ name }: { name: Service['icon'] }) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
}
