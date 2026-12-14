import { Route } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage.jsx'
import UsersPage from '../pages/UsersPage.jsx'
import UserDetailsPage from '../pages/UserDetailsPage.jsx'
import RolesPage from '../pages/RolesPage.jsx'
import SecurityPoliciesPage from '../pages/SecurityPoliciesPage.jsx'
import GroupsPage from '../pages/GroupsPage.jsx'
import ExamsPage from '../pages/ExamsPage.jsx'
import ExamDetailsPage from '../pages/ExamDetailsPage.jsx'
import TestSessionsPage from '../pages/TestSessionsPage.jsx'
import PenaltiesPage from '../pages/PenaltiesPage.jsx'
import ResultsPage from '../pages/ResultsPage.jsx'
import CertificatesPage from '../pages/CertificatesPage.jsx'
import WorkflowsPage from '../pages/WorkflowsPage.jsx'
import AccountPage from '../pages/AccountPage.jsx'
import CompetenciesPage from '../pages/CompetenciesPage.jsx'
import QuestionsPage from '../pages/QuestionsPage.jsx'
import QuestionCategoriesPage from '../pages/QuestionCategoriesPage.jsx'

export const tenantAdminRoutes = (
  <>
    <Route index element={<DashboardPage />} />
    <Route path="users" element={<UsersPage />} />
    <Route path="users/:userId" element={<UserDetailsPage />} />
    <Route path="roles" element={<RolesPage />} />
    <Route path="security-policies" element={<SecurityPoliciesPage />} />
    <Route path="groups" element={<GroupsPage />} />
    <Route path="competencies" element={<CompetenciesPage />} />
    <Route path="questions" element={<QuestionsPage />} />
    <Route path="question-categories" element={<QuestionCategoriesPage />} />
    <Route path="exams" element={<ExamsPage />} />
    <Route path="exams/:examId" element={<ExamDetailsPage />} />
    <Route path="test-sessions" element={<TestSessionsPage />} />
    <Route path="penalty-rules" element={<PenaltiesPage />} />
    <Route path="results" element={<ResultsPage />} />
    <Route path="certificates" element={<CertificatesPage />} />
    <Route path="workflows" element={<WorkflowsPage />} />
    <Route path="account" element={<AccountPage />} />
  </>
)
