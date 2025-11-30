import { HomePage } from './Pages/HomePage'
import { Route, Routes } from 'react-router'
import './App.css'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage />} />
    </Routes>
  )
}

export default App
