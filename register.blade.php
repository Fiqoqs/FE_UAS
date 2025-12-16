@extends('layouts.app')

@section('title', 'Register - Fitness & Health')

@section('content')
<div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
  <div class="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
    <h1 class="text-2xl font-bold text-center text-green-700 mb-6">
      Fitness & Health — Register
    </h1>

    <!-- Alert -->
    <div id="alert" class="hidden mb-4 text-sm text-red-700"></div>

    <!-- Nama -->
    <label class="block mb-2 text-sm">Nama</label>
    <input id="name" class="w-full p-2 border rounded mb-4" type="text" placeholder="Nama lengkap" required>

    <!-- Email -->
    <label class="block mb-2 text-sm">Email</label>
    <input id="email" class="w-full p-2 border rounded mb-4" type="email" placeholder="email@example.com" required>

    <!-- Password -->
    <label class="block mb-2 text-sm">Password</label>
    <input id="password" class="w-full p-2 border rounded mb-4" type="password" placeholder="password" required>

    <!-- Konfirmasi Password -->
    <label class="block mb-2 text-sm">Konfirmasi Password</label>
    <input id="password_confirmation" class="w-full p-2 border rounded mb-6" type="password" placeholder="konfirmasi password" required>

    <!-- Tombol Daftar -->
    <button id="btnRegister" class="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
      Daftar
    </button>

    <p class="mt-4 text-center text-sm text-gray-600">
      Sudah punya akun?
      <a href="{{ url('/login') }}" class="text-green-600 hover:underline">Login di sini</a>
    </p>
  </div>
</div>
@endsection

@push('scripts')
<script>
document.getElementById('btnRegister').addEventListener('click', async () => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const password_confirmation = document.getElementById('password_confirmation').value.trim();
  const alertEl = document.getElementById('alert');

  // Reset alert
  alertEl.classList.add('hidden');
  alertEl.textContent = '';

  // Validasi dasar
  if (!name || !email || !password || !password_confirmation) {
    alertEl.textContent = 'Semua kolom wajib diisi.';
    alertEl.classList.remove('hidden');
    return;
  }
  if (password !== password_confirmation) {
    alertEl.textContent = 'Konfirmasi password tidak cocok.';
    alertEl.classList.remove('hidden');
    return;
  }

  try {
    const res = await axios.post('/api/register', {
      name, email, password, password_confirmation
    });

    alert('Registrasi berhasil! Silakan login.');
    window.location.href = '/login';
  } catch (err) {
    console.error(err);
    const message = err.response?.data?.message || 'Registrasi gagal. Coba lagi.';
    alertEl.textContent = message;
    alertEl.classList.remove('hidden');
  }
});
</script>
@endpush
