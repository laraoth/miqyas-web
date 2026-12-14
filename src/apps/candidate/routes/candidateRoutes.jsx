import { Navigate, Route } from 'react-router-dom'
import CandidateLayout from '../layouts/CandidateLayout.jsx'
import ExamFlowLayout from '../layouts/ExamFlowLayout.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import AssessmentsPage from '../pages/AssessmentsPage.jsx'
import AssessmentDetailsViewPage from '../pages/AssessmentDetailsViewPage.jsx'
import AssessmentSetupPage from '../pages/AssessmentSetupPage.jsx'
import ForensicsCheckpointPage from '../pages/ForensicsCheckpointPage.jsx'
import ExamSessionPage from '../pages/ExamSessionPage.jsx'
import ExamSubmitPage from '../pages/ExamSubmitPage.jsx'
import ExamResultPage from '../pages/ExamResultPage.jsx'
import AnalyticsPage from '../pages/AnalyticsPage.jsx'
import SettingsPage from '../pages/SettingsPage.jsx'

export const candidateShellRoutes = (
  <>
    <Route element={<CandidateLayout />}>
      <Route index element={<DashboardPage />} />
      <Route path="assessments" element={<AssessmentsPage />} />
      <Route path="assessments/:examId" element={<AssessmentDetailsViewPage />} />
      <Route path="analytics" element={<AnalyticsPage />} />
      <Route path="settings" element={<SettingsPage />} />
    </Route>

    <Route element={<ExamFlowLayout />}>
      <Route path="assessments/:examId/setup" element={<AssessmentSetupPage />} />
      <Route path="assessments/:examId/checkpoint" element={<ForensicsCheckpointPage />} />
      <Route path="exam/:sessionId" element={<ExamSessionPage />} />
      <Route path="exam/:sessionId/submit" element={<ExamSubmitPage />} />
      <Route path="exam/:sessionId/result" element={<ExamResultPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/candidate" replace />} />
  </>
)
