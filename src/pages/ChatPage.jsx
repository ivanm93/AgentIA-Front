// src/pages/ChatPage.jsx

import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getConversationMessages, sendChatMessage, checkHealth } from '../api/endpoints';

export default function ChatPage() {
  const { conversationId } = useParams();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [error, setError] = useState(null);
  const [aiOk, setAiOk] = useState(null);

  const scrollAnchorRef = useRef(null);

  useEffect(() => {
    // FIX (Groq reemplaza a Ollama): el backend ahora reporta "groq" en
    // vez de "ollama" -- Groq es el camino principal, Ollama quedó
    // como fallback de emergencia que puede estar apagado sin que el
    // chat deje de funcionar.
    checkHealth().then((h) => setAiOk(h.groq)).catch(() => setAiOk(false));
  }, []);

  useEffect(() => {
    if (!conversationId) {
      // pantalla de "conversación nueva" -- sin historial que cargar
      setMessages([]);
      setIsLoadingHistory(false);
      return;
    }

    setIsLoadingHistory(true);
    getConversationMessages(conversationId, { limit: 50 })
      .then(setMessages)
      .catch(() => setError('No pudimos cargar esta conversación.'))
      .finally(() => setIsLoadingHistory(false));
  }, [conversationId]);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async (e) => {
    e.preventDefault();

    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    setError(null);
    setInput('');
    setIsSending(true);

    const optimisticUserMessage = {
      role: 'user',
      content: trimmed,
      created_at: Date.now() / 1000,
    };
    setMessages((prev) => [...prev, optimisticUserMessage]);

    try {
      const { answer, is_crisis_response, conversation_id } = await sendChatMessage(
        trimmed,
        conversationId
      );

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: answer,
          created_at: Date.now() / 1000,
          isCrisisResponse: is_crisis_response,
        },
      ]);

      // si no había conversationId (primer mensaje de una charla nueva),
      // el backend creó una y navegamos a su URL para que quede fijada
      if (!conversationId) {
        navigate(`/chat/${conversation_id}`, { replace: true });
      }
    } catch (err) {
      setError('No pudimos enviar tu mensaje. Probá de nuevo en un momento.');
    } finally {
      setIsSending(false);
    }
  }, [input, isSending, conversationId, navigate]);

  return (
    <div className="chat-page">
      <header className="chat-header">
        <div>
          <h1>Espacio seguro</h1>
          <p className="chat-header-sub">Todo lo que hablés queda solo aquí</p>
        </div>
        {aiOk !== null && (
          <span className={`status-badge ${aiOk ? 'status-badge--ok' : 'status-badge--off'}`}>
            <span className="status-dot" /> {aiOk ? 'IA activa' : 'IA no disponible'}
          </span>
        )}
      </header>

      <div className="chat-messages">
        {isLoadingHistory && <p className="chat-hint">Abriendo la conversación...</p>}

        {!isLoadingHistory && messages.length === 0 && (
          <div className="chat-empty">
            <p>Esta conversación está en blanco todavía.</p>
            <p className="chat-empty-sub">Escribí lo que quieras, sin apuro.</p>
          </div>
        )}

        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}

        {isSending && (
          <div className="message-row message-row--assistant">
            <span className="message-label">WithYou</span>
            <div className="message-bubble message-bubble--assistant message-bubble--pending">
              Pensando...
            </div>
          </div>
        )}

        <div ref={scrollAnchorRef} />
      </div>

      {error && <p className="chat-error" role="alert">{error}</p>}

      <form className="chat-input-bar" onSubmit={handleSend}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend(e);
            }
          }}
          placeholder="Escribí acá..."
          rows={1}
          disabled={isSending}
        />
        <button type="submit" className="btn-primary" disabled={isSending || !input.trim()}>
          Enviar
        </button>
      </form>
    </div>
  );
}

function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  if (message.isCrisisResponse) {
    return (
      <div className="message-row message-row--assistant">
        <span className="message-label">WithYou</span>
        <div className="message-bubble message-bubble--crisis">
          {message.content}
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div className="message-row message-row--user">
        <span className="message-label">vos</span>
        <div className="message-bubble message-bubble--user">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="message-row message-row--assistant">
      <span className="message-label">WithYou</span>
      <div className="message-bubble message-bubble--assistant">
        {message.content}
      </div>
    </div>
  );
}