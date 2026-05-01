import React from 'react';

export default function Tienda() {
  const productos = [
    {
      id: 1,
      nombre: "Camiseta Hecho en Medellín",
      precio: "$80.000,00",
      imagen: "/camiseta-blanca.png" // Reemplaza con tus rutas reales
    },
    {
      id: 2,
      nombre: "Camiseta Hecho en Medellín",
      precio: "$80.000,00",
      imagen: "/camiseta-negra-corazon.png"
    },
    {
      id: 3,
      nombre: "Camiseta Hecho en Medellín",
      precio: "$80.000,00",
      imagen: "/camiseta-negra-frase.png"
    },
    {
      id: 4,
      nombre: "Camiseta Hecho en Medellín",
      precio: "$80.000,00",
      imagen: "/camiseta-blanca.png"
    },
    {
      id: 5,
      nombre: "Camiseta Hecho en Medellín",
      precio: "$80.000,00",
      imagen: "/camiseta-negra-corazon.png"
    },
    {
      id: 6,
      nombre: "Camiseta Hecho en Medellín",
      precio: "$80.000,00",
      imagen: "/camiseta-negra-frase.png"
    }
  ];

  return (
    <section id="tienda" className="tienda-container">
      <div className="tienda-content">
        <h2 className="tienda-title">tienda</h2>
        
        <div className="productos-grid">
          {productos.map((producto) => (
            <div key={producto.id} className="producto-card">
              <div className="producto-image-wrapper">
                <img src={producto.imagen} alt={producto.nombre} />
              </div>
              <div className="producto-info">
                <p className="producto-nombre">{producto.nombre}</p>
                <p className="producto-precio">{producto.precio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .tienda-container {
          padding: 60px 5%;
          background-color: #fff;
          display: flex;
          justify-content: center;
        }

        .tienda-content {
          max-width: 1000px;
          width: 100%;
          text-align: center;
        }

        .tienda-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 50px;
          color: #000;
          text-transform: lowercase; /* Como se ve en la captura */
        }

        .productos-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px 20px; /* Espacio vertical y horizontal */
        }

        .producto-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.3s ease;
          cursor: pointer;
        }

        .producto-card:hover {
          transform: translateY(-5px);
        }

        .producto-image-wrapper {
          width: 100%;
          aspect-ratio: 4 / 5; /* Formato vertical típico de ropa */
          background-color: #f5f5f5; /* Fondo gris muy suave por si no carga la imagen */
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 15px;
        }

        .producto-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .producto-info {
          text-align: left;
          width: 100%;
          padding-left: 5px;
        }

        .producto-nombre {
          font-size: 0.85rem;
          font-weight: 600;
          color: #333;
          margin: 0;
          margin-bottom: 4px;
        }

        .producto-precio {
          font-size: 0.8rem;
          font-weight: 400;
          color: #666;
          margin: 0;
        }

        /* Responsive para móviles */
        @media (max-width: 768px) {
          .productos-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 480px) {
          .productos-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}