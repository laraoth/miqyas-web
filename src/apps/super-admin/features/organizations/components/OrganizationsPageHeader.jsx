import { cn } from '@/common/utils/cn.js'
import { BuildingIcon, PlusIcon } from './icons.jsx'

export default function OrganizationsPageHeader({ onAddOrganization, className }) {
  return (
    <header
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className="flex max-w-xl flex-col items-start gap-[7px]">
        <div className="flex items-center gap-3">
          <span className="text-[#14B8A6]" aria-hidden="true">
            <BuildingIcon className="size-5 text-[#14B8A6]" />
          </span>
          <h1 className="text-lg font-bold leading-7 tracking-[0.000976562em] text-[#0A192F]">
            المنظمات المسجلة
          </h1>
        </div>
        <p className="text-xs leading-5 text-[#64748B]">
          إدارة ومراقبة جميع المنظمات المسجلة عبر المنصة. يمكنك إضافة منظمات جديدة،
          تعديل بياناتها، أو تغيير حالتها.
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onAddOrganization}
          className={cn(
            'inline-flex h-5 items-center gap-1 rounded-xl bg-[#14B8A6] px-2.5',
            'text-sm font-semibold leading-5 tracking-[0.00292969em] text-white',
            'shadow-[0px_4px_6px_-1px_rgba(20,184,166,0.2),0px_2px_4px_-2px_rgba(20,184,166,0.2)]',
            'transition-colors hover:bg-[#0D9488]',
          )}
        >
          <span>إضافة منظمة</span>
          <PlusIcon className="shrink-0 text-white" />
        </button>
      </div>
    </header>
  )
}
