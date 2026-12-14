import { Outlet } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'

export default function TenantAdminLayout() {
  return (
    <div
      data-app="tenant-admin"
      className="flex h-svh min-h-svh bg-bg-page"
    >
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main className={cn('flex-1 overflow-auto')}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
