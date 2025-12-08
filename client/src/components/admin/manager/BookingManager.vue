<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-green-700 mb-6 flex items-center gap-2">
      📋 Danh sách khám bệnh
    </h1>

    <div class="overflow-x-auto shadow-xl rounded-2xl bg-white">
      <table class="min-w-full border-collapse text-sm">
        <thead>
          <tr class="bg-green-600 text-white text-sm">
            <th class="px-6 py-4 text-left font-semibold">STT</th>
            <th class="px-6 py-4 text-left font-semibold">Bác sĩ phụ trách</th>
            <th class="px-6 py-4 text-left font-semibold">Họ Tên</th>
            <th class="px-6 py-4 text-left font-semibold">Ngày khám</th>
            <th class="px-6 py-4 text-left font-semibold">Số điện thoại</th>
            <th class="px-6 py-4 text-left font-semibold">Địa chỉ</th>
            <th class="px-6 py-4 text-left font-semibold">Nhu cầu khám</th>
            <th class="px-6 py-4 text-left font-semibold">Giờ khám</th>
            <th class="px-6 py-4 text-left font-semibold">Trạng thái</th>
            <th class="px-6 py-4 text-center font-semibold">Thao tác</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(book, index) in bookingList"
            :key="book.id"
            class="border-b hover:bg-gray-100 transition-colors"
          >
            <td class="px-6 py-4">{{ index + 1 }}</td>
            <td class="px-6 py-4 text-gray-700">{{ book.bacsi_id }}</td>

            <td class="px-6 py-4 font-medium text-gray-800">
              {{ book.hoten }}
            </td>

            <td class="px-6 py-4 text-gray-700">
              {{ new Date(book.ngaytao).toLocaleString() }}
            </td>

            <td class="px-6 py-4 text-gray-700">{{ book.sdt }}</td>

            <td class="px-6 py-4 text-gray-700">{{ book.diachi }}</td>

            <td class="px-6 py-4 text-gray-700">{{ book.nhucau }}</td>
            <td class="px-6 py-4 text-gray-700">{{ book.giokham }}</td>

            <td class="px-6 py-4">
              <span
                class="px-3 py-1 rounded-full text-white shadow-sm whitespace-nowrap inline-block"
                :class="{
                  'bg-yellow-500': book.trangthai === 'Chờ Duyệt',
                  'bg-green-600': book.trangthai === 'Đã Duyệt',
                  'bg-red-500': book.trangthai === 'Đã Hủy',
                }"
              >
                {{ book.trangthai }}
              </span>
            </td>

            <td
              class="px-6 py-4 text-center flex items-center justify-center gap-4"
            >
              <router-link
                :to="`/admin/lichkham/them`"
                class="text-blue-600 hover:text-blue-800"
                title="Thêm mới"
              >
                <UserAddOutlined class="text-lg" />
              </router-link>

              <router-link
                v-if="role === 'admin'"
                :to="`/admin/lichkham/sua/${book.id}`"
                class="text-blue-600 hover:text-blue-800"
                title="Chỉnh sửa"
              >
                <EditOutlined class="text-lg" />
              </router-link>

              <button
                v-if="role === 'admin'"
                class="text-red-600 hover:text-red-700"
                title="Xóa"
                @click="handleDeleteBooking(book.id)"
              >
                <DeleteOutlined class="text-lg" />
              </button>

              <button
                v-if="role === 'staff' || role === 'admin'"
                class="text-green-600 hover:text-green-800"
                title="Duyệt lịch"
                @click="changeStatus(book.id, 'Đã Duyệt')"
              >
                <CheckOutlined class="text-lg" />
              </button>

              <button
                v-if="role === 'admin'"
                class="text-red-600 hover:text-red-800"
                title="Hủy lịch"
                @click="changeStatus(book.id, 'Đã Hủy')"
              >
                <CloseOutlined class="text-lg" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="loading" class="py-6 text-gray-500 text-center italic">
        Đang tải dữ liệu...
      </div>

      <div
        v-if="!loading && bookingList.length === 0"
        class="py-6 text-gray-500 text-center italic"
      >
        Không có dữ liệu đặt lịch khám nào.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import {
  EditOutlined,
  DeleteOutlined,
  UserAddOutlined,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons-vue";
import {
  getBookings,
  deleteBooking,
  updateBookingStatus,
} from "../../../api/bookApi";

const bookingList = ref([]);
const loading = ref(false);
const role = localStorage.getItem("role");
const fetchBookings = async () => {
  try {
    loading.value = true;
    bookingList.value = await getBookings();
    console.log("Danh sách đặt lịch khám: ", bookingList.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu đặt lịch khám: ", error);
  } finally {
    loading.value = false;
  }
};

const handleDeleteBooking = async (bookId) => {
  try {
    if (
      !window.confirm(
        `Bạn có chắc chắn muốn xóa đặt lịch khám với id = ${bookId} không ?`
      )
    ) {
      return;
    }
    const res = await deleteBooking(bookId);
    await fetchBookings();
    alert("Xóa đặt lịch khám thành công!");
  } catch (error) {
    console.error("Lỗi xóa đặt lịch khám: ", error);
  }
};

const changeStatus = async (id, status) => {
  try {
    if (!confirm(`Bạn muốn đổi trạng thái đặt lịch sang ${status}`)) {
      return;
    }
    await updateBookingStatus(id, status);
    await fetchBookings();
    alert("Cập nhập trạng thái thành công");
  } catch (error) {
    console.error("Lỗi cập nhập trạng thái: ", error);
    alert("Cập nhập trạng thái thất bại!");
  }
};

onMounted(fetchBookings);
</script>
