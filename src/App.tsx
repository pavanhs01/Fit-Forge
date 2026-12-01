import type { ReactElement } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppProvider, useApp } from "@/lib/store";
import { Gate } from "@/components/Gate";
import { Shell } from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import Onboarding from "@/pages/Onboarding";
import WorkoutPlan from "@/pages/WorkoutPlan";
import Exercises from "@/pages/Exercises";
import Nutrition from "@/pages/Nutrition";
import CheckIn from "@/pages/CheckIn";
import Progress from "@/pages/Progress";
import FitnessTest from "@/pages/FitnessTest";
import Yoga from "@/pages/Yoga";
import SettingsPage from "@/pages/SettingsPage";

function Guarded({ children }: { children: ReactElement }) {
  const { isOnboardingComplete } = useApp();
  return isOnboardingComplete ? children : <Navigate to="/onboarding" replace />;
}

function Routing() {
  const { isOnboardingComplete } = useApp();
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Guarded><Dashboard /></Guarded>} />
        <Route path="/onboarding" element={isOnboardingComplete ? <Navigate to="/" replace /> : <Onboarding />} />
        <Route path="/workout-plan" element={<Guarded><WorkoutPlan /></Guarded>} />
        <Route path="/exercises" element={<Guarded><Exercises /></Guarded>} />
        <Route path="/nutrition" element={<Guarded><Nutrition /></Guarded>} />
        <Route path="/check-in" element={<Guarded><CheckIn /></Guarded>} />
        <Route path="/progress" element={<Guarded><Progress /></Guarded>} />
        <Route path="/fitness-test" element={<Guarded><FitnessTest /></Guarded>} />
        <Route path="/yoga" element={<Guarded><Yoga /></Guarded>} />
        <Route path="/settings" element={<Guarded><SettingsPage /></Guarded>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}

export default function App() {
  return (
    <Gate>
      {(initial, persist) => (
        <AppProvider initial={initial} persist={persist}>
          <HashRouter>
            <Routing />
          </HashRouter>
        </AppProvider>
      )}
    </Gate>
  );
}
