<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '~/stores/auth';

const email = ref('');
const password = ref('');
const router = useRouter();
const auth = useAuthStore();
const error = ref('');

const handleLogin = async () => {
  try {
    await auth.login(email.value, password.value);
    router.push('/users');
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Login failed';
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="w-full max-w-md p-6 bg-white rounded-lg shadow">
      <h1 class="text-2xl font-bold text-center mb-6">Login</h1>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block mb-1 font-medium">Email</label>
          <input v-model="email" type="email" placeholder="you@example.com" class="form-input w-full border rounded p-2" />
        </div>
        <div>
          <label class="block mb-1 font-medium">Password</label>
          <input v-model="password" type="password" placeholder="••••••" class="form-input w-full border rounded p-2" />
        </div>
        <button type="submit" class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Login</button>
      </form>
      <p v-if="error" class="text-red-500 mt-3 text-center">{{ error }}</p>
    </div>
  </div>
</template>
