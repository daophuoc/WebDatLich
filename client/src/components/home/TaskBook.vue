<template>
  <div class="flex items-start p-6">
    <!-- Cột trái: Form đặt lịch -->
    <div class="bg-white shadow-lg rounded-xl w-2/3 p-6 space-y-6">
      <h1 class="text-2xl font-bold text-center text-blue-600">
        ĐẶT LỊCH KHÁM CHỮA BỆNH
      </h1>

      <form action="" class="space-y-4" @submit.prevent="addBooking">
        <input
          type="text"
          name="name"
          placeholder="Họ và tên (*)"
          required
          v-model="formData.hoTen"
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          name="phone"
          placeholder="Số điện thoại (*)"
          required
          v-model="formData.Sdt"
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          name="address"
          placeholder="Địa chỉ (*)"
          v-model="formData.diaChi"
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="date"
          name="date"
          required
          v-model="formData.ngayTao"
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          name="nhucau"
          placeholder="Nhu cầu khám bệnh (không bắt buộc)"
          v-model="formData.nhuCau"
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          class="w-full bg-blue-400 hover:bg-blue-600 rounded-xl text-white text-xl font-bold py-4 transition duration-150"
        >
          ĐẶT LỊCH KHÁM
        </button>
      </form>
    </div>

    <!-- Cột phải: Các lựa chọn khác -->
    <div class="w-1/3 pl-6 space-y-4">
      <div
        class="bg-white shadow-md p-4 rounded-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:scale-105"
      >
        <h2 class="font-semibold text-lg">Trách Nhiệm - Uy Tín</h2>
        <p>Uy tín số 1 tại Việt Nam</p>
      </div>

      <router-link :to="`/baiviet/${post}`"> </router-link>
      <div
        class="bg-white shadow-md p-4 rounded-lg hover:-translate-y-1 hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
      >
        <h2 class="font-semibold text-lg">Chất lượng Y - Bác sĩ Cao</h2>
        <p>Chất lượng Y - Bác sĩ được đào tạo chuyên nghiệp, tay nghề cao</p>
      </div>
      <div
        class="bg-white shadow-md p-4 rounded-lg hover:-translate-y-1 hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
      >
        <h2 class="font-semibold text-lg">Cơ sở vật chất hiện đại</h2>
        <p>Cơ sở vật chất luôn được đổi mới hiện đại nhất</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";
const loading = ref(Boolean);
const lichKham = ref([]);
const formData = ref({
  hoTen: "",
  Sdt: "",
  diaChi: "",
  ngayTao: "",
  nhuCau: "",
});
async function getBooking() {
  try {
    const res = await axios.get("http://localhost:8080/lichkham");
    lichKham.value = res.data;
    console.log("Danh sách đặt lịch: ", lichKham.value);
  } catch (error) {
    console.error("Lỗi kết nối: ", error);
  }
}

//add
async function addBooking() {
  try {
    loading.value = true;
    const res = axios.post("http://localhost:8080/lichkham", formData.value);
    alert("Đặt lịch thành công");
    console.log("Booking ms: ", (await res).data);
    getBooking();
  } catch (error) {
    console.error("Lỗi khi đặt lịch", error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  getBooking();
});
</script>
