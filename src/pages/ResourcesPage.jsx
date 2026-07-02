// src/pages/ResourcesPage.jsx
//
// Contenido estático por ahora (no viene del backend) -- si en algún
// momento querés poder editarlo sin re-deployar el frontend, esto se
// podría mover a un endpoint GET /resources. Por ahora, para el alcance
// de esta versión, estático alcanza y es más simple.

export default function ResourcesPage() {
  return (
    <div className="page-inner">
      <h1>Recursos</h1>
      <p className="profile-intro">
        Este espacio no reemplaza la ayuda profesional. Si sentís que la
        necesitás, estos son buenos lugares por dónde empezar.
      </p>

      <section className="profile-section">
        <h2>Líneas de ayuda (Argentina)</h2>
        <ul>
          <li>
            <strong>Centro de Asistencia al Suicida:</strong> 135 (línea
            gratuita, Capital y Gran Buenos Aires) o 011-5275-1135
            (desde todo el país)
          </li>
          <li><strong>Emergencia inmediata:</strong> 911</li>
        </ul>
      </section>

      <section className="profile-section">
        <h2>Si te sentís abrumado ahora mismo</h2>
        <ul>
          <li>Buscá un lugar tranquilo, aunque sea por unos minutos.</li>
          <li>Prestá atención a tu respiración, sin intentar cambiarla, solo notarla.</li>
          <li>Nombrá en voz alta o para vos cinco cosas que puedas ver a tu alrededor.</li>
          <li>Si podés, avisale a alguien de confianza cómo te sentís.</li>
        </ul>
      </section>

      <section className="profile-section">
        <h2>Sobre este espacio</h2>
        <p>
          Esta es una herramienta de apoyo conversacional, no un
          reemplazo de terapia ni de atención médica. Si notás que lo
          que sentís persiste en el tiempo, hablar con un profesional
          de salud mental puede ayudarte de una forma que esta app no
          puede.
        </p>
      </section>
    </div>
  );
}
