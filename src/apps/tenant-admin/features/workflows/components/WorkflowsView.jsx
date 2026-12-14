import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import {
  WORKFLOWS_TABLE_DATA,
  createWorkflowId,
  findLastExecution,
  getTodayLabel,
} from '../constants/workflowsData.js'
import WorkflowDetailsDrawer from './WorkflowDetailsDrawer.jsx'
import WorkflowsFilters from './WorkflowsFilters.jsx'
import WorkflowsPageHeader from './WorkflowsPageHeader.jsx'
import WorkflowsPagination from './WorkflowsPagination.jsx'
import WorkflowsStats from './WorkflowsStats.jsx'
import WorkflowsTable from './WorkflowsTable.jsx'
import DeleteWorkflowConfirmModal from './modals/DeleteWorkflowConfirmModal.jsx'
import WorkflowFormModal from './modals/WorkflowFormModal.jsx'

function computeStats(workflows) {
  const total = workflows.length
  const active = workflows.filter((item) => item.status === 'active').length
  const disabled = workflows.filter((item) => item.status === 'disabled').length
  const lastExecution = findLastExecution(workflows)

  return [
    {
      key: 'total',
      label: 'إجمالي سير العمل',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'سير العمل النشط',
      value: String(active),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'disabled',
      label: 'سير العمل المعطل',
      value: String(disabled),
      iconBg: 'bg-[#F1F5F9]',
      iconColor: 'text-[#64748B]',
      icon: 'disabled',
    },
    {
      key: 'lastExecution',
      label: 'آخر عملية تنفيذ',
      value: lastExecution,
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'lastExecution',
    },
  ]
}

function filterWorkflows(workflows, searchQuery, statusFilter) {
  const query = searchQuery.trim().toLowerCase()

  return workflows.filter((workflow) => {
    const matchesSearch =
      !query ||
      workflow.name.toLowerCase().includes(query) ||
      workflow.description.toLowerCase().includes(query)

    const matchesStatus =
      statusFilter === 'all' || workflow.status === statusFilter

    return matchesSearch && matchesStatus
  })
}

function buildWorkflowFromForm(form, existingWorkflow = null) {
  return {
    id: existingWorkflow?.id ?? createWorkflowId(form.name),
    name: form.name,
    description: form.description,
    trigger: form.trigger,
    actions: form.actions,
    status: form.status,
    createdAt: existingWorkflow?.createdAt ?? getTodayLabel(),
    lastExecutedAt: existingWorkflow?.lastExecutedAt ?? null,
    executionOrder: existingWorkflow?.executionOrder ?? 0,
  }
}

export default function WorkflowsView({ className }) {
  const [workflows, setWorkflows] = useState(WORKFLOWS_TABLE_DATA)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingWorkflow, setEditingWorkflow] = useState(null)
  const [deletingWorkflow, setDeletingWorkflow] = useState(null)
  const [detailsWorkflow, setDetailsWorkflow] = useState(null)

  const filteredWorkflows = useMemo(
    () => filterWorkflows(workflows, searchQuery, statusFilter),
    [workflows, searchQuery, statusFilter],
  )

  const stats = useMemo(() => computeStats(workflows), [workflows])

  const handleCreateWorkflow = (_workflow, form) => {
    const newWorkflow = buildWorkflowFromForm(form)
    setWorkflows((current) => [newWorkflow, ...current])
  }

  const handleEditWorkflow = (workflow, form) => {
    const updatedWorkflow = buildWorkflowFromForm(form, workflow)
    setWorkflows((current) =>
      current.map((item) => (item.id === workflow.id ? updatedWorkflow : item)),
    )
    if (detailsWorkflow?.id === workflow.id) {
      setDetailsWorkflow(updatedWorkflow)
    }
  }

  const handleActivateWorkflow = (workflow) => {
    setWorkflows((current) =>
      current.map((item) =>
        item.id === workflow.id ? { ...item, status: 'active' } : item,
      ),
    )
    if (detailsWorkflow?.id === workflow.id) {
      setDetailsWorkflow((current) => (current ? { ...current, status: 'active' } : current))
    }
  }

  const handleDeactivateWorkflow = (workflow) => {
    setWorkflows((current) =>
      current.map((item) =>
        item.id === workflow.id ? { ...item, status: 'disabled' } : item,
      ),
    )
    if (detailsWorkflow?.id === workflow.id) {
      setDetailsWorkflow((current) => (current ? { ...current, status: 'disabled' } : current))
    }
  }

  const handleDeleteWorkflow = (workflow) => {
    setWorkflows((current) => current.filter((item) => item.id !== workflow.id))
    if (detailsWorkflow?.id === workflow.id) {
      setDetailsWorkflow(null)
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <WorkflowsPageHeader onCreateWorkflow={() => setIsCreateModalOpen(true)} />
      <WorkflowsStats stats={stats} />

      <WorkflowsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <WorkflowsTable
          workflows={filteredWorkflows}
          onViewDetails={setDetailsWorkflow}
          onEdit={setEditingWorkflow}
          onActivate={handleActivateWorkflow}
          onDeactivate={handleDeactivateWorkflow}
          onDelete={setDeletingWorkflow}
          className="rounded-none border-0 shadow-none"
        />
        <WorkflowsPagination
          total={filteredWorkflows.length}
          pageSize={filteredWorkflows.length}
        />
      </div>

      <WorkflowFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateWorkflow}
        mode="create"
      />

      <WorkflowFormModal
        isOpen={Boolean(editingWorkflow)}
        onClose={() => setEditingWorkflow(null)}
        onSubmit={handleEditWorkflow}
        workflow={editingWorkflow}
        mode="edit"
      />

      <DeleteWorkflowConfirmModal
        isOpen={Boolean(deletingWorkflow)}
        onClose={() => setDeletingWorkflow(null)}
        workflow={deletingWorkflow}
        onConfirm={handleDeleteWorkflow}
      />

      <WorkflowDetailsDrawer
        isOpen={Boolean(detailsWorkflow)}
        onClose={() => setDetailsWorkflow(null)}
        workflow={detailsWorkflow}
      />
    </div>
  )
}
