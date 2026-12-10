import HomePage from './pages/HomePage/HomePage'
import './App.css'
import { Routes, Route } from 'react-router'
import TestPage from './pages/TestPage/TestPage'
import CreateTestPage from './pages/CreateTestPage/CreateTestPage'
import TestManager from './pages/TestManager/TestManager'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:testId" element={<TestPage />} />
      <Route path='/create' element={<CreateTestPage />} />
      <Route path='/manager' element={<TestManager />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
  )
}

export default App