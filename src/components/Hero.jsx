import React from 'react';

export default function Hero() {
  return (
    <section className="hero-container">
      <div className="hero-content">
        <h1>Donde el talento <br className="desktop-only"/> colombiano florece</h1>
        <p>
          En Medellín, transformamos vidas a través de la música tradicional. 
          Únete a una comunidad que celebra nuestra identidad, ritmo y alegría.
        </p>
        <div className="hero-actions">
          <button className="btn btn-dark">Contáctanos</button>
          <button className="btn btn-gray">Boletería</button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="yellow-bg"></div>
        <img 
          src="/niños-animacion-fondo.png" 
          alt="Talento Colombiano" 
          className="main-img" 
        />
        <div className="floating-badge">
          Somos marca registrada
        </div>
      </div>
      
      <style jsx>{`
        .hero-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 40px 24px;
          background: #fff;
          text-align: center;
          overflow: hidden;
        }

        .hero-content { 
          z-index: 2;
          width: 100%;
          margin-bottom: 20px;
        }

        h1 { 
          font-size: 2.5rem; 
          line-height: 1.1;
          margin-bottom: 24px; 
          font-weight: 800;
          color: #000;
        }

        p {
          font-size: 1rem;
          color: #444;
          line-height: 1.5;
          margin-bottom: 32px;
        }

        .hero-actions { 
          display: flex; 
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }

        .btn {
          width: 100%;
          padding: 16px;
          border-radius: 50px;
          font-weight: 700;
          border: none;
          font-size: 1rem;
          cursor: pointer;
        }

        .btn-dark { background: #000; color: #fff; }
        .btn-gray { background: #f0f0f0; color: #000; }
        
        .hero-visual { 
          position: relative; 
          margin-top: 80px; 
          display: flex; 
          justify-content: center; 
          align-items: flex-end; /* Alinea la imagen a la base */
          width: 100%;
        }

        .yellow-bg {
          width: 320px;
          height: 400px;
          background: #ffc107;
          border-radius: 40px;
          z-index: 0;
        }

        /* AJUSTE: Imagen mucho más grande */
        .main-img { 
          position: absolute;
          bottom: -10px; /* La bajamos un poco para que "pise" el borde */
          width: 110%;  /* Aumentamos de 95% a 110% */
          max-width: 500px;
          z-index: 1;
          transform: scale(1.15); /* Escalado adicional */
        }

        .floating-badge {
          position: absolute;
          top: -40px; 
          right: 5%;
          background: #1a2e5a;
          color: white;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          font-weight: 700;
          z-index: 3;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .desktop-only { display: none; }

        @media (min-width: 768px) {
          .floating-badge {
            top: auto;
            bottom: 40px;
            right: -10px;
            width: 110px;
            height: 110px;
          }
          .main-img {
            width: 120%;
            transform: scale(1.2);
          }
        }

        @media (min-width: 1024px) {
          .hero-container {
            flex-direction: row;
            text-align: left;
            padding: 80px 5%;
            min-height: 85vh;
            gap: 0;
          }
          .hero-content { flex: 1; margin-bottom: 0; }
          .hero-actions { flex-direction: row; width: auto; }
          .btn { width: auto; padding: 14px 40px; }
          .hero-visual { flex: 1.2; margin-top: 0; }
          .yellow-bg { width: 480px; height: 580px; }
          /* En escritorio la imagen es imponente */
          .main-img { 
            width: 140%; 
            max-width: 850px; 
            bottom: 20px;
            left: -10%; /* La desplazamos un poco a la izquierda para balancear */
          }
          .desktop-only { display: inline; }
        }
      `}</style>
    </section>
  );
}