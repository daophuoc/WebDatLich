<template>
  <div class="max-w-5xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">
    <h2 class="text-3xl font-bold text-center text-blue-700 mb-6">
      Lịch khám của tôi
    </h2>

    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="bg-gray-200">
          <th class="p-3 border">Họ tên</th>
          <th class="p-3 border">Ngày khám</th>
          <th class="p-3 border">SĐT</th>
          <th class="p-3 border">Địa chỉ</th>
          <th class="p-3 border">Giờ khám</th>
          <th class="p-3 border">Nhu cầu</th>
          <th class="p-3 border">Trạng thái</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in bookings" :key="item.id" class="hover:bg-gray-100">
          <td class="p-3 border">{{ item.hoten }}</td>
          <td class="p-3 border">{{ item.ngaytao }}</td>
          <td class="p-3 border">{{ item.sdt }}</td>
          <td class="p-3 border">{{ item.diachi }}</td>
          <td class="p-3 border">{{ item.giokham }}</td>
          <td class="p-3 border">{{ item.nhucau }}</td>

          <td
            class="p-3 border font-semibold"
            :class="{
              'text-green-600': item.trangthai === 'Đã Duyệt',
              'text-red-600': item.trangthai === 'Đã Hủy',
              'text-yellow-600': item.trangthai === 'Chờ duyệt',
            }"
          >
            {{ item.trangthai }}
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="bookings.length === 0" class="text-center py-5 text-gray-500">
      Bạn chưa đặt lịch khám nào!
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getBookingByUser } from "../../api/bookApi";
import { useRoute } from "vue-router";
const route = useRoute();
const bookings = ref([]);
const fetchBookingByUser = async () => {
  try {
    const userId = route.params.id;
    bookings.value = await getBookingByUser(userId);
    console.log("Lịch khám của người dùng: ", bookings.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu lịch khám", error);
  }
};
onMounted(() => {
  fetchBookingByUser();
});
</script>
