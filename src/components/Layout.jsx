// src/components/Layout.jsx

import { useState, useEffect, useCallback } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listConversations, createConversation, logMood } from '../api/endpoints';
import OnboardingModal from './OnboardingModal';

const MOODS = [
  { label: 'Triste', emoji: '😔', value: 'triste' },
  { label: 'Ansioso', emoji: '😰', value: 'ansioso' },
  { label: 'Enojado', emoji: '😤', value: 'enojado' },
  { label: 'Perdido', emoji: '😶', value: 'perdido' },
  { label: 'Bien', emoji: '😊', value: 'bien' },
];

function groupConversations(conversations) {
  const now = Date.now() / 1000;
  const oneDay = 86400;
  const startOfToday = now - (now % oneDay);

  const today = [];
  const thisWeek = [];
  const older = [];

  for (const c of conversations) {
    if (c.last_message_at >= startOfToday) {
      today.push(c);
    } else if (c.last_message_at >= startOfToday - 7 * oneDay) {
      thisWeek.push(c);
    } else {
      older.push(c);
    }
  }

  return { today, thisWeek, older };
}

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { conversationId: activeConversationId } = useParams();

  const [conversations, setConversations] = useState([]);
  const [selectedMood, setSelectedMood] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const refreshConversations = useCallback(() => {
    listConversations().then(setConversations).catch(() => {});
  }, []);

  useEffect(() => {
    refreshConversations();
  }, [refreshConversations, activeConversationId]);

  async function handleMoodSelect(mood) {
    setSelectedMood(mood.value);
    try {
      await logMood(mood.value);
    } catch {
      // el registro de ánimo es un extra, no bloqueamos la UI si falla
    }
  }

  async function handleNewConversation() {
    const conversation = await createConversation();
    setIsSidebarOpen(false);
    navigate(`/chat/${conversation.id}`);
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const { today, thisWeek, older } = groupConversations(conversations);

  return (
    <div className="app-shell">
      <OnboardingModal />

      {/* FIX (responsive): botón hamburguesa, solo visible en mobile
          (oculto por CSS en desktop). Abre/cierra el sidebar como panel
          superpuesto en vez de reflow -- más simple y rápido de armar
          que un rediseño completo mobile-first. */}
      <button
        className="mobile-menu-button"
        onClick={() => setIsSidebarOpen(true)}
        aria-label="Abrir menú"
        type="button"
      >
        ☰
      </button>

      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isSidebarOpen ? 'sidebar--open' : ''}`}>
        <button
          className="sidebar-close-button"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Cerrar menú"
          type="button"
        >
          ✕
        </button>

        <div className="sidebar-brand">
          <span className="brand-icon" aria-hidden="true">◇</span>
          <div>
            <div className="brand-name">Contigo</div>
            <div className="brand-sub">apoyo emocional</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">¿Cómo te sentís hoy?</div>
          <div className="mood-grid">
            {MOODS.map((mood) => (
              <button
                key={mood.value}
                className={`mood-pill ${selectedMood === mood.value ? 'mood-pill--active' : ''}`}
                onClick={() => handleMoodSelect(mood)}
                type="button"
              >
                <span aria-hidden="true">{mood.emoji}</span> {mood.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-section sidebar-scroll">
          <div className="sidebar-label-row">
            <span className="sidebar-label">Historial</span>
            <button className="btn-text" onClick={handleNewConversation} type="button">
              + Nueva
            </button>
          </div>

          <ConversationGroup
            title="Hoy" items={today} activeId={activeConversationId}
            onNavigate={() => setIsSidebarOpen(false)}
          />
          <ConversationGroup
            title="Esta semana" items={thisWeek} activeId={activeConversationId}
            onNavigate={() => setIsSidebarOpen(false)}
          />
          <ConversationGroup
            title="Anteriores" items={older} activeId={activeConversationId}
            onNavigate={() => setIsSidebarOpen(false)}
          />

          <NavLink
            to="/progress"
            className="history-item history-item--pinned"
            onClick={() => setIsSidebarOpen(false)}
          >
            Mi progreso
          </NavLink>
          <NavLink
            to="/resources"
            className="history-item history-item--pinned"
            onClick={() => setIsSidebarOpen(false)}
          >
            Recursos
          </NavLink>
        </div>

        <div className="sidebar-footer">
          <NavLink to="/profile" className="footer-link" onClick={() => setIsSidebarOpen(false)}>
            Lo que recuerdo
          </NavLink>
          <NavLink to="/settings" className="footer-link" onClick={() => setIsSidebarOpen(false)}>
            Ajustes
          </NavLink>
          <button className="footer-link footer-link--button" onClick={handleLogout} type="button">
            Salir
          </button>
        </div>
      </aside>

      <main className="app-main">
        {children}
      </main>
    </div>
  );
}

function ConversationGroup({ title, items, activeId, onNavigate }) {
  if (items.length === 0) return null;

  return (
    <div className="conversation-group">
      <div className="conversation-group-title">{title}</div>
      {items.map((c) => (
        <NavLink
          key={c.id}
          to={`/chat/${c.id}`}
          className={`history-item ${activeId === c.id ? 'history-item--active' : ''}`}
          onClick={onNavigate}
        >
          {c.title}
        </NavLink>
      ))}
    </div>
  );
}