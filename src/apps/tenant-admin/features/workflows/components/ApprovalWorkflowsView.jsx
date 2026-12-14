import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useWorkflows } from '../hooks/useWorkflows.js'
import WorkflowsPagination from './WorkflowsPagination.jsx'
import ApproveWorkflowConfirmModal from './modals/ApproveWorkflowConfirmModal.jsx'
import CreateApprovalWorkflowModal from './modals/CreateApprovalWorkflowModal.jsx'
import RejectWorkflowConfirmModal from './modals/RejectWorkflowConfirmModal.jsx'

function StatusPill({ workflow }) {
  const tone = workflow.canApprove
    ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
    : workflow.status === 'approved'
      ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
      : workflow.status === 'rejected'
        ? 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]'
        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]'

  return (
    <span className={cn('inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold', tone)}>
      {workflow.statusLabel}
    </span>
  )
}

export default function ApprovalWorkflowsView({ className }) {
  const {
    workflows,
    exams,
    completedSessions,
    stats,
    pagination,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    typeFilter,
    setTypeFilter,
    setPage,
    createWorkflow,
    approveWorkflow,
    rejectWorkflow,
    refetch,
  } = useWorkflows()

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [approvingWorkflow, setApprovingWorkflow] = useState(null)
  const [rejectingWorkflow, setRejectingWorkflow] = useState(null)

  const handleApprove = async (workflow) => {
    await approveWorkflow(workflow.id)
    setApprovingWorkflow(null)
  }

  const handleReject = async (workflow) => {
    await rejectWorkflow(workflow.id)
    setRejectingWorkflow(null)
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-[#0A192F]">سير العمل</h1>
          <p className="text-[13px] text-[#64748B]">
            إنشاء واعتماد ورفض طلبات Approval Workflow من الـ API.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isLoading || isSubmitting}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60"
          >
            تحديث
          </button>
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            disabled={isSubmitting}
            className="rounded-xl bg-[#14B8A6] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#0D9488] disabled:opacity-60"
          >
            + إنشاء طلب
          </button>
        </div>
      </header>

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.key}
            className="rounded-2xl border border-[#E2E8F0] bg-white px-3 py-2.5 shadow-[0px_1px_2px_rgba(0,0,0,0.04)]"
          >
            <p className="text-[11px] font-semibold text-[#64748B]">{stat.label}</p>
            <p className="mt-1 text-xl font-bold text-[#0A192F]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="بحث في الطلبات المعروضة..."
          className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-[13px] outline-none focus:border-[#14B8A6] sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-semibold text-[#334155]"
          >
            <option value="all">كل الأنواع</option>
            <option value="result_publication">نشر نتيجة</option>
            <option value="exam_publication">نشر امتحان</option>
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-semibold text-[#334155]"
          >
            <option value="all">كل الحالات</option>
            <option value="pending">بانتظار الموافقة</option>
            <option value="approved">تمت الموافقة</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC]">
                {['المعرّف', 'النوع', 'المورد', 'الحالة', 'تاريخ الإنشاء', 'إجراءات'].map(
                  (label) => (
                    <th
                      key={label}
                      className="px-3 py-2 text-start text-[12px] font-semibold text-[#334155]"
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-sm text-[#94A3B8]">
                    جاري تحميل طلبات سير العمل...
                  </td>
                </tr>
              ) : workflows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-sm text-[#94A3B8]">
                    لا توجد طلبات سير عمل.
                  </td>
                </tr>
              ) : (
                workflows.map((workflow) => (
                  <tr key={workflow.id} className="border-t border-[#E2E8F0]">
                    <td className="px-3 py-2 font-mono text-[11px] font-semibold text-[#0F172A]" dir="ltr">
                      {workflow.workflowId}
                    </td>
                    <td className="px-3 py-2 text-[12px] text-[#334155]">{workflow.typeLabel}</td>
                    <td className="px-3 py-2 text-[12px] text-[#64748B]">
                      <span className="font-semibold text-[#334155]">{workflow.resourceTypeLabel}</span>
                      <span className="mt-0.5 block font-mono text-[10px]" dir="ltr">
                        {workflow.resourceId}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <StatusPill workflow={workflow} />
                    </td>
                    <td className="px-3 py-2 text-[11px] text-[#64748B]">{workflow.createdAt}</td>
                    <td className="px-3 py-2">
                      {workflow.canApprove ? (
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => setApprovingWorkflow(workflow)}
                            className="rounded-lg bg-[#14B8A6] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0D9488] disabled:opacity-60"
                          >
                            اعتماد
                          </button>
                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => setRejectingWorkflow(workflow)}
                            className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1 text-[11px] font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] disabled:opacity-60"
                          >
                            رفض
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#94A3B8]">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <WorkflowsPagination
          currentPage={pagination.currentPage}
          totalPages={pagination.lastPage}
          total={pagination.total}
          pageSize={pagination.perPage}
          onPageChange={setPage}
        />
      </div>

      <CreateApprovalWorkflowModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={createWorkflow}
        exams={exams}
        completedSessions={completedSessions}
        isSubmitting={isSubmitting}
      />

      <ApproveWorkflowConfirmModal
        isOpen={Boolean(approvingWorkflow)}
        onClose={() => setApprovingWorkflow(null)}
        workflow={approvingWorkflow}
        onConfirm={handleApprove}
        isSubmitting={isSubmitting}
      />

      <RejectWorkflowConfirmModal
        isOpen={Boolean(rejectingWorkflow)}
        onClose={() => setRejectingWorkflow(null)}
        workflow={rejectingWorkflow}
        onConfirm={handleReject}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
