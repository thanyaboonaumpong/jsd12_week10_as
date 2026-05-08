import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './components/homepage';
import Owner from './components/owner';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/owner" element={<Owner />} />
      </Routes>
    </div>
  );
}

export default App;