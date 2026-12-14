import { Navigate, Route } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage.jsx'
import CategoriesPage from '../pages/CategoriesPage.jsx'
import QuestionBankPage from '../pages/QuestionBankPage.jsx'
import CompetenciesPage from '../pages/CompetenciesPage.jsx'
import ExamsPage from '../pages/ExamsPage.jsx'
import ExamDetailsPage from '../pages/ExamDetailsPage.jsx'
import ManualGradingPage from '../pages/ManualGradingPage.jsx'
import ResultPublicationPage from '../pages/ResultPublicationPage.jsx'
import WorkflowsPage from '../pages/WorkflowsPage.jsx'
import AccountPage from '../pages/AccountPage.jsx'

export const evaluatorRoutes = (
  <>
    <Route index element={<Navigate to="dashboard" replace />} />
    <Route path="dashboard" element={<DashboardPage />} />
    <Route path="categories" element={<CategoriesPage />} />
    <Route path="question-bank" element={<QuestionBankPage />} />
    <Route path="competencies" element={<CompetenciesPage />} />
    <Route path="exams" element={<ExamsPage />} />
    <Route path="exams/:examId" element={<ExamDetailsPage />} />
    <Route path="manual-grading" element={<ManualGradingPage />} />
    <Route path="result-publication" element={<ResultPublicationPage />} />
    <Route path="workflows" element={<WorkflowsPage />} />
    <Route path="account" element={<AccountPage />} />
  </>
)
