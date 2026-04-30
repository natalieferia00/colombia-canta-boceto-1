import React from 'react';

export default function Experience() {
  const categories = [
    { id: 1, title: 'Eventos y conciertos' },
    { id: 2, title: 'Nuestros cursos' },
    { id: 3, title: 'Escúchanos en plataformas' },
    { id: 4, title: 'Tienda' }
  ];

  const socialIcons = [
    { name: 'X', link: '#' },
    { name: 'TikTok', link: '#' },
    { name: 'Facebook', link: '#' },
    { name: 'Instagram', link: '#' },
    { name: 'LinkedIn', link: '#' }
  ];

  return (
    <section className="experience-section">
      <h2 className="section-title">Vive la experiencia</h2>
      
      {/* Grid de Categorías */}
      <div className="categories-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-item">
            <div className="image-placeholder">
              {/* Aquí irán las ilustraciones que se ven en la imagen */}
            </div>
            <button className="category-btn">{cat.title}</button>
          </div>
        ))}
      </div>

      {/* Redes Sociales */}
      <div className="social-footer">
        <h3>Redes Sociales</h3>
        <div className="social-icons">
          {socialIcons.map((social) => (
            <a key={social.name} href={social.link} className="social-box">
              {/* Aquí puedes usar iconos de una librería como lucide-react o react-icons */}
              <span>{social.name[0]}</span> 
            </a>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience-section {
          padding: 80px 5%;
          text-align: center;
          background: #fff;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 60px;
          color: #000;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 100px;
        }

        .category-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .image-placeholder {
          width: 100%;
          height: 150px;
          background: #f0f0f0; /* Color gris suave mientras pones las imágenes */
          border-radius: 20px;
        }

        .category-btn {
          background: #000;
          color: #fff;
          border: none;
          padding: 12px 25px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.9rem;
          width: 100%;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .category-btn:hover {
          transform: scale(1.05);
        }

        /* Footer Social */
        .social-footer h3 {
          font-size: 1rem;
          margin-bottom: 25px;
          color: #333;
        }

        .social-icons {
          display: flex;
          justify-content: center;
          gap: 15px;
        }

        .social-box {
          width: 45px;
          height: 45px;
          background: #000;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          text-decoration: none;
          font-weight: bold;
          transition: background 0.3s;
        }

        .social-box:hover {
          background: #333;
        }

        /* Responsividad */
        @media (max-width: 900px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        @media (max-width: 500px) {
          .categories-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}