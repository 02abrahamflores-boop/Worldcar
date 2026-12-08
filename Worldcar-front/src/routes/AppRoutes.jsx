import { Route, Routes } from "react-router-dom";
import AccountsManager from "../views/AccountsManager.jsx";
import Dashboard from "../views/Dashboard.jsx";
import Login from "../views/login.jsx";
import NotFound from "../views/NotFound.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/config/user" element={<AccountsManager />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
