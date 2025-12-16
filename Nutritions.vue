<template>
  <div>
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-3">
            <svg class="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clip-rule="evenodd"/>
            </svg>
            <span class="text-xl font-bold text-gray-800">Nutrition Diary</span>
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
          <h1 class="text-3xl font-bold text-gray-800">My Nutrition</h1>
          <p class="text-gray-600 mt-1">Track your meals and calorie intake</p>
        </div>
        <button @click="showModal = true; resetForm()" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition">+ Add Meal</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl p-5 text-white shadow-lg">
          <p class="text-sm opacity-90">Total Meals Today</p>
          <p class="text-3xl font-bold mt-1">{{ stats.todayMeals }}</p>
        </div>
        <div class="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl p-5 text-white shadow-lg">
          <p class="text-sm opacity-90">Today's Calories</p>
          <p class="text-3xl font-bold mt-1">{{ stats.todayCalories }}</p>
        </div>
        <div class="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl p-5 text-white shadow-lg">
          <p class="text-sm opacity-90">This Week</p>
          <p class="text-3xl font-bold mt-1">{{ stats.weekCalories }}</p>
        </div>
      </div>
      <div v-if="alert.message" :class="['mb-4 p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">{{ alert.message }}</div>
      <div class="bg-white rounded-xl shadow-md p-4 mb-6">
        <div class="flex flex-wrap gap-3">
          <button v-for="btn in mealFilters" :key="btn.value" @click="filterMealTime(btn.value)" :class="['meal-filter px-4 py-2 rounded-lg font-medium', filter === btn.value ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700']">{{ btn.icon }} {{ btn.label }}</button>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-if="loading" class="col-span-full text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p class="text-gray-600 mt-4">Loading nutrition data...</p>
        </div>
        <div v-else-if="filteredNutritions.length === 0" class="col-span-full text-center py-12 text-gray-600">No meals found</div>
        <div v-else v-for="n in filteredNutritions" :key="n.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
          <div class="bg-gradient-to-r from-blue-500 to-cyan-600 p-4 flex items-center justify-between">
            <h3 class="text-white font-bold text-lg truncate flex-1">{{ n.food_name }}</h3>
            <span class="text-2xl ml-2">{{ mealIcons[n.meal_time] || '🍽️' }}</span>
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex justify-between"><span class="text-gray-600 text-sm">Meal Time</span><span class="font-semibold text-gray-800 capitalize">{{ n.meal_time }}</span></div>
              <div class="flex justify-between"><span class="text-gray-600 text-sm">Calories</span><span class="font-semibold text-blue-600">{{ n.calories }} kcal</span></div>
              <div class="flex justify-between"><span class="text-gray-600 text-sm">Date</span><span class="font-semibold text-gray-800">{{ formatDate(n.date) }}</span></div>
            </div>
            <div class="flex space-x-2 mt-4">
              <button @click="editNutrition(n)" class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm">Edit</button>
              <button @click="deleteNutrition(n.id)" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg text-sm">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-gray-800">{{ editingId ? 'Edit Meal' : 'Add Meal' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <form @submit.prevent="saveNutrition">
          <label class="block mb-2 text-sm font-medium text-gray-700">Food Name</label>
          <input v-model="form.food_name" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent" type="text" placeholder="e.g. Grilled Chicken" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Calories</label>
          <input v-model.number="form.calories" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent" type="number" placeholder="250" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Meal Time</label>
          <select v-model="form.meal_time" class="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
            <option value="">Select meal time</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
          <label class="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input v-model="form.date" class="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:ring-2 focus:ring-blue-500 focus:border-transparent" type="date" required>
          <div class="flex space-x-3">
            <button type="submit" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition">Save Meal</button>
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
const nutritions = ref([]);
const filter = ref('all');
const form = reactive({ food_name: '', calories: '', meal_time: '', date: '' });
const stats = reactive({ todayMeals: 0, todayCalories: 0, weekCalories: 0 });

const mealIcons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍪' };
const mealFilters = [
  { value: 'all', label: 'All', icon: '🍽️' },
  { value: 'breakfast', label: 'Breakfast', icon: '🌅' },
  { value: 'lunch', label: 'Lunch', icon: '☀️' },
  { value: 'dinner', label: 'Dinner', icon: '🌙' },
  { value: 'snack', label: 'Snack', icon: '🍪' },
];

function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function resetForm() {
  form.food_name = '';
  form.calories = '';
  form.meal_time = '';
  form.date = '';
  editingId.value = null;
}

function showAlert(msg, type = 'success') {
  alert.message = msg;
  alert.type = type;
  setTimeout(() => { alert.message = ''; }, 3000);
}

const filteredNutritions = computed(() => {
  if (filter.value === 'all') return nutritions.value;
  return nutritions.value.filter(n => n.meal_time === filter.value);
});

function filterMealTime(val) {
  filter.value = val;
}

function calculateStats() {
  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const todayMeals = nutritions.value.filter(n => n.date === today);
  const weekMeals = nutritions.value.filter(n => n.date >= weekAgo);
  stats.todayMeals = todayMeals.length;
  stats.todayCalories = todayMeals.reduce((s, n) => s + parseInt(n.calories || 0), 0);
  stats.weekCalories = weekMeals.reduce((s, n) => s + parseInt(n.calories || 0), 0);
}

async function fetchNutritions() {
  try {
    const res = await axios.get('/api/nutritions');
    nutritions.value = res.data;
    calculateStats();
  } catch (err) {
    showAlert('Failed to load nutrition data', 'error');
  } finally {
    loading.value = false;
  }
}

function editNutrition(n) {
  form.food_name = n.food_name;
  form.calories = n.calories;
  form.meal_time = n.meal_time;
  form.date = n.date;
  editingId.value = n.id;
  showModal.value = true;
}

async function saveNutrition() {
  try {
    if (editingId.value) {
      await axios.put(`/api/nutritions/${editingId.value}`, { ...form });
      showAlert('Meal updated!');
    } else {
      await axios.post('/api/nutritions', { ...form });
      showAlert('Meal added!');
    }
    showModal.value = false;
    fetchNutritions();
  } catch (e) {
    showAlert('Failed to save meal', 'error');
  }
}

async function deleteNutrition(id) {
  if (!confirm('Delete this meal?')) return;
  try {
    await axios.delete(`/api/nutritions/${id}`);
    showAlert('Meal deleted!');
    fetchNutritions();
  } catch (e) {
    showAlert('Failed to delete meal', 'error');
  }
}

onMounted(() => {
  const token = localStorage.getItem('api_token');
  if (!token) return router.push('/login');
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  fetchNutritions();
});
</script>

<style scoped>
.meal-filter { cursor: pointer; }
</style>