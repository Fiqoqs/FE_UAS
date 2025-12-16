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
    console.log('Attempting login to:', '/api/login');
    const res = await axios.post('/api/login', { 
      email: email.value, 
      password: password.value 
    });
    console.log('Login response:', res.data);
    
    // Check different possible token field names
    const token = res.data.access_token || res.data.token || res.data.data?.access_token;
    
    if (!token) {
      console.error('No token found in response:', res.data);
      throw new Error('Token tidak ditemukan di response');
    }
    
    localStorage.setItem('api_token', token);
    console.log('Token saved, redirecting to dashboard');
    router.push('/dashboard');
  } catch (err) {
    console.error('Login error:', err);
    console.error('Error response:', err.response?.data);
    
    let message = 'Login gagal. ';
    if (err.response?.status === 404) {
      message += 'API endpoint tidak ditemukan. Pastikan backend Laravel berjalan di http://localhost:8000';
    } else if (err.response?.status === 401) {
      message += 'Email atau password salah.';
    } else if (err.response?.data?.message) {
      message = err.response.data.message;
    } else if (err.message.includes('Network Error')) {
      message += 'Tidak dapat terhubung ke server. Pastikan backend Laravel berjalan.';
    } else {
      message += 'Periksa kembali email dan password Anda.';
    }
    alert.value = message;
  } finally {
    loading.value = false;
  }
}
</script>