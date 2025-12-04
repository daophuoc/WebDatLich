<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 py-10">
    <form
      @submit.prevent="handleEditBooking"
      class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg border border-gray-200"
    >
      <h1 class="text-3xl font-bold text-blue-600 mb-6 text-center">
        Chỉnh sửa lịch khám
      </h1>

      <!-- Họ tên -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Họ tên</label>
        <input
          v-model="formBooking.hoten"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Ngày khám -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Ngày khám</label>
        <input
          v-model="formBooking.ngaytao"
          type="datetime-local"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Số điện thoại -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">SĐT</label>
        <input
          v-model="formBooking.sdt"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Địa chỉ -->
      <div class="mb-4">
        <label class="block font-semibold mb-1">Địa chỉ</label>
        <input
          v-model="formBooking.diachi"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <!-- Nhu cầu khám -->
      <div class="mb-6">
        <label class="block font-semibold mb-1">Nhu cầu khám</label>
        <input
          v-model="formBooking.nhucau"
          type="text"
          class="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <div class="flex justify-between">
        <router-link
          to="/admin/lichkham"
          class="bg-gray-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-600 transition"
        >
          Quay lại
        </router-link>

        <button
          type="submit"
          class="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-500 transition"
        >
          Lưu
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getBookingId, updateBooking } from "../../../api/bookApi";
import router from "../../../router";

const route = useRoute();

const formBooking = ref({
  hoten: "",
  ngaytao: "",
  sdt: "",
  diachi: "",
  nhucau: "",
});

const fetchBookingId = async () => {
  try {
    const bookingId = route.params.id;
    formBooking.value = await getBookingId(bookingId);
    console.log("Lịch khám theo ID:", formBooking.value);
  } catch (error) {
    console.error("Lỗi lấy lịch khám theo ID:", error);
  }
};

const handleEditBooking = async () => {
  try {
    const bookingId = route.params.id;
    await updateBooking(bookingId, formBooking.value);
    alert("Cập nhật thành công!");
    router.push("/admin/lichkham");
  } catch (error) {
    console.error("Lỗi cập nhật lịch khám:", error);
    alert("Cập nhật thất bại!");
  }
};

onMounted(fetchBookingId);
</script>
