<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="w-64 bg-blue-700 text-white p-6">
      <h2 class="text-xl font-bold mb-6">ระบบประเมิน</h2>
      <ul class="space-y-2">
        <li><router-link to="/dashboard" class="hover:text-gray-300">🏠 Dashboard</router-link></li>
        <li><router-link to="/personnel" class="hover:text-gray-300">👤 บุคลากร</router-link></li>
        <li><router-link to="/admin" class="hover:text-gray-300">⚙️ ผู้ดูแล</router-link></li>
      </ul>
    </aside>

    <!-- Main content -->
    <main class="flex-1 bg-gray-50 p-8">
      <router-view />
    </main>
  </div>
</template>
