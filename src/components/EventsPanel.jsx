export default function EventsPanel() {
  const eventos = [
    { fecha: '10 Mayo', title: 'Concierto de Gala', loc: 'Teatro Metropolitano' },
    { fecha: '22 Mayo', title: 'Taller de Tambores', loc: 'Sede Poblado' },
    { fecha: '05 Junio', title: 'Audiciones Abiertas', loc: 'Sede Central' }
  ];

  return (
    <div className="events-panel">
      <h2 style={{padding: '0 5%'}}>Próximos Eventos</h2>
      <div className="grid">
        {eventos.map((ev, i) => (
          <div key={i} className="card">
            <span className="date">{ev.fecha}</span>
            <h3>{ev.title}</h3>
            <p>{ev.loc}</p>
          </div>
        ))}
      </div>
      <style jsx>{`
        .events-panel { padding: 40px 0; background: #fafafa; }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          padding: 20px 5%;
        }
        .card {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        .date { color: #ffc107; font-weight: bold; }
      `}</style>
    </div>
  );
}