import { Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import SignupPage from "./pages/auth/SignupPage";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignupPage />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout/>
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/tasks" element={<h1>Tasks</h1>}/>
        <Route path="/board" element={<h1>Board</h1>}/>
        <Route path="/categories" element={<h1>Categories</h1>}/>
      </Route>
    </Routes>
  );
}

export default App;
