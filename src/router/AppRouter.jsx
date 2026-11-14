import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import EntryPage from '../pages/EntryPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import HomePage from '../pages/HomePage.jsx';
import CreateExperiencePage from '../pages/CreateExperiencePage.jsx';
import ExperienceDetailsPage from '../pages/ExperienceDetailsPage.jsx';
import AddUserPage from '../pages/AddUserPage.jsx';
import PersonalInfoPage from '../pages/PersonalInfoPage.jsx';
import ProfilePrivacyPage from '../pages/ProfilePrivacyPage.jsx';

/** All screens of the app. */
export default function AppRouter() {
  const p = (el) => <ProtectedRoute>{el}</ProtectedRoute>;
  return (
    <Routes>
      <Route path="/" element={<EntryPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={p(<HomePage />)} />
      <Route path="/experiences/new" element={p(<CreateExperiencePage />)} />
      <Route path="/experiences/:id" element={p(<ExperienceDetailsPage />)} />
      <Route path="/experiences/:id/add-user" element={p(<AddUserPage />)} />
      <Route path="/profile" element={p(<PersonalInfoPage />)} />
      <Route path="/profile/privacy" element={p(<ProfilePrivacyPage />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
