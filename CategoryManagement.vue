<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h2 class="text-2xl font-bold text-gray-900">Manajemen Kategori</h2>
      <button
        @click="showCreateModal = true"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Tambah Kategori
      </button>
    </div>

    <!-- Search & Filter -->
    <div class="flex gap-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Cari kategori..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        v-model="sortOrder"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="desc">Terbaru</option>
        <option value="asc">Terlama</option>
      </select>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="w-full">
        <thead class="bg-gray-100 border-b">
          <tr>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">ID</th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">Nama</th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">Deskripsi</th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">Produk</th>
            <th class="px-6 py-3 text-center text-sm font-medium text-gray-700">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="categories.length === 0" class="border-b">
            <td colspan="5" class="px-6 py-8 text-center text-gray-500">
              Belum ada data kategori
            </td>
          </tr>
          <tr v-for="category in categories" :key="category.id" class="border-b hover:bg-gray-50">
            <td class="px-6 py-3 text-sm text-gray-700">{{ category.id }}</td>
            <td class="px-6 py-3 text-sm font-medium text-gray-900">{{ category.name }}</td>
            <td class="px-6 py-3 text-sm text-gray-600">{{ category.description || '-' }}</td>
            <td class="px-6 py-3 text-sm text-gray-700">
              <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                {{ category.products_count || 0 }}
              </span>
            </td>
            <td class="px-6 py-3 text-center text-sm space-x-2">
              <button
                @click="editCategory(category)"
                class="text-blue-600 hover:text-blue-800 font-medium"
              >
                Edit
              </button>
              <button
                @click="deleteCategory(category.id)"
                class="text-red-600 hover:text-red-800 font-medium"
              >
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex justify-between items-center">
      <p class="text-sm text-gray-600">
        Menampilkan halaman {{ currentPage }} dari {{ lastPage }} (Total: {{ totalItems }})
      </p>
      <div class="space-x-2">
        <button
          @click="previousPage"
          :disabled="currentPage <= 1"
          class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
        >
          Sebelumnya
        </button>
        <button
          @click="nextPage"
          :disabled="currentPage >= lastPage"
          class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
        >
          Selanjutnya
        </button>
      </div>
    </div>

    <!-- Modal Create/Edit -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-8 w-96 shadow-xl">
        <h3 class="text-xl font-bold text-gray-900 mb-4">
          {{ isEditing ? 'Edit Kategori' : 'Tambah Kategori Baru' }}
        </h3>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="Elektronik"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              v-model="formData.description"
              placeholder="Deskripsi kategori..."
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div class="flex gap-2 pt-4">
            <button
              @click="resetForm"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              @click="saveCategory"
              :disabled="loading"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {{ loading ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const categories = ref([])
const currentPage = ref(1)
const lastPage = ref(1)
const totalItems = ref(0)
const searchQuery = ref('')
const sortOrder = ref('desc')
const showCreateModal = ref(false)
const isEditing = ref(false)
const loading = ref(false)
const errors = ref({})

const formData = ref({
  id: null,
  name: '',
  description: '',
})

const API_URL = 'http://localhost:8000/api'

const fetchCategories = async () => {
  try {
    const params = new URLSearchParams({
      page: currentPage.value,
      per_page: 10,
      search: searchQuery.value,
      sort_order: sortOrder.value,
    })
    const response = await fetch(`${API_URL}/categories?${params}`)
    const data = await response.json()
    categories.value = data.data
    currentPage.value = data.pagination.current_page
    lastPage.value = data.pagination.last_page
    totalItems.value = data.pagination.total
  } catch (error) {
    console.error('Error fetching categories:', error)
  }
}

const editCategory = (category) => {
  isEditing.value = true
  formData.value = { ...category }
  showCreateModal.value = true
}

const saveCategory = async () => {
  errors.value = {}
  loading.value = true
  try {
    const method = isEditing.value ? 'PUT' : 'POST'
    const url = isEditing.value ? `${API_URL}/categories/${formData.value.id}` : `${API_URL}/categories`

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.value.name,
        description: formData.value.description,
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      if (data.errors) {
        errors.value = data.errors
      }
      return
    }

    resetForm()
    fetchCategories()
  } catch (error) {
    console.error('Error saving category:', error)
  } finally {
    loading.value = false
  }
}

const deleteCategory = async (id) => {
  if (!confirm('Apakah Anda yakin ingin menghapus kategori ini?')) return

  try {
    await fetch(`${API_URL}/categories/${id}`, { method: 'DELETE' })
    fetchCategories()
  } catch (error) {
    console.error('Error deleting category:', error)
  }
}

const resetForm = () => {
  formData.value = { id: null, name: '', description: '' }
  isEditing.value = false
  showCreateModal.value = false
  errors.value = {}
}

const nextPage = () => {
  if (currentPage.value < lastPage.value) {
    currentPage.value++
    fetchCategories()
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchCategories()
  }
}

onMounted(() => {
  fetchCategories()
})
</script>
