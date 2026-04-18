import './Navbar.css';

const Navbar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <button 
                className={activeSection === item.id ? 'active' : ''} 
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
