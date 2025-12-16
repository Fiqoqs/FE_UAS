<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
    <!-- Navigation -->
    <nav class="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="text-4xl">💪</div>
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Fitness & Health Tracker
            </h1>
            <p class="text-xs text-gray-600">Your Personal Wellness Journey</p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <router-link
            to="/login"
            class="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition"
          >
            Login
          </router-link>
          <router-link
            to="/register"
            class="px-6 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Get Started →
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <div class="max-w-7xl mx-auto px-6 py-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <div class="space-y-4">
            <h2 class="text-5xl font-bold text-gray-900 leading-tight">
              Transform Your
              <span class="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Health & Fitness
              </span>
            </h2>
            <p class="text-xl text-gray-600">
              Track your workouts, monitor nutrition, and achieve your fitness goals with our all-in-one health management platform.
            </p>
          </div>

          <router-link
            to="/register"
            class="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            Start Your Journey 🚀
          </router-link>

          <div class="grid grid-cols-3 gap-4 pt-8">
            <div>
              <div class="text-3xl font-bold text-green-600">500+</div>
              <p class="text-sm text-gray-600">Users</p>
            </div>
            <div>
              <div class="text-3xl font-bold text-blue-600">10K+</div>
              <p class="text-sm text-gray-600">Workouts</p>
            </div>
            <div>
              <div class="text-3xl font-bold text-purple-600">100%</div>
              <p class="text-sm text-gray-600">Free</p>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400 rounded-3xl blur-3xl opacity-20 -z-10"></div>
          <div class="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            <div class="space-y-6">
              <div class="flex items-center gap-4 p-4 bg-green-50 rounded-lg hover:shadow-md transition">
                <div class="text-3xl">🏃</div>
                <div>
                  <p class="font-semibold text-gray-900">Workout Tracking</p>
                  <p class="text-sm text-gray-600">Log exercises, duration, and calories burned</p>
                </div>
              </div>
              <div class="flex items-center gap-4 p-4 bg-blue-50 rounded-lg hover:shadow-md transition">
                <div class="text-3xl">🍎</div>
                <div>
                  <p class="font-semibold text-gray-900">Nutrition Diary</p>
                  <p class="text-sm text-gray-600">Track meals and calorie intake daily</p>
                </div>
              </div>
              <div class="flex items-center gap-4 p-4 bg-purple-50 rounded-lg hover:shadow-md transition">
                <div class="text-3xl">❤️</div>
                <div>
                  <p class="font-semibold text-gray-900">Health Monitoring</p>
                  <p class="text-sm text-gray-600">Log weight, sleep, and water intake</p>
                </div>
              </div>
              <div class="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg hover:shadow-md transition">
                <div class="text-3xl">📊</div>
                <div>
                  <p class="font-semibold text-gray-900">Progress Analytics</p>
                  <p class="text-sm text-gray-600">Visualize your fitness journey</p>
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
        <h3 class="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose Us?</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-lg transition">
            <div class="text-4xl mb-4">⚡</div>
            <h4 class="font-bold text-gray-900 mb-2">Easy to Use</h4>
            <p class="text-sm text-gray-700">Intuitive interface designed for everyone</p>
          </div>
          <div class="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-lg transition">
            <div class="text-4xl mb-4">📈</div>
            <h4 class="font-bold text-gray-900 mb-2">Track Progress</h4>
            <p class="text-sm text-gray-700">See your improvements over time</p>
          </div>
          <div class="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-lg transition">
            <div class="text-4xl mb-4">🎯</div>
            <h4 class="font-bold text-gray-900 mb-2">Set Goals</h4>
            <p class="text-sm text-gray-700">Define and achieve your fitness targets</p>
          </div>
          <div class="p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl border border-pink-200 hover:shadow-lg transition">
            <div class="text-4xl mb-4">🔒</div>
            <h4 class="font-bold text-gray-900 mb-2">Secure & Private</h4>
            <p class="text-sm text-gray-700">Your data is safe with us</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Benefits Section -->
    <div class="max-w-7xl mx-auto px-6 py-20">
      <h3 class="text-3xl font-bold text-gray-900 mb-12 text-center">Health Benefits</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="text-center p-6">
          <div class="text-5xl mb-4">💪</div>
          <h4 class="font-bold text-gray-900 mb-2">Build Strength</h4>
          <p class="text-gray-600">Regular workout tracking helps you build muscle and strength consistently</p>
        </div>
        <div class="text-center p-6">
          <div class="text-5xl mb-4">🧘</div>
          <h4 class="font-bold text-gray-900 mb-2">Reduce Stress</h4>
          <p class="text-gray-600">Monitor your wellness and maintain a balanced, stress-free lifestyle</p>
        </div>
        <div class="text-center p-6">
          <div class="text-5xl mb-4">🎯</div>
          <h4 class="font-bold text-gray-900 mb-2">Achieve Goals</h4>
          <p class="text-gray-600">Track progress and stay motivated to reach your fitness milestones</p>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="bg-gradient-to-r from-green-600 to-blue-600 py-16">
      <div class="max-w-4xl mx-auto px-6 text-center text-white">
        <h3 class="text-4xl font-bold mb-6">Ready to Get Fit?</h3>
        <p class="text-lg text-green-50 mb-8">
          Join thousands of users who are already transforming their lives. Start your fitness journey today!
        </p>
        <router-link
          to="/register"
          class="inline-block px-8 py-3 bg-white text-green-600 rounded-lg font-bold hover:shadow-lg transition-all transform hover:scale-105"
        >
          Create Free Account →
        </router-link>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300 py-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 class="font-bold text-white mb-4">About</h4>
            <p class="text-sm">A comprehensive fitness and health tracking platform to help you achieve your wellness goals.</p>
          </div>
          <div>
            <h4 class="font-bold text-white mb-4">Features</h4>
            <ul class="text-sm space-y-2">
              <li>✅ Workout Tracking</li>
              <li>✅ Nutrition Diary</li>
              <li>✅ Health Logs</li>
              <li>✅ Progress Analytics</li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-white mb-4">Contact</h4>
            <ul class="text-sm space-y-2">
              <li>📧 support@fitnesshealth.com</li>
              <li>💻 Built with Vue3 + Laravel 11</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; 2025 Fitness & Health Tracker. Your journey to wellness starts here.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
</script>
