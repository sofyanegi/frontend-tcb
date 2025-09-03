<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUsersStore } from '~/stores/users';
import { useAuthStore } from '~/stores/auth';

definePageMeta({ middleware: 'auth' });

const usersStore = useUsersStore();
const auth = useAuthStore();
const router = useRouter();

const newUser = ref({ name: '', email: '', password: '' });
const editUserId = ref<number | null>(null);
const editUserData = ref({ name: '', email: '', password: '' });

onMounted(() => {
  usersStore.fetchUsers();
});

const handleCreate = async () => {
  await usersStore.createUser(newUser.value);
  newUser.value = { name: '', email: '', password: '' };
};

const handleUpdate = async () => {
  if (editUserId.value !== null) {
    await usersStore.updateUser(editUserId.value, editUserData.value);
    editUserId.value = null;
    editUserData.value = { name: '', email: '', password: '' };
  }
};

const handleDelete = (id: number) => usersStore.deleteUser(id);
const startEdit = (user: any) => {
  editUserId.value = user.id;
  editUserData.value = { name: user.name, email: user.email, password: '' };
};
</script>

<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h1 class="text-xl mb-4">Users Management</h1>

    <!-- Logout -->
    <button
      @click="
        auth.logout();
        router.push('/login');
      "
      class="mb-4 bg-red-500 text-white px-3 py-1"
    >
      Logout
    </button>

    <!-- Create User -->
    <div class="mb-6 border p-4">
      <h2 class="font-bold mb-2">Create User</h2>
      <input v-model="newUser.name" placeholder="Name" class="border p-2 mb-2 w-full" />
      <input v-model="newUser.email" placeholder="Email" class="border p-2 mb-2 w-full" />
      <input v-model="newUser.password" type="password" placeholder="Password" class="border p-2 mb-2 w-full" />
      <button @click="handleCreate" class="bg-green-500 text-white px-3 py-1">Create</button>
    </div>

    <!-- Edit User -->
    <div v-if="editUserId !== null" class="mb-6 border p-4 bg-gray-50">
      <h2 class="font-bold mb-2">Edit User</h2>
      <input v-model="editUserData.name" placeholder="Name" class="border p-2 mb-2 w-full" />
      <input v-model="editUserData.email" placeholder="Email" class="border p-2 mb-2 w-full" />
      <input v-model="editUserData.password" type="password" placeholder="Password" class="border p-2 mb-2 w-full" />
      <button @click="handleUpdate" class="bg-blue-500 text-white px-3 py-1">Update</button>
    </div>

    <!-- Users Table -->
    <table class="w-full border-collapse border">
      <thead>
        <tr class="bg-gray-200">
          <th class="border p-2">Name</th>
          <th class="border p-2">Email</th>
          <th class="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in usersStore.users" :key="user.id">
          <td class="border p-2">{{ user.name }}</td>
          <td class="border p-2">{{ user.email }}</td>
          <td class="border p-2 space-x-2">
            <button @click="startEdit(user)" class="bg-yellow-500 text-white px-2 py-1">Edit</button>
            <button @click="handleDelete(user.id)" class="bg-red-500 text-white px-2 py-1">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
