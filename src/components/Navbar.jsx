import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/logo.png" alt="Colombia Canta y Encanta" className="logo-img" />
      </div>

      {/* Menú de navegación con lógica de cierre automático */}
      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><a href="#nosotros" onClick={() => setIsOpen(false)}>Nosotros</a></li>
        <li><a href="#formacion" onClick={() => setIsOpen(false)}>Formación</a></li>
        <li><a href="#experiencia" onClick={() => setIsOpen(false)}>Experiencia</a></li>
        <li><a href="#festivales" onClick={() => setIsOpen(false)}>Festivales</a></li>
        <li><a href="#tienda" onClick={() => setIsOpen(false)}>Tienda</a></li>
        <li className="mobile-only">
          <button className="btn-programacion">Programación</button>
        </li>
      </ul>

      <div className="nav-actions">
        <button className="btn-programacion desktop-only">Programación</button>
        
        {/* Icono de Hamburguesa mejorado para UX */}
        <div 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Menu"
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
          padding: 10px 5%;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          height: 90px; /* Altura fija para consistencia */
        }

        .logo-img {
          height: 100px; /* Tamaño imponente pero controlado */
          width: auto;
          z-index: 1100;
          transition: height 0.3s ease;
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 35px;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 400; /* Fuente delgada original */
          font-size: 0.9rem;
          transition: all 0.2s;
        }

        .nav-links a:hover {
          color: #ffc107;
        }

        .btn-programacion {
          background: #000;
          color: #fff;
          border: none;
          padding: 10px 25px;
          border-radius: 50px;
          font-weight: 700;
          cursor: pointer;
          font-size: 0.9rem;
          transition: transform 0.2s ease;
        }

        .btn-programacion:hover {
          transform: scale(1.05);
        }

        .mobile-only { display: none; }

        .hamburger {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 6px;
          z-index: 1100;
          padding: 10px;
        }

        .hamburger span {
          width: 28px;
          height: 2px;
          background: #000;
          transition: 0.3s;
        }

        .hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(6px, 6px); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -6px); }

        /* RESPONSIVE */
        @media (max-width: 850px) {
          .navbar { height: 70px; }
          .hamburger { display: flex; }
          .desktop-only { display: none; }
          .mobile-only { display: block; margin-top: 30px; }

          .logo-img { height: 65px; } /* Ajuste de escala para móvil */

          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 80%;
            height: 100vh;
            background: #fff;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: -10px 0 30px rgba(0,0,0,0.1);
          }

          .nav-links.active {
            right: 0;
          }

          .nav-links li { margin: 15px 0; }
          .nav-links a {
            font-size: 1.3rem;
            font-weight: 400;
          }
        }
      `}</style>
    </nav>
  );
}