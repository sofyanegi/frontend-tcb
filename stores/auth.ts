import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import axios from 'axios';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<any>(null);
  const token = ref('');

  // Hanya akses localStorage di browser
  if (process.client) {
    token.value = localStorage.getItem('token') || '';
    if (token.value) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;
    }
  }

  const login = async (email: string, password: string) => {
    const res = await axios.post('http://localhost:8000/api/login', { email, password });
    token.value = res.data.data.access_token;
    user.value = res.data.data.user;

    if (process.client) {
      localStorage.setItem('token', token.value);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;
    }
  };

  const logout = () => {
    token.value = '';
    user.value = null;
    if (process.client) {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  // Sinkronisasi token ke localStorage otomatis
  watch(token, (newToken) => {
    if (process.client) {
      if (newToken) localStorage.setItem('token', newToken);
      else localStorage.removeItem('token');
    }
  });

  return { user, token, login, logout };
});
