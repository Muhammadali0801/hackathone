import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SignUpForm from "./Components/SignUp"
import Login from "./Components/Login"
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUpForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App