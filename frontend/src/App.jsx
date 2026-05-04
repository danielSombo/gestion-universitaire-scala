import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Teachers from './pages/Teachers'
import Formations from './pages/Formations'
import Inscriptions from './pages/Inscriptions'
import Grades from './pages/Grades'
import Absences from './pages/Absences'
import Schedule from './pages/Schedule'
import Payments from './pages/Payments'
import Analytics from './pages/Analytics'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/formations" element={<Formations />} />
        <Route path="/inscriptions" element={<Inscriptions />} />
        <Route path="/grades" element={<Grades />} />
        <Route path="/absences" element={<Absences />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Layout>
  )
}

export default App