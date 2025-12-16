<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h2 class="text-2xl font-bold text-gray-900">Manajemen Produk</h2>
      <button
        @click="showCreateModal = true"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Tambah Produk
      </button>
    </div>

    <!-- Search & Filters -->
    <div class="flex gap-4 flex-wrap">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Cari produk atau SKU..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-200"
      />
      <select
        v-model="selectedCategory"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Semua Kategori</option>
        <option v-for="cat in categoryList" :key="cat.id" :value="cat.id">
          {{ cat.name }}
        </option>
      </select>
      <select
        v-model="stockStatus"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Semua Stok</option>
        <option value="low">Stok Rendah (&lt;10)</option>
        <option value="out">Habis Terjual</option>
      </select>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="w-full">
        <thead class="bg-gray-100 border-b">
          <tr>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">ID</th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">Nama Produk</th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">SKU</th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">Kategori</th>
            <th class="px-6 py-3 text-right text-sm font-medium text-gray-700">Harga</th>
            <th class="px-6 py-3 text-center text-sm font-medium text-gray-700">Stok</th>
            <th class="px-6 py-3 text-center text-sm font-medium text-gray-700">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="products.length === 0" class="border-b">
            <td colspan="7" class="px-6 py-8 text-center text-gray-500">
              Belum ada data produk
            </td>
          </tr>
          <tr v-for="product in products" :key="product.id" class="border-b hover:bg-gray-50">
            <td class="px-6 py-3 text-sm text-gray-700">{{ product.id }}</td>
            <td class="px-6 py-3 text-sm font-medium text-gray-900">{{ product.name }}</td>
            <td class="px-6 py-3 text-sm text-gray-600 font-mono">{{ product.sku }}</td>
            <td class="px-6 py-3 text-sm text-gray-700">{{ product.category?.name || '-' }}</td>
            <td class="px-6 py-3 text-sm text-right text-gray-900 font-medium">
              Rp{{ parseInt(product.price).toLocaleString('id-ID') }}
            </td>
            <td class="px-6 py-3 text-center">
              <span
                :class="{
                  'bg-green-100 text-green-800': product.stock > 10,
                  'bg-yellow-100 text-yellow-800': product.stock > 0 && product.stock <= 10,
                  'bg-red-100 text-red-800': product.stock === 0,
                }"
                class="px-3 py-1 rounded-full text-xs font-medium"
              >
                {{ product.stock }}
              </span>
            </td>
            <td class="px-6 py-3 text-center text-sm space-x-2">
              <button
                @click="editProduct(product)"
                class="text-blue-600 hover:text-blue-800 font-medium"
              >
                Edit
              </button>
              <button
                @click="deleteProduct(product.id)"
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
      <div class="bg-white rounded-lg p-8 w-full max-w-lg shadow-xl max-h-screen overflow-y-auto">
        <h3 class="text-xl font-bold text-gray-900 mb-4">
          {{ isEditing ? 'Edit Produk' : 'Tambah Produk Baru' }}
        </h3>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nama Produk</label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="Laptop XYZ"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name?.[0] }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select
              v-model="formData.category_id"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Pilih Kategori</option>
              <option v-for="cat in categoryList" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
            <p v-if="errors.category_id" class="text-red-500 text-xs mt-1">{{ errors.category_id?.[0] }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">SKU</label>
            <input
              v-model="formData.sku"
              type="text"
              placeholder="LAP-001"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p v-if="errors.sku" class="text-red-500 text-xs mt-1">{{ errors.sku?.[0] }}</p>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Harga</label>
              <input
                v-model="formData.price"
                type="number"
                placeholder="15000000"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p v-if="errors.price" class="text-red-500 text-xs mt-1">{{ errors.price?.[0] }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Stok</label>
              <input
                v-model="formData.stock"
                type="number"
                placeholder="5"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p v-if="errors.stock" class="text-red-500 text-xs mt-1">{{ errors.stock?.[0] }}</p>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              v-model="formData.description"
              placeholder="Deskripsi produk..."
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
              @click="saveProduct"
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
import { ref, onMounted, watch } from 'vue'

const products = ref([])
const categoryList = ref([])
const currentPage = ref(1)
const lastPage = ref(1)
const totalItems = ref(0)
const searchQuery = ref('')
const selectedCategory = ref('')
const stockStatus = ref('')
const showCreateModal = ref(false)
const isEditing = ref(false)
const loading = ref(false)
const errors = ref({})

const formData = ref({
  id: null,
  name: '',
  category_id: '',
  sku: '',
  price: '',
  stock: '',
  description: '',
})

const API_URL = 'http://localhost:8000/api'

const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_URL}/categories?per_page=100`)
    const data = await response.json()
    categoryList.value = data.data
  } catch (error) {
    console.error('Error fetching categories:', error)
  }
}

const fetchProducts = async () => {
  try {
    const params = new URLSearchParams({
      page: currentPage.value,
      per_page: 10,
      search: searchQuery.value,
    })
    if (selectedCategory.value) params.append('category_id', selectedCategory.value)
    if (stockStatus.value) params.append('stock_status', stockStatus.value)

    const response = await fetch(`${API_URL}/products?${params}`)
    const data = await response.json()
    products.value = data.data
    currentPage.value = data.pagination.current_page
    lastPage.value = data.pagination.last_page
    totalItems.value = data.pagination.total
  } catch (error) {
    console.error('Error fetching products:', error)
  }
}

const editProduct = (product) => {
  isEditing.value = true
  formData.value = { ...product }
  showCreateModal.value = true
}

const saveProduct = async () => {
  errors.value = {}
  loading.value = true
  try {
    const method = isEditing.value ? 'PUT' : 'POST'
    const url = isEditing.value ? `${API_URL}/products/${formData.value.id}` : `${API_URL}/products`

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.value.name,
        category_id: formData.value.category_id,
        sku: formData.value.sku,
        price: formData.value.price,
        stock: formData.value.stock,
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
    fetchProducts()
  } catch (error) {
    console.error('Error saving product:', error)
  } finally {
    loading.value = false
  }
}

const deleteProduct = async (id) => {
  if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return

  try {
    await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' })
    fetchProducts()
  } catch (error) {
    console.error('Error deleting product:', error)
  }
}

const resetForm = () => {
  formData.value = {
    id: null,
    name: '',
    category_id: '',
    sku: '',
    price: '',
    stock: '',
    description: '',
  }
  isEditing.value = false
  showCreateModal.value = false
  errors.value = {}
}

const nextPage = () => {
  if (currentPage.value < lastPage.value) {
    currentPage.value++
    fetchProducts()
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchProducts()
  }
}

watch([searchQuery, selectedCategory, stockStatus], () => {
  currentPage.value = 1
  fetchProducts()
})

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>
