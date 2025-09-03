<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useSparepartsStore } from '~/stores/spareparts';
import { useAuthStore } from '~/stores/auth';

definePageMeta({ middleware: 'auth' });

const store = useSparepartsStore();
const auth = useAuthStore();
const router = useRouter();

const modalOpen = ref(false);
const isEdit = ref(false);
const formData = ref({ nama_sparepart: '', minimal_stok: 0, stok: 0 });
let editId: number | null = null;

onMounted(() => store.fetchSpareparts());

const openCreateModal = () => {
  modalOpen.value = true;
  isEdit.value = false;
  formData.value = { nama_sparepart: '', minimal_stok: 0, stok: 0 };
};

const openEditModal = (item: any) => {
  modalOpen.value = true;
  isEdit.value = true;
  editId = item.id;
  formData.value = { nama_sparepart: item.nama_sparepart, minimal_stok: item.minimal_stok, stok: item.stok };
};

const handleSave = async () => {
  if (isEdit.value && editId !== null) {
    await store.updateSparepart(editId, formData.value);
  } else {
    await store.createSparepart(formData.value);
  }
  modalOpen.value = false;
};

const handleDelete = (id: number) => store.deleteSparepart(id);
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">Sparepart Management</h1>
      <div>
        <button
          @click="
            auth.logout();
            router.push('/login');
          "
          class="bg-red-500 text-white px-3 py-1 rounded mr-2"
        >
          Logout
        </button>
        <button @click="openCreateModal" class="bg-green-500 text-white px-3 py-1 rounded">Create Sparepart</button>
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto border rounded-lg">
      <table class="table-auto w-full border-collapse">
        <thead class="bg-gray-100">
          <tr>
            <th class="border p-2 text-left">Nama Sparepart</th>
            <th class="border p-2 text-left">Minimal Stok</th>
            <th class="border p-2 text-left">Stok</th>
            <th class="border p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in store.spareparts" :key="item.id" class="hover:bg-gray-50">
            <td class="border p-2">{{ item.nama_sparepart }}</td>
            <td class="border p-2">{{ item.minimal_stok }}</td>
            <td class="border p-2">{{ item.stok }}</td>
            <td class="border p-2 space-x-2">
              <button @click="openEditModal(item)" class="bg-yellow-400 text-white px-2 py-1 rounded">Edit</button>
              <button @click="handleDelete(item.id)" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="modalOpen" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div class="bg-white rounded-lg w-full max-w-md p-6">
        <h2 class="text-xl font-bold mb-4">{{ isEdit ? 'Edit Sparepart' : 'Create Sparepart' }}</h2>
        <div class="space-y-3">
          <input v-model="formData.nama_sparepart" placeholder="Nama Sparepart" class="form-input w-full border rounded p-2" />
          <input v-model="formData.minimal_stok" type="number" placeholder="Minimal Stok" class="form-input w-full border rounded p-2" />
          <input v-model="formData.stok" type="number" placeholder="Stok" class="form-input w-full border rounded p-2" />
        </div>
        <div class="mt-4 flex justify-end space-x-2">
          <button @click="modalOpen = false" class="bg-gray-300 px-3 py-1 rounded">Cancel</button>
          <button @click="handleSave" class="bg-blue-500 text-white px-3 py-1 rounded">{{ isEdit ? 'Update' : 'Create' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
