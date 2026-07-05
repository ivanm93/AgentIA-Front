// src/components/OnboardingModal.jsx
//
// Se muestra una sola vez por navegador (persistido en localStorage).
// El texto está redactado con cuidado de no sobre-prometer privacidad
// que la arquitectura actual no garantiza: los datos viajan a la
// infraestructura del proyecto (backend + base de datos), no a un
// proveedor externo de IA para entrenar modelos -- pero tampoco es
// "100% en tu dispositivo".

import { useState, useEffect } from 'react';

const ONBOARDING_KEY = 'contigo_onboarding_seen_v1';

export default function OnboardingModal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(ONBOARDING_KEY);
    if (!seen) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem(ONBOARDING_KEY, 'true');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="onboarding-overlay" role="dialog" aria-modal="true">
      <div className="onboarding-card">
        <h2>Antes de empezar</h2>

        <div className="onboarding-section">
          <h3>Qué es esto</h3>
          <p>
            Un espacio para hablar de lo que te pasa, con alguien (una IA)
            que escucha y acompaña sin apurar ni juzgar.
          </p>
        </div>

        <div className="onboarding-section">
          <h3>Qué NO es</h3>
          <p>
            No reemplaza a un profesional de salud mental. No diagnostica
            ni da tratamiento. Si sentís que necesitás ayuda profesional,
            este espacio puede acompañarte, pero no la reemplaza.
          </p>
        </div>

        <div className="onboarding-section">
          <h3>Sobre tus datos</h3>
          <p>
            Tus conversaciones no se comparten con terceros para entrenar
            modelos de IA. Podés ver en cualquier momento qué recordamos
            de vos ("Lo que recuerdo") y borrar todo definitivamente
            desde Ajustes, cuando quieras.
          </p>
        </div>

        <div className="onboarding-section onboarding-emergency">
          <h3>Si estás en una crisis ahora mismo</h3>
          <p>
            Esta app no está preparada para emergencias. Si estás en
            peligro, llamá al <strong>911</strong>, o al{' '}
            <strong>Centro de Asistencia al Suicida: 135</strong>{' '}
            (línea gratuita, Capital y Gran Buenos Aires) o{' '}
            <strong>011-5275-1135</strong> (desde todo el país).
          </p>
        </div>

        <button className="btn-primary onboarding-button" onClick={handleAccept}>
          Entendido, empecemos
        </button>
      </div>
    </div>
  );
}