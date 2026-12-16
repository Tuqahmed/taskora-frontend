import { Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import SignupPage from "./pages/auth/SignupPage";
import Dashboard from "./pages/Dashboard";
import Tasks from './pages/Tasks'
import TaskFormPage from "./pages/TaskFormPage";
import Kanban from "./pages/Kanban";
import Categories from "./pages/Categories";
import Members from "./pages/Members";
import Calendar from "./pages/Calendar";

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
        <Route path="/tasks" element={<Tasks/>}/>
        <Route path="/tasks/new" element={<TaskFormPage/>}/>
        <Route path="/tasks/:taskId/edit" element={<TaskFormPage/>}/>
        <Route path="/board" element={<Kanban/>}/>
        <Route path="/categories" element={<Categories/>}/>
        <Route path="/members" element={<Members/>}/>
        <Route path="/calendar" element={<Calendar/>}/>
      </Route>
    </Routes>
  );
}

export default App;
