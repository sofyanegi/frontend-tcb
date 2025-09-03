import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';
import { useAuthStore } from './auth';

export const useUsersStore = defineStore('users', () => {
  const users = ref<any[]>([]);
  const auth = useAuthStore();

  const fetchUsers = async () => {
    const res = await axios.get('http://localhost:8000/api/users', {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    users.value = res.data;
  };

  const createUser = async (data: any) => {
    await axios.post('http://localhost:8000/api/users', data, {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    await fetchUsers();
  };

  const updateUser = async (id: number, data: any) => {
    await axios.put(`http://localhost:8000/api/users/${id}`, data, {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    await fetchUsers();
  };

  const deleteUser = async (id: number) => {
    await axios.delete(`http://localhost:8000/api/users/${id}`, {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    await fetchUsers();
  };

  return { users, fetchUsers, createUser, updateUser, deleteUser };
});
