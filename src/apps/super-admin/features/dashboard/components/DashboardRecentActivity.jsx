import { cn } from '@/common/utils/cn.js'
import DashboardPanel from './DashboardPanel.jsx'

const ACTIVITIES = [
  {
    id: 'create-org',
    title: 'تم إنشاء منظمة جديدة',
    description: 'من قبل المسؤول (أحمد) - منذ 5 دقائق',
    dotColor: 'bg-[#10B981]',
  },
  {
    id: 'activate-sabic',
    title: 'تفعيل حساب "سابك"',
    description: 'تحديث الحالة تلقائياً - منذ ساعتين',
    dotColor: 'bg-[#3B82F6]',
  },
  {
    id: 'version-update',
    title: 'تحديث النسخة البرمجية v2.4',
    description: 'النظام الأساسي - منذ 4 ساعات',
    dotColor: 'bg-[#F59E0B]',
  },
  {
    id: 'login-failed',
    title: 'فشل محاولة تسجيل دخول',
    description: 'نطاق: chemicals.eae.com - منذ 6 ساعات',
    dotColor: 'bg-[#F43F5E]',
  },
]

function ActivityItem({ title, description, dotColor }) {
  return (
    <div className="relative pe-4">
      <span
        className={cn(
          'absolute end-0 top-1 size-3 rounded-full border-2 border-white',
          dotColor,
        )}
        aria-hidden="true"
      />

      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold leading-5 tracking-[-0.015625em] text-[#0A192F]">
          {title}
        </p>
        <p className="text-xs leading-4 tracking-[-0.0263672em] text-[#64748B]">
          {description}
        </p>
      </div>
    </div>
  )
}

export default function DashboardRecentActivity({ className }) {
  return (
    <DashboardPanel dir="rtl" className={cn('flex flex-col gap-2 p-2', className)}>
      <h3 className="text-sm font-bold leading-6 text-[#0A192F]">
        النشاط الأخير
      </h3>

      <div className="relative flex flex-col gap-2">
        <span
          className="absolute end-[10px] top-1 bottom-1 w-px bg-[#F1F5F9]"
          aria-hidden="true"
        />

        {ACTIVITIES.map((activity) => (
          <ActivityItem
            key={activity.id}
            title={activity.title}
            description={activity.description}
            dotColor={activity.dotColor}
          />
        ))}
      </div>
    </DashboardPanel>
  )
}
