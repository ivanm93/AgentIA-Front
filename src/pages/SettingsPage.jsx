// src/pages/SettingsPage.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { deleteProfile } from '../api/endpoints';

const CONFIRM_PHRASE = 'BORRAR';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [confirmText, setConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);

  const canDelete = confirmText === CONFIRM_PHRASE;

  async function handleDelete() {
    if (!canDelete || isDeleting) return;

    setError(null);
    setIsDeleting(true);

    try {
      await deleteProfile();
      logout();
      navigate('/login');
    } catch (err) {
      setError('No pudimos borrar tus datos ahora. Probá de nuevo en un momento.');
      setIsDeleting(false);
    }
  }

  return (
    <div className="settings-page">
      <h1>Ajustes</h1>

      <section className="settings-section">
        <h2>Tu cuenta</h2>
        <p className="settings-detail">{user?.email}</p>
      </section>

      <section className="settings-section settings-danger">
        <h2>Borrar todos mis datos</h2>
        <p>
          Esto elimina para siempre tu conversación, todo lo que recuerdo
          de vos, y tu cuenta. No hay forma de deshacerlo.
        </p>

        <label className="field">
          <span>Escribí {CONFIRM_PHRASE} para confirmar</span>
          <input
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            autoComplete="off"
          />
        </label>

        {error && <p className="field-error" role="alert">{error}</p>}

        <button
          className="btn-danger"
          onClick={handleDelete}
          disabled={!canDelete || isDeleting}
        >
          {isDeleting ? 'Borrando...' : 'Borrar todo, permanentemente'}
        </button>
      </section>
    </div>
  );
}
