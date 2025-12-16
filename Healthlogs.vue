<template>
  <div>
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-3">
            <svg class="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-1h2v1zm0-2H9V7h2v4z" clip-rule="evenodd"/>
            </svg>
            <span class="text-xl font-bold text-gray-800">Health Logs</span>
          </div>
          <div class="flex items-center space-x-4">
            <router-link to="/dashboard" class="text-gray-600 hover:text-gray-800 font-medium text-sm">← Back to Dashboard</router-link>
          </div>
        </div>
      </div>
    </nav>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-800">My Health Logs</h1>
          <p class="text-gray-600 mt-1">Track your weight, sleep, and water intake</p>
        </div>
        <button @click="showModal = true; resetForm()" class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition">+ Add Log</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl p-5 text-white shadow-lg">
          <p class="text-sm opacity-90">Latest Weight</p>
          <p class="text-3xl font-bold mt-1">{{ stats.latestWeight }} kg</p>
        </div>
        <div class="bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl p-5 text-white shadow-lg">
          <p class="text-sm opacity-90">Avg Sleep (hrs)</p>
          <p class="text-3xl font-bold mt-1">{{ stats.avgSleep }}</p>
        </div>
        <div class="bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl p-5 text-white shadow-lg">
          <p class="text-sm opacity-90">Avg Water (L)</p>
          <p class="text-3xl font-bold mt-1">{{ stats.avgWater }}</p>
        </div>
      </div>
      <div v-if="alert.message" :class="['mb-4 p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">{{ alert.message }}</div>
      <div class="bg-white rounded-xl shadow-md p-4 mb-6">
        <div class="flex flex-wrap gap-3">
          <button v-for="btn in logFilters" :key="btn.value" @click="filterType(btn.value)" :class="['log-filter px-4 py-2 rounded-lg font-medium', filter === btn.value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700']">{{ btn.icon }} {{ btn.label }}</button>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-if="loading" class="col-span-full text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p class="text-gray-600 mt-4">Loading health logs...</p>
        </div>
        <div v-else-if="filteredLogs.length === 0" class="col-span-full text-center py-12 text-gray-600">No health logs found</div>
        <div v-else v-for="log in filteredLogs" :key="log.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
          <div class="bg-gradient-to-r from-green-500 to-emerald-600 p-4 flex items-center justify-between">
            <h3 class="text-white font-bold text-lg truncate flex-1">{{ log.type | capitalize }}</h3>
            <span class="text-2xl ml-2">{{ logIcons[log.type] || '📝' }}</span>
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div class="space-y-2">
              <div v-if="log.type === 'weight'" class="flex justify-between"><span class="text-gray-600 text-sm">Weight</span><span class="font-semibold text-green-600">{{ log.value }} kg</span></div>
              <div v-if="log.type === 'sleep'" class="flex justify-between"><span class="text-gray-600 text-sm">Sleep</span><span class="font-semibold text-green-600">{{ log.value }} hrs</span></div>
              <div v-if="log.type === 'water'" class="flex justify-between"><span class="text-gray-600 text-sm">Water</span><span class="font-semibold text-green-600">{{ log.value }} L</span></div>
              <div class="flex justify-between"><span class="text-gray-600 text-sm">Date</span><span class="font-semibold text-gray-800">{{ formatDate(log.date) }}</span></div>
            </div>
            <div class="flex space-x-2 mt-4">
              <button @click="editLog(log)" class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm">Edit</button>
              <button @click="deleteLog(log.id)" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg text-sm">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-gray-800">{{ editingId ? 'Edit Log' : 'Add Log' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <form @submit.prevent="saveLog">
          <label class="block mb-2 text-sm font-medium text-gray-700">Type</label>
          <select v-model="form.type" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500 focus:border-transparent" required>
            <option value="">Select type</option>
            <option value="weight">Weight</option>
            <option value="sleep">Sleep</option>
            <option value="water">Water</option>
          </select>
          <label class="block mb-2 text-sm font-medium text-gray-700">Value</label>
          <input v-model.number="form.value" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500 focus:border-transparent" type="number" :placeholder="form.type === 'weight' ? 'e.g. 70' : form.type === 'sleep' ? 'e.g. 8' : 'e.g. 2'" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input v-model="form.date" class="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:ring-2 focus:ring-green-500 focus:border-transparent" type="date" required>
          <div class="flex space-x-3">
            <button type="submit" class="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition">Save Log</button>
            <button type="button" @click="showModal = false" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-medium transition">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const loading = ref(true);
const showModal = ref(false);
const editingId = ref(null);
const alert = reactive({ message: '', type: 'success' });
const logs = ref([]);
const filter = ref('all');
const form = reactive({ type: '', value: '', date: '' });
const stats = reactive({ latestWeight: '-', avgSleep: '-', avgWater: '-' });

const logIcons = { weight: '⚖️', sleep: '😴', water: '💧' };
const logFilters = [
  { value: 'all', label: 'All', icon: '📝' },
  { value: 'weight', label: 'Weight', icon: '⚖️' },
  { value: 'sleep', label: 'Sleep', icon: '😴' },
  { value: 'water', label: 'Water', icon: '💧' },
];

function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function resetForm() {
  form.type = '';
  form.value = '';
  form.date = '';
  editingId.value = null;
}

function showAlert(msg, type = 'success') {
  alert.message = msg;
  alert.type = type;
  setTimeout(() => { alert.message = ''; }, 3000);
}

const filteredLogs = computed(() => {
  if (filter.value === 'all') return logs.value;
  return logs.value.filter(l => l.type === filter.value);
});

function filterType(val) {
  filter.value = val;
}

function calculateStats() {
  const weightLogs = logs.value.filter(l => l.type === 'weight').sort((a, b) => b.date.localeCompare(a.date));
  const sleepLogs = logs.value.filter(l => l.type === 'sleep');
  const waterLogs = logs.value.filter(l => l.type === 'water');
  stats.latestWeight = weightLogs.length ? weightLogs[0].value : '-';
  stats.avgSleep = sleepLogs.length ? (sleepLogs.reduce((s, l) => s + parseFloat(l.value || 0), 0) / sleepLogs.length).toFixed(1) : '-';
  stats.avgWater = waterLogs.length ? (waterLogs.reduce((s, l) => s + parseFloat(l.value || 0), 0) / waterLogs.length).toFixed(1) : '-';
}

async function fetchLogs() {
  try {
    const res = await axios.get('/api/healthlogs');
    logs.value = res.data;
    calculateStats();
  } catch (err) {
    showAlert('Failed to load health logs', 'error');
  } finally {
    loading.value = false;
  }
}

function editLog(l) {
  form.type = l.type;
  form.value = l.value;
  form.date = l.date;
  editingId.value = l.id;
  showModal.value = true;
}

async function saveLog() {
  try {
    if (editingId.value) {
      await axios.put(`/api/healthlogs/${editingId.value}`, { ...form });
      showAlert('Log updated!');
    } else {
      await axios.post('/api/healthlogs', { ...form });
      showAlert('Log added!');
    }
    showModal.value = false;
    fetchLogs();
  } catch (e) {
    showAlert('Failed to save log', 'error');
  }
}

async function deleteLog(id) {
  if (!confirm('Delete this log?')) return;
  try {
    await axios.delete(`/api/healthlogs/${id}`);
    showAlert('Log deleted!');
    fetchLogs();
  } catch (e) {
    showAlert('Failed to delete log', 'error');
  }
}

onMounted(() => {
  const token = localStorage.getItem('api_token');
  if (!token) return router.push('/login');
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  fetchLogs();
});
</script>

<script>
// Capitalize filter for log type
export default {
  filters: {
    capitalize(val) {
      if (!val) return '';
      return val.charAt(0).toUpperCase() + val.slice(1);
    }
  }
}
</script>

<style scoped>
.log-filter { cursor: pointer; }
</style>