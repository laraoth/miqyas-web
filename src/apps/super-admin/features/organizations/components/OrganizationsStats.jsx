import OrganizationsStatCard from './OrganizationsStatCard.jsx'

export default function OrganizationsStats({ stats = [] }) {
  return (
    <section aria-label="إحصائيات المنظمات">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <OrganizationsStatCard
            key={stat.key}
            label={stat.label}
            value={stat.value}
            footer={stat.footer}
            icon={stat.icon}
            iconBg={stat.iconBg}
            blurColor={stat.blurColor}
          />
        ))}
      </div>
    </section>
  )
}
