import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import GroupStatusBadge from '../../groups/components/GroupStatusBadge.jsx'

function GroupCard({ id, name, memberCount, status }) {
  return (
    <article className="flex flex-col gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-2.5">
      <div className="flex items-center justify-between gap-2">
        <GroupStatusBadge status={status} />
        {id ? (
          <Link
            to="/tenant-admin/groups"
            className="truncate text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
          >
            {name}
          </Link>
        ) : (
          <h4 className="truncate text-[13px] font-bold leading-5 text-[#0A192F]">{name}</h4>
        )}
      </div>

      <p className="text-start text-[10px] leading-4 text-[#64748B]">
        {memberCount} عضو
      </p>
    </article>
  )
}

export default function GroupsOverview({ groups = [], isLoading = false, className }) {
  return (
    <section dir="rtl" className={cn('flex flex-col gap-2', className)} aria-label="نظرة عامة على المجموعات">
      <div className="flex items-center justify-between">
        <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
          نظرة عامة على المجموعات
        </h3>
        <Link
          to="/tenant-admin/groups"
          className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </Link>
      </div>

      {isLoading ? (
        <p className="py-4 text-center text-[12px] text-[#64748B]">جاري تحميل المجموعات...</p>
      ) : groups.length === 0 ? (
        <p className="py-4 text-center text-[12px] text-[#94A3B8]">لا توجد مجموعات حتى الآن.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {groups.map((group) => (
            <GroupCard key={group.id} {...group} />
          ))}
        </div>
      )}
    </section>
  )
}
