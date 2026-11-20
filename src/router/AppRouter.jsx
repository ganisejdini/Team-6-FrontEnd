import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import SignInPage from '../pages/SignInPage';
import PersonalInfoPage from '../pages/PersonalInfoPage';
import ConfirmationPage from '../pages/ConfirmationPage';
import ProfilePrivacyPage from '../pages/ProfilePrivacyPage';
import HomePage from '../pages/HomePage';
import CreateExperiencePage from '../pages/CreateExperiencePage';
import ExperienceDetailsPage from '../pages/ExperienceDetailsPage';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/personal-info" element={<PersonalInfoPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      <Route path="/profile-privacy" element={<ProfilePrivacyPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/create-experience" element={<CreateExperiencePage />} />
      <Route path="/experience/:id" element={<ExperienceDetailsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
