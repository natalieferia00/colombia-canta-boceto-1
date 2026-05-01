import React, { useState } from 'react';

export default function Navbar({ onHomeClick, onMenuClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleAction = (e, targetId) => {
    e.preventDefault(); 
    setIsOpen(false); 
    
    if (onMenuClick) onMenuClick(); 

    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 90;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      window.history.pushState(null, null, `#${targetId}`);
    }
  };

  return (
    <nav className="navbar">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
      </style>

      <div className="navbar-logo" onClick={onHomeClick} style={{ cursor: 'pointer' }}>
        <img src="/logo.png" alt="Colombia Canta y Encanta" className="logo-img" />
      </div>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><a href="#nosotros" onClick={(e) => handleAction(e, 'nosotros')}>Nosotros</a></li>
        <li><a href="#formacion" onClick={(e) => handleAction(e, 'formacion')}>Formación</a></li>
        <li><a href="#experiencia" onClick={(e) => handleAction(e, 'experiencia')}>Experiencia</a></li>
        <li><a href="#festivales" onClick={(e) => handleAction(e, 'festivales')}>Festivales</a></li>
        <li><a href="#tienda" onClick={(e) => handleAction(e, 'tienda')}>Tienda</a></li>
      </ul>

      <div className="nav-actions">
        {/* Botón Programación restaurado a negro sólido */}
        <button className="btn-programacion desktop-only">Programación</button>
        
        <div 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <style jsx>{`
        .navbar { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          padding: 0 5%; 
          position: sticky; 
          top: 0; 
          background: #fff; 
          z-index: 1000; 
          height: 90px; 
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          font-family: 'Poppins', sans-serif;
        }

        .logo-img { 
          height: 75px; 
          width: auto;
        }

        .nav-links { display: flex; list-style: none; gap: 30px; }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 400; /* Delineado ligeramente más definido que el anterior */
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }

        .nav-links a:hover { 
          color: #000; 
          font-weight: 600; 
        }

        .btn-programacion {
          background: #000; /* Negro como antes */
          color: #fff;
          border: none;
          padding: 12px 28px;
          border-radius: 50px;
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          margin-left: 20px;
          transition: transform 0.3s, background 0.3s;
        }

        .btn-programacion:hover { 
          background: #333; 
          transform: scale(1.05);
        }

        .hamburger { display: none; flex-direction: column; cursor: pointer; gap: 6px; }
        .hamburger span { width: 28px; height: 2px; background: #000; transition: 0.3s; }

        @media (max-width: 850px) {
          .hamburger { display: flex; }
          .desktop-only { display: none; }
          .nav-links { 
            position: fixed; 
            top: 0; 
            right: -100%; 
            width: 75%; 
            height: 100vh; 
            background: #fff; 
            flex-direction: column; 
            justify-content: center; 
            align-items: center; 
            transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: -10px 0 30px rgba(0,0,0,0.1);
          }
          .nav-links.active { right: 0; }
          .nav-links li { margin: 15px 0; }
          .nav-links a { font-size: 1.2rem; font-weight: 400; }
        }
      `}</style>
    </nav>
  );
}