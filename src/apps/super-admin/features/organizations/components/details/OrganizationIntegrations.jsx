import { cn } from '@/common/utils/cn.js'
import { ServerIcon } from '../icons.jsx'

function IntegrationCard({ integration }) {
  return (
    <article
      className={cn(
        'flex items-center gap-1.5 rounded-xl border border-[#F1F5F9] p-2',
        !integration.connected && 'opacity-50',
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-start text-sm font-bold leading-5 tracking-[-0.0253906em] text-black">
          {integration.name}
        </p>
        <p
          className={cn(
            'text-start text-xs leading-4',
            integration.connected ? 'text-[#0D9488]' : 'text-[#94A3B8]',
          )}
        >
          {integration.connected ? 'متصل' : 'غير متصل'}
        </p>
      </div>

      <div className="flex size-5 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#64748B]">
        <ServerIcon className="h-2.5 w-2" />
      </div>
    </article>
  )
}

export default function OrganizationIntegrations({ integrations, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white p-2.5',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <header className="mb-2 flex items-center justify-between">
        <button
          type="button"
          className="text-xs font-bold leading-5 text-[#0D9488]"
        >
          إدارة الارتباطات
        </button>
        <h2 className="text-base font-bold leading-6 tracking-[-0.0400391em] text-[#0F172A]">
          ارتباطات النظام
        </h2>
      </header>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {integrations.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} />
        ))}
      </div>
    </section>
  )
}
