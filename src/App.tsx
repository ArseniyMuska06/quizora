import HomePage from './pages/HomePage/HomePage'
import './App.css'
import { Routes, Route } from 'react-router'
import TestPage from './pages/TestPage/TestPage'
import CreateTestPage from './pages/CreateTestPage/CreateTestPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:testId" element={<TestPage />} />
      <Route path='/create' element={<CreateTestPage />} />
    </Routes>
  )
}

export default App