import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { getAssessmentModeLabel, getExamTypeLabel } from '../../constants/examConstants.js'
import { useExamEligibility } from '../../hooks/useExamEligibility.js'
import { useExamEnrollments } from '../../hooks/useExamEnrollments.js'
import { useExamStructure } from '../../hooks/useExamStructure.js'
import ExamStatusBadge from '../ExamStatusBadge.jsx'
import { PlusIcon } from '../icons.jsx'
import CreateBlueprintModal from '../modals/CreateBlueprintModal.jsx'
import CreateEnrollmentModal from '../modals/CreateEnrollmentModal.jsx'
import CreateSectionModal from '../modals/CreateSectionModal.jsx'
import DeleteEligibilityConfirmModal from '../modals/DeleteEligibilityConfirmModal.jsx'
import DeleteEnrollmentConfirmModal from '../modals/DeleteEnrollmentConfirmModal.jsx'
import EligibilityChainFormModal from '../modals/EligibilityChainFormModal.jsx'
import ExamEligibilityTable from './ExamEligibilityTable.jsx'
import ExamEnrollmentsTable from './ExamEnrollmentsTable.jsx'
import {
  ExamBlueprintsTable,
  ExamSectionsTable,
} from './ExamStructureTables.jsx'

function DetailItem({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] text-[#64748B]">{label}</span>
      <span className="text-[13px] font-semibold text-[#0A192F]">{value}</span>
    </div>
  )
}

function yesNo(value) {
  return value ? 'نعم' : 'لا'
}

function formatJsonValue(value) {
  if (value == null || value === '') return '—'
  if (typeof value === 'string') return value
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

export default function ExamOverviewTab({ exam }) {
  if (!exam) return null

  return (
    <section className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
      <DetailItem label="كود الامتحان" value={exam.code} />
      <DetailItem label="النوع" value={getExamTypeLabel(exam.type)} />
      <DetailItem label="نمط التقييم" value={getAssessmentModeLabel(exam.assessmentMode)} />
      <DetailItem label="الحالة" value={<ExamStatusBadge status={exam.status} />} />
      <DetailItem label="منشور" value={yesNo(exam.isPublished)} />
      <DetailItem label="عدد الأسئلة" value={exam.totalQuestions} />
      <DetailItem label="مدة الامتحان" value={`${exam.durationMinutes} دقيقة`} />
      <DetailItem label="درجة النجاح" value={`${exam.passMarkPercentage}%`} />
      <DetailItem label="مستوى الصعوبة" value={exam.difficultyTierLevel} />
      <DetailItem label="امتحان تكيفي" value={yesNo(exam.isAdaptive)} />
      <DetailItem label="أسئلة عشوائية" value={yesNo(exam.isRandomized)} />
      <DetailItem label="السماح بالمراجعة بعد الإرسال" value={yesNo(exam.allowReviewAfterSubmit)} />
      <DetailItem label="السماح بتعليم الأسئلة للمراجعة" value={yesNo(exam.allowFlaggingForReview)} />
      <DetailItem label="إظهار المؤقت للمتقدم" value={yesNo(exam.timerVisibleToCandidate)} />
      <DetailItem label="إظهار الإجابات الصحيحة بعد الامتحان" value={yesNo(exam.showCorrectAnswersAfter)} />
      <DetailItem label="تاريخ الإنشاء" value={exam.createdAt} />
      <DetailItem label="تاريخ التحديث" value={exam.updatedAt} />
      <DetailItem label="تاريخ النشر" value={exam.publishedAt} />
      {exam.archivedAt ? <DetailItem label="تاريخ الأرشفة" value={exam.archivedAt} /> : null}
      <div className="sm:col-span-2 xl:col-span-3">
        <DetailItem label="الوصف" value={exam.description || '—'} />
      </div>
      {exam.securityProtocols ? (
        <div className="sm:col-span-2 xl:col-span-3">
          <DetailItem label="security_protocols" value={formatJsonValue(exam.securityProtocols)} />
        </div>
      ) : null}
      {exam.examMetadata ? (
        <div className="sm:col-span-2 xl:col-span-3">
          <DetailItem label="exam_metadata" value={formatJsonValue(exam.examMetadata)} />
        </div>
      ) : null}
    </section>
  )
}

export function ExamStructurePanel({ examId }) {
  const {
    sections,
    blueprints,
    competencies,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createSection,
    createBlueprint,
  } = useExamStructure(examId)

  const [isSectionOpen, setIsSectionOpen] = useState(false)
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false)

  const sectionNameById = Object.fromEntries(sections.map((s) => [s.id, s.name]))
  const competencyNameById = Object.fromEntries(competencies.map((c) => [c.id, c.name]))
  const nextSequence =
    sections.reduce((max, section) => Math.max(max, section.sequence || 0), 0) + 1

  if (isLoading) {
    return <p className="text-sm text-[#64748B]">جاري تحميل بنية الامتحان...</p>
  }

  return (
    <div className="flex flex-col gap-3">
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

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[14px] font-semibold text-[#0A192F]">
              الأقسام ({sections.length})
            </h3>
            <p className="text-[12px] text-[#64748B]">
              بدون قسم واحد على الأقل لن تظهر أسئلة في الجلسة.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsSectionOpen(true)}
            disabled={isSubmitting}
            className={cn(
              'inline-flex h-5 shrink-0 items-center gap-1 rounded-2xl bg-[#14B8A6] px-3',
              'text-[12px] font-semibold text-white hover:bg-[#0D9488]',
              'disabled:cursor-not-allowed disabled:opacity-60',
            )}
          >
            <span>إضافة قسم</span>
            <PlusIcon className="shrink-0 text-white" />
          </button>
        </div>
        <ExamSectionsTable sections={sections} />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[14px] font-semibold text-[#0A192F]">
              Blueprints ({blueprints.length})
            </h3>
            <p className="text-[12px] text-[#64748B]">
              للكفاءة الواحدة في القسم استخدم وزن 100%.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsBlueprintOpen(true)}
            disabled={isSubmitting || sections.length === 0}
            className={cn(
              'inline-flex h-5 shrink-0 items-center gap-1 rounded-2xl bg-[#14B8A6] px-3',
              'text-[12px] font-semibold text-white hover:bg-[#0D9488]',
              'disabled:cursor-not-allowed disabled:opacity-60',
            )}
          >
            <span>إضافة Blueprint</span>
            <PlusIcon className="shrink-0 text-white" />
          </button>
        </div>
        <ExamBlueprintsTable
          blueprints={blueprints}
          getSectionName={(id) => sectionNameById[id] || id}
          getCompetencyName={(id) => competencyNameById[id] || id}
        />
      </div>

      <CreateSectionModal
        isOpen={isSectionOpen}
        onClose={() => setIsSectionOpen(false)}
        onSubmit={createSection}
        nextSequence={nextSequence}
        isSubmitting={isSubmitting}
      />

      <CreateBlueprintModal
        isOpen={isBlueprintOpen}
        onClose={() => setIsBlueprintOpen(false)}
        onSubmit={createBlueprint}
        sections={sections}
        competencies={competencies}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}

export function ExamEnrollmentsPanel({ examId }) {
  const {
    enrollments,
    users,
    cohorts,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createEnrollment,
    removeEnrollment,
  } = useExamEnrollments(examId)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [deletingEnrollment, setDeletingEnrollment] = useState(null)

  const handleDelete = async (enrollment) => {
    try {
      await removeEnrollment(enrollment)
      setDeletingEnrollment(null)
    } catch {
      // Hook handles error.
    }
  }

  if (isLoading) {
    return <p className="text-sm text-[#64748B]">جاري تحميل المسجلين...</p>
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-semibold text-[#0A192F]">المسجلون ({enrollments.length})</h3>
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className={cn(
            'inline-flex h-5 items-center gap-1 rounded-2xl bg-[#14B8A6] px-3',
            'text-[12px] font-semibold text-white hover:bg-[#0D9488]',
          )}
        >
          <span>إضافة مسجل</span>
          <PlusIcon className="shrink-0 text-white" />
        </button>
      </div>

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

      <ExamEnrollmentsTable
        enrollments={enrollments}
        isSubmitting={isSubmitting}
        onDelete={setDeletingEnrollment}
      />

      <CreateEnrollmentModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={createEnrollment}
        users={users}
        cohorts={cohorts}
        isSubmitting={isSubmitting}
      />

      <DeleteEnrollmentConfirmModal
        isOpen={Boolean(deletingEnrollment)}
        onClose={() => setDeletingEnrollment(null)}
        enrollment={deletingEnrollment}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}

export function ExamEligibilityPanel({ examId }) {
  const {
    chains,
    prerequisiteExams,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createChain,
    updateChain,
    removeChain,
  } = useExamEligibility(examId)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createError, setCreateError] = useState('')
  const [editingChain, setEditingChain] = useState(null)
  const [editError, setEditError] = useState('')
  const [deletingChain, setDeletingChain] = useState(null)
  const [deleteError, setDeleteError] = useState('')

  const nextStepNumber =
    chains.reduce((max, chain) => Math.max(max, chain.stepNumber), 0) + 1

  const handleCreate = async (form) => {
    setCreateError('')
    try {
      await createChain(form)
      setIsCreateOpen(false)
    } catch (requestError) {
      setCreateError(requestError.message)
      throw requestError
    }
  }

  const handleEdit = async (form) => {
    setEditError('')
    try {
      await updateChain(editingChain.id, form)
      setEditingChain(null)
    } catch (requestError) {
      setEditError(requestError.message)
      throw requestError
    }
  }

  const handleDelete = async (chain) => {
    setDeleteError('')
    try {
      await removeChain(chain)
      setDeletingChain(null)
    } catch (requestError) {
      setDeleteError(requestError.message)
      throw requestError
    }
  }

  if (isLoading) {
    return <p className="text-sm text-[#64748B]">جاري تحميل شروط الأهلية...</p>
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[14px] font-semibold text-[#0A192F]">
            شروط الأهلية ({chains.length})
          </h3>
          <p className="text-[12px] text-[#64748B]">
            الشروط التي يجب تحقيقها قبل التسجيل أو دخول هذا الامتحان.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          disabled={isSubmitting}
          className={cn(
            'inline-flex h-5 shrink-0 items-center gap-1 rounded-2xl bg-[#14B8A6] px-3',
            'text-[12px] font-semibold text-white hover:bg-[#0D9488]',
            'disabled:cursor-not-allowed disabled:opacity-60',
          )}
        >
          <span>إضافة شرط</span>
          <PlusIcon className="shrink-0 text-white" />
        </button>
      </div>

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

      <ExamEligibilityTable
        chains={chains}
        isSubmitting={isSubmitting}
        onEdit={setEditingChain}
        onDelete={setDeletingChain}
      />

      <EligibilityChainFormModal
        isOpen={isCreateOpen}
        onClose={() => {
          setCreateError('')
          setIsCreateOpen(false)
        }}
        onSubmit={handleCreate}
        mode="create"
        nextStepNumber={nextStepNumber}
        prerequisiteExams={prerequisiteExams}
        isSubmitting={isSubmitting}
        apiError={createError}
      />

      <EligibilityChainFormModal
        isOpen={Boolean(editingChain)}
        onClose={() => {
          setEditError('')
          setEditingChain(null)
        }}
        onSubmit={handleEdit}
        chain={editingChain}
        mode="edit"
        prerequisiteExams={prerequisiteExams}
        isSubmitting={isSubmitting}
        apiError={editError}
      />

      <DeleteEligibilityConfirmModal
        isOpen={Boolean(deletingChain)}
        onClose={() => {
          setDeleteError('')
          setDeletingChain(null)
        }}
        chain={deletingChain}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
        apiError={deleteError}
      />
    </div>
  )
}
