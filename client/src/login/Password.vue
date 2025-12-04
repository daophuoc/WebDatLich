<template>
  <form @submit.prevent="handleSubmit">
    <h2>Đổi mật khẩu</h2>
    <div>
      <div>
        <label class="block mb-2 font-semibold text-gray-700">Mật khẩu</label>
        <input
          v-model="form.mat_khau"
          type="password"
          placeholder="Nhập mật khẩu..."
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
        />
      </div>
      <button type="submit">Ok</button>
    </div>
  </form>
</template>
<script setup>
import { ref } from "vue";
import { resetPasswordAPI } from "../api/userAPI";
import { useRouter } from "vue-router";
const router = useRouter();
const form = ref({
  mat_khau: "",
});

const handleSubmit = async () => {
  if (form.value.newPass !== form.value.newPass2) {
    alert("Mật khẩu nhập lại không khớp");
    return;
  }

  const res = await resetPasswordAPI({
    sdt: form.value.sdt,
    otp: form.value.otp,
    mat_khau: form.value.newPass,
  });

  if (res.success) {
    alert("Đổi mật khẩu thành công");
    router.push("/login");
  } else {
    alert(res.message);
  }
};
</script>
