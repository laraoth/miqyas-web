import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import {
  applyWorkflowApproval,
  applyWorkflowRejection,
  buildWorkflowFromForm,
  computeWorkflowStats,
  RECENT_WORKFLOW_ACTIVITIES,
  WORKFLOWS_DATA,
  workflowMatchesFilters,
  workflowMatchesTab,
} from '../constants/workflowsData.js'
import ApproveWorkflowModal from './modals/ApproveWorkflowModal.jsx'
import CreateWorkflowModal from './modals/CreateWorkflowModal.jsx'
import RejectWorkflowModal from './modals/RejectWorkflowModal.jsx'
import RecentWorkflowActivity from './RecentWorkflowActivity.jsx'
import WorkflowDetailsDrawer from './WorkflowDetailsDrawer.jsx'
import WorkflowsFilters from './WorkflowsFilters.jsx'
import WorkflowsPageHeader from './WorkflowsPageHeader.jsx'
import WorkflowsStats from './WorkflowsStats.jsx'
import WorkflowsTable from './WorkflowsTable.jsx'
import WorkflowsTabs from './WorkflowsTabs.jsx'

export default function WorkflowsView({ className }) {
  const [workflows, setWorkflows] = useState(WORKFLOWS_DATA)
  const [activities, setActivities] = useState(RECENT_WORKFLOW_ACTIVITIES)
  const [activeTab, setActiveTab] = useState('all')

  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [detailsWorkflow, setDetailsWorkflow] = useState(null)
  const [approvingWorkflow, setApprovingWorkflow] = useState(null)
  const [rejectingWorkflow, setRejectingWorkflow] = useState(null)

  const stats = useMemo(() => computeWorkflowStats(workflows), [workflows])

  const filters = { searchQuery, typeFilter, statusFilter }

  const filteredWorkflows = useMemo(
    () =>
      workflows.filter(
        (workflow) => workflowMatchesTab(workflow, activeTab) && workflowMatchesFilters(workflow, filters),
      ),
    [workflows, activeTab, searchQuery, typeFilter, statusFilter],
  )

  const pendingCount = workflows.filter((workflow) => workflow.status === 'pending').length

  const prependActivity = (activity) => {
    setActivities((current) => [activity, ...current.slice(0, 3)])
  }

  const updateWorkflowInState = (updatedWorkflow) => {
    setWorkflows((current) =>
      current.map((item) => (item.id === updatedWorkflow.id ? updatedWorkflow : item)),
    )
    if (detailsWorkflow?.id === updatedWorkflow.id) {
      setDetailsWorkflow(updatedWorkflow)
    }
  }

  const handleCreateWorkflow = (form) => {
    const newWorkflow = buildWorkflowFromForm(form)
    setWorkflows((current) => [newWorkflow, ...current])
    prependActivity({
      id: `act-${Date.now()}`,
      title: 'طلب جديد بانتظار الموافقة',
      description: `${newWorkflow.workflowId} • ${newWorkflow.relatedEntity.label} — الآن`,
      borderColor: 'border-[#F59E0B]',
      fillColor: 'bg-[#F59E0B]',
    })
  }

  const handleApprove = (workflow, comment) => {
    const updated = applyWorkflowApproval(workflow, comment)
    updateWorkflowInState(updated)
    prependActivity({
      id: `act-${Date.now()}`,
      title: 'تم اعتماد طلب سير العمل',
      description: `${workflow.workflowId} • ${workflow.relatedEntity.label} — الآن`,
      borderColor: 'border-[#14B8A6]',
      fillColor: 'bg-[#14B8A6]',
    })
  }

  const handleReject = (workflow, reason) => {
    const updated = applyWorkflowRejection(workflow, reason)
    updateWorkflowInState(updated)
    prependActivity({
      id: `act-${Date.now()}`,
      title: 'تم رفض طلب سير العمل',
      description: `${workflow.workflowId} • ${workflow.relatedEntity.label} — الآن`,
      borderColor: 'border-[#EF4444]',
      fillColor: 'bg-[#EF4444]',
    })
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab !== 'all') {
      setStatusFilter(tab)
    } else {
      setStatusFilter('all')
    }
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <WorkflowsPageHeader onCreateWorkflow={() => setIsCreateModalOpen(true)} />
      <WorkflowsStats stats={stats} />
      <WorkflowsTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        pendingCount={pendingCount}
      />
      <WorkflowsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <WorkflowsTable
        workflows={filteredWorkflows}
        onViewDetails={setDetailsWorkflow}
        onApprove={setApprovingWorkflow}
        onReject={setRejectingWorkflow}
      />
      <RecentWorkflowActivity activities={activities} />

      <CreateWorkflowModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateWorkflow}
      />

      <WorkflowDetailsDrawer
        isOpen={Boolean(detailsWorkflow)}
        onClose={() => setDetailsWorkflow(null)}
        workflow={detailsWorkflow}
      />

      <ApproveWorkflowModal
        isOpen={Boolean(approvingWorkflow)}
        onClose={() => setApprovingWorkflow(null)}
        workflow={approvingWorkflow}
        onConfirm={handleApprove}
      />

      <RejectWorkflowModal
        isOpen={Boolean(rejectingWorkflow)}
        onClose={() => setRejectingWorkflow(null)}
        workflow={rejectingWorkflow}
        onConfirm={handleReject}
      />
    </div>
  )
}
