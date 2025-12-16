<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-900">Exercise Plans</h2>
        <p class="text-gray-600 mt-1">Create and manage your workout programs</p>
      </div>
      <div class="flex gap-2">
        <button
          @click="loadSampleData"
          class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition shadow-lg"
        >
          📊 Load Sample Data
        </button>
        <button
          @click="openCreateModal"
          class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-lg"
        >
          + Create Plan
        </button>
      </div>
    </div>

    <!-- Search & Filters -->
    <div class="flex gap-4 flex-wrap">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search exercise plans..."
        class="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        v-model="difficultyFilter"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Difficulties</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
      <select
        v-model="targetFilter"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Targets</option>
        <option value="Weight Loss">Weight Loss</option>
        <option value="Muscle Gain">Muscle Gain</option>
        <option value="Endurance">Endurance</option>
        <option value="Flexibility">Flexibility</option>
      </select>
    </div>

    <!-- Alert -->
    <div v-if="alert" :class="['p-4 rounded-lg', alert.type === 'success' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700']">
      {{ alert.message }}
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p class="text-gray-600 mt-4">Loading exercise plans...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="filteredPlans.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <div class="text-6xl mb-4">💪</div>
      <p class="text-gray-600">No exercise plans yet. Create your first workout program!</p>
    </div>

    <!-- Plans Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="plan in paginatedPlans"
        :key="plan.id"
        class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
      >
        <div :class="['p-6 text-white', getDifficultyGradient(plan.difficulty)]">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-xl font-bold">{{ plan.name }}</h3>
            <span class="text-3xl">{{ getTargetIcon(plan.target) }}</span>
          </div>
          <div class="flex items-center gap-2 text-sm opacity-90">
            <span class="px-2 py-1 bg-white/20 rounded">{{ plan.difficulty }}</span>
            <span>•</span>
            <span>{{ plan.duration }} weeks</span>
          </div>
        </div>
        
        <div class="p-6 space-y-4">
          <p class="text-gray-700 h-12 line-clamp-2">{{ plan.description || 'No description' }}</p>
          
          <div class="space-y-2 text-sm">
            <div class="flex items-center justify-between">
              <span class="text-gray-600">Target:</span>
              <span class="font-semibold text-gray-900">{{ plan.target }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-600">Days/Week:</span>
              <span class="font-semibold text-gray-900">{{ plan.days_per_week || 'Not set' }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-600">Intensity:</span>
              <span :class="['px-2 py-1 rounded text-xs font-medium', getIntensityClass(plan.difficulty)]">
                {{ plan.difficulty }}
              </span>
            </div>
          </div>

          <div class="flex gap-2 pt-2 border-t">
            <button
              @click="editPlan(plan)"
              class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm transition"
            >
              Edit
            </button>
            <button
              @click="deletePlan(plan.id)"
              class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg text-sm transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="filteredPlans.length > 0" class="flex justify-between items-center">
      <p class="text-sm text-gray-600">
        Page {{ currentPage }} of {{ totalPages }} (Total: {{ filteredPlans.length }} plans)
      </p>
      <div class="space-x-2">
        <button
          @click="previousPage"
          :disabled="currentPage <= 1"
          class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
        >
          Previous
        </button>
        <button
          @click="nextPage"
          :disabled="currentPage >= totalPages"
          class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
        >
          Next
        </button>
      </div>
    </div>

    <!-- Modal Create/Edit -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 max-h-screen overflow-y-auto">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-900">
            {{ isEditing ? 'Edit Exercise Plan' : 'Create Exercise Plan' }}
          </h3>
          <button @click="resetForm" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form @submit.prevent="savePlan" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Plan Name</label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="e.g. Full Body Strength"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
              <select
                v-model="formData.difficulty"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Duration (weeks)</label>
              <input
                v-model.number="formData.duration"
                type="number"
                min="1"
                placeholder="8"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Target Goal</label>
              <select
                v-model="formData.target"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Endurance">Endurance</option>
                <option value="Flexibility">Flexibility</option>
                <option value="General Fitness">General Fitness</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Days/Week</label>
              <input
                v-model.number="formData.days_per_week"
                type="number"
                min="1"
                max="7"
                placeholder="5"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="formData.description"
              placeholder="Describe your workout program..."
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div class="flex gap-2 pt-4">
            <button
              type="button"
              @click="resetForm"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch } from 'vue'

const STORAGE_KEY = 'fitness_exercise_plans'
const plans = ref([])
const currentPage = ref(1)
const perPage = 9
const searchQuery = ref('')
const difficultyFilter = ref('')
const targetFilter = ref('')
const showCreateModal = ref(false)
const isEditing = ref(false)
const loading = ref(false)
const alert = ref(null)

const formData = reactive({
  id: null,
  name: '',
  difficulty: '',
  duration: '',
  target: '',
  days_per_week: '',
  description: '',
  created_at: null
})

const getDifficultyGradient = (difficulty) => {
  const gradients = {
    'Beginner': 'bg-gradient-to-r from-green-500 to-blue-500',
    'Intermediate': 'bg-gradient-to-r from-yellow-500 to-orange-500',
    'Advanced': 'bg-gradient-to-r from-red-500 to-pink-500'
  }
  return gradients[difficulty] || 'bg-gradient-to-r from-gray-500 to-gray-600'
}

const getTargetIcon = (target) => {
  const icons = {
    'Weight Loss': '🔥',
    'Muscle Gain': '💪',
    'Endurance': '⚡',
    'Flexibility': '🧘',
    'General Fitness': '🎯'
  }
  return icons[target] || '🏃'
}

const getIntensityClass = (difficulty) => {
  const classes = {
    'Beginner': 'bg-green-100 text-green-700',
    'Intermediate': 'bg-yellow-100 text-yellow-700',
    'Advanced': 'bg-red-100 text-red-700'
  }
  return classes[difficulty] || 'bg-gray-100 text-gray-700'
}

const filteredPlans = computed(() => {
  let result = [...plans.value]
  
  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.target.toLowerCase().includes(query) ||
      (p.description && p.description.toLowerCase().includes(query))
    )
  }
  
  // Difficulty filter
  if (difficultyFilter.value) {
    result = result.filter(p => p.difficulty === difficultyFilter.value)
  }
  
  // Target filter
  if (targetFilter.value) {
    result = result.filter(p => p.target === targetFilter.value)
  }
  
  // Sort by created_at desc
  result.sort((a, b) => {
    const dateA = new Date(a.created_at)
    const dateB = new Date(b.created_at)
    return dateB - dateA
  })
  
  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredPlans.value.length / perPage)
})

const paginatedPlans = computed(() => {
  const start = (currentPage.value - 1) * perPage
  const end = start + perPage
  return filteredPlans.value.slice(start, end)
})

const loadPlans = () => {
  loading.value = true
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    plans.value = stored ? JSON.parse(stored) : []
    console.log(`Loaded ${plans.value.length} exercise plans from localStorage`)
  } catch (error) {
    console.error('Error loading plans:', error)
    plans.value = []
  } finally {
    loading.value = false
  }
}

const loadSampleData = () => {
  const samplePlans = [
    { id: Date.now() + 101, name: "Beginner's Full Body", difficulty: "Beginner", duration: 4, target: "General Fitness", days_per_week: 3, description: "Perfect starter program", created_at: new Date("2024-01-10").toISOString() },
    { id: Date.now() + 102, name: "Fat Burning HIIT", difficulty: "Intermediate", duration: 6, target: "Weight Loss", days_per_week: 5, description: "High-intensity interval training", created_at: new Date("2024-01-15").toISOString() },
    { id: Date.now() + 103, name: "Muscle Builder Pro", difficulty: "Advanced", duration: 12, target: "Muscle Gain", days_per_week: 6, description: "Advanced muscle building", created_at: new Date("2024-01-20").toISOString() },
    { id: Date.now() + 104, name: "Marathon Training", difficulty: "Intermediate", duration: 16, target: "Endurance", days_per_week: 5, description: "Complete marathon prep", created_at: new Date("2024-02-01").toISOString() },
    { id: Date.now() + 105, name: "Yoga Flow 30 Days", difficulty: "Beginner", duration: 4, target: "Flexibility", days_per_week: 6, description: "Daily yoga for flexibility", created_at: new Date("2024-02-05").toISOString() },
    { id: Date.now() + 106, name: "Couch to 5K", difficulty: "Beginner", duration: 8, target: "Endurance", days_per_week: 3, description: "Run your first 5K", created_at: new Date("2024-02-10").toISOString() },
    { id: Date.now() + 107, name: "Shred in 8 Weeks", difficulty: "Advanced", duration: 8, target: "Weight Loss", days_per_week: 6, description: "Ultimate shredding program", created_at: new Date("2024-02-15").toISOString() },
    { id: Date.now() + 108, name: "Powerlifting Basics", difficulty: "Intermediate", duration: 12, target: "Muscle Gain", days_per_week: 4, description: "Learn the big three lifts", created_at: new Date("2024-03-01").toISOString() },
    { id: Date.now() + 109, name: "Core Crusher", difficulty: "Beginner", duration: 6, target: "General Fitness", days_per_week: 4, description: "Build a strong core", created_at: new Date("2024-03-05").toISOString() },
    { id: Date.now() + 110, name: "Advanced Calisthenics", difficulty: "Advanced", duration: 16, target: "Muscle Gain", days_per_week: 5, description: "Master bodyweight movements", created_at: new Date("2024-03-10").toISOString() },
    { id: Date.now() + 111, name: "Cardio Blast", difficulty: "Intermediate", duration: 4, target: "Weight Loss", days_per_week: 5, description: "Intense cardio", created_at: new Date("2024-03-15").toISOString() },
    { id: Date.now() + 112, name: "Stretching Routine", difficulty: "Beginner", duration: 2, target: "Flexibility", days_per_week: 7, description: "Daily stretching", created_at: new Date("2024-03-20").toISOString() },
    { id: Date.now() + 113, name: "Beast Mode Bulk", difficulty: "Advanced", duration: 20, target: "Muscle Gain", days_per_week: 6, description: "Mass gaining program", created_at: new Date("2024-04-01").toISOString() },
    { id: Date.now() + 114, name: "Home Workout Plan", difficulty: "Beginner", duration: 8, target: "General Fitness", days_per_week: 4, description: "No equipment needed", created_at: new Date("2024-04-05").toISOString() },
    { id: Date.now() + 115, name: "CrossFit Fundamentals", difficulty: "Intermediate", duration: 8, target: "General Fitness", days_per_week: 5, description: "Learn CrossFit", created_at: new Date("2024-04-10").toISOString() },
    { id: Date.now() + 116, name: "Half Marathon Prep", difficulty: "Intermediate", duration: 12, target: "Endurance", days_per_week: 4, description: "Train for half marathon", created_at: new Date("2024-04-15").toISOString() },
    { id: Date.now() + 117, name: "Pilates Core", difficulty: "Beginner", duration: 6, target: "Flexibility", days_per_week: 3, description: "Pilates for core", created_at: new Date("2024-04-20").toISOString() },
    { id: Date.now() + 118, name: "Summer Shred", difficulty: "Advanced", duration: 10, target: "Weight Loss", days_per_week: 6, description: "Get beach ready", created_at: new Date("2024-05-01").toISOString() },
    { id: Date.now() + 119, name: "Senior Strength", difficulty: "Beginner", duration: 8, target: "General Fitness", days_per_week: 3, description: "Gentle strength training", created_at: new Date("2024-05-05").toISOString() },
    { id: Date.now() + 120, name: "Athletic Performance", difficulty: "Advanced", duration: 16, target: "Endurance", days_per_week: 5, description: "Peak athletic training", created_at: new Date("2024-05-10").toISOString() }
  ]
  plans.value = samplePlans
  savePlans()
  showAlert('✅ Loaded 20 sample exercise plans!', 'success')
  console.log('Loaded sample data:', samplePlans.length, 'exercise plans')
}

const savePlans = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans.value))
  } catch (error) {
    console.error('Error saving plans:', error)
  }
}

const openCreateModal = () => {
  isEditing.value = false
  Object.assign(formData, {
    id: null,
    name: '',
    difficulty: '',
    duration: '',
    target: '',
    days_per_week: '',
    description: '',
    created_at: null
  })
  showCreateModal.value = true
}

const editPlan = (plan) => {
  isEditing.value = true
  Object.assign(formData, plan)
  showCreateModal.value = true
}

const savePlan = () => {
  if (isEditing.value) {
    // Update existing
    const index = plans.value.findIndex(p => p.id === formData.id)
    if (index !== -1) {
      plans.value[index] = { ...formData }
      showAlert('Plan updated successfully!', 'success')
    }
  } else {
    // Create new
    const newPlan = {
      ...formData,
      id: Date.now(),
      created_at: new Date().toISOString()
    }
    plans.value.push(newPlan)
    showAlert('Plan created successfully!', 'success')
  }
  
  savePlans()
  resetForm()
}

const deletePlan = (id) => {
  if (!confirm('Are you sure you want to delete this exercise plan?')) return
  
  plans.value = plans.value.filter(p => p.id !== id)
  savePlans()
  showAlert('Plan deleted successfully!', 'success')
  
  // Adjust page if needed
  if (paginatedPlans.value.length === 0 && currentPage.value > 1) {
    currentPage.value--
  }
}

const resetForm = () => {
  Object.assign(formData, {
    id: null,
    name: '',
    difficulty: '',
    duration: '',
    target: '',
    days_per_week: '',
    description: '',
    created_at: null
  })
  isEditing.value = false
  showCreateModal.value = false
}

const showAlert = (message, type = 'success') => {
  alert.value = { message, type }
  setTimeout(() => {
    alert.value = null
  }, 3000)
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

watch([searchQuery, difficultyFilter, targetFilter], () => {
  currentPage.value = 1
})

onMounted(() => {
  loadPlans()
})
</script>
