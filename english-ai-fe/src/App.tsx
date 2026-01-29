import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthForm } from "./features/auth/components/AuthForm";
import { Dashboard } from "./features/dashboard/page/Dashboard";
import { EnglishLevelOnboarding } from "./features/onboarding/pages/EnglishLevelOnboarding";
import './index.css';
import { LoginForm } from "./features/auth/components/LoginForm";
import ReadingPage from "./features/educational-modules/reaading-module/pages/ReadingPage";

function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/register" element={<AuthForm />} />
          <Route path="/login" element={<LoginForm />} />   

          <Route
            path="/onboarding/english-level"
            element={<EnglishLevelOnboarding />}
          />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reading" element={<ReadingPage />} />

          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
