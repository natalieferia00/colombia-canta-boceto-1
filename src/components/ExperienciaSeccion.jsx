import React, { useState } from 'react';

export default function ExperienciaSeccion() {
  // Estados para controlar la navegación de los carruseles
  const [testimonioActivo, setTestimonioActivo] = useState(1);
  const [conciertoActivo, setConciertoActivo] = useState(1);

  return (
    <div className="full-experience">
      
      {/* --- 1. SECCIÓN BLANCA: INTRODUCCIÓN --- */}
      <section className="white-section">
        <h1 className="title">Colombia me Enamoras</h1>
        
        <div className="video-container">
          <div className="video-aspect-ratio">
            {/* Aquí iría el video de YouTube o archivo local */}
            <div className="video-placeholder"></div>
          </div>
        </div>

        <div className="intro-text">
          <p>
            Únete a los cientos de turistas y habitantes que dan cuenta de una súper experiencia 
            de turismo cultural y déjate enamorar con nuestros espacios coloniales...
          </p>
        </div>

        <div className="button-wrapper">
          <button className="btn-ver-mas">
            VER MÁS
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <h2 className="section-subtitle">¿Cómo es la experiencia "Colombia me Enamoras"?</h2>
      </section>


      {/* --- 2. SECCIÓN NEGRA: DETALLES DE EXPERIENCIA --- */}
      <section className="black-section">
        <div className="grid-container">
          {/* Columna Izquierda */}
          <div className="experience-col">
            <h3 className="accent-title">Exposición Guiada de Trajes e Instrumentos Folclóricos</h3>
            <p className="light-text">
              Conoce la tradición que guardan los trajes folclóricos. Un espacio lleno de historias 
              vivas con la magia de los trajes 100% artesanales.
            </p>
            <div className="image-card tall"></div>
          </div>

          {/* Columna Derecha */}
          <div className="experience-col">
            <div className="sub-experience-block">
              <h3 className="accent-title">Show Folclórico</h3>
              <div className="image-card small"></div>
              <p className="light-text">
                Te enamoras con el show que ha sido aplaudido en Colombia, Europa, México, Austria 
                y Estados Unidos...
              </p>
            </div>

            <div className="sub-experience-block">
              <h3 className="accent-title">Artesanías y Pasabocas</h3>
              <p className="light-text">
                ¡Es momento de acompañar tu recorrido apreciando artesanías y degustando una muestra 
                gastronómica típica colombiana deliciosa!
              </p>
              <div className="image-card small align-right"></div>
            </div>
          </div>
        </div>
      </section>


      {/* --- 3. SECCIÓN: TESTIMONIOS (CARRUSEL) --- */}
      <section className="white-section border-bottom">
        <h2 className="section-subtitle">¿Qué dicen nuestros visitantes?</h2>
        <p className="faded-text">Haz parte del 100% de invitados que quedan enamorados. ¡Te esperamos!</p>
        
        <div className="carousel-container">
          <div className={`carousel-track transition-step-${testimonioActivo}`}>
            <div className="test-card"><span>"Increíble experiencia cultural"</span></div>
            <div className="test-card"><span>"Los trajes son hermosos"</span></div>
            <div className="test-card"><span>"El show es imperdible"</span></div>
          </div>
        </div>

        <div className="custom-pagination">
          {[1, 2, 3].map((num) => (
            <button 
              key={num} 
              className={`page-dot ${testimonioActivo === num ? 'active' : ''}`}
              onClick={() => setTestimonioActivo(num)}
            >
              0{num}
            </button>
          ))}
        </div>
      </section>


      {/* --- 4. SECCIÓN: CONCIERTOS Y ELENCOS --- */}
      <section className="white-section">
        <h2 className="section-subtitle">Nuestros Conciertos Temáticos</h2>
        <p className="faded-text max-width-p">
          Mucho más que interpretación vocal, coreográfica o dramática, es una experiencia 
          interactiva, divertida, llena de color y sorpresas.
        </p>

        <div className="carousel-container concert-mode">
          <div className={`carousel-track transition-step-${conciertoActivo}`}>
            <div className="concert-card featured"></div>
            <div className="concert-card"></div>
            <div className="concert-card"></div>
          </div>
        </div>

        <div className="custom-pagination">
          {[1, 2, 3].map((num) => (
            <button 
              key={num} 
              className={`page-dot ${conciertoActivo === num ? 'active' : ''}`}
              onClick={() => setConciertoActivo(num)}
            >
              0{num}
            </button>
          ))}
        </div>

        <div className="elencos-section">
          <p className="elencos-label">Nuestros Elencos</p>
          <div className="filter-buttons">
            <button className="pill-button">Solistas</button>
            <button className="pill-button">Grupos</button>
            <button className="pill-button">Duetos</button>
          </div>
        </div>
      </section>


      <style jsx>{`
        /* Reset y General */
        .full-experience { width: 100%; font-family: 'Inter', system-ui, sans-serif; overflow-x: hidden; }
        
        /* Secciones Base */
        .white-section { padding: 80px 5%; text-align: center; background: #ffffff; }
        .black-section { background: #000000; color: #ffffff; padding: 100px 5%; }
        .border-bottom { border-bottom: 1px solid #f0f0f0; }

        /* Tipografía */
        .title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; margin-bottom: 2rem; color: #000; }
        .section-subtitle { font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; margin: 2rem 0; }
        .accent-title { font-size: 1.3rem; font-weight: 700; margin-bottom: 1.2rem; line-height: 1.3; }
        .intro-text { max-width: 800px; margin: 0 auto 2rem; font-size: 1.1rem; line-height: 1.6; color: #444; }
        .light-text { font-size: 0.95rem; line-height: 1.6; color: #bbbbbb; margin-bottom: 1.5rem; }
        .faded-text { color: #888; margin-bottom: 2.5rem; }
        .max-width-p { max-width: 650px; margin-left: auto; margin-right: auto; }

        /* Video Box */
        .video-container { max-width: 900px; margin: 0 auto 3rem; padding: 0 10px; }
        .video-aspect-ratio { position: relative; padding-top: 56.25%; background: #eee; border-radius: 24px; overflow: hidden; }
        .video-placeholder { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(45deg, #e0e0e0, #f5f5f5); }

        /* Botón VER MÁS (Minimalista e Interactivo) */
        .button-wrapper { margin-bottom: 4rem; }
        .btn-ver-mas {
          display: inline-flex; align-items: center; gap: 12px;
          background: #000; color: #fff; border: 1px solid #000;
          padding: 14px 35px; border-radius: 100px; font-weight: 700;
          cursor: pointer; transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .btn-ver-mas:hover { background: #fff; color: #000; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        .btn-ver-mas:hover svg { transform: translateX(5px); }
        .btn-ver-mas svg { transition: transform 0.3s ease; }

        /* Grid Sección Negra */
        .grid-container { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; max-width: 1100px; margin: 0 auto; text-align: left; }
        .image-card { background: #1a1a1a; border-radius: 20px; transition: 0.3s; }
        .tall { height: 450px; width: 100%; }
        .small { height: 220px; width: 100%; }
        .align-right { width: 90%; margin-left: auto; }

        /* Carruseles Dinámicos */
        .carousel-container { max-width: 1100px; margin: 0 auto; overflow: hidden; }
        .carousel-track { display: flex; gap: 24px; transition: transform 0.6s cubic-bezier(0.76, 0, 0.24, 1); padding: 10px 0; }
        
        /* Lógica de Paginación */
        .transition-step-1 { transform: translateX(0); }
        .transition-step-2 { transform: translateX(calc(-33.33% - 16px)); }
        .transition-step-3 { transform: translateX(calc(-66.66% - 32px)); }

        .test-card { min-width: calc(33.33% - 16px); height: 320px; background: #f8f8f8; border-radius: 24px; display: flex; align-items: center; justify-content: center; padding: 20px; color: #999; font-style: italic; }
        .concert-card { min-width: 70%; height: 400px; background: #f0f0f0; border-radius: 24px; }
        
        /* Paginación (Dots) */
        .custom-pagination { display: flex; justify-content: center; gap: 20px; margin-top: 40px; }
        .page-dot { background: none; border: none; cursor: pointer; font-weight: 800; color: #ddd; transition: 0.3s; font-size: 0.9rem; }
        .page-dot.active { color: #000; transform: scale(1.2); }

        /* Elencos / Filtros */
        .elencos-section { margin-top: 80px; }
        .elencos-label { font-weight: 700; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; }
        .filter-buttons { display: flex; justify-content: center; gap: 12px; }
        .pill-button { background: #000; color: #fff; border: none; padding: 10px 28px; border-radius: 50px; font-weight: 600; cursor: pointer; transition: 0.3s; }
        .pill-button:hover { background: #333; transform: scale(1.05); }

        /* Responsive */
        @media (max-width: 900px) {
          .grid-container { grid-template-columns: 1fr; gap: 40px; }
          .tall { height: 350px; }
          .test-card { min-width: 80%; }
          .concert-card { min-width: 90%; height: 300px; }
        }
      `}</style>
    </div>
  );
}