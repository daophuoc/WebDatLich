<template>
  <!-- Header -->
  <header class="bg-white text-gray-800 shadow-md">
    <div
      class="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4"
    >
      <!-- Logo + Info -->
      <div class="flex flex-col md:flex-row items-center gap-4">
        <a
          href="#"
          class="text-xl font-bold text-green-700 hover:text-green-900"
        >
          PHƯƠNG ĐÔNG
          <p class="text-sm font-normal text-gray-500">
            Thông tin thuốc & dược liệu
          </p>
        </a>
      </div>

      <!-- Search -->
      <div class="flex flex-1 items-center gap-2">
        <input
          type="text"
          placeholder="Tìm kiếm thông tin thuốc, dược liệu..."
          class="flex-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-500"
        >
          Tìm kiếm
        </button>
      </div>

      <!-- Hotline -->
      <div class="flex flex-col md:flex-row gap-2 items-center">
        <span class="text-orange-600 font-semibold">Hotline: 1800 556 889</span>
        <button
          class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-500 transition-all duration-300"
        >
          Gọi ngay: 0888 1515 15
        </button>

        <router-link
          :to="`/admin`"
          v-if="['staff', 'admin'].includes(role)"
          class="block py-3 px-4 hover:bg-green-800 rounded bg-green-500 rounded-5 text-white"
        >
          QUẢN LÝ
        </router-link>

        <router-link
          :to="`/nguoidung/canhan/${profile.id}`"
          class="block py-3 px-4 hover:bg-blue-500 rounded"
          title="trang cá nhân"
        >
          <UserOutlined class="w-5 h-5" />
        </router-link>

        <router-link
          :to="`/chat`"
          class="block py-3 px-4 hover:bg-blue-500 rounded"
          title="trang cá nhân"
        >
          <WechatOutlined class="w-5 h-5" />
        </router-link>
      </div>
    </div>
  </header>

  <div class="bg-blue-800 shadow-md">
    <nav class="max-w-7xl mx-auto px-4">
      <ul class="flex gap-6 text-white">
        <li>
          <a href="/home" class="block py-3 px-4 hover:bg-blue-500 rounded"
            >TRANG CHỦ</a
          >
        </li>

        <li class="relative group">
          <a href="#" class="block py-3 px-4 hover:bg-blue-500 rounded">
            CHUYÊN KHOA
          </a>
          <ul
            class="absolute left-0 mt-1 w-56 bg-white text-gray-800 shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 z-10"
          >
            <li
              v-for="ck in chuyenKhoa"
              :key="ck.id"
              class="border-b border-gray-200 last:border-0"
            >
              <router-link
                :to="`/chuyenkhoa/${ck.id}`"
                class="block px-4 py-2 hover:bg-blue-500"
              >
                {{ ck.tenkhoa }}
              </router-link>
            </li>
          </ul>
        </li>
        <!--Dich vu-->
        <li class="relative group">
          <a href="#" class="block py-3 px-4 hover:bg-blue-500 rounded">
            DỊCH VỤ Y TẾ
          </a>
          <ul
            class="absolute left-0 mt-1 w-56 bg-white text-gray-800 shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 z-10"
          >
            <li
              v-for="dv in dichvu"
              :key="dv.id"
              class="border-b border-gray-200 last:border-0"
            >
              <router-link
                :to="`/dichvu/${dv.id}`"
                class="block px-4 py-2 hover:bg-green-100"
              >
                {{ dv.ten_dichvu }}
              </router-link>
            </li>
          </ul>
        </li>

        <li>
          <router-link
            :to="'/baiviet'"
            class="block py-3 px-4 hover:bg-blue-500 rounded"
          >
            TIN TỨC
          </router-link>
        </li>
        <li>
          <router-link
            :to="'/bacsi'"
            class="block py-3 px-4 hover:bg-blue-500 rounded"
          >
            ĐỘI NGŨ BÁC SĨ
          </router-link>
        </li>
        <li>
          <router-link
            :to="`/tuyendung`"
            class="block py-3 px-4 hover:bg-blue-500 rounded"
          >
            TUYỂN DỤNG
          </router-link>
        </li>

        <li>
          <router-link
            :to="`/lichkham`"
            class="block py-3 px-4 hover:bg-blue-500 rounded"
          >
            ĐẶT LỊCH
          </router-link>
        </li>

        <li>
          <router-link
            :to="`/`"
            class="block py-3 px-4 hover:bg-blue-500 rounded"
          >
            ĐĂNG XUẤT
          </router-link>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import axios, { formToJSON } from "axios";
import { ref, onMounted } from "vue";
import { getDepartment } from "../../api/departmentApi";
import { UserOutlined, WechatOutlined } from "@ant-design/icons-vue";
const profile = ref({});
const chuyenKhoa = ref([]);
const dichvu = ref([]);
const role = localStorage.getItem("role");

onMounted(async () => {
  try {
    chuyenKhoa.value = await getDepartment();
  } catch (err) {
    console.error("Lỗi dữ liệu: ", err);
  }
});
onMounted(() => {
  axios
    .get("http://localhost:8080/dichvu")
    .then((res) => {
      dichvu.value = res.data;
    })
    .catch((err) => {
      console.log("Error Service: ", err);
    });
});

onMounted(() => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    profile.value = user;
  }
});
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>
