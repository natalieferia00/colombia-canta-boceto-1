import React from 'react';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Columna 1: Logo e Info */}
        <div className="footer-column">
          <h2 className="footer-logo">COLOMBIA <span>Canta y Encanta</span></h2>
          <p className="footer-description">
            Promovemos la identidad cultural colombiana a través de la formación 
            artística y musical de las nuevas generaciones.
          </p>
        </div>

        {/* Columna 2: Navegación */}
        <div className="footer-column">
          <h3>Navegación</h3>
          <ul>
            <li><a href="#nosotros">Nosotros</a></li>
            <li><a href="#formacion">Formación</a></li>
            <li><a href="#experiencia">Experiencia</a></li>
            <li><a href="#tienda">Tienda</a></li>
          </ul>
        </div>

        {/* Columna 3: Contacto */}
        <div className="footer-column">
          <h3>Contacto</h3>
          <p>Medellín, Colombia</p>
          <p>info@colombiacanta.com</p>
          <p>+57 (604) 123 4567</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Colombia Canta y Encanta. Todos los derechos reservados.</p>
      </div>

      <style jsx>{`
        .footer-container {
          background: #000;
          color: #fff;
          padding: 80px 5% 20px;
          font-family: sans-serif;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 50px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-logo {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 20px;
          letter-spacing: -1px;
        }

        .footer-logo span {
          display: block;
          font-size: 0.8rem;
          font-weight: 400;
          letter-spacing: 1px;
        }

        .footer-description {
          color: #aaa;
          line-height: 1.6;
          max-width: 300px;
        }

        h3 {
          font-size: 1.1rem;
          margin-bottom: 25px;
          font-weight: 700;
        }

        ul {
          list-style: none;
          padding: 0;
        }

        ul li {
          margin-bottom: 12px;
        }

        ul li a {
          color: #aaa;
          text-decoration: none;
          transition: color 0.3s;
        }

        ul li a:hover {
          color: #ffc107;
        }

        .footer-column p {
          color: #aaa;
          margin-bottom: 10px;
        }

        .footer-bottom {
          margin-top: 60px;
          padding-top: 20px;
          border-top: 1px solid #222;
          text-align: center;
          font-size: 0.8rem;
          color: #666;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-description {
            margin: 0 auto;
          }
        }
      `}</style>
    </footer>
  );
}