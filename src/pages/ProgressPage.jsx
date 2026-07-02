// src/pages/ProgressPage.jsx
//
// Sin librería de gráficos -- un gráfico de barras simple hecho a mano
// alcanza para esto y evita sumar una dependencia por una sola pantalla.

import { useState, useEffect } from 'react';
import { getProgress } from '../api/endpoints';

const EMOTION_COLORS = {
  tristeza: '#7C93C9',
  ansiedad: '#C9A87C',
  enojo: '#C97C7C',
  confusión: '#B08CC9',
  calma: '#0E8F6F',
  alegría: '#E0B84A',
  neutral: '#9CA3AF',
};

export default function ProgressPage() {
  const [days, setDays] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProgress(14)
      .then(setDays)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <div className="page-inner"><p className="chat-hint">Mirando cómo venís...</p></div>;
  }

  if (days.length === 0) {
    return (
      <div className="page-inner">
        <h1>Mi progreso</h1>
        <p className="profile-empty">
          Todavía no hay suficiente conversación para mostrar una tendencia.
        </p>
      </div>
    );
  }

  const maxCount = Math.max(
    ...days.map((d) => Object.values(d.counts).reduce((a, b) => a + b, 0))
  );

  return (
    <div className="page-inner">
      <h1>Mi progreso</h1>
      <p className="profile-intro">
        Un vistazo simple a cómo te fuiste sintiendo en los últimos días.
        Esto no es un diagnóstico, solo un registro de lo que fuimos hablando.
      </p>

      <div className="progress-chart">
        {days.map((day) => {
          const total = Object.values(day.counts).reduce((a, b) => a + b, 0);
          return (
            <div key={day.date} className="progress-bar-col">
              <div className="progress-bar-stack" style={{ height: `${(total / maxCount) * 140 || 2}px` }}>
                {Object.entries(day.counts).map(([emotion, count]) => (
                  <div
                    key={emotion}
                    className="progress-bar-segment"
                    style={{
                      height: `${(count / total) * 100}%`,
                      background: EMOTION_COLORS[emotion] || '#9CA3AF',
                    }}
                    title={`${emotion}: ${count}`}
                  />
                ))}
              </div>
              <span className="progress-bar-label">
                {day.date.slice(5).replace('-', '/')}
              </span>
            </div>
          );
        })}
      </div>

      <div className="progress-legend">
        {Object.entries(EMOTION_COLORS).map(([emotion, color]) => (
          <span key={emotion} className="progress-legend-item">
            <span className="progress-legend-dot" style={{ background: color }} />
            {emotion}
          </span>
        ))}
      </div>
    </div>
  );
}
