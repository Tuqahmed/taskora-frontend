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
import {Toaster} from 'react-hot-toast';
import { CheckCircle2, XCircle } from "lucide-react";
import TaskDetails from "./pages/TaskDetails";
import Insights from "./pages/Insights";

function App() {
  return (
    <>
      <Toaster
        position="top-center"
        gutter={10}
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--surface)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            boxShadow: 'var(--shadow)',
            padding: '12px 18px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.95rem',
            fontWeight: 500,
            maxWidth: '420px'
          },
          success: {
            style: {borderLeft: '5px solid var(--plum)'},
            icon: <CheckCircle2 size={20} style={{color: 'var(--plum)'}}/>
          },
          error: {
            duration: 4500,
            style: {borderLeft: '5px solid var(--urgent)'},
            icon: <XCircle size={20} style={{color: 'var(--urgent)'}}/>
          }
        }}
      />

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
          <Route path="/tasks/:taskId" element={<TaskDetails/>}/>
          <Route path="/insights" element={<Insights/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
