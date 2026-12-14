export function CategoriesStatIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75v10.5A2.25 2.25 0 0118.75 19.5H5.25A2.25 2.25 0 013 17.25V6.75zM7.5 8.25h9v1.5h-9v-1.5zm0 3h9v1.5h-9v-1.5zm0 3h6v1.5h-6v-1.5z" />
    </svg>
  )
}

export function QuestionsStatIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75S17.385 21.75 12 21.75 2.25 17.385 2.25 12 6.615 2.25 12 2.25zm0 4.5a.75.75 0 00-.75.75v.008c0 .414.336.75.75.75a.75.75 0 00.75-.75V7.5A.75.75 0 0012 6.75zm-1.125 3.75a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm1.125 4.5a.75.75 0 00-.75.75v3a.75.75 0 001.5 0v-3a.75.75 0 00-.75-.75z" />
    </svg>
  )
}

export function CompetenciesStatIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  )
}

export function ExamsStatIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.25 3A2.25 2.25 0 003 5.25v13.5A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V8.25a2.25 2.25 0 00-.659-1.591l-3.75-3.75A2.25 2.25 0 0015.75 2.25H5.25zM7.5 9.75h9v1.5h-9v-1.5zm0 3h6v1.5h-6v-1.5z" />
    </svg>
  )
}

export function GradingStatIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zM18 14.25v4.125A2.25 2.25 0 0115.75 20.625H5.25A2.25 2.25 0 013 18.375V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
  )
}

export const STAT_ICONS = {
  categories: CategoriesStatIcon,
  questions: QuestionsStatIcon,
  competencies: CompetenciesStatIcon,
  exams: ExamsStatIcon,
  grading: GradingStatIcon,
}
