<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-800">My Health Logs</h1>
        <p class="text-gray-600 mt-1">Track your weight, sleep, and water intake</p>
      </div>
      <div class="flex gap-2">
        <button @click="loadSampleData" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium shadow-lg transition">📊 Load Sample</button>
        <button @click="showModal = true; resetForm()" class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition">+ Add Log</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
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

    <!-- Alert -->
    <div v-if="alert.message" :class="['p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">{{ alert.message }}</div>

    <!-- Filter -->
    <div class="bg-white rounded-xl shadow-md p-4">
      <div class="flex flex-wrap gap-3">
        <button v-for="btn in logFilters" :key="btn.value" @click="filter = btn.value; currentPage = 1" :class="['px-4 py-2 rounded-lg font-medium cursor-pointer', filter === btn.value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700']">{{ btn.icon }} {{ btn.label }}</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="loading" class="col-span-full text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
      <div v-else-if="paginatedLogs.length === 0" class="col-span-full text-center py-12 text-gray-600">No health logs found. Add your first log!</div>
      <div v-else v-for="log in paginatedLogs" :key="log.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
        <div class="bg-gradient-to-r from-green-500 to-emerald-600 p-4 flex items-center justify-between">
          <h3 class="text-white font-bold text-lg truncate flex-1 capitalize">{{ log.type }}</h3>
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

    <!-- Pagination -->
    <div v-if="paginatedLogs.length > 0" class="flex justify-between items-center">
      <p class="text-sm text-gray-600">Page {{ currentPage }} of {{ totalPages }} (Total: {{ filteredLogs.length }} logs)</p>
      <div class="space-x-2">
        <button @click="previousPage" :disabled="currentPage <= 1" class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50">Previous</button>
        <button @click="nextPage" :disabled="currentPage >= totalPages" class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50">Next</button>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-gray-800">{{ editingId ? 'Edit Log' : 'Add Log' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form @submit.prevent="saveLog">
          <label class="block mb-2 text-sm font-medium text-gray-700">Type</label>
          <select v-model="form.type" class="w-full p-3 border border-gray-300 rounded-lg mb-4" required>
            <option value="">Select type</option>
            <option value="weight">Weight</option>
            <option value="sleep">Sleep</option>
            <option value="water">Water</option>
          </select>
          <label class="block mb-2 text-sm font-medium text-gray-700">Value</label>
          <input v-model.number="form.value" class="w-full p-3 border border-gray-300 rounded-lg mb-4" type="number" step="0.1" :placeholder="form.type === 'weight' ? 'e.g. 70' : form.type === 'sleep' ? 'e.g. 8' : 'e.g. 2'" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input v-model="form.date" class="w-full p-3 border border-gray-300 rounded-lg mb-6" type="date" required>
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

const STORAGE_KEY = 'fitness_healthlogs';
const loading = ref(false);
const showModal = ref(false);
const editingId = ref(null);
const filter = ref('all');
const currentPage = ref(1);
const perPage = 9;
const alert = reactive({ message: '', type: 'success' });
const logs = ref([]);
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
  form.date = new Date().toISOString().split('T')[0];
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

const totalPages = computed(() => Math.ceil(filteredLogs.value.length / perPage));
const paginatedLogs = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredLogs.value.slice(start, start + perPage);
});

function calculateStats() {
  const weightLogs = logs.value.filter(l => l.type === 'weight').sort((a, b) => b.date.localeCompare(a.date));
  const sleepLogs = logs.value.filter(l => l.type === 'sleep');
  const waterLogs = logs.value.filter(l => l.type === 'water');
  stats.latestWeight = weightLogs.length ? weightLogs[0].value : '-';
  stats.avgSleep = sleepLogs.length ? (sleepLogs.reduce((s, l) => s + parseFloat(l.value || 0), 0) / sleepLogs.length).toFixed(1) : '-';
  stats.avgWater = waterLogs.length ? (waterLogs.reduce((s, l) => s + parseFloat(l.value || 0), 0) / waterLogs.length).toFixed(1) : '-';
}

function loadLogs() {
  loading.value = true;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    logs.value = stored ? JSON.parse(stored) : [];
    calculateStats();
  } catch (e) {
    console.error('Error loading logs:', e);
    logs.value = [];
  } finally {
    loading.value = false;
  }
}

function saveLogsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs.value));
}

function editLog(l) {
  form.type = l.type;
  form.value = l.value;
  form.date = l.date;
  editingId.value = l.id;
  showModal.value = true;
}

function saveLog() {
  if (editingId.value) {
    const index = logs.value.findIndex(l => l.id === editingId.value);
    if (index !== -1) {
      logs.value[index] = { ...logs.value[index], ...form };
      showAlert('Log updated!');
    }
  } else {
    const newLog = { id: Date.now(), ...form };
    logs.value.push(newLog);
    showAlert('Log added!');
  }
  saveLogsToStorage();
  calculateStats();
  showModal.value = false;
  resetForm();
}

function deleteLog(id) {
  if (!confirm('Delete this log?')) return;
  logs.value = logs.value.filter(l => l.id !== id);
  saveLogsToStorage();
  calculateStats();
  showAlert('Log deleted!');
  if (paginatedLogs.value.length === 0 && currentPage.value > 1) currentPage.value--;
}

function loadSampleData() {
  const samples = [
    { id: Date.now() + 1, type: 'weight', value: 70.5, date: '2024-12-16' },
    { id: Date.now() + 2, type: 'sleep', value: 7.5, date: '2024-12-16' },
    { id: Date.now() + 3, type: 'water', value: 2.5, date: '2024-12-16' },
    { id: Date.now() + 4, type: 'weight', value: 70.8, date: '2024-12-15' },
    { id: Date.now() + 5, type: 'sleep', value: 8, date: '2024-12-15' },
    { id: Date.now() + 6, type: 'water', value: 3, date: '2024-12-15' },
    { id: Date.now() + 7, type: 'weight', value: 71, date: '2024-12-14' },
    { id: Date.now() + 8, type: 'sleep', value: 6.5, date: '2024-12-14' },
    { id: Date.now() + 9, type: 'water', value: 2, date: '2024-12-14' },
    { id: Date.now() + 10, type: 'weight', value: 71.2, date: '2024-12-13' },
    { id: Date.now() + 11, type: 'sleep', value: 7, date: '2024-12-13' },
    { id: Date.now() + 12, type: 'water', value: 2.8, date: '2024-12-13' }
  ];
  logs.value = samples;
  saveLogsToStorage();
  calculateStats();
  showAlert('✅ Loaded 12 sample health logs!');
}

function nextPage() { if (currentPage.value < totalPages.value) currentPage.value++; }
function previousPage() { if (currentPage.value > 1) currentPage.value--; }

onMounted(() => { loadLogs(); });
</script>