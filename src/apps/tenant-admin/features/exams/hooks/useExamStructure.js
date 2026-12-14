import { useCallback, useEffect, useState } from 'react'
import { listCompetencyTree } from '../../competencies/services/competencyService.js'
import { getApiErrorMessage } from '../mappers/examMapper.js'
import {
  createExamBlueprint,
  createExamSection,
  listExamBlueprints,
  listExamSections,
} from '../services/examStructureService.js'

export function useExamStructure(examId) {
  const [sections, setSections] = useState([])
  const [blueprints, setBlueprints] = useState([])
  const [competencies, setCompetencies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchAll = useCallback(async () => {
    if (!examId) return

    setIsLoading(true)
    setError('')

    try {
      const [sectionItems, blueprintItems, competencyItems] = await Promise.all([
        listExamSections(examId),
        listExamBlueprints(examId),
        listCompetencyTree().catch(() => []),
      ])
      setSections(sectionItems)
      setBlueprints(blueprintItems)
      setCompetencies(competencyItems)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل بنية الامتحان.'))
      setSections([])
      setBlueprints([])
    } finally {
      setIsLoading(false)
    }
  }, [examId])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  useEffect(() => {
    if (!successMessage) return undefined
    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const createSection = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await createExamSection(examId, form)
        await fetchAll()
        setSuccessMessage('تم إنشاء القسم بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء القسم.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [examId, fetchAll],
  )

  const createBlueprint = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await createExamBlueprint(examId, form)
        await fetchAll()
        setSuccessMessage('تم إنشاء الـ Blueprint بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء مخطط الأسئلة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [examId, fetchAll],
  )

  return {
    sections,
    blueprints,
    competencies,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createSection,
    createBlueprint,
    refetch: fetchAll,
  }
}
