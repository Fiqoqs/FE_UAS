<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <!-- Navigation -->
    <nav class="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="text-4xl">📦</div>
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Inventory System
            </h1>
            <p class="text-xs text-gray-600">Management Platform</p>
          </div>
        </div>
        <router-link
          to="/inventory"
          class="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Masuk ke Sistem →
        </router-link>
      </div>
    </nav>

    <!-- Hero Section -->
    <div class="max-w-7xl mx-auto px-6 py-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <div class="space-y-4">
            <h2 class="text-5xl font-bold text-gray-900 leading-tight">
              Kelola Inventaris dengan
              <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Mudah & Cepat
              </span>
            </h2>
            <p class="text-xl text-gray-600">
              Sistem manajemen inventaris yang powerful, intuitif, dan real-time untuk mengorganisir katalog dan produk bisnis Anda.
            </p>
          </div>

          <router-link
            to="/inventory"
            class="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            Mulai Sekarang 🚀
          </router-link>

          <div class="grid grid-cols-3 gap-4 pt-8">
            <div>
              <div class="text-3xl font-bold text-blue-600">10+</div>
              <p class="text-sm text-gray-600">API Endpoints</p>
            </div>
            <div>
              <div class="text-3xl font-bold text-purple-600">Real-time</div>
              <p class="text-sm text-gray-600">Updates</p>
            </div>
            <div>
              <div class="text-3xl font-bold text-pink-600">100%</div>
              <p class="text-sm text-gray-600">Vue3</p>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-3xl opacity-20 -z-10"></div>
          <div class="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            <div class="space-y-6">
              <div class="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                <div class="text-3xl">📂</div>
                <div>
                  <p class="font-semibold text-gray-900">Kelola Kategori</p>
                  <p class="text-sm text-gray-600">Organisir produk dengan kategori</p>
                </div>
              </div>
              <div class="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                <div class="text-3xl">🛍️</div>
                <div>
                  <p class="font-semibold text-gray-900">Kelola Produk</p>
                  <p class="text-sm text-gray-600">CRUD lengkap dengan filter canggih</p>
                </div>
              </div>
              <div class="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                <div class="text-3xl">📊</div>
                <div>
                  <p class="font-semibold text-gray-900">Dashboard Analytics</p>
                  <p class="text-sm text-gray-600">Statistik real-time stok & nilai</p>
                </div>
              </div>
              <div class="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
                <div class="text-3xl">⚡</div>
                <div>
                  <p class="font-semibold text-gray-900">Super Cepat</p>
                  <p class="text-sm text-gray-600">Built with Vue3 & Laravel 11</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="bg-white/50 backdrop-blur-sm border-y border-gray-200 py-16">
      <div class="max-w-7xl mx-auto px-6">
        <h3 class="text-3xl font-bold text-gray-900 mb-12 text-center">Fitur Unggulan</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
            <div class="text-4xl mb-4">🔍</div>
            <h4 class="font-bold text-gray-900 mb-2">Pencarian Cepat</h4>
            <p class="text-sm text-gray-700">Cari produk & kategori secara real-time dengan filter advanced</p>
          </div>
          <div class="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
            <div class="text-4xl mb-4">📈</div>
            <h4 class="font-bold text-gray-900 mb-2">Statistik Lengkap</h4>
            <p class="text-sm text-gray-700">Monitor stok, nilai inventaris, dan tren penjualan</p>
          </div>
          <div class="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
            <div class="text-4xl mb-4">🔄</div>
            <h4 class="font-bold text-gray-900 mb-2">Sinkronisasi Real-time</h4>
            <p class="text-sm text-gray-700">Data selalu ter-update dengan API yang responsif</p>
          </div>
          <div class="p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl border border-pink-200">
            <div class="text-4xl mb-4">🛡️</div>
            <h4 class="font-bold text-gray-900 mb-2">Keamanan Data</h4>
            <p class="text-sm text-gray-700">RESTful API dengan validasi ketat di semua endpoint</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tech Stack -->
    <div class="max-w-7xl mx-auto px-6 py-20">
      <h3 class="text-3xl font-bold text-gray-900 mb-12 text-center">Teknologi yang Digunakan</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div class="text-center">
          <div class="text-5xl mb-4">🖖</div>
          <h4 class="font-bold text-gray-900">Vue 3</h4>
          <p class="text-sm text-gray-600">Frontend Framework</p>
        </div>
        <div class="text-center">
          <div class="text-5xl mb-4">🎨</div>
          <h4 class="font-bold text-gray-900">Tailwind CSS</h4>
          <p class="text-sm text-gray-600">Styling</p>
        </div>
        <div class="text-center">
          <div class="text-5xl mb-4">🔴</div>
          <h4 class="font-bold text-gray-900">Laravel 11</h4>
          <p class="text-sm text-gray-600">Backend Framework</p>
        </div>
        <div class="text-center">
          <div class="text-5xl mb-4">🗄️</div>
          <h4 class="font-bold text-gray-900">MySQL 8.0</h4>
          <p class="text-sm text-gray-600">Database</p>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
      <div class="max-w-4xl mx-auto px-6 text-center text-white">
        <h3 class="text-4xl font-bold mb-6">Siap untuk Memulai?</h3>
        <p class="text-lg text-blue-50 mb-8">
          Kelola inventaris Anda dengan sistem yang lebih baik. Akses dashboard sekarang dan lihat perbedaannya.
        </p>
        <router-link
          to="/inventory"
          class="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:shadow-lg transition-all"
        >
          Masuk ke Dashboard →
        </router-link>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300 py-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 class="font-bold text-white mb-4">Tentang</h4>
            <p class="text-sm">Platform manajemen inventaris yang dibangun dengan teknologi modern untuk memenuhi kebutuhan bisnis Anda.</p>
          </div>
          <div>
            <h4 class="font-bold text-white mb-4">Dokumentasi</h4>
            <ul class="text-sm space-y-2">
              <li><a href="#" class="hover:text-white">API Reference</a></li>
              <li><a href="#" class="hover:text-white">GitHub</a></li>
              <li><a href="#" class="hover:text-white">Postman Collection</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-white mb-4">Kontak</h4>
            <ul class="text-sm space-y-2">
              <li>📧 support@inventory.dev</li>
              <li>💻 github.com/inventory</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; 2025 Inventory Management System. Built with Vue3 + Laravel 11</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
</script>
