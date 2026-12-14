import { cn } from '@/common/utils/cn.js'
import AuthBrandingPanel from './AuthBrandingPanel.jsx'

export default function AuthSplitLayout({ children, footer, className }) {
  return (
    <div className={cn('flex min-h-svh flex-col lg:flex-row', className)}>
      <div className="relative lg:h-svh lg:w-[60%]">
        <AuthBrandingPanel className="h-full min-h-[320px] lg:min-h-0" />
      </div>

      <div className="relative flex min-h-svh flex-col bg-auth-panel lg:w-[40%]">
        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          {children}
        </div>

        {footer && (
          <footer className="shrink-0 px-6 pb-8 lg:px-10">{footer}</footer>
        )}
      </div>
    </div>
  )
}
