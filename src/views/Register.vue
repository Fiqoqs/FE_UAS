<template>
  <div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
    <div class="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
      <h1 class="text-2xl font-bold text-center text-green-700 mb-6">
        Fitness & Health — Register
      </h1>

      <!-- Alert -->
      <div v-if="alert" class="mb-4 text-sm text-red-700">{{ alert }}</div>

      <form @submit.prevent="register">
        <!-- Nama -->
        <label class="block mb-2 text-sm">Nama</label>
        <input v-model="name" class="w-full p-2 border rounded mb-4" type="text" placeholder="Nama lengkap" required>

        <!-- Email -->
        <label class="block mb-2 text-sm">Email</label>
        <input v-model="email" class="w-full p-2 border rounded mb-4" type="email" placeholder="email@example.com" required>

        <!-- Password -->
        <label class="block mb-2 text-sm">Password</label>
        <input v-model="password" class="w-full p-2 border rounded mb-4" type="password" placeholder="password" required>

        <!-- Konfirmasi Password -->
        <label class="block mb-2 text-sm">Konfirmasi Password</label>
        <input v-model="password_confirmation" class="w-full p-2 border rounded mb-6" type="password" placeholder="konfirmasi password" required>

        <!-- Tombol Daftar -->
        <button :disabled="loading" class="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-60">
          <span v-if="loading">Mendaftar...</span>
          <span v-else>Daftar</span>
        </button>
      </form>

      <p class="mt-4 text-center text-sm text-gray-600">
        Sudah punya akun?
        <router-link to="/login" class="text-green-600 hover:underline">Login di sini</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const name = ref('');
const email = ref('');
const password = ref('');
const password_confirmation = ref('');
const alert = ref('');
const loading = ref(false);

async function register() {
  alert.value = '';
  
  // Validasi dasar
  if (!name.value || !email.value || !password.value || !password_confirmation.value) {
    alert.value = 'Semua kolom wajib diisi.';
    return;
  }
  if (password.value !== password_confirmation.value) {
    alert.value = 'Konfirmasi password tidak cocok.';
    return;
  }

  loading.value = true;
  try {
    console.log('Attempting registration to:', '/api/register');
    const response = await axios.post('/api/register', {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value
    });
    console.log('Registration response:', response.data);
    
    window.alert('Registrasi berhasil! Silakan login.');
    router.push('/login');
  } catch (err) {
    console.error('Registration error:', err);
    console.error('Error response:', err.response?.data);
    
    let message = 'Registrasi gagal. ';
    if (err.response?.status === 404) {
      message += 'API endpoint tidak ditemukan. Pastikan backend Laravel berjalan di http://localhost:8000';
    } else if (err.response?.status === 422) {
      // Validation error
      const errors = err.response?.data?.errors;
      if (errors) {
        message = Object.values(errors).flat().join(' ');
      } else {
        message = err.response?.data?.message || 'Validasi gagal.';
      }
    } else if (err.response?.data?.message) {
      message = err.response.data.message;
    } else if (err.message.includes('Network Error')) {
      message += 'Tidak dapat terhubung ke server. Pastikan backend Laravel berjalan.';
    } else {
      message += 'Coba lagi.';
    }
    alert.value = message;
  } finally {
    loading.value = false;
  }
}
</script>
