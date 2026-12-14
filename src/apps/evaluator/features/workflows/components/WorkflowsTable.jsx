import { cn } from '@/common/utils/cn.js'
import { getWorkflowTypeLabel } from '../constants/workflowsData.js'
import WorkflowActionsMenu from './WorkflowActionsMenu.jsx'
import WorkflowStatusBadge from './WorkflowStatusBadge.jsx'

const COLUMNS = [
  { key: 'id', label: 'رقم الطلب' },
  { key: 'type', label: 'النوع' },
  { key: 'description', label: 'الوصف' },
  { key: 'creator', label: 'المنشئ' },
  { key: 'status', label: 'الحالة' },
  { key: 'createdAt', label: 'تاريخ الإنشاء' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function WorkflowsTable({
  workflows,
  onViewDetails,
  onApprove,
  onReject,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-3 py-2 text-start text-[13px] font-semibold leading-5 text-[#334155]',
                    column.className,
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {workflows.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    لا توجد طلبات مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                </td>
              </tr>
            ) : (
              workflows.map((workflow) => (
                <tr key={workflow.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(workflow)}
                      className="text-start text-[12px] font-bold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
                    >
                      {workflow.workflowId}
                    </button>
                  </td>
                  <td className="px-3 py-2">
                    <span className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-medium leading-4 text-[#334155]">
                      {getWorkflowTypeLabel(workflow.type)}
                    </span>
                  </td>
                  <td className="max-w-[280px] px-3 py-2">
                    <p className="line-clamp-2 text-[12px] leading-4 text-[#64748B]">
                      {workflow.description}
                    </p>
                  </td>
                  <td className="px-3 py-2 text-start text-[12px] leading-4 text-[#334155]">
                    {workflow.creatorName}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <WorkflowStatusBadge status={workflow.status} />
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {workflow.createdAt}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <WorkflowActionsMenu
                        workflow={workflow}
                        onViewDetails={onViewDetails}
                        onApprove={onApprove}
                        onReject={onReject}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
