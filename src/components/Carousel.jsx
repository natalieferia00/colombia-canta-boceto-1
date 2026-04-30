import React from 'react';

const news = [
  {
    id: 1,
    tag: 'FORMACIÓN',
    color: '#f0f0f0',
    title: 'Nuevos cupos para el programa de Coro Infantil 2026.',
    desc: 'Inscripciones abiertas para niños de 5 a 12 años.'
  },
  {
    id: 2,
    tag: 'EVENTOS',
    color: '#e9ecef',
    title: 'Gran Gala Anual en el Teatro Metropolitano.',
    desc: 'Celebramos nuestra tradición con artistas invitados.'
  },
  {
    id: 3,
    tag: 'TIENDA',
    color: '#dee2e6',
    title: 'Lanzamiento de instrumentos artesanales.',
    desc: 'Tiples y bandolas con sello de calidad artesanal.'
  },
];

export default function Carousel() {
  return (
    <section className="carousel-section">
      <div className="section-header">
        <h2>Nuestra Actualidad</h2>
        <span className="hint">Desliza para ver más →</span>
      </div>

      <div className="carousel-container">
        {news.map((item) => (
          <div key={item.id} className="news-card">
            <div className="card-top" style={{ backgroundColor: item.color }}>
              <span className="tag-yellow">{item.tag}</span>
            </div>
            <div className="card-body">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="btn-link">Leer más</button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .carousel-section { padding: 40px 5%; background: #fff; }
        .section-header { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          margin-bottom: 20px; 
        }
        h2 { font-size: 2rem; font-weight: 800; }
        .hint { color: #999; font-size: 0.8rem; }
        
        .carousel-container { 
          display: flex; 
          gap: 20px; 
          overflow-x: auto; 
          padding-bottom: 20px;
          scrollbar-width: none;
        }
        .carousel-container::-webkit-scrollbar { display: none; }

        .news-card { 
          min-width: 320px; 
          background: #fff; 
          border-radius: 25px; 
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        .card-top { height: 180px; position: relative; }
        .tag-yellow { 
          position: absolute; 
          top: 15px; 
          left: 15px; 
          background: #ffc107; 
          padding: 5px 12px; 
          border-radius: 15px; 
          font-size: 0.7rem; 
          font-weight: 700; 
        }
        .card-body { padding: 20px; }
        h3 { font-size: 1.1rem; margin-bottom: 10px; }
        p { font-size: 0.9rem; color: #666; margin-bottom: 15px; }
        .btn-link { background: none; border: none; font-weight: 700; cursor: pointer; text-decoration: underline; }
      `}</style>
    </section>
  );
}