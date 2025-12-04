<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center px-4">
    <form
      @submit.prevent="handleRegister"
      class="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg space-y-6 border border-gray-200"
    >
      <h1 class="text-4xl font-extrabold text-blue-600 text-center">Đăng Ký</h1>

      <!-- Họ tên -->
      <div>
        <input
          v-model="form.ho_ten"
          type="text"
          placeholder="Nhập họ tên"
          required
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Địa chỉ -->
      <div>
        <input
          v-model="form.diachi"
          type="text"
          placeholder="Nhập địa chỉ"
          required
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Email -->
      <div>
        <input
          v-model="form.email"
          type="email"
          placeholder="Nhập email"
          required
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Số điện thoại -->
      <div>
        <input
          v-model="form.sdt"
          type="text"
          placeholder="Nhập số điện thoại"
          required
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Mật khẩu -->
      <div class="relative">
        <input
          v-model="form.mat_khau"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Nhập mật khẩu"
          required
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Checkbox hiển mật khẩu -->
      <div class="flex items-center gap-2">
        <input
          id="showPass"
          type="checkbox"
          v-model="showPassword"
          class="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-300 rounded"
        />
        <label for="showPass" class="text-gray-700">Hiện mật khẩu</label>
      </div>

      <!-- Role -->
      <div>
        <select
          name="role"
          v-model="form.role"
          class="w-full border border-gray-300 rounded-xl p-3 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
        >
          <option value="staff">Nhân viên</option>
          <option value="patient">Khách hàng</option>
        </select>
      </div>

      <!-- Button -->
      <button
        type="submit"
        class="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl text-xl transition"
      >
        Đăng ký
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { registerUser } from "../api/userApi";
import router from "../router";

const showPassword = ref(false);
const form = ref({
  ho_ten: "",
  diachi: "",
  email: "",
  sdt: "",
  mat_khau: "",
  role: "patient",
});

const handleRegister = async () => {
  try {
    await registerUser(form.value);
    alert("Đăng ký thành công!");

    form.value = {
      ho_ten: "",
      diachi: "",
      email: "",
      sdt: "",
      mat_khau: "",
      role: "patient",
    };

    router.push("/");
  } catch (error) {
    console.error("Lỗi đăng ký:", error);
    alert("Đăng ký thất bại. Vui lòng thử lại.");
  }
};
</script>

<style scoped>
body {
  font-family: "Inter", sans-serif;
}
</style>
