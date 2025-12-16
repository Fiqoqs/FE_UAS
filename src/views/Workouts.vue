<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-800">My Workouts</h1>
        <p class="text-gray-600 mt-1">Track your exercises and fitness progress</p>
      </div>
      <div class="flex gap-2">
        <button @click="loadSampleData" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium shadow-lg transition">
          📊 Load Sample
        </button>
        <button @click="showModal = true; resetForm()" class="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition">
          + Add Workout
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-gradient-to-br from-pink-400 to-red-500 rounded-xl p-5 text-white shadow-lg">
        <p class="text-sm opacity-90">Total Workouts</p>
        <p class="text-3xl font-bold mt-1">{{ stats.totalWorkouts }}</p>
      </div>
      <div class="bg-gradient-to-br from-red-400 to-pink-600 rounded-xl p-5 text-white shadow-lg">
        <p class="text-sm opacity-90">Total Duration</p>
        <p class="text-3xl font-bold mt-1">{{ stats.totalDuration }} min</p>
      </div>
      <div class="bg-gradient-to-br from-red-400 to-pink-600 rounded-xl p-5 text-white shadow-lg">
        <p class="text-sm opacity-90">Calories Burned</p>
        <p class="text-3xl font-bold mt-1">{{ stats.totalCalories }}</p>
      </div>
      <div class="bg-gradient-to-br from-red-400 to-pink-600 rounded-xl p-5 text-white shadow-lg">
        <p class="text-sm opacity-90">This Week</p>
        <p class="text-3xl font-bold mt-1">{{ stats.weekWorkouts }}</p>
      </div>
    </div>

    <!-- Alert -->
    <div v-if="alert.message" :class="['p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">{{ alert.message }}</div>

    <!-- Sort -->
    <div class="bg-white rounded-xl shadow-md p-4">
      <div class="flex items-center space-x-3">
        <span class="text-sm font-medium text-gray-700">Sort by:</span>
        <select v-model="sortBy" class="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500">
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="calories-desc">Calories (Highest)</option>
          <option value="duration-desc">Duration (Longest)</option>
        </select>
      </div>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="loading" class="col-span-full text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
        <p class="text-gray-600 mt-4">Loading workout data...</p>
      </div>
      <div v-else-if="paginatedWorkouts.length === 0" class="col-span-full text-center py-12 text-gray-600">No workouts found. Add your first workout!</div>
      <div v-else v-for="workout in paginatedWorkouts" :key="workout.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
        <div class="bg-gradient-to-r from-pink-500 to-red-500 p-4 flex items-center justify-between">
          <h3 class="text-white font-bold text-lg truncate flex-1">{{ workout.name }}</h3>
          <span class="text-2xl ml-2">{{ getWorkoutIcon(workout.name) }}</span>
        </div>
        <div class="p-4 flex-1 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="flex justify-between"><span class="text-gray-600 text-sm">Duration</span><span class="font-semibold text-gray-800">{{ workout.duration }} min</span></div>
            <div class="flex justify-between"><span class="text-gray-600 text-sm">Calories</span><span class="font-semibold text-pink-600">{{ workout.calories_burned }}</span></div>
            <div class="flex justify-between"><span class="text-gray-600 text-sm">Date</span><span class="font-semibold text-gray-800">{{ formatDate(workout.date) }}</span></div>
          </div>
          <div class="flex space-x-2 mt-4">
            <button @click="editWorkout(workout)" class="flex-1 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg text-sm">Edit</button>
            <button @click="deleteWorkout(workout.id)" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg text-sm">Delete</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="paginatedWorkouts.length > 0" class="flex justify-between items-center">
      <p class="text-sm text-gray-600">Page {{ currentPage }} of {{ totalPages }} (Total: {{ sortedWorkouts.length }} workouts)</p>
      <div class="space-x-2">
        <button @click="previousPage" :disabled="currentPage <= 1" class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition">Previous</button>
        <button @click="nextPage" :disabled="currentPage >= totalPages" class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition">Next</button>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-gray-800">{{ editingId ? 'Edit Workout' : 'Add Workout' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form @submit.prevent="saveWorkout">
          <label class="block mb-2 text-sm font-medium text-gray-700">Workout Name</label>
          <input v-model="form.name" type="text" class="w-full p-3 border border-gray-300 rounded-lg mb-4" placeholder="e.g. Morning Run" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Duration (minutes)</label>
          <input v-model.number="form.duration" type="number" class="w-full p-3 border border-gray-300 rounded-lg mb-4" placeholder="30" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Calories Burned</label>
          <input v-model.number="form.calories_burned" type="number" class="w-full p-3 border border-gray-300 rounded-lg mb-4" placeholder="250" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input v-model="form.date" type="date" class="w-full p-3 border border-gray-300 rounded-lg mb-6" required>
          <div class="flex space-x-3">
            <button type="submit" class="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-lg font-medium transition">Save Workout</button>
            <button type="button" @click="showModal = false" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-medium transition">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';

const STORAGE_KEY = 'fitness_workouts';
const loading = ref(false);
const showModal = ref(false);
const editingId = ref(null);
const sortBy = ref('date-desc');
const currentPage = ref(1);
const perPage = 9;
const alert = reactive({ message: '', type: 'success' });
const workouts = ref([]);
const form = reactive({ name: '', duration: '', calories_burned: '', date: '' });
const stats = reactive({ totalWorkouts: 0, totalDuration: 0, totalCalories: 0, weekWorkouts: 0 });

function getWorkoutIcon(name) {
  const lower = (name || '').toLowerCase();
  if (lower.includes('run') || lower.includes('jog')) return '🏃';
  if (lower.includes('gym') || lower.includes('lift')) return '🏋️';
  if (lower.includes('yoga')) return '🧘';
  if (lower.includes('swim')) return '🏊';
  if (lower.includes('bike') || lower.includes('cycling')) return '🚴';
  if (lower.includes('walk')) return '🚶';
  return '💪';
}

function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function resetForm() {
  form.name = '';
  form.duration = '';
  form.calories_burned = '';
  form.date = new Date().toISOString().split('T')[0];
  editingId.value = null;
}

function showAlert(msg, type = 'success') {
  alert.message = msg;
  alert.type = type;
  setTimeout(() => { alert.message = ''; }, 3000);
}

const sortedWorkouts = computed(() => {
  let arr = [...workouts.value];
  if (sortBy.value === 'date-desc') arr.sort((a, b) => new Date(b.date) - new Date(a.date));
  if (sortBy.value === 'date-asc') arr.sort((a, b) => new Date(a.date) - new Date(b.date));
  if (sortBy.value === 'calories-desc') arr.sort((a, b) => b.calories_burned - a.calories_burned);
  if (sortBy.value === 'duration-desc') arr.sort((a, b) => b.duration - a.duration);
  return arr;
});

const totalPages = computed(() => Math.ceil(sortedWorkouts.value.length / perPage));
const paginatedWorkouts = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return sortedWorkouts.value.slice(start, start + perPage);
});

function calculateStats() {
  stats.totalWorkouts = workouts.value.length;
  stats.totalDuration = workouts.value.reduce((s, w) => s + (parseInt(w.duration) || 0), 0);
  stats.totalCalories = workouts.value.reduce((s, w) => s + (parseInt(w.calories_burned) || 0), 0);
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString().split('T')[0];
  stats.weekWorkouts = workouts.value.filter(w => w.date >= weekAgo).length;
}

function loadWorkouts() {
  loading.value = true;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    workouts.value = stored ? JSON.parse(stored) : [];
    calculateStats();
  } catch (e) {
    console.error('Error loading workouts:', e);
    workouts.value = [];
  } finally {
    loading.value = false;
  }
}

function saveWorkoutsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts.value));
}

function editWorkout(w) {
  form.name = w.name;
  form.duration = w.duration;
  form.calories_burned = w.calories_burned;
  form.date = w.date;
  editingId.value = w.id;
  showModal.value = true;
}

function saveWorkout() {
  if (editingId.value) {
    const index = workouts.value.findIndex(w => w.id === editingId.value);
    if (index !== -1) {
      workouts.value[index] = { ...workouts.value[index], ...form };
      showAlert('Workout updated!');
    }
  } else {
    const newWorkout = { id: Date.now(), ...form };
    workouts.value.push(newWorkout);
    showAlert('Workout added!');
  }
  saveWorkoutsToStorage();
  calculateStats();
  showModal.value = false;
  resetForm();
}

function deleteWorkout(id) {
  if (!confirm('Delete this workout?')) return;
  workouts.value = workouts.value.filter(w => w.id !== id);
  saveWorkoutsToStorage();
  calculateStats();
  showAlert('Workout deleted!');
  if (paginatedWorkouts.value.length === 0 && currentPage.value > 1) currentPage.value--;
}

function loadSampleData() {
  const samples = [
    { id: Date.now() + 1, name: 'Morning Run', duration: 30, calories_burned: 350, date: '2024-12-15' },
    { id: Date.now() + 2, name: 'Gym Session', duration: 60, calories_burned: 500, date: '2024-12-14' },
    { id: Date.now() + 3, name: 'Yoga Class', duration: 45, calories_burned: 200, date: '2024-12-13' },
    { id: Date.now() + 4, name: 'Swimming', duration: 40, calories_burned: 400, date: '2024-12-12' },
    { id: Date.now() + 5, name: 'Cycling', duration: 50, calories_burned: 450, date: '2024-12-11' },
    { id: Date.now() + 6, name: 'HIIT Workout', duration: 25, calories_burned: 300, date: '2024-12-10' },
    { id: Date.now() + 7, name: 'Evening Walk', duration: 35, calories_burned: 150, date: '2024-12-09' },
    { id: Date.now() + 8, name: 'Weight Lifting', duration: 55, calories_burned: 400, date: '2024-12-08' },
    { id: Date.now() + 9, name: 'Pilates', duration: 40, calories_burned: 180, date: '2024-12-07' },
    { id: Date.now() + 10, name: 'Jogging', duration: 30, calories_burned: 320, date: '2024-12-06' },
    { id: Date.now() + 11, name: 'CrossFit', duration: 45, calories_burned: 550, date: '2024-12-05' },
    { id: Date.now() + 12, name: 'Stretching', duration: 20, calories_burned: 80, date: '2024-12-04' }
  ];
  workouts.value = samples;
  saveWorkoutsToStorage();
  calculateStats();
  showAlert('✅ Loaded 12 sample workouts!');
}

function nextPage() { if (currentPage.value < totalPages.value) currentPage.value++; }
function previousPage() { if (currentPage.value > 1) currentPage.value--; }

watch(sortBy, () => { currentPage.value = 1; });

onMounted(() => { loadWorkouts(); });
</script>