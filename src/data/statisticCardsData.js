import { Package, Layers, Tag, ClipboardCheck } from 'lucide-react'

export const statisticCardsData = [
  {
    id: 1,
    title: 'ORDERS',
    value: '1,587',
    change: '+11%',
    changeType: 'positive',
    icon: Package,
  },
  {
    id: 2,
    title: 'REVENUE',
    value: '$46,782',
    change: '-29%',
    changeType: 'negative',
    icon: Layers,
  },
  {
    id: 3,
    title: 'AVERAGE PRICE',
    value: '$15.9',
    change: '0%',
    changeType: 'neutral',
    icon: Tag,
  },
  {
    id: 4,
    title: 'PRODUCT SOLD',
    value: '1890',
    change: '+89%',
    changeType: 'positive',
    icon: ClipboardCheck,
  },
]
