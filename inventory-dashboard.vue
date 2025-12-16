<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Navigation Header -->
    <nav class="bg-gradient-to-r from-blue-600 to-indigo-800 text-white shadow-2xl">
      <div class="max-w-7xl mx-auto px-6 py-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="text-4xl">📦</div>
            <div>
              <h1 class="text-3xl font-bold">Inventory System</h1>
              <p class="text-indigo-100 text-sm">Manajemen Katalog & Produk</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-indigo-100 text-sm">{{ formattedDate }}</p>
            <p class="text-xs text-indigo-200">Build with Vue3 + Laravel 11</p>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <div class="bg-white border-b border-indigo-200">
      <div class="max-w-7xl mx-auto px-6 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
            <div class="text-3xl mb-2">📂</div>
            <h3 class="font-bold text-gray-900">Total Kategori</h3>
            <p class="text-2xl font-bold text-blue-600 mt-2">{{ totalCategories }}</p>
          </div>
          <div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
            <div class="text-3xl mb-2">🛍️</div>
            <h3 class="font-bold text-gray-900">Total Produk</h3>
            <p class="text-2xl font-bold text-green-600 mt-2">{{ totalProducts }}</p>
          </div>
          <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
            <div class="text-3xl mb-2">💰</div>
            <h3 class="font-bold text-gray-900">Total Nilai Stok</h3>
            <p class="text-2xl font-bold text-purple-600 mt-2">{{ formattedTotalValue }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab Navigation -->
    <div class="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center gap-1">
          <button
            @click="switchTab('categories')"
            :class="[
              'py-4 px-6 font-semibold transition-all border-b-2 text-lg',
              activeTab === 'categories'
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            ]"
          >
            <span class="mr-2">📂</span>Kategori
          </button>
          <button
            @click="switchTab('products')"
            :class="[
              'py-4 px-6 font-semibold transition-all border-b-2 text-lg',
              activeTab === 'products'
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            ]"
          >
            <span class="mr-2">🛍️</span>Produk
          </button>
          <button
            @click="switchTab('dashboard')"
            :class="[
              'py-4 px-6 font-semibold transition-all border-b-2 text-lg',
              activeTab === 'dashboard'
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            ]"
          >
            <span class="mr-2">📊</span>Dashboard
          </button>
        </div>
      </div>
    </div>

    <!-- Tab Content -->
    <div class="max-w-7xl mx-auto px-6 py-8">
      <!-- Categories Tab -->
      <div v-if="activeTab === 'categories'" class="fade-in">
        <CategoryManagement @update="fetchStats" />
      </div>

      <!-- Products Tab -->
      <div v-if="activeTab === 'products'" class="fade-in">
        <ProductManagement @update="fetchStats" />
      </div>

      <!-- Dashboard Tab -->
      <div v-if="activeTab === 'dashboard'" class="fade-in">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Categories Chart -->
          <div class="bg-white rounded-lg shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4">📊 Statistik Kategori</h3>
            <div class="space-y-3">
              <div v-for="cat in categoryStats" :key="cat.id" class="flex items-center justify-between bg-gray-50 p-3 rounded">
                <span class="text-gray-700">{{ cat.name }}</span>
                <div class="flex items-center gap-3">
                  <div class="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      class="bg-blue-600 h-2 rounded-full" 
                      :style="{ width: (cat.products_count / maxProducts * 100) + '%' }"
                    ></div>
                  </div>
                  <span class="font-bold text-blue-600 w-12">{{ cat.products_count }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Stock Status -->
          <div class="bg-white rounded-lg shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4">📦 Status Stok</h3>
            <div class="space-y-4">
              <div class="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-green-900">Stok Tersedia (>10)</span>
                  <span class="text-2xl font-bold text-green-600">{{ stockStats.high }}</span>
                </div>
              </div>
              <div class="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-yellow-900">Stok Terbatas (1-10)</span>
                  <span class="text-2xl font-bold text-yellow-600">{{ stockStats.low }}</span>
                </div>
              </div>
              <div class="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-red-900">Stok Habis (0)</span>
                  <span class="text-2xl font-bold text-red-600">{{ stockStats.out }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Top Products -->
          <div class="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4">🏆 Produk Dengan Stok Tertinggi</h3>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="border-b-2 border-gray-200">
                    <th class="text-left py-3 px-4 text-gray-700">Nama Produk</th>
                    <th class="text-left py-3 px-4 text-gray-700">Kategori</th>
                    <th class="text-left py-3 px-4 text-gray-700">Harga</th>
                    <th class="text-center py-3 px-4 text-gray-700">Stok</th>
                    <th class="text-right py-3 px-4 text-gray-700">Nilai Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="product in topProducts" :key="product.id" class="border-b border-gray-100 hover:bg-gray-50">
                    <td class="py-3 px-4 text-gray-900">{{ product.name }}</td>
                    <td class="py-3 px-4 text-gray-700">{{ product.category_name }}</td>
                    <td class="py-3 px-4 text-gray-700">Rp {{ parseFloat(product.price).toLocaleString('id-ID') }}</td>
                    <td class="py-3 px-4 text-center font-semibold">{{ product.stock }}</td>
                    <td class="py-3 px-4 text-right font-bold text-blue-600">
                      Rp {{ (parseFloat(product.price) * product.stock).toLocaleString('id-ID') }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300 mt-12">
      <div class="max-w-7xl mx-auto px-6 py-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="font-bold text-white mb-4">Tentang Sistem</h3>
            <p class="text-sm text-gray-400">Sistem manajemen inventori yang powerful dan user-friendly untuk mengelola katalog dan produk Anda.</p>
          </div>
          <div>
            <h3 class="font-bold text-white mb-4">Features</h3>
            <ul class="text-sm space-y-2 text-gray-400">
              <li>✅ CRUD Kategori & Produk</li>
              <li>✅ Pencarian & Filter Real-time</li>
              <li>✅ Statistik & Dashboard</li>
              <li>✅ API RESTful</li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold text-white mb-4">Dokumentasi</h3>
            <ul class="text-sm space-y-2">
              <li><a href="#" class="text-blue-400 hover:text-blue-300">API Reference</a></li>
              <li><a href="#" class="text-blue-400 hover:text-blue-300">Postman Collection</a></li>
              <li><a href="#" class="text-blue-400 hover:text-blue-300">GitHub Repository</a></li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold text-white mb-4">Teknologi</h3>
            <ul class="text-sm space-y-2 text-gray-400">
              <li>Vue3 + Composition API</li>
              <li>Laravel 11 REST API</li>
              <li>MySQL 8.0</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Inventory Management System. Built with ❤️ using Vue3 + Laravel 11</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import CategoryManagement from './components/CategoryManagement.vue';
import ProductManagement from './components/ProductManagement.vue';

const API_URL = 'http://localhost:8000/api';
const activeTab = ref('categories');
const totalCategories = ref(0);
const totalProducts = ref(0);
const totalValue = ref(0);
const categoryStats = ref([]);
const stockStats = ref({ high: 0, low: 0, out: 0 });
const topProducts = ref([]);

const formattedDate = computed(() => {
  const date = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
});

const formattedTotalValue = computed(() => {
  return `Rp ${totalValue.value.toLocaleString('id-ID')}`;
});

const maxProducts = computed(() => {
  return Math.max(...categoryStats.value.map(c => c.products_count), 1);
});

const switchTab = (tab) => {
  activeTab.value = tab;
};

const fetchStats = async () => {
  try {
    // Fetch categories
    const catRes = await fetch(`${API_URL}/categories?per_page=100`);
    const catData = await catRes.json();
    totalCategories.value = catData.pagination.total;
    categoryStats.value = catData.data;

    // Fetch products
    const prodRes = await fetch(`${API_URL}/products?per_page=100`);
    const prodData = await prodRes.json();
    totalProducts.value = prodData.pagination.total;

    // Calculate stats
    let highStock = 0, lowStock = 0, outStock = 0, totalVal = 0;
    const topProds = [];

    prodData.data.forEach(product => {
      const stock = parseInt(product.stock);
      const price = parseFloat(product.price);

      if (stock > 10) highStock++;
      else if (stock > 0) lowStock++;
      else outStock++;

      totalVal += price * stock;
      topProds.push(product);
    });

    stockStats.value = { high: highStock, low: lowStock, out: outStock };
    totalValue.value = totalVal;
    topProducts.value = topProds
      .sort((a, b) => parseInt(b.stock) - parseInt(a.stock))
      .slice(0, 5);
  } catch (error) {
    console.error('Error fetching stats:', error);
  }
};

onMounted(() => {
  fetchStats();
});
</script>

<style scoped>
.fade-in {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
