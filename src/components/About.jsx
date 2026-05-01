import React, { useRef } from 'react';

export default function About() {
  const scrollRef = useRef(null);

  const images = [
    "/galeria1.jpg", "/galeria2.jpg", "/galeria3.jpg", 
    "/galeria4.jpg", "/galeria5.jpg", "/galeria6.jpg"
  ];

  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 350;
    if (direction === 'left') {
      current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="about-container" id="nosotros">
      <div className="about-wrapper">
        
        {/* 1. Bloque de Texto Principal */}
        <div className="about-header">
          <span className="subtitle">NUESTRA HISTORIA</span>
          <h2>Más que una escuela, <br/> somos una familia cultural</h2>
          <p className="main-description">
            Desde Medellín, Colombia Canta y Encanta nace con el propósito de salvaguardar 
            las tradiciones sonoras de nuestra tierra. Formamos artistas con valores, 
            conectando el talento joven con las raíces de la música andina y llanera.
          </p>
        </div>

        {/* 2. Carrusel de Fotos (Ahora en el centro) */}
        <div className="about-visual-full">
          <div className="gallery-controls">
            <div className="experience-badge">
              <span className="number">20+</span>
              <span className="text">Años de historia</span>
            </div>
            <div className="nav-btns">
              <button onClick={() => scroll('left')}>←</button>
              <button onClick={() => scroll('right')}>→</button>
            </div>
          </div>
          
          <div className="carousel-track" ref={scrollRef}>
            {images.map((img, i) => (
              <div key={i} className="carousel-item">
                <img src={img} alt={`Galería ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bloque de Estadísticas/Misión */}
        <div className="about-footer-stats">
          <div className="stats-grid">
            <div className="stat-item">
              <h4>Misión</h4>
              <p>Formar integralmente a través del arte y la cultura colombiana, sembrando valores en cada nota.</p>
            </div>
            <div className="stat-item">
              <h4>Visión</h4>
              <p>Ser el referente nacional e internacional en la preservación y difusión de la música tradicional.</p>
            </div>
            <div className="stat-item">
              <h4>Impacto</h4>
              <p>Más de 500 familias unidas por el ritmo y la identidad de nuestra tierra colombiana.</p>
            </div>
          </div>
          <button className="btn-outline">Conocer más sobre nosotros</button>
        </div>

      </div>

      <style jsx>{`
        .about-container {
          padding: 80px 5%;
          background: #f9f9f9;
          scroll-margin-top: 90px;
          overflow: hidden;
        }

        .about-wrapper {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 60px;
        }

        /* Texto */
        .about-header { text-align: center; max-width: 800px; margin: 0 auto; }
        .subtitle { color: #ffc107; font-weight: 700; letter-spacing: 2px; font-size: 0.8rem; }
        h2 { font-size: clamp(2rem, 5vw, 3rem); font-weight: 800; margin: 15px 0 25px; line-height: 1.1; }
        .main-description { color: #555; line-height: 1.8; font-size: 1.1rem; }

        /* Carrusel Full Width */
        .about-visual-full { position: relative; width: 100%; }
        .gallery-controls { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          margin-bottom: 20px; 
        }
        
        .experience-badge {
          background: #1a2e5a;
          color: #fff;
          padding: 10px 20px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .experience-badge .number { font-weight: 800; font-size: 1.2rem; color: #ffc107; }
        .experience-badge .text { font-size: 0.7rem; text-transform: uppercase; font-weight: 600; }

        .nav-btns { display: flex; gap: 10px; }
        .nav-btns button {
          width: 45px; height: 45px; border-radius: 50%; border: 1.5px solid #000;
          background: #fff; cursor: pointer; transition: 0.3s;
        }
        .nav-btns button:hover { background: #000; color: #fff; }

        .carousel-track {
          display: flex; gap: 20px; overflow-x: auto;
          scrollbar-width: none; padding: 10px 0;
        }
        .carousel-track::-webkit-scrollbar { display: none; }
        .carousel-item { 
          min-width: 320px; 
          height: 400px; 
          flex-shrink: 0; 
          border-radius: 30px; 
          overflow: hidden; 
          box-shadow: 0 10px 25px rgba(0,0,0,0.08); 
        }
        .carousel-item img { width: 100%; height: 100%; object-fit: cover; }

        /* Stats Inferiores */
        .about-footer-stats { text-align: center; }
        .stats-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
          gap: 40px; 
          margin-bottom: 50px;
          text-align: left;
        }
        .stat-item h4 { 
          font-weight: 800; 
          margin-bottom: 15px; 
          font-size: 1.2rem;
          color: #000;
          border-bottom: 3px solid #ffc107;
          display: inline-block;
        }
        .stat-item p { font-size: 0.95rem; color: #666; line-height: 1.6; }

        .btn-outline {
          padding: 15px 40px; border: 2px solid #000; background: transparent;
          border-radius: 50px; font-weight: 700; cursor: pointer; transition: 0.3s;
        }
        .btn-outline:hover { background: #000; color: #fff; }

        @media (max-width: 768px) {
          .about-container { padding: 60px 24px; }
          .carousel-item { min-width: 280px; height: 350px; }
          .stats-grid { text-align: center; }
        }
      `}</style>
    </section>
  );
}