import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddPlant from "./pages/AddPlant";
import EditPlant from "./pages/EditPlant";
import ProtectedRoute from "./components/ProtectedRoute";
import Calendar from "./pages/Calendar";
import HealthAssistant from "./pages/HealthAssistant";
import AIHealthAssistant from "./pages/AIHealthAssistant";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/calendar"
  element={
    <ProtectedRoute>
      <Calendar />
    </ProtectedRoute>
  }
/>

        <Route
          path="/add-plant"
          element={
            <ProtectedRoute>
              <AddPlant />
            </ProtectedRoute>
          }
        />
        <Route
  path="/health"
  element={
    <ProtectedRoute>
      <HealthAssistant />
    </ProtectedRoute>
  }
/>

        <Route
          path="/edit-plant"
          element={
            <ProtectedRoute>
              <EditPlant />
            </ProtectedRoute>
          }
        />
        <Route
  path="/ai-health"
  element={
    <ProtectedRoute>
      <AIHealthAssistant />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
