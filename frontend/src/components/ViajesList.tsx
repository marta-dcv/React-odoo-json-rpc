import React, { useEffect, useState } from 'react';

const ViajesList = () => {
  const [viajes, setViajes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/viajes')
      .then(res => res.json())
      .then(data => {
        setViajes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getDisplayName = (field: any) => {
    return Array.isArray(field) ? field[1] : 'No asignado';
  };

  if (loading) return <div>Cargando flota de viajes...</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Gestión de Viajes</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#714B67', color: 'white', textAlign: 'left' }}>
            <th style={{ padding: '12px' }}>Título</th>
            <th>Vehículo</th>
            <th>Conductor</th>
            <th>Inicio</th>
            <th>Estado</th>
            <th>Ocupación</th>
          </tr>
        </thead>
        <tbody>
          {viajes.map((v: any) => (
            <tr key={v.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px' }}><strong>{v.titulo}</strong></td>
              <td>{getDisplayName(v.vehiculo_id)}</td>
              <td>{getDisplayName(v.conductor_id)}</td>
              <td>{v.fecha_inicio}</td>
              <td>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '0.8em',
                  backgroundColor: v.estado === 'finalizado' ? '#d4edda' : '#d1ecf1',
                  color: v.estado === 'finalizado' ? '#155724' : '#0c5460'
                }}>
                  {v.estado_display}
                </span>
              </td>
              <td style={{ width: '150px' }}>
                <div style={{ width: '100%', backgroundColor: '#eee', borderRadius: '5px' }}>
                  <div style={{
                    width: `${v.plazas_ocupadas}%`,
                    backgroundColor: '#00A09D',
                    height: '10px',
                    borderRadius: '5px'
                  }}></div>
                </div>
                <small>{Math.round(v.plazas_ocupadas)}% ocupado</small>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViajesList;