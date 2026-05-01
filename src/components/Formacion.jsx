import React from 'react';
import { Calendar, Palette, Mic2, MessageCircle } from 'lucide-react';

export default function Formacion() {
  const caracteristicas = [
    {
      icon: <Calendar size={30} strokeWidth={1.5} />,
      title: "Horarios",
      text: "2 Horas semanales de técnica vocal.",
      color: "#FFCD00" 
    },
    {
      icon: <Palette size={30} strokeWidth={1.5} />,
      title: "Arte",
      text: "2 Muestras artísticas frente a público real.",
      color: "#003087" 
    },
    {
      icon: <Mic2 size={30} strokeWidth={1.5} />,
      title: "Escena",
      text: "Práctica vocal y escénica integrada.",
      color: "#C8102E" 
    }
  ];

  const grupos = [
    { nombre: "Semilleros (6-8 años)", horario: "Sábados 9:00 am - 11:00 am." },
    { nombre: "Exploradores (9-11 años)", horario: "Sábados 10:00 am - 12:00 pm ó Miércoles 4:00 pm - 6:00 pm." },
    { nombre: "Líderes (12-14 años)", horario: "Sábados 11:00 am - 1:00 pm ó Miércoles 4:00 pm - 6:00 pm." }
  ];

  const costos = [
    { concepto: "Matrícula (Vigencia año escolar)", valor: "$165.000" },
    { concepto: "Valor del Semestre (Pago Único)", valor: "$1.430.000" },
    { concepto: "Plan Financiado (5 cuotas)", valor: "$288.000 c/u" }
  ];

  return (
    <section id="formacion" className="formacion-container">
      <div className="formacion-content">
        
        {/* PARTE 1: Introducción - Imagen Centrada */}
        <div className="formacion-header">
          <div className="text-block">
            <span className="badge">Nuestra Academia</span>
            <h1>Formación</h1>
            <p>
              Un espacio diseñado para desarrollar habilidades vocales y expresión 
              corporal en un entorno colaborativo.
            </p>
          </div>
          <div className="image-block">
            <img src="/personajes.png" alt="Personajes Academia" />
          </div>
        </div>

        <div className="cards-grid">
          {caracteristicas.map((item, index) => (
            <div key={index} className="card-intro" style={{ '--accent': item.color }}>
              <div className="icon-wrap">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        {/* PARTE 2: Zona Gris */}
        <div className="grey-zone">
          <h2 className="section-title">Grupos y Horarios</h2>
          
          <div className="grupos-grid">
            {grupos.map((grupo, index) => (
              <div key={index} className="card-grey">
                <h4>{grupo.nombre}</h4>
                <div className="separator"></div>
                <p>{grupo.horario}</p>
              </div>
            ))}
          </div>

          <div className="iniciacion-musical">
            <h2 className="section-title">Bloque de Iniciación Musical</h2>
            <div className="iniciacion-image">
              <img src="/iniciacion.png" alt="Niños Iniciación Musical" />
            </div>
            <div className="iniciacion-desc">
              <p>
                Programa especial para niños de 4 y 5 años que combina el canto con la expresión corporal. 
                Afianzamos habilidades musicales en un entorno positivo y divertido.
              </p>
            </div>
          </div>

          <div className="contact-unified">
            <div className="contact-info">
              <h4>Programas Adicionales</h4>
              <p>
                Contamos con opciones de <strong>Canto Personalizado</strong> e <strong>Instrumentos Disponibles</strong> para todas las edades. 
              </p>
              <a href="https://wa.me/tu-numero" className="btn-whatsapp-minimal">
                <MessageCircle size={20} />
                Contactar por WhatsApp
              </a>
            </div>
          </div>

          <div className="costos-wrapper">
            <h3 className="table-title">Valores Programas Artísticos</h3>
            <table className="minimal-table">
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th className="align-right">Inversión</th>
                </tr>
              </thead>
              <tbody>
                {costos.map((item, index) => (
                  <tr key={index}>
                    <td>{item.concepto}</td>
                    <td className="align-right font-bold">{item.valor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="table-note">* Información de valores para el presente año escolar.</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .formacion-container { padding: 80px 5%; background: #fff; }
        .formacion-content { max-width: 1100px; margin: 0 auto; }
        
        /* Ajuste para centrar imagen y texto verticalmente */
        .formacion-header { 
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 60px;
        }
        
        .text-block { flex: 1; }
        .image-block { 
          flex: 1;
          display: flex;
          justify-content: center; /* Centra horizontalmente en su contenedor */
          align-items: center;    /* Centra verticalmente */
        }

        .badge { font-size: 0.8rem; font-weight: 700; color: #bbb; text-transform: uppercase; letter-spacing: 2px; }
        .text-block h1 { font-size: 3.2rem; font-weight: 800; color: #111; margin: 10px 0; }
        .text-block p { font-size: 1.1rem; color: #555; line-height: 1.6; }
        
        .image-block img { 
          max-width: 450px; /* Un poco más grande para mejor impacto */
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px; margin-bottom: 80px; }
        .card-intro {
          background: #fff; padding: 40px 25px; border-radius: 20px;
          border: 1px solid #f0f0f0; text-align: center; transition: 0.3s;
        }
        .card-intro:hover { border-color: var(--accent); transform: translateY(-5px); }
        .icon-wrap { margin-bottom: 15px; color: var(--accent); }

        .grey-zone {
          background: #f8f9fa; padding: 80px 40px; border-radius: 40px; border: 1px solid #ececec;
        }
        .section-title { text-align: center; font-size: 2.2rem; font-weight: 800; color: #2d3436; margin-bottom: 45px; }

        .grupos-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 80px; }
        .card-grey {
          background: #fff; padding: 40px 30px; border-radius: 20px; text-align: center;
          border: 1px solid #e0e0e0; transition: 0.3s;
        }
        .card-grey:hover { background: #333; color: #fff; }
        .separator { width: 30px; height: 2px; background: #eee; margin: 15px auto; }

        .iniciacion-musical { text-align: center; margin-bottom: 80px; }
        .iniciacion-image { display: flex; justify-content: center; }
        .iniciacion-image img { max-width: 600px; width: 100%; margin-bottom: 25px; border-radius: 20px; }
        .iniciacion-desc { max-width: 650px; margin: 0 auto; color: #555; line-height: 1.7; }

        .contact-unified {
          max-width: 800px; margin: 0 auto 60px; background: #fff; padding: 40px;
          border-radius: 30px; border: 1px solid #eee; text-align: center;
        }
        .btn-whatsapp-minimal {
          display: inline-flex; align-items: center; gap: 12px; background: #000;
          color: #fff; padding: 14px 35px; border-radius: 50px; text-decoration: none;
          font-weight: 600; transition: 0.3s; margin-top: 20px;
        }
        .btn-whatsapp-minimal:hover { background: #25D366; transform: scale(1.05); }

        .costos-wrapper { max-width: 800px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 25px; }
        .minimal-table { width: 100%; border-collapse: collapse; }
        .minimal-table th { text-align: left; padding: 15px; color: #999; border-bottom: 2px solid #f0f0f0; font-size: 0.8rem; }
        .minimal-table td { padding: 20px 15px; border-bottom: 1px solid #f8f8f8; color: #444; }
        .align-right { text-align: right; }
        .font-bold { font-weight: 700; color: #000; }
        .table-note { text-align: center; font-size: 0.8rem; color: #aaa; margin-top: 20px; font-style: italic; }

        @media (max-width: 900px) {
          .formacion-header { flex-direction: column; text-align: center; }
          .image-block img { max-width: 320px; }
          .cards-grid, .grupos-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}