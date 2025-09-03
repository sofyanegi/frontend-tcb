import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';

export const useSparepartsStore = defineStore('spareparts', () => {
  const spareparts = ref<any[]>([]);
  const loading = ref(false);

  const fetchSpareparts = async () => {
    loading.value = true;
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:8000/api/spareparts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      spareparts.value = data.data.data;
    } finally {
      loading.value = false;
    }
  };

  const createSparepart = async (payload: any) => {
    const token = localStorage.getItem('token');
    const { data } = await axios.post('http://localhost:8000/api/spareparts', payload, {
      headers: { Authorization: `Bearer ${token}` },
    });
    spareparts.value.push(data);
  };

  const updateSparepart = async (id: number, payload: any) => {
    const token = localStorage.getItem('token');
    const { data } = await axios.put(`/api/spareparts/${id}`, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const index = spareparts.value.findIndex((s) => s.id === id);
    if (index !== -1) spareparts.value[index] = data;
  };

  const deleteSparepart = async (id: number) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:8000/api/spareparts/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    spareparts.value = spareparts.value.filter((s) => s.id !== id);
  };

  return { spareparts, loading, fetchSpareparts, createSparepart, updateSparepart, deleteSparepart };
});
