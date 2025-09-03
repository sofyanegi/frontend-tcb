export const useSpareparts = () => {
  const apiUrl = `${useRuntimeConfig().public.apiBase}/spareparts`;
  const getToken = () => localStorage.getItem('token');

  const headers = () => ({ Authorization: `Bearer ${getToken()}` });

  const getSpareparts = () => $fetch(apiUrl, { headers: headers() });
  const createSparepart = (data: any) => $fetch(apiUrl, { method: 'POST', body: data, headers: headers() });
  const updateSparepart = (id: number, data: any) => $fetch(`${apiUrl}/${id}`, { method: 'PUT', body: data, headers: headers() });
  const deleteSparepart = (id: number) => $fetch(`${apiUrl}/${id}`, { method: 'DELETE', headers: headers() });

  return { getSpareparts, createSparepart, updateSparepart, deleteSparepart };
};
