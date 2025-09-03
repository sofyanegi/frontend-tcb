export const useAuth = () => {
  useStorage('token');
  const user = useState<any>('user', () => null);

  const login = async (email: string, password: string) => {
    try {
      const res: any = await $fetch(`${useRuntimeConfig().public.apiBase}/login`, {
        method: 'POST',
        body: { email, password },
      });
      localStorage.setItem('token', res.token);

      user.value = res.user;
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    user.value = null;
  };

  const getToken = () => localStorage.getItem('token');

  return { user, login, logout, getToken };
};
