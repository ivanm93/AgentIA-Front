// src/pages/ProfilePage.jsx
//
// Decisión de diseño: NO mostramos risk_events ni clinical_signals en
// crudo acá. Son mecanismos internos de seguridad (timestamps de cuándo
// se detectó una señal de riesgo), y mostrarlos tal cual -- una lista de
// fechas de "momentos de crisis" -- puede sentirse frío o inquietante
// sin aportar valor real al usuario. La transparencia real está en
// mostrar lo que el asistente usa para PERSONALIZAR la conversación
// (identity, facts, topics), no el registro de seguridad interno.

import { useState, useEffect } from 'react';
import { getProfile } from '../api/endpoints';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => setError('No pudimos cargar esta información ahora.'))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <p className="chat-hint">Buscando lo que recuerdo...</p>;
  }

  if (error) {
    return <p className="chat-error">{error}</p>;
  }

  const { identity, facts, topics } = profile;
  const hasIdentity = identity?.name || identity?.profession || identity?.location
    || identity?.goals?.length > 0 || identity?.preferences?.length > 0;

  return (
    <div className="profile-page">
      <h1>Lo que recuerdo</h1>
      <p className="profile-intro">
        Esto es lo que fui guardando de nuestras conversaciones para poder
        acompañarte mejor. Podés borrarlo cuando quieras desde Ajustes.
      </p>

      {!hasIdentity && facts?.length === 0 && topics?.length === 0 && (
        <p className="profile-empty">
          Todavía no charlamos lo suficiente como para que tenga algo
          guardado acá.
        </p>
      )}

      {hasIdentity && (
        <section className="profile-section">
          <h2>Sobre vos</h2>
          <dl className="profile-facts">
            {identity.name && (
              <div className="profile-fact"><dt>Nombre</dt><dd>{identity.name}</dd></div>
            )}
            {identity.profession && (
              <div className="profile-fact"><dt>Profesión</dt><dd>{identity.profession}</dd></div>
            )}
            {identity.location && (
              <div className="profile-fact"><dt>Ubicación</dt><dd>{identity.location}</dd></div>
            )}
          </dl>

          {identity.goals?.length > 0 && (
            <div className="profile-list-block">
              <h3>Objetivos que mencionaste</h3>
              <ul>
                {identity.goals.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </div>
          )}

          {identity.preferences?.length > 0 && (
            <div className="profile-list-block">
              <h3>Preferencias sobre cómo hablarte</h3>
              <ul>
                {identity.preferences.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}
        </section>
      )}

      {facts?.length > 0 && (
        <section className="profile-section">
          <h2>Cosas que me contaste</h2>
          <ul>
            {facts.map((f, i) => <li key={i}>{f.value}</li>)}
          </ul>
        </section>
      )}

      {topics?.length > 0 && (
        <section className="profile-section">
          <h2>Temas que hablamos</h2>
          <div className="profile-topics">
            {topics.map((t, i) => (
              <span key={i} className="profile-topic-tag">{t.value}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
