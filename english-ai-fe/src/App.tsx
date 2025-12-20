import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthForm } from "./components/AuthForm/AuthForm";
import { Dashboard } from "./components/Dashboard";
import { OnboardingChecker } from "./components/OnboardingChecker/OnboardingHecker";
import { EnglishLevelOnboarding } from "./LavelPage";

function App() {
  return (
    <BrowserRouter>
      <OnboardingChecker>
        <Routes>
          {/* Публічні маршрути */}
          <Route path="/register" element={<AuthForm />} />
          {/* <Route path="/login" element={<LoginForm />} /> */}

          {/* Захищені маршрути */}
          <Route
            path="/onboarding/english-level"
            element={<EnglishLevelOnboarding />}
          />

          <Route path="/dashboard" element={<Dashboard />} />

          {/* Редірект на логін за замовчуванням */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </OnboardingChecker>
    </BrowserRouter>
  );
}

export default App;
