import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import ShiftPage from "./pages/ShiftPage";
import VacationPage from "./pages/VacationPage";
import LogoutPage from "./pages/LogoutPage";
import EmployeePage from "./pages/EmployeePage";
import SignupPage from "./pages/SignupPage";

function App() {
  return (
    <>


      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/shift" element={<ShiftPage />} />
          <Route path="/vacation" element={<VacationPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="/employee" element={<EmployeePage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;

