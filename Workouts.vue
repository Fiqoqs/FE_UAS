<template>
  <div>
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-3">
            <svg class="w-8 h-8 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
            </svg>
            <span class="text-xl font-bold text-gray-800">Workout Tracker</span>
          </div>
          <div class="flex items-center space-x-4">
            <router-link to="/dashboard" class="text-gray-600 hover:text-gray-800 font-medium text-sm">
              ← Back to Dashboard
            </router-link>
          </div>
        </div>
      </div>
    </nav>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-800">My Workouts</h1>
          <p class="text-gray-600 mt-1">Track your exercises and fitness progress</p>
        </div>
        <button @click="showModal = true; resetForm()" class="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition">
          + Add Workout
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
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
      <div v-if="alert.message" :class="['mb-4 p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">{{ alert.message }}</div>
      <div class="bg-white rounded-xl shadow-md p-4 mb-6">
        <div class="flex items-center space-x-3">
          <span class="text-sm font-medium text-gray-700">Sort by:</span>
          <select v-model="sortBy" class="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent">
            <option value="date-desc">Date (Newest)</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="calories-desc">Calories (Highest)</option>
            <option value="duration-desc">Duration (Longest)</option>
          </select>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-if="loading" class="col-span-full text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
          <p class="text-gray-600 mt-4">Loading workout data...</p>
        </div>
        <div v-else-if="sortedWorkouts.length === 0" class="col-span-full text-center py-12 text-gray-600">No workouts found</div>
        <div v-else v-for="workout in sortedWorkouts" :key="workout.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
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
    </div>
    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-gray-800">{{ editingId ? 'Edit Workout' : 'Add Workout' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <form @submit.prevent="saveWorkout">
          <label class="block mb-2 text-sm font-medium text-gray-700">Workout Name</label>
          <input v-model="form.name" type="text" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent" placeholder="e.g. Morning Run" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Duration (minutes)</label>
          <input v-model.number="form.duration" type="number" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent" placeholder="30" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Calories Burned</label>
          <input v-model.number="form.calories_burned" type="number" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent" placeholder="250" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input v-model="form.date" type="date" class="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:ring-2 focus:ring-pink-500 focus:border-transparent" required>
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
import { ref, reactive, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const loading = ref(true);
const showModal = ref(false);
const editingId = ref(null);
const sortBy = ref('date-desc');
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
  if (lower.includes('bike')) return '🚴';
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
  form.date = '';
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

function calculateStats() {
  stats.totalWorkouts = workouts.value.length;
  stats.totalDuration = workouts.value.reduce((s, w) => s + (parseInt(w.duration) || 0), 0);
  stats.totalCalories = workouts.value.reduce((s, w) => s + (parseInt(w.calories_burned) || 0), 0);
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString().split('T')[0];
  stats.weekWorkouts = workouts.value.filter(w => w.date >= weekAgo).length;
}

async function fetchWorkouts() {
  try {
    const res = await axios.get('/api/workouts');
    workouts.value = res.data;
    calculateStats();
  } catch (e) {
    showAlert('Failed to load workouts', 'error');
  } finally {
    loading.value = false;
  }
}

function editWorkout(w) {
  form.name = w.name;
  form.duration = w.duration;
  form.calories_burned = w.calories_burned;
  form.date = w.date;
  editingId.value = w.id;
  showModal.value = true;
}

async function saveWorkout() {
  try {
    if (editingId.value) {
      await axios.put(`/api/workouts/${editingId.value}`, { ...form });
      showAlert('Workout updated!');
    } else {
      await axios.post('/api/workouts', { ...form });
      showAlert('Workout added!');
    }
    showModal.value = false;
    fetchWorkouts();
  } catch (e) {
    showAlert('Failed to save workout', 'error');
  }
}

async function deleteWorkout(id) {
  if (!confirm('Delete this workout?')) return;
  try {
    await axios.delete(`/api/workouts/${id}`);
    showAlert('Workout deleted!');
    fetchWorkouts();
  } catch (e) {
    showAlert('Failed to delete workout', 'error');
  }
}

onMounted(() => {
  const token = localStorage.getItem('api_token');
  if (!token) return router.push('/login');
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  fetchWorkouts();
});
</script>

<style scoped>
.card-hover { transition: transform 0.3s, box-shadow 0.3s; }
.card-hover:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
</style>