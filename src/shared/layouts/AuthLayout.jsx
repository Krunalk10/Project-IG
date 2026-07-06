// shared/layouts/AuthLayout.jsx
import { Outlet } from "react-router-dom";

const AuthLayout = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <Outlet /> {/* login page renders here — no Header/Footer */}
  </div>
);

export default AuthLayout;
