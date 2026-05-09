import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import './App.css'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<div><h2>Testing Checkout page</h2></div>} />

    </Routes>
    
  )
}

export default App;
