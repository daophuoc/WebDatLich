<template>
  <div class="flex min-h-screen bg-gray-100 text-gray-800">
    <!-- Sidebar -->
    <aside
      class="w-64 bg-gray-900 text-gray-200 flex flex-col shadow-lg transition-all duration-300"
    >
      <!-- Logo -->
      <div class="p-6 border-b border-gray-700 flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-8 w-8 text-green-400"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.707a1 1 0 00-1.414-1.414L9 10.172 7.707 8.879a1 1 0 10-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clip-rule="evenodd"
          />
        </svg>
        <h1 class="text-xl font-semibold">Phương Đông Admin</h1>
      </div>

      <!-- Menu -->
      <nav class="flex flex-col p-4 space-y-2">
        <router-link
          to="/admin/nguoidung"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200"
          active-class="bg-green-600 text-white"
        >
          <i class="fa-solid fa-users text-green-400"></i>
          <span>Quản Lý Người Dùng</span>
        </router-link>

        <router-link
          to="/admin/lichkham"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200"
          active-class="bg-green-600 text-white"
        >
          <i class="fa-solid fa-calendar-check text-green-400"></i>
          <span>Quản Lý Lịch Khám</span>
        </router-link>
        <router-link
          :to="`/admin/thongke`"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200"
          active-class="bg-green-600 text-white"
        >
          <i class="fa-solid fa-calendar-check text-green-400"></i>
          <span>Thống Kê</span></router-link
        >

        <router-link
          to="/admin/chat"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200"
          active-class="bg-green-600 text-white"
        >
          <i class="fa-solid fa-calendar-check text-green-400"></i>
          <span>Chat</span>
        </router-link>
      </nav>

      <div class="mt-auto p-4 border-t border-gray-700">
        <router-link
          to="/"
          class="block text-sm text-gray-400 hover:text-white transition"
        >
          ← Quay lại trang chủ
        </router-link>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-8 overflow-auto bg-white shadow-inner">
      <header class="flex justify-between items-center mb-8">
        <h2 class="text-2xl font-bold text-green-700">Trang quản trị</h2>
        <button
          class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
        >
          Đăng xuất
        </button>
      </header>

      <div class="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
        <router-view />
      </div>
    </main>
  </div>
</template>
