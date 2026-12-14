import { t } from '@/common/i18n/t.js'

export const EVALUATOR_NAV_ITEMS = [
  {
    key: 'dashboard',
    labelKey: 'nav.analyticsDashboard',
    pageTitleKey: 'nav.evaluatorDashboard',
    path: '/evaluator/dashboard',
    end: true,
  },
  {
    key: 'categories',
    labelKey: 'nav.categoryQuestionBank',
    path: '/evaluator/categories',
  },
  {
    key: 'question-bank',
    labelKey: 'nav.questionBank',
    path: '/evaluator/question-bank',
  },
  {
    key: 'competencies',
    labelKey: 'nav.competency',
    path: '/evaluator/competencies',
  },
  {
    key: 'exams',
    labelKey: 'nav.examEngine',
    path: '/evaluator/exams',
  },
  {
    key: 'manual-grading',
    labelKey: 'nav.manualEvaluation',
    path: '/evaluator/manual-grading',
  },
  {
    key: 'result-publication',
    labelKey: 'nav.resultPublication',
    path: '/evaluator/result-publication',
  },
  {
    key: 'workflows',
    labelKey: 'nav.approvalWorkflow',
    path: '/evaluator/workflows',
  },
  {
    key: 'account',
    labelKey: 'nav.identity',
    path: '/evaluator/account',
  },
]

export function resolveEvaluatorPageTitle(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  const match = [...EVALUATOR_NAV_ITEMS]
    .sort((a, b) => b.path.length - a.path.length)
    .find((item) => {
      if (item.end) {
        return normalizedPath === item.path
      }

      return (
        normalizedPath === item.path ||
        normalizedPath.startsWith(`${item.path}/`)
      )
    })

  if (!match) return t('nav.analyticsDashboard')
  return t(match.pageTitleKey ?? match.labelKey)
}

export function resolveEvaluatorBreadcrumbs(pathname) {
  const title = resolveEvaluatorPageTitle(pathname)
  const isHome =
    pathname === '/evaluator/dashboard' ||
    pathname === '/evaluator/dashboard/'

  return {
    title,
    isHome,
    homeLabel: t('nav.home'),
    homePath: '/evaluator/dashboard',
  }
}
