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

      {/* Menú de navegación con clase dinámica */}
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
        
        {/* Icono de Hamburguesa */}
        <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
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
        }

        .logo-img {
          height: 110px;
          width: auto;
          z-index: 1100;
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 40px;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 400;
          font-size: 0.9rem;
          transition: color 0.2s;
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
        }

        .mobile-only { display: none; }

        /* Estilos del icono Hamburguesa */
        .hamburger {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 6px;
          z-index: 1100;
        }

        .hamburger span {
          width: 30px;
          height: 3px;
          background: #000;
          transition: 0.3s;
          border-radius: 10px;
        }

        /* Animación hamburguesa a X */
        .hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(6px, 6px); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(6px, -6px); }

        /* RESPONSIVE (Móvil) */
        @media (max-width: 850px) {
          .hamburger { display: flex; }
          .desktop-only { display: none; }
          .mobile-only { display: block; margin-top: 20px; }

          .logo-img { height: 80px; }

          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 70%;
            height: 100vh;
            background: #fff;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: 0.4s ease-in-out;
            box-shadow: -10px 0 30px rgba(0,0,0,0.1);
          }

          .nav-links.active {
            right: 0;
          }

          .nav-links a {
            font-size: 1.2rem;
            font-weight: 500;
          }
        }
      `}</style>
    </nav>
  );
}