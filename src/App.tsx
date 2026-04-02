import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import AudioAnalysisList from "./pages/AudioAnalysisList"
import AudioAnalysisDetail from "./pages/AudioAnalysisDetail"
import Dashboard from "./pages/Dashboard"
import Clients from "./pages/Clients"
import Settings from "./pages/Settings"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<AudioAnalysisList />} />
          <Route path="analysis/:id" element={<AudioAnalysisDetail />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="clients" element={<Clients />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
