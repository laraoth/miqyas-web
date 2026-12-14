import { cn } from '@/common/utils/cn.js'
import {
  getActionLabel,
  getActionsSummary,
  getTriggerLabel,
} from '../constants/workflowsData.js'
import WorkflowActionsMenu from './WorkflowActionsMenu.jsx'
import WorkflowStatusBadge from './WorkflowStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم سير العمل' },
  { key: 'trigger', label: 'نوع الحدث' },
  { key: 'action', label: 'الإجراء' },
  { key: 'status', label: 'الحالة' },
  { key: 'lastExecuted', label: 'آخر تنفيذ' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function WorkflowsTable({
  workflows,
  onViewDetails,
  onEdit,
  onActivate,
  onDeactivate,
  onDelete,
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
        <table className="w-full min-w-[900px] border-collapse">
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
            {workflows.map((workflow) => (
              <tr key={workflow.id} className="border-t border-[#E2E8F0]">
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => onViewDetails?.(workflow)}
                    className="min-w-0 text-start transition-opacity hover:opacity-80"
                  >
                    <p className="text-[13px] font-bold leading-5 text-[#0A192F]">
                      {workflow.name}
                    </p>
                  </button>
                </td>
                <td className="px-3 py-2 text-start">
                  <span className="inline-flex rounded-full bg-[#EFF6FF] px-2 py-1 text-[10px] font-medium leading-4 text-[#2563EB]">
                    {getTriggerLabel(workflow.trigger)}
                  </span>
                </td>
                <td className="px-3 py-2 text-start">
                  <span className="text-[11px] leading-4 text-[#475569]" title={workflow.actions.map(getActionLabel).join(' → ')}>
                    {getActionsSummary(workflow.actions)}
                  </span>
                </td>
                <td className="px-3 py-2 text-start">
                  <WorkflowStatusBadge status={workflow.status} />
                </td>
                <td className="px-3 py-2 text-start">
                  <span className="text-[11px] leading-4 text-[#64748B]">
                    {workflow.lastExecutedAt ?? '—'}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <WorkflowActionsMenu
                    workflow={workflow}
                    onViewDetails={onViewDetails}
                    onEdit={onEdit}
                    onActivate={onActivate}
                    onDeactivate={onDeactivate}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
