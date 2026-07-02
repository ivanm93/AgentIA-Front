// src/api/endpoints.js

import apiClient from './client';

export async function registerUser(email, password) {
  const { data } = await apiClient.post('/auth/register', { email, password });
  return data;
}

export async function loginUser(email, password) {
  const { data } = await apiClient.post('/auth/login', { email, password });
  return data;
}

export async function getCurrentUser() {
  const { data } = await apiClient.get('/auth/me');
  return data;
}

export async function forgotPassword(email) {
  const { data } = await apiClient.post('/auth/forgot-password', { email });
  return data;
}

export async function resetPassword(token, newPassword) {
  const { data } = await apiClient.post('/auth/reset-password', {
    token,
    new_password: newPassword,
  });
  return data;
}

export async function sendChatMessage(message, conversationId = null) {
  const { data } = await apiClient.post('/chat', {
    message,
    conversation_id: conversationId,
  });
  return data; // { answer, is_crisis_response, conversation_id }
}

export async function listConversations() {
  const { data } = await apiClient.get('/conversations');
  return data;
}

export async function createConversation(title = 'Nueva conversación') {
  const { data } = await apiClient.post('/conversations', { title });
  return data;
}

export async function getConversationMessages(conversationId, { limit = 30, before = null } = {}) {
  const params = { limit };
  if (before) params.before = before;
  const { data } = await apiClient.get(`/conversations/${conversationId}/messages`, { params });
  return data;
}

export async function deleteConversation(conversationId) {
  const { data } = await apiClient.delete(`/conversations/${conversationId}`);
  return data;
}

export async function logMood(mood) {
  const { data } = await apiClient.post('/mood', { mood });
  return data;
}

export async function getProgress(days = 14) {
  const { data } = await apiClient.get('/progress', { params: { days } });
  return data;
}

export async function getProfile() {
  const { data } = await apiClient.get('/profile');
  return data;
}

export async function deleteProfile() {
  const { data } = await apiClient.delete('/profile');
  return data;
}

export async function checkHealth() {
  const { data } = await apiClient.get('/health');
  return data; // { status, mongo, ollama }
}