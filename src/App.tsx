import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// 1. Lazy load components with default exports
const Layout = lazy(() => import("./layout/Index"));
const RegistrationForm = lazy(() => import("./pages/Registration"));
const ApplicationForm = lazy(() => import("./pages/Application"));
const AdminLoginPage = lazy(() => import("./components/admin/adminlogin"));
const CandidateLayout = lazy(() => import('./layout/Layout'));
const CandidateDashboard = lazy(() => import('./pages/CandidateDashboard'));
const AdminLayout = lazy(() => import('./layout/admin/Layout'));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const UserDetails = lazy(() => import("./pages/UserDetails"));
const NotFoundPage = lazy(()=> import("./pages/NotFoundPage"))

const BulkNotifications = lazy(() => import("./pages/BulkNotifications"));
 

// 2. Lazy load components with NAMED exports using .then()
const HomePage = lazy(() => import("./pages/HomePage").then(module => ({ default: module.HomePage })));
const LoginPage = lazy(() => import("./pages/Login").then(module => ({ default: module.LoginPage })));
const ForgotPasswordPage = lazy(() => import("./pages/Login").then(module => ({ default: module.ForgotPasswordPage })));

//add new page  
const RegistrationClosed = lazy(()=> import('./pages/RegistrationClosed'));
import  { useRegistrationClosed, useRegistrationNotOpenYet } from './config/registrationConfig';

const RegistrationRoute = () => {
  const closed = useRegistrationClosed();
  const notOpenYet = useRegistrationNotOpenYet();
  if (closed) return <RegistrationClosed />;
  // Registration link is not active yet (see REGISTRATION_OPEN_AT in config)
  if (notOpenYet) return <Navigate to="/" replace />;
  return <RegistrationForm />;
};

// 3. Create a fallback UI to show while the chunk is downloading
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0076b6] border-t-transparent"></div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      {/* 4. Wrap Routes in Suspense */}
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Layout wrapper */}
          <Route path="/" element={<Layout />}>
            {/* Default route (/) */}
            <Route index element={<HomePage />} />
            {/* <Route path="/register" element={<RegistrationForm />} /> */}
            <Route path="/register" element={<RegistrationRoute />} />
            <Route path="/admin-login" element={<AdminLoginPage />} />

            <Route path="login" element={<LoginPage />} />
            <Route path="forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="candidate/:id" element={<UserDetails />} />
             <Route path="notifications" element={<BulkNotifications />} />
          </Route>

          <Route path="/candidate" element={<CandidateLayout />}>
            <Route index element={<CandidateDashboard />} />
            <Route path="application" element={<ApplicationForm />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;