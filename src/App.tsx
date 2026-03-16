import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './domain/authStore'
import { RegisterStoreProvider } from './domain/registerStore'
import { AuthLayout } from './ui/auth/AuthLayout'
import { LoginPage } from './ui/auth/LoginPage'
import { RequireAuth } from './ui/auth/RequireAuth'
import { SignupPage } from './ui/auth/SignupPage'
import { AppShell } from './ui/AppShell'
import { DashboardPage } from './ui/pages/DashboardPage'
import { AttendancePage } from './ui/pages/AttendancePage'
import { CellStructurePage } from './ui/pages/CellStructurePage'
import { MembersPage } from './ui/pages/MembersPage'
import { PrintPage } from './ui/pages/PrintPage'
import { ProfilesPage } from './ui/pages/ProfilesPage'
import { WeeklyReportsPage } from './ui/pages/WeeklyReportsPage'

export default function App() {
  return (
    <AuthProvider>
      <RegisterStoreProvider>
        <Routes>
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignupPage />} />
            <Route index element={<Navigate to="/auth/login" replace />} />
          </Route>

          <Route
            element={
              <RequireAuth>
                <AppShell />
              </RequireAuth>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/leaders" element={<ProfilesPage />} />
            <Route path="/cell" element={<CellStructurePage />} />
            <Route path="/database" element={<MembersPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/weekly" element={<WeeklyReportsPage />} />
            <Route path="/print" element={<PrintPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </RegisterStoreProvider>
    </AuthProvider>
  )
}

