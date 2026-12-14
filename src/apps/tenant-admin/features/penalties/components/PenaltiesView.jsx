import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { usePenaltyRules } from '../hooks/usePenaltyRules.js'
import { buildPenaltyStats } from '../mappers/penaltyRuleMapper.js'
import AppliedSanctionsPanel from './AppliedSanctionsPanel.jsx'
import PenaltiesPageHeader from './PenaltiesPageHeader.jsx'
import PenaltiesPagination from './PenaltiesPagination.jsx'
import PenaltiesStats from './PenaltiesStats.jsx'
import PenaltiesTabs from './PenaltiesTabs.jsx'
import PenaltyRulesTable from './PenaltyRulesTable.jsx'
import RuleDetailsDrawer from './RuleDetailsDrawer.jsx'
import DeleteRuleConfirmModal from './modals/DeleteRuleConfirmModal.jsx'
import RuleFormModal from './modals/RuleFormModal.jsx'
import { PlusIcon } from './icons.jsx'

export default function PenaltiesView({ className }) {
  const {
    rules,
    isLoading,
    error,
    isSubmitting,
    fetchRuleDetails,
    createRule,
    updateRule,
    removeRule,
    activateRule,
    deactivateRule,
  } = usePenaltyRules()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [createError, setCreateError] = useState('')
  const [editingRule, setEditingRule] = useState(null)
  const [editError, setEditError] = useState('')
  const [deletingRule, setDeletingRule] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [detailsRule, setDetailsRule] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')
  const [activeTab, setActiveTab] = useState('rules')

  const stats = useMemo(() => buildPenaltyStats(rules), [rules])

  const handleCreateRule = async (_rule, form) => {
    setCreateError('')

    try {
      await createRule(form)
      setIsCreateModalOpen(false)
    } catch (requestError) {
      setCreateError(requestError.message)
      throw requestError
    }
  }

  const handleEditRule = async (rule, form) => {
    setEditError('')

    try {
      const updated = await updateRule(rule.id, {
        ...form,
        percentage: rule.percentage,
        isCumulative: rule.isCumulative,
      })
      setEditingRule(null)

      if (detailsRule?.id === rule.id) {
        setDetailsRule(updated)
      }
    } catch (requestError) {
      setEditError(requestError.message)
      throw requestError
    }
  }

  const handleViewDetails = async (rule) => {
    setDetailsRule(rule)
    setDetailsLoading(true)
    setDetailsError('')

    try {
      const detail = await fetchRuleDetails(rule.id)
      setDetailsRule(detail)
    } catch (requestError) {
      setDetailsError(requestError.message)
    } finally {
      setDetailsLoading(false)
    }
  }

  const handleActivateRule = async (rule) => {
    try {
      const updated = await activateRule(rule.id)
      if (detailsRule?.id === rule.id) {
        setDetailsRule(updated)
      }
    } catch {
      // List-level error banner is set by the hook.
    }
  }

  const handleDeactivateRule = async (rule) => {
    try {
      const updated = await deactivateRule(rule.id)
      if (detailsRule?.id === rule.id) {
        setDetailsRule(updated)
      }
    } catch {
      // List-level error banner is set by the hook.
    }
  }

  const handleDeleteRule = async (rule) => {
    setDeleteError('')

    try {
      await removeRule(rule.id)
      setDeletingRule(null)

      if (detailsRule?.id === rule.id) {
        setDetailsRule(null)
      }
    } catch (requestError) {
      setDeleteError(requestError.message)
      throw requestError
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <PenaltiesPageHeader />
      <PenaltiesTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'rules' ? (
        <>
          <PenaltiesStats stats={stats} />

          {error ? (
            <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {error}
            </div>
          ) : null}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              disabled={isSubmitting}
              className={cn(
                'inline-flex h-5 shrink-0 items-center gap-1.5 rounded-2xl bg-[#14B8A6] px-3',
                'text-[13px] font-semibold leading-5 text-white',
                'shadow-[0_10px_15px_-3px_rgba(20,184,166,0.2),0_4px_6px_-4px_rgba(20,184,166,0.2)]',
                'transition-colors duration-base hover:bg-[#0D9488]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]',
                'disabled:cursor-not-allowed disabled:opacity-60',
              )}
            >
              <span>إنشاء قاعدة جديدة</span>
              <PlusIcon className="shrink-0 text-white" />
            </button>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
            <PenaltyRulesTable
              rules={rules}
              isLoading={isLoading}
              onViewDetails={handleViewDetails}
              onEdit={setEditingRule}
              onActivate={handleActivateRule}
              onDeactivate={handleDeactivateRule}
              onDelete={setDeletingRule}
              className="rounded-none border-0 shadow-none"
            />
            <PenaltiesPagination
              total={rules.length}
              pageSize={rules.length || 1}
              itemLabel="قاعدة"
            />
          </div>
        </>
      ) : (
        <AppliedSanctionsPanel />
      )}

      <RuleFormModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setCreateError('')
          setIsCreateModalOpen(false)
        }}
        onSubmit={handleCreateRule}
        mode="create"
        isSubmitting={isSubmitting}
        apiError={createError}
      />

      <RuleFormModal
        isOpen={Boolean(editingRule)}
        onClose={() => {
          setEditError('')
          setEditingRule(null)
        }}
        onSubmit={handleEditRule}
        rule={editingRule}
        mode="edit"
        isSubmitting={isSubmitting}
        apiError={editError}
      />

      <DeleteRuleConfirmModal
        isOpen={Boolean(deletingRule)}
        onClose={() => {
          setDeleteError('')
          setDeletingRule(null)
        }}
        rule={deletingRule}
        onConfirm={handleDeleteRule}
        isSubmitting={isSubmitting}
        apiError={deleteError}
      />

      <RuleDetailsDrawer
        isOpen={Boolean(detailsRule)}
        onClose={() => {
          setDetailsRule(null)
          setDetailsError('')
        }}
        rule={detailsRule}
        isLoading={detailsLoading}
        error={detailsError}
      />
    </div>
  )
}
