// src/pages/ForgotPasswordPage.jsx

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../api/endpoints';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { message } = await forgotPassword(email);
      setMessage(message);
    } catch {
      // Mismo mensaje genérico que el backend -- no distinguimos
      // errores para no filtrar información sobre qué emails existen.
      setMessage('Si ese email existe en nuestro sistema, te enviamos un link para restablecer tu contraseña.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Recuperar contraseña</h1>
        <p className="auth-subtitle">
          Te mandamos un link a tu email para elegir una nueva.
        </p>

        {message ? (
          <p className="auth-message">{message}</p>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </label>

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar link'}
            </button>
          </form>
        )}

        <p className="auth-switch">
          <Link to="/login">Volver a entrar</Link>
        </p>
      </div>
    </div>
  );
}