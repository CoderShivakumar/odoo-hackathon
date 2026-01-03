import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar } from './components/Navbar';
import { SignInPage } from './pages/SignInPage';
import { Discover } from './components/Discover';

export default function App() {
  // Shared user state
  const [user, setUser] = useState(null);

  return (
    <Router>
      <div className="min-vh-100 bg-light">
        {/* Navbar gets the user info and setter */}
        <Navbar user={user} setUser={setUser} />

        {/* Routes */}
        <Routes>
          <Route path="/signin" element={<SignInPage setUser={setUser} />} />
          <Route path="/discover" element={<Discover />} />
        </Routes>
      </div>
    </Router>
  );
}
