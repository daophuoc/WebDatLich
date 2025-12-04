<template>
  <div class="min-h-screen bg-gray-100 py-10">
    <!-- Tiêu đề -->
    <h1 class="text-4xl font-bold text-center text-blue-700 mb-10">
      Đặt lịch khám
    </h1>

    <div
      class="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-200"
    >
      <form @submit.prevent="submitBooking" class="space-y-6">
        <div>
          <label class="block text-gray-700 font-medium mb-1">Họ và tên</label>
          <input
            type="text"
            v-model="form.hoten"
            placeholder="Nhập họ và tên"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1"
            >Số điện thoại</label
          >
          <input
            type="text"
            v-model="form.sdt"
            placeholder="Nhập số điện thoại"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Địa chỉ</label>
          <input
            type="text"
            v-model="form.diachi"
            placeholder="Nhập địa chỉ"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Ngày khám</label>
          <input
            type="date"
            v-model="form.ngaytao"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1"
            >Nhu cầu khám</label
          >
          <input
            type="text"
            v-model="form.nhucau"
            placeholder="Ví dụ: Khám tổng quát, Khám tim mạch..."
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <!-- Button -->
        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
        >
          Thêm lịch khám
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { addBooking } from "../../../api/bookApi";
import router from "../../../router";

const loading = ref(true);

const form = ref({
  hoten: "",
  sdt: "",
  diachi: "",
  ngaytao: "",
  nhucau: "",
});

const submitBooking = async () => {
  try {
    await addBooking(form.value);
    alert("Thêm lịch khám thành công!");
    form.value = {
      hoten: "",
      sdt: "",
      diachi: "",
      ngaytao: "",
      nhucau: "",
    };
    router.push("/admin/lichkham");
  } catch (error) {
    console.error("Lỗi thêm lịch khám: ", error);
  } finally {
    loading.value = false;
  }
};
</script>
