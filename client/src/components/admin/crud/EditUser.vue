<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 py-10">
    <form
      @submit.prevent="handleSubmit"
      class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg border border-gray-200"
    >
      <h2 class="text-3xl font-bold text-blue-600 mb-6 text-center">
        Cập nhật người dùng
      </h2>

      <!-- Họ tên -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Họ tên</label>
        <input
          v-model="form.ho_ten"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Địa chỉ -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Địa chỉ</label>
        <input
          v-model="form.diachi"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Số điện thoại -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">SĐT</label>
        <input
          v-model="form.sdt"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Email -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Email</label>
        <input
          v-model="form.email"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Role -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Quyền</label>
        <input
          v-model="form.role"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Nút lưu -->
      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-500 transition-all"
      >
        Lưu thay đổi
      </button>
    </form>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getUserById, updateUser } from "../../../api/userApi";
import { useRoute } from "vue-router";
import router from "../../../router";

const route = useRoute();

const form = ref({
  ho_ten: "",
  diachi: "",
  sdt: "",
  email: "",
  role: "",
});

// Lấy user theo ID
const fetchUserId = async () => {
  try {
    const id = route.params.id;
    form.value = await getUserById(id);
    console.log("User theo ID:", form.value);
  } catch (error) {
    console.error("Lỗi lấy user theo ID:", error);
  }
};

const handleSubmit = async () => {
  try {
    const id = route.params.id;
    await updateUser(id, form.value);
    alert("Cập nhật thành công!");
    router.push("/admin/nguoidung");
  } catch (error) {
    console.log("Cập nhật thất bại:", error);
    alert("Có lỗi xảy ra!");
  }
};

onMounted(fetchUserId);
</script>
