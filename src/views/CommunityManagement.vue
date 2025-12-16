<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-900">Fitness Communities</h2>
        <p class="text-gray-600 mt-1">Join or create fitness communities and support groups</p>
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
          class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition shadow-lg"
        >
          + Create Community
        </button>
      </div>
    </div>

    <!-- Search & Filter -->
    <div class="flex gap-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search communities..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <select
        v-model="sortOrder"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        <option value="desc">Newest First</option>
        <option value="asc">Oldest First</option>
      </select>
    </div>

    <!-- Alert -->
    <div v-if="alert" :class="['p-4 rounded-lg', alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
      {{ alert.message }}
    </div>

    <!-- Communities Grid -->
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      <p class="text-gray-600 mt-4">Loading communities...</p>
    </div>

    <div v-else-if="filteredCommunities.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <div class="text-6xl mb-4">👥</div>
      <p class="text-gray-600">No communities yet. Create your first one!</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="community in paginatedCommunities"
        :key="community.id"
        class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
      >
        <div class="bg-gradient-to-r from-green-500 to-blue-500 p-6 text-white">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-xl font-bold">{{ community.name }}</h3>
            <span class="text-3xl">{{ getCommunityIcon(community.type) }}</span>
          </div>
          <p class="text-sm opacity-90">{{ community.type }}</p>
        </div>
        
        <div class="p-6 space-y-4">
          <p class="text-gray-700">{{ community.description || 'No description' }}</p>
          
          <div class="flex items-center justify-between text-sm">
            <div class="flex items-center text-gray-600">
              <svg class="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
              <span>{{ community.members_count || 0 }} members</span>
            </div>
            <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              Active
            </span>
          </div>

          <div class="flex gap-2 pt-2 border-t">
            <button
              @click="editCommunity(community)"
              class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm transition"
            >
              Edit
            </button>
            <button
              @click="deleteCommunity(community.id)"
              class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg text-sm transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="filteredCommunities.length > 0" class="flex justify-between items-center">
      <p class="text-sm text-gray-600">
        Page {{ currentPage }} of {{ totalPages }} (Total: {{ filteredCommunities.length }} communities)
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
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-900">
            {{ isEditing ? 'Edit Community' : 'Create Community' }}
          </h3>
          <button @click="resetForm" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form @submit.prevent="saveCommunity" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Community Name</label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="e.g. Morning Runners"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Community Type</label>
            <select
              v-model="formData.type"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Select type</option>
              <option value="Running">Running</option>
              <option value="Yoga">Yoga</option>
              <option value="Cycling">Cycling</option>
              <option value="Gym">Gym & Strength</option>
              <option value="Nutrition">Nutrition & Diet</option>
              <option value="Mental Health">Mental Health</option>
              <option value="General">General Fitness</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="formData.description"
              placeholder="Tell others about this community..."
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
              class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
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

const STORAGE_KEY = 'fitness_communities'
const communities = ref([])
const currentPage = ref(1)
const perPage = 9
const searchQuery = ref('')
const sortOrder = ref('desc')
const showCreateModal = ref(false)
const isEditing = ref(false)
const loading = ref(false)
const alert = ref(null)

const formData = reactive({
  id: null,
  name: '',
  type: '',
  description: '',
  members_count: 0,
  created_at: null
})

const getCommunityIcon = (type) => {
  const icons = {
    'Running': '🏃',
    'Yoga': '🧘',
    'Cycling': '🚴',
    'Gym': '🏋️',
    'Nutrition': '🥗',
    'Mental Health': '🧠',
    'General': '💪'
  }
  return icons[type] || '👥'
}

const filteredCommunities = computed(() => {
  let result = [...communities.value]
  
  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(c => 
      c.name.toLowerCase().includes(query) ||
      c.type.toLowerCase().includes(query) ||
      (c.description && c.description.toLowerCase().includes(query))
    )
  }
  
  // Sort
  result.sort((a, b) => {
    const dateA = new Date(a.created_at)
    const dateB = new Date(b.created_at)
    return sortOrder.value === 'desc' ? dateB - dateA : dateA - dateB
  })
  
  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredCommunities.value.length / perPage)
})

const paginatedCommunities = computed(() => {
  const start = (currentPage.value - 1) * perPage
  const end = start + perPage
  return filteredCommunities.value.slice(start, end)
})

const loadCommunities = () => {
  loading.value = true
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    communities.value = stored ? JSON.parse(stored) : []
    console.log(`Loaded ${communities.value.length} communities from localStorage`)
  } catch (error) {
    console.error('Error loading communities:', error)
    communities.value = []
  } finally {
    loading.value = false
  }
}

const loadSampleData = () => {
  const sampleCommunities = [
    { id: Date.now() + 1, name: "Morning Runners Club", type: "Running", description: "Join us for morning runs every weekday at 6 AM", members_count: 45, created_at: new Date("2024-01-15").toISOString() },
    { id: Date.now() + 2, name: "Yoga Enthusiasts", type: "Yoga", description: "Daily yoga sessions and meditation", members_count: 32, created_at: new Date("2024-01-20").toISOString() },
    { id: Date.now() + 3, name: "Cycling Warriors", type: "Cycling", description: "Weekend cycling trips and challenges", members_count: 28, created_at: new Date("2024-02-01").toISOString() },
    { id: Date.now() + 4, name: "Gym Bros United", type: "Gym", description: "Strength training and bodybuilding community", members_count: 67, created_at: new Date("2024-02-10").toISOString() },
    { id: Date.now() + 5, name: "Healthy Eaters", type: "Nutrition", description: "Share healthy recipes and meal plans", members_count: 89, created_at: new Date("2024-02-15").toISOString() },
    { id: Date.now() + 6, name: "Mental Wellness Group", type: "Mental Health", description: "Support group for mental health", members_count: 54, created_at: new Date("2024-03-01").toISOString() },
    { id: Date.now() + 7, name: "Fitness Newbies", type: "General", description: "Beginners welcome! Start your fitness journey", members_count: 123, created_at: new Date("2024-03-10").toISOString() },
    { id: Date.now() + 8, name: "Trail Runners", type: "Running", description: "Off-road running and nature trails", members_count: 34, created_at: new Date("2024-03-15").toISOString() },
    { id: Date.now() + 9, name: "Hot Yoga Studio", type: "Yoga", description: "Bikram and hot yoga sessions", members_count: 41, created_at: new Date("2024-03-20").toISOString() },
    { id: Date.now() + 10, name: "Mountain Bikers", type: "Cycling", description: "Extreme mountain biking adventures", members_count: 25, created_at: new Date("2024-04-01").toISOString() },
    { id: Date.now() + 11, name: "CrossFit Community", type: "Gym", description: "High-intensity CrossFit workouts", members_count: 78, created_at: new Date("2024-04-05").toISOString() },
    { id: Date.now() + 12, name: "Vegan Athletes", type: "Nutrition", description: "Plant-based nutrition for athletes", members_count: 56, created_at: new Date("2024-04-10").toISOString() },
    { id: Date.now() + 13, name: "Meditation Masters", type: "Mental Health", description: "Advanced meditation techniques", members_count: 38, created_at: new Date("2024-04-15").toISOString() },
    { id: Date.now() + 14, name: "Senior Fitness", type: "General", description: "Fitness for seniors 60+", members_count: 67, created_at: new Date("2024-04-20").toISOString() },
    { id: Date.now() + 15, name: "5K Marathon Prep", type: "Running", description: "Training for 5K marathons together", members_count: 92, created_at: new Date("2024-05-01").toISOString() }
  ]
  communities.value = sampleCommunities
  saveCommunities()
  showAlert('✅ Loaded 15 sample communities!', 'success')
  console.log('Loaded sample data:', sampleCommunities.length, 'communities')
}

const saveCommunities = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(communities.value))
  } catch (error) {
    console.error('Error saving communities:', error)
  }
}

const openCreateModal = () => {
  isEditing.value = false
  Object.assign(formData, { 
    id: null, 
    name: '', 
    type: '', 
    description: '',
    members_count: 0,
    created_at: null
  })
  showCreateModal.value = true
}

const editCommunity = (community) => {
  isEditing.value = true
  Object.assign(formData, community)
  showCreateModal.value = true
}

const saveCommunity = () => {
  if (isEditing.value) {
    // Update existing
    const index = communities.value.findIndex(c => c.id === formData.id)
    if (index !== -1) {
      communities.value[index] = { ...formData }
      showAlert('Community updated successfully!', 'success')
    }
  } else {
    // Create new
    const newCommunity = {
      ...formData,
      id: Date.now(),
      created_at: new Date().toISOString(),
      members_count: Math.floor(Math.random() * 50) + 1 // Random member count for demo
    }
    communities.value.push(newCommunity)
    showAlert('Community created successfully!', 'success')
  }
  
  saveCommunities()
  resetForm()
}

const deleteCommunity = (id) => {
  if (!confirm('Are you sure you want to delete this community?')) return
  
  communities.value = communities.value.filter(c => c.id !== id)
  saveCommunities()
  showAlert('Community deleted successfully!', 'success')
  
  // Adjust page if needed
  if (paginatedCommunities.value.length === 0 && currentPage.value > 1) {
    currentPage.value--
  }
}

const resetForm = () => {
  Object.assign(formData, { 
    id: null, 
    name: '', 
    type: '', 
    description: '',
    members_count: 0,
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

watch([searchQuery, sortOrder], () => {
  currentPage.value = 1
})

onMounted(() => {
  loadCommunities()
})
</script>
