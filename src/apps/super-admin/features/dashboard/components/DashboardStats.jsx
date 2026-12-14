import DashboardStatCard from './DashboardStatCard.jsx'
import {
  ActiveOrganizationsIcon,
  NewOrganizationsIcon,
  SuspendedOrganizationsIcon,
  TotalOrganizationsIcon,
} from './DashboardStatsIcons.jsx'

const STATS = [
  {
    key: 'total',
    label: 'إجمالي المنظمات',
    value: '1,284',
    badge: { text: '12%', variant: 'up' },
    icon: TotalOrganizationsIcon,
    iconBg: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
  },
  {
    key: 'active',
    label: 'المنظمات النشطة',
    value: '1,120',
    badge: { text: '5%', variant: 'up' },
    icon: ActiveOrganizationsIcon,
    iconBg: 'bg-[#ECFDF5]',
    iconColor: 'text-[#059669]',
  },
  {
    key: 'suspended',
    label: 'المنظمات الموقوفة',
    value: '42',
    badge: { text: '2%', variant: 'down' },
    icon: SuspendedOrganizationsIcon,
    iconBg: 'bg-[#FFF1F2]',
    iconColor: 'text-[#E11D48]',
  },
  {
    key: 'new',
    label: 'المنظمات الجديدة هذا الشهر',
    value: '122',
    badge: { text: '+12 منظمة', variant: 'text' },
    icon: NewOrganizationsIcon,
    iconBg: 'bg-[#FFFBEB]',
    iconColor: 'text-[#D97706]',
  },
]

export default function DashboardStats({ className }) {
  return (
    <section
      dir="rtl"
      className={className}
      aria-label="إحصائيات المنظمات"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <DashboardStatCard
            key={stat.key}
            label={stat.label}
            value={stat.value}
            badge={stat.badge}
            icon={stat.icon}
            iconBg={stat.iconBg}
            iconColor={stat.iconColor}
          />
        ))}
      </div>
    </section>
  )
}
