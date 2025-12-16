<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-800">My Nutrition</h1>
        <p class="text-gray-600 mt-1">Track your meals and calorie intake</p>
      </div>
      <div class="flex gap-2">
        <button @click="loadSampleData" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium shadow-lg transition">📊 Load Sample</button>
        <button @click="showModal = true; resetForm()" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition">+ Add Meal</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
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

    <!-- Alert -->
    <div v-if="alert.message" :class="['p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">{{ alert.message }}</div>

    <!-- Filter -->
    <div class="bg-white rounded-xl shadow-md p-4">
      <div class="flex flex-wrap gap-3">
        <button v-for="btn in mealFilters" :key="btn.value" @click="filter = btn.value; currentPage = 1" :class="['px-4 py-2 rounded-lg font-medium cursor-pointer', filter === btn.value ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700']">{{ btn.icon }} {{ btn.label }}</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="loading" class="col-span-full text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
      <div v-else-if="paginatedNutritions.length === 0" class="col-span-full text-center py-12 text-gray-600">No meals found. Add your first meal!</div>
      <div v-else v-for="n in paginatedNutritions" :key="n.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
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

    <!-- Pagination -->
    <div v-if="paginatedNutritions.length > 0" class="flex justify-between items-center">
      <p class="text-sm text-gray-600">Page {{ currentPage }} of {{ totalPages }} (Total: {{ filteredNutritions.length }} meals)</p>
      <div class="space-x-2">
        <button @click="previousPage" :disabled="currentPage <= 1" class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50">Previous</button>
        <button @click="nextPage" :disabled="currentPage >= totalPages" class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50">Next</button>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-gray-800">{{ editingId ? 'Edit Meal' : 'Add Meal' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form @submit.prevent="saveNutrition">
          <label class="block mb-2 text-sm font-medium text-gray-700">Food Name</label>
          <input v-model="form.food_name" class="w-full p-3 border border-gray-300 rounded-lg mb-4" type="text" placeholder="e.g. Grilled Chicken" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Calories</label>
          <input v-model.number="form.calories" class="w-full p-3 border border-gray-300 rounded-lg mb-4" type="number" placeholder="250" required>
          <label class="block mb-2 text-sm font-medium text-gray-700">Meal Time</label>
          <select v-model="form.meal_time" class="w-full p-3 border border-gray-300 rounded-lg mb-4" required>
            <option value="">Select meal time</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
          <label class="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input v-model="form.date" class="w-full p-3 border border-gray-300 rounded-lg mb-6" type="date" required>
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

const STORAGE_KEY = 'fitness_nutritions';
const loading = ref(false);
const showModal = ref(false);
const editingId = ref(null);
const filter = ref('all');
const currentPage = ref(1);
const perPage = 9;
const alert = reactive({ message: '', type: 'success' });
const nutritions = ref([]);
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
  form.date = new Date().toISOString().split('T')[0];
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

const totalPages = computed(() => Math.ceil(filteredNutritions.value.length / perPage));
const paginatedNutritions = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredNutritions.value.slice(start, start + perPage);
});

function calculateStats() {
  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString().split('T')[0];
  const todayMeals = nutritions.value.filter(n => n.date === today);
  const weekMeals = nutritions.value.filter(n => n.date >= weekAgo);
  stats.todayMeals = todayMeals.length;
  stats.todayCalories = todayMeals.reduce((s, n) => s + parseInt(n.calories || 0), 0);
  stats.weekCalories = weekMeals.reduce((s, n) => s + parseInt(n.calories || 0), 0);
}

function loadNutritions() {
  loading.value = true;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    nutritions.value = stored ? JSON.parse(stored) : [];
    calculateStats();
  } catch (e) {
    console.error('Error loading nutritions:', e);
    nutritions.value = [];
  } finally {
    loading.value = false;
  }
}

function saveNutritionsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nutritions.value));
}

function editNutrition(n) {
  form.food_name = n.food_name;
  form.calories = n.calories;
  form.meal_time = n.meal_time;
  form.date = n.date;
  editingId.value = n.id;
  showModal.value = true;
}

function saveNutrition() {
  if (editingId.value) {
    const index = nutritions.value.findIndex(n => n.id === editingId.value);
    if (index !== -1) {
      nutritions.value[index] = { ...nutritions.value[index], ...form };
      showAlert('Meal updated!');
    }
  } else {
    const newMeal = { id: Date.now(), ...form };
    nutritions.value.push(newMeal);
    showAlert('Meal added!');
  }
  saveNutritionsToStorage();
  calculateStats();
  showModal.value = false;
  resetForm();
}

function deleteNutrition(id) {
  if (!confirm('Delete this meal?')) return;
  nutritions.value = nutritions.value.filter(n => n.id !== id);
  saveNutritionsToStorage();
  calculateStats();
  showAlert('Meal deleted!');
  if (paginatedNutritions.value.length === 0 && currentPage.value > 1) currentPage.value--;
}

function loadSampleData() {
  const samples = [
    { id: Date.now() + 1, food_name: 'Oatmeal with Fruits', calories: 350, meal_time: 'breakfast', date: '2024-12-16' },
    { id: Date.now() + 2, food_name: 'Grilled Chicken Salad', calories: 450, meal_time: 'lunch', date: '2024-12-16' },
    { id: Date.now() + 3, food_name: 'Salmon with Rice', calories: 550, meal_time: 'dinner', date: '2024-12-16' },
    { id: Date.now() + 4, food_name: 'Greek Yogurt', calories: 150, meal_time: 'snack', date: '2024-12-16' },
    { id: Date.now() + 5, food_name: 'Eggs and Toast', calories: 400, meal_time: 'breakfast', date: '2024-12-15' },
    { id: Date.now() + 6, food_name: 'Pasta Primavera', calories: 600, meal_time: 'lunch', date: '2024-12-15' },
    { id: Date.now() + 7, food_name: 'Steak and Vegetables', calories: 700, meal_time: 'dinner', date: '2024-12-15' },
    { id: Date.now() + 8, food_name: 'Protein Bar', calories: 200, meal_time: 'snack', date: '2024-12-15' },
    { id: Date.now() + 9, food_name: 'Smoothie Bowl', calories: 380, meal_time: 'breakfast', date: '2024-12-14' },
    { id: Date.now() + 10, food_name: 'Sushi Platter', calories: 520, meal_time: 'lunch', date: '2024-12-14' },
    { id: Date.now() + 11, food_name: 'Grilled Fish', calories: 450, meal_time: 'dinner', date: '2024-12-14' },
    { id: Date.now() + 12, food_name: 'Mixed Nuts', calories: 180, meal_time: 'snack', date: '2024-12-14' }
  ];
  nutritions.value = samples;
  saveNutritionsToStorage();
  calculateStats();
  showAlert('✅ Loaded 12 sample meals!');
}

function nextPage() { if (currentPage.value < totalPages.value) currentPage.value++; }
function previousPage() { if (currentPage.value > 1) currentPage.value--; }

onMounted(() => { loadNutritions(); });
</script>