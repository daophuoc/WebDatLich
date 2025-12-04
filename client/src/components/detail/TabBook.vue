<template>
  <div class="min-h-screen bg-gray-100 py-10">
    <!-- Tiêu đề -->
    <h1 class="text-4xl font-bold text-center text-blue-700 mb-8">
      Đặt lịch khám
    </h1>

    <!-- Form đặt lịch -->
    <div class="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <form @submit.prevent="submitBooking" class="space-y-5">
        <div>
          <label class="block text-gray-600 font-medium mb-1">Họ và tên</label>
          <input
            type="text"
            v-model="form.hoten"
            placeholder="Nhập họ và tên"
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-600 font-medium mb-1"
            >Số điện thoại</label
          >
          <input
            type="text"
            v-model="form.sdt"
            placeholder="Nhập số điện thoại"
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-600 font-medium mb-1">Địa chỉ</label>
          <input
            type="text"
            v-model="form.diachi"
            placeholder="Nhập địa chỉ"
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-600 font-medium mb-1">Ngày khám</label>
          <input
            type="date"
            v-model="form.ngaytao"
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-600 font-medium mb-1"
            >Nhu cầu khám</label
          >
          <input
            type="text"
            v-model="form.nhucau"
            placeholder="Ví dụ: Khám tổng quát, Khám tim mạch..."
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition"
        >
          {{ editMode ? "Lưu thay đổi" : "Đặt lịch khám" }}
        </button>

        <router-link
          :to="`/lichkham/canhan/${user.id}`"
          class="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition"
        >
          Lịch sử khám
        </router-link>
      </form>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";

import { getBookings, addBooking, updateBooking } from "../../api/bookApi";

const booking = ref([]);
const loading = ref(true);
const editMode = ref(null);
const form = ref({
  hoten: "",
  sdt: "",
  diachi: "",
  ngaytao: "",
  nhucau: "",
});
const user = JSON.parse(localStorage.getItem("user") || "{}");

const fetchBookings = async () => {
  try {
    booking.value = await getBookings();
    console.log("Dữ liệu lịch khám: ", booking.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu: ", error);
  } finally {
    loading.value = false;
  }
};

const submitBooking = async () => {
  try {
    if (editMode.value) {
      await updateBooking(editMode.value, form.value);
      alert("Cập nhật lịch khám thành công!");
    } else {
      await addBooking(form.value);
      alert("Thêm lịch khám thành công!");
    }
    await fetchBookings();

    form.value = {
      hoten: "",
      sdt: "",
      diachi: "",
      ngaytao: "",
      nhucau: "",
    };
    editMode.value = null;
  } catch (error) {
    console.error("Lỗi thêm lịch khám: ", error);
  }
};

onMounted(() => {
  fetchBookings();
});
</script>
