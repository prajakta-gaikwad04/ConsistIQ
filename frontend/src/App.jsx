import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import CreateTask from './pages/CreateTask';
import UpdateTask from './pages/updateTask';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';

import Layout from './components/Layout';

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Auth Pages */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Pages */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/tasks"
          element={
            <Layout>
              <Tasks />
            </Layout>
          }
        />

        <Route
          path="/create-task"
          element={
            <Layout>
              <CreateTask />
            </Layout>
          }
        />

        <Route
          path="/update-task/:id"
          element={
            <Layout>
              <UpdateTask />
            </Layout>
          }
        />

        <Route
          path="/notifications"
          element={
            <Layout>
              <Notifications />
            </Layout>
          }
        />

        <Route
          path="/analytics"
          element={
            <Layout>
              <Analytics />
            </Layout>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;