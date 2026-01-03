import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, Calendar, Map, Share2, Menu, X, User, LogOut } from 'lucide-react';

export function Navbar({ user, setUser }) {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, [setUser]);

  const navItems = [
    { screen: 'home', icon: MapPin, label: 'Discover' },
    { screen: 'planning', icon: Calendar, label: 'Plan Trip' },
    { screen: 'itinerary', icon: Calendar, label: 'Itinerary' },
    { screen: 'places', icon: Map, label: 'Places' },
    { screen: 'summary', icon: Share2, label: 'Summary' },
  ];

  const handleSignInClick = () => navigate('/signin');
  const handleSignOut = () => {
    setUser(null);
    setUserMenuOpen(false);
    localStorage.removeItem('user');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top w-100">
      <div className="container-fluid px-0">
        {/* Logo */}
        <div className="d-flex align-items-center px-3">
          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #20c997, #0d6efd)',
              borderRadius: '10px',
            }}
          >
            <MapPin className="text-white" style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <Link className="navbar-brand fw-bold text-dark mb-0" to="/">
              GlobeTrotter
            </Link>
            <p className="text-muted small d-none d-md-block mb-0">Plan your perfect journey</p>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="d-flex align-items-center d-lg-none ms-auto px-3">
          {user ? (
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="btn p-0 me-2"
              style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #20c997, #0d6efd)',
                borderRadius: '50%',
              }}
            >
              <span className="text-white fw-bold">{user.name.charAt(0)}</span>
            </button>
          ) : (
            <button
              onClick={handleSignInClick}
              className="btn btn-primary btn-sm me-2"
              style={{ background: 'linear-gradient(135deg, #20c997, #0d6efd)' }}
            >
              <User className="me-1" style={{ width: '16px', height: '16px' }} />
              Sign In
            </button>
          )}
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav mx-auto">
            {navItems.map((item) => (
              <li className="nav-item mx-1" key={item.screen}>
                <button
                  onClick={() => setCurrentScreen(item.screen)}
                  className={`nav-link d-flex align-items-center py-2 px-3 rounded ${
                    currentScreen === item.screen ? 'text-white fw-bold' : 'text-dark'
                  }`}
                  style={{
                    background:
                      currentScreen === item.screen
                        ? 'linear-gradient(135deg, #20c997, #0d6efd)'
                        : 'transparent',
                  }}
                >
                  <item.icon className="me-2" style={{ width: '16px', height: '16px' }} />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop Auth Section */}
          <div className="d-none d-lg-flex align-items-center px-3 ms-auto">
            {user ? (
              <div className="dropdown">
                <button
                  className="btn dropdown-toggle d-flex align-items-center"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <div
                    className="me-2 d-flex align-items-center justify-content-center"
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'linear-gradient(135deg, #20c997, #0d6efd)',
                      borderRadius: '50%',
                    }}
                  >
                    <span className="text-white fw-bold">{user.name.charAt(0)}</span>
                  </div>
                  <div className="text-start">
                    <div className="fw-bold text-dark small">{user.name}</div>
                    <div className="text-muted x-small">Traveler</div>
                  </div>
                </button>

                {userMenuOpen && (
                  <div className="dropdown-menu show shadow-lg border-0 mt-2">
                    <button className="dropdown-item py-2 text-danger" onClick={handleSignOut}>
                      <LogOut className="me-2" style={{ width: '16px', height: '16px' }} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handleSignInClick}
                className="btn btn-primary d-flex align-items-center"
                style={{ background: 'linear-gradient(135deg, #20c997, #0d6efd)' }}
              >
                <User className="me-2" style={{ width: '16px', height: '16px' }} />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="d-lg-none position-absolute top-100 start-0 end-0 bg-white shadow-lg border-top">
            <div className="py-3 px-3">
              <div className="d-flex flex-column gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.screen}
                    onClick={() => {
                      setCurrentScreen(item.screen);
                      setMobileMenuOpen(false);
                    }}
                    className={`btn d-flex align-items-center justify-content-start py-3 px-3 rounded ${
                      currentScreen === item.screen ? 'text-white fw-bold' : 'text-dark'
                    }`}
                    style={{
                      background:
                        currentScreen === item.screen
                          ? 'linear-gradient(135deg, #20c997, #0d6efd)'
                          : 'transparent',
                    }}
                  >
                    <item.icon className="me-3" style={{ width: '20px', height: '20px' }} />
                    <span className="fw-semibold">{item.label}</span>
                  </button>
                ))}

                {user && (
                  <div className="border-top pt-3 mt-2">
                    <div className="fw-bold text-dark">{user.name}</div>
                    <div className="text-muted small">{user.email}</div>
                    <button
                      onClick={handleSignOut}
                      className="btn btn-outline-danger d-flex align-items-center w-100 py-2 mt-2"
                    >
                      <LogOut className="me-2" style={{ width: '20px', height: '20px' }} />
                      <span className="fw-semibold">Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
