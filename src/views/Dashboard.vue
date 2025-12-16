<template>
  <div class="bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 min-h-screen">
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-3">
            <svg class="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
            </svg>
            <span class="text-xl font-bold text-gray-800">Fitness & Health Dashboard</span>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">{{ user.name || 'Loading...' }}</span>
            <button @click="logout" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Tab Navigation -->
    <div class="bg-white border-b border-gray-200 sticky top-16 z-10 shadow-sm">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center gap-1 overflow-x-auto">
          <button
            @click="activeTab = 'overview'"
            :class="['py-4 px-6 font-semibold transition-all border-b-2 whitespace-nowrap', activeTab === 'overview' ? 'border-green-600 text-green-600 bg-green-50' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
          ><span class="mr-2">📊</span>Overview</button>
          
          <button
            @click="activeTab = 'workouts'"
            :class="['py-4 px-6 font-semibold transition-all border-b-2 whitespace-nowrap', activeTab === 'workouts' ? 'border-pink-600 text-pink-600 bg-pink-50' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
          ><span class="mr-2">🏃</span>Workouts</button>
          
          <button
            @click="activeTab = 'nutrition'"
            :class="['py-4 px-6 font-semibold transition-all border-b-2 whitespace-nowrap', activeTab === 'nutrition' ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
          ><span class="mr-2">🍎</span>Nutrition</button>
          
          <button
            @click="activeTab = 'health'"
            :class="['py-4 px-6 font-semibold transition-all border-b-2 whitespace-nowrap', activeTab === 'health' ? 'border-green-600 text-green-600 bg-green-50' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
          ><span class="mr-2">❤️</span>Health Logs</button>
          
          <button
            @click="activeTab = 'communities'"
            :class="['py-4 px-6 font-semibold transition-all border-b-2 whitespace-nowrap', activeTab === 'communities' ? 'border-purple-600 text-purple-600 bg-purple-50' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
          ><span class="mr-2">👥</span>Communities</button>
          
          <button
            @click="activeTab = 'plans'"
            :class="['py-4 px-6 font-semibold transition-all border-b-2 whitespace-nowrap', activeTab === 'plans' ? 'border-indigo-600 text-indigo-600 bg-indigo-50' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
          ><span class="mr-2">📋</span>Exercise Plans</button>
        </div>
      </div>
    </div>

    <!-- Tab Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Overview Tab -->
      <div v-if="activeTab === 'overview'" class="space-y-8">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-800 mb-2">Welcome Back, {{ user.name || 'User' }}! 👋</h1>
          <p class="text-gray-600">Track your fitness journey and maintain a healthy lifestyle</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="stat-card rounded-xl p-6 text-white card-hover cursor-pointer">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-sm opacity-90">Total Workouts</p>
                <p class="text-3xl font-bold mt-1">{{ stats.workouts }}</p>
              </div>
              <svg class="w-10 h-10 opacity-80" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
              </svg>
            </div>
            <p class="text-sm opacity-90">This week</p>
          </div>

          <div class="workout-card rounded-xl p-6 text-white card-hover cursor-pointer">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-sm opacity-90">Calories Burned</p>
                <p class="text-3xl font-bold mt-1">{{ stats.calories }}</p>
              </div>
              <svg class="w-10 h-10 opacity-80" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clip-rule="evenodd"/>
              </svg>
            </div>
            <p class="text-sm opacity-90">Total burned</p>
          </div>

          <div class="nutrition-card rounded-xl p-6 text-white card-hover cursor-pointer">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-sm opacity-90">Meals Logged</p>
                <p class="text-3xl font-bold mt-1">{{ stats.meals }}</p>
              </div>
              <svg class="w-10 h-10 opacity-80" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clip-rule="evenodd"/>
              </svg>
            </div>
            <p class="text-sm opacity-90">This week</p>
          </div>

          <div class="health-card rounded-xl p-6 text-white card-hover cursor-pointer">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-sm opacity-90">Health Logs</p>
                <p class="text-3xl font-bold mt-1">{{ stats.healthLogs }}</p>
              </div>
              <svg class="w-10 h-10 opacity-80" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
              </svg>
            </div>
            <p class="text-sm opacity-90">Tracked</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2 space-y-6">
            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="bg-pink-100 p-3 rounded-lg">
                    <svg class="w-6 h-6 text-pink-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
                  </div>
                  <h2 class="text-xl font-bold text-gray-800">Workout Tracker</h2>
                </div>
                <button @click="activeTab = 'workouts'" class="text-pink-600 hover:text-pink-700 font-medium text-sm">View All →</button>
              </div>
              <p class="text-gray-600 mb-4">Track your exercise routines, duration, and calories burned</p>
              <button @click="activeTab = 'workouts'" class="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-medium transition">Manage Workouts</button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="bg-blue-100 p-3 rounded-lg">
                    <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clip-rule="evenodd"/></svg>
                  </div>
                  <h2 class="text-xl font-bold text-gray-800">Nutrition Diary</h2>
                </div>
                <button @click="activeTab = 'nutrition'" class="text-blue-600 hover:text-blue-700 font-medium text-sm">View All →</button>
              </div>
              <p class="text-gray-600 mb-4">Log your meals and track your calorie intake</p>
              <button @click="activeTab = 'nutrition'" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition">Manage Nutrition</button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="bg-green-100 p-3 rounded-lg">
                    <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/></svg>
                  </div>
                  <h2 class="text-xl font-bold text-gray-800">Health Logs</h2>
                </div>
                <button @click="activeTab = 'health'" class="text-green-600 hover:text-green-700 font-medium text-sm">View All →</button>
              </div>
              <p class="text-gray-600 mb-4">Track your weight, sleep, and water intake</p>
              <button @click="activeTab = 'health'" class="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition">Manage Health Logs</button>
            </div>
          </div>

          <div class="space-y-6">
            <div class="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
              <h3 class="text-lg font-bold mb-3">💡 Daily Tip</h3>
              <p class="text-sm opacity-95">Stay hydrated! Drink at least 8 glasses of water daily to maintain optimal health and boost your workout performance.</p>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6">
              <h3 class="text-lg font-bold text-gray-800 mb-4">⏰ Quick Actions</h3>
              <div class="space-y-2">
                <button @click="activeTab = 'workouts'" class="w-full text-left px-4 py-3 bg-pink-50 hover:bg-pink-100 rounded-lg text-pink-700 font-medium transition">Log Workout</button>
                <button @click="activeTab = 'nutrition'" class="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-700 font-medium transition">Add Meal</button>
                <button @click="activeTab = 'health'" class="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg text-green-700 font-medium transition">Log Health Data</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Workouts Tab -->
      <div v-if="activeTab === 'workouts'">
        <Workouts />
      </div>

      <!-- Nutrition Tab -->
      <div v-if="activeTab === 'nutrition'">
        <Nutritions />
      </div>

      <!-- Health Tab -->
      <div v-if="activeTab === 'health'">
        <Healthlogs />
      </div>

      <!-- Communities Tab -->
      <div v-if="activeTab === 'communities'">
        <CommunityManagement />
      </div>

      <!-- Exercise Plans Tab -->
      <div v-if="activeTab === 'plans'">
        <ExercisePlanManagement />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import Workouts from './Workouts.vue';
import Nutritions from './Nutritions.vue';
import Healthlogs from './Healthlogs.vue';
import CommunityManagement from './CommunityManagement.vue';
import ExercisePlanManagement from './ExercisePlanManagement.vue';

const router = useRouter();
const activeTab = ref('overview');

const user = reactive({ name: '' });
const stats = reactive({ workouts: 0, calories: 0, meals: 0, healthLogs: 0 });

function setAuthHeader() {
  const token = localStorage.getItem('api_token');
  if (!token) {
    router.push('/login');
    return false;
  }
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  return true;
}

async function fetchUser() {
  try {
    const res = await axios.get('/api/user');
    Object.assign(user, res.data);
  } catch (err) {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('api_token');
      router.push('/login');
    }
  }
}

async function fetchStats() {
  try {
    const [workoutsRes, nutritionsRes, healthLogsRes] = await Promise.all([
      axios.get('/api/workouts'),
      axios.get('/api/nutritions'),
      axios.get('/api/healthlogs')
    ]);
    stats.workouts = workoutsRes.data.length || 0;
    stats.calories = workoutsRes.data.reduce((s, w) => s + (w.calories_burned || 0), 0);
    stats.meals = nutritionsRes.data.length || 0;
    stats.healthLogs = healthLogsRes.data.length || 0;
  } catch (err) {
    console.error('Failed to fetch stats', err);
  }
}

async function logout() {
  try {
    await axios.post('/api/logout');
  } catch (err) {
    console.error('Logout error', err);
  } finally {
    localStorage.removeItem('api_token');
    router.push('/login');
  }
}

onMounted(() => {
  if (!setAuthHeader()) return;
  fetchUser();
  fetchStats();
});
</script>

<style scoped>
.card-hover { transition: transform 0.3s, box-shadow 0.3s; }
.card-hover:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
.stat-card { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.workout-card { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
.nutrition-card { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
.health-card { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
</style>
