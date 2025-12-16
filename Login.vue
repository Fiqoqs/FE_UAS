<template>
  <div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
    <div class="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
      <h1 class="text-2xl font-bold text-center text-green-700 mb-6">Fitness & Health — Login</h1>
      <div v-if="alert" class="mb-4 text-sm text-red-700">{{ alert }}</div>
      <form @submit.prevent="login">
        <label class="block mb-2 text-sm">Email</label>
        <input v-model="email" class="w-full p-2 border rounded mb-4" type="email" placeholder="email@example.com" required>
        <label class="block mb-2 text-sm">Password</label>
        <input v-model="password" class="w-full p-2 border rounded mb-6" type="password" placeholder="password" required>
        <button :disabled="loading" class="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-60">
          <span v-if="loading">Logging in...</span>
          <span v-else>Login</span>
        </button>
      </form>
      <p class="mt-4 text-center text-sm text-gray-600">
        Belum punya akun?
        <router-link to="/register" class="text-green-600 hover:underline">Daftar di sini</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const email = ref('');
const password = ref('');
const alert = ref('');
const loading = ref(false);

async function login() {
  alert.value = '';
  if (!email.value || !password.value) {
    alert.value = 'Email dan password wajib diisi.';
    return;
  }
  loading.value = true;
  try {
    const res = await axios.post('/api/login', { email: email.value, password: password.value });
    const token = res.data.access_token;
    if (!token) throw new Error('Token tidak ditemukan di response');
    localStorage.setItem('api_token', token);
    router.push('/dashboard');
  } catch (err) {
    const message = err.response?.data?.message || 'Login gagal. Periksa kembali email dan password Anda.';
    alert.value = message;
  } finally {
    loading.value = false;
  }
}
</script>