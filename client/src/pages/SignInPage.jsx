import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function SignInPage({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Only accept this demo admin login
    if (email === 'admin@gmail.com' && password === '@admin123') {
      const loggedInUser = { name: 'Admin', email };
      
      // Store user in localStorage
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      
      // Update Navbar state
      setUser(loggedInUser);

      setError('');
      alert('Login successful!');
      navigate('/discover'); // redirect to home
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card p-4 shadow" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="mb-3 text-center">Sign In</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="btn btn-primary w-100" type="submit">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
