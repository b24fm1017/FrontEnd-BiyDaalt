import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NavBar } from './components/layout/NavBar';
import Tasks from './pages/Tasks';
import Notes from './pages/Notes';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="min-h-screen transition-colors duration-300">
        <NavBar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/tasks" />} />
            <Route path="/tasks" element={<Tasks />} /> [cite: 36]
            <Route path="/notes" element={<Notes />} /> [cite: 37]
            <Route path="/about" element={<About />} /> [cite: 38]
            <Route path="*" element={<NotFound />} /> [cite: 39]
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;