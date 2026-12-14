function csvEscape(value) {
  const text = value == null ? '' : String(value)
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

export function resolveSampleCategoryCode(categories = []) {
  for (const category of categories) {
    if (category?.categoryCode) return category.categoryCode
  }
  return 'CAT-GEN'
}

export function buildQuestionsBulkImportCsv(categoryCode = 'CAT-GEN') {
  const header = [
    'category_code',
    'question_title',
    'question_type',
    'question_text',
    'stem',
    'bloom_level',
    'difficulty_level',
    'choices_json',
    'answer_json',
  ]

  const mcqChoices = JSON.stringify([
    { option_text: 'Paris', is_correct: true, option_sequence: 1 },
    { option_text: 'London', is_correct: false, option_sequence: 2 },
    { option_text: 'Berlin', is_correct: false, option_sequence: 3 },
    { option_text: 'Madrid', is_correct: false, option_sequence: 4 },
  ])

  const rows = [
    [
      categoryCode,
      'Import sample MCQ',
      'mcq',
      'What is the capital of France?',
      'What is the capital of France?',
      1,
      1,
      mcqChoices,
      JSON.stringify({ correct: 'A' }),
    ],
    [
      categoryCode,
      'Import sample short answer',
      'short_answer',
      'What protocol does the web use?',
      'What protocol does the web use?',
      2,
      2,
      '',
      JSON.stringify({
        accepted: ['HTTP', 'http'],
        match: 'case_insensitive',
      }),
    ],
  ]

  return [header, ...rows].map((row) => row.map(csvEscape).join(',')).join('\n')
}

export function downloadQuestionsBulkImportSample(categoryCode) {
  const csv = buildQuestionsBulkImportCsv(categoryCode)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'questions-bulk-import-sample.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
