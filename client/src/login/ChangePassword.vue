<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <form
      @submit.prevent="handleReset"
      class="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md space-y-5 border border-gray-200"
    >
      <h2 class="text-2xl font-bold text-center text-gray-800">Đổi mật khẩu</h2>

      <!-- Email -->
      <div class="space-y-1">
        <label class="font-medium text-gray-700">Email</label>
        <input
          type="text"
          v-model="form.email"
          name="email"
          placeholder="Nhập email"
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Password -->
      <div class="space-y-1">
        <label class="font-medium text-gray-700">Mật khẩu mới</label>
        <input
          type="password"
          v-model="form.mat_khau"
          name="password"
          placeholder="Nhập mật khẩu mới"
          class="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Button -->
      <button
        type="submit"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
      >
        Lưu
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { resetPassword } from "../api/userApi";
import router from "../router";

const form = ref({
  email: "",
  mat_khau: "",
});

const handleReset = async () => {
  if (!form.value.email || !form.value.mat_khau) {
    alert("Vui lòng nhập đầy đủ email và mật khẩu mới");
    return;
  }

  try {
    const res = await resetPassword(form.value.email, form.value.mat_khau);

    if (res?.success) {
      alert("Đổi mật khẩu thành công");
      router.push("/");
    } else {
      alert(res?.message || "Email không tồn tại");
    }
  } catch (error) {
    console.log("Lỗi đổi mật khẩu", error);
  }
};
</script>
