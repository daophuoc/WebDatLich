<template>
  <form
    @submit.prevent="handleAddUser"
    class="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md space-y-5"
  >
    <!-- Họ tên -->
    <div>
      <label for="username" class="block font-semibold mb-1">Họ tên</label>
      <input
        v-model="form.ho_ten"
        type="text"
        id="username"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
      />
      <p v-if="errors.ho_ten" class="text-red-500 text-sm mt-1">
        {{ errors.ho_ten }}
      </p>
    </div>

    <!-- Địa chỉ -->
    <div>
      <label for="address" class="block font-semibold mb-1">Địa chỉ</label>
      <input
        v-model="form.diachi"
        type="text"
        id="address"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
      />
      <p v-if="errors.diachi" class="text-red-500 text-sm mt-1">
        {{ errors.diachi }}
      </p>
    </div>

    <!-- Số điện thoại -->
    <div>
      <label for="phone" class="block font-semibold mb-1">SĐT</label>
      <input
        v-model="form.sdt"
        type="text"
        id="phone"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
      />
      <p v-if="errors.sdt" class="text-red-500 text-sm mt-1">
        {{ errors.sdt }}
      </p>
    </div>

    <!-- Email -->
    <div>
      <label for="email" class="block font-semibold mb-1">Email</label>
      <input
        v-model="form.email"
        type="text"
        id="email"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
      />
      <p v-if="errors.email" class="text-red-500 text-sm mt-1">
        {{ errors.email }}
      </p>
    </div>

    <!-- Mật khẩu -->
    <div>
      <label for="password" class="block font-semibold mb-1">Mật khẩu</label>
      <input
        v-model="form.mat_khau"
        type="password"
        id="password"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
      />
      <p v-if="errors.mat_khau" class="text-red-500 text-sm mt-1">
        {{ errors.mat_khau }}
      </p>
    </div>

    <!-- Quyền -->
    <div>
      <label for="role" class="block font-semibold mb-1">Quyền</label>
      <select
        v-model="form.role"
        id="role"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
      >
        <option value="" disabled>-- Chọn quyền --</option>
        <option value="staff">Nhân viên</option>
        <option value="patient">Khách hàng</option>
      </select>
      <p v-if="errors.role" class="text-red-500 text-sm mt-1">
        {{ errors.role }}
      </p>
    </div>

    <!-- Button -->
    <button
      type="submit"
      class="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
    >
      Thêm người dùng
    </button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import { addUser } from "../../../api/userApi";
import router from "../../../router";

const loading = ref(false);

const form = ref({
  ho_ten: "",
  diachi: "",
  sdt: "",
  email: "",
  mat_khau: "",
  role: "",
});

const errors = ref({});

const validateForm = () => {
  errors.value = {}; // reset

  if (!form.value.ho_ten) errors.value.ho_ten = "Vui lòng nhập họ tên.";
  if (!form.value.diachi) errors.value.diachi = "Vui lòng nhập địa chỉ.";
  if (!form.value.sdt) errors.value.sdt = "Vui lòng nhập số điện thoại.";
  if (!form.value.email) errors.value.email = "Vui lòng nhập email.";
  if (!form.value.mat_khau) errors.value.mat_khau = "Vui lòng nhập mật khẩu.";
  if (!form.value.role)
    errors.value.role = "Vui lòng chọn quyền cho người dùng.";

  return Object.keys(errors.value).length === 0;
};

const handleAddUser = async () => {
  if (!validateForm()) return;
  loading.value = true;

  try {
    await addUser(form.value);
    alert("Thêm người dùng thành công!");

    form.value = {
      ho_ten: "",
      diachi: "",
      sdt: "",
      email: "",
      mat_khau: "",
      role: "",
    };

    router.push("/admin/nguoidung");
  } catch (error) {
    console.error("Lỗi thêm người dùng:", error);
  } finally {
    loading.value = false;
  }
};
</script>
