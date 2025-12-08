<template>
  <div class="min-h-screen bg-gray-100 py-10">
    <div class="max-w-7xl mx-auto flex gap-8 px-6">
      <div class="flex-1">
        <h1 class="text-4xl font-bold text-center text-blue-700 mb-8">
          Đặt lịch khám
        </h1>

        <div class="bg-white p-8 rounded-xl shadow-lg">
          <form @submit.prevent="submitBooking" class="space-y-5">
            <div>
              <label class="block text-gray-600 font-medium mb-1"
                >Họ và tên</label
              >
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
              <label class="block text-gray-600 font-medium mb-1"
                >Địa chỉ</label
              >
              <input
                type="text"
                v-model="form.diachi"
                placeholder="Nhập địa chỉ"
                class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-gray-600 font-medium mb-1"
                >Ngày khám</label
              >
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

            <div>
              <label class="block text-gray-600 font-medium mb-1"
                >Chọn bác sĩ</label
              >
              <select
                v-model="form.bacsi_id"
                class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="" disabled>Chọn bác sĩ</option>
                <option
                  v-for="bacsi in doctors"
                  :key="bacsi.id"
                  :value="bacsi.id"
                >
                  {{ bacsi.hoten }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-gray-600 font-medium mb-1"
                >Chọn giờ khám</label
              >
              <select
                v-model="form.giokham"
                class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="" disabled>Chọn giờ khám</option>
                <option
                  v-for="(time, index) in availableTimes"
                  :key="index"
                  :value="time"
                >
                  {{ time }}
                </option>
              </select>
            </div>

            <button
              type="submit"
              class="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition duration-200"
            >
              {{ editMode ? "Lưu thay đổi" : "Đặt lịch khám" }}
            </button>
          </form>
        </div>
      </div>

      <div class="w-1/3 space-y-4 hidden lg:block mt-18">
        <div
          class="bg-white shadow-md p-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-105"
        >
          <h2 class="font-semibold text-lg">Trách Nhiệm - Uy Tín</h2>
          <p>Uy tín số 1 tại Việt Nam</p>
        </div>

        <div
          class="bg-white shadow-md p-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-105"
        >
          <h2 class="font-semibold text-lg">Chất lượng Y - Bác sĩ Cao</h2>
          <p>Bác sĩ tay nghề cao – được đào tạo bài bản</p>
        </div>

        <div
          class="bg-white shadow-md p-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-105"
        >
          <h2 class="font-semibold text-lg">Cơ sở vật chất hiện đại</h2>
          <p>Luôn cập nhật thiết bị theo tiêu chuẩn mới nhất</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";

import {
  getBookings,
  addBooking,
  updateBooking,
  getDoctors,
  getBusyHours,
} from "../../api/bookApi";

const booking = ref([]);
const loading = ref(true);
const editMode = ref(null);
const doctors = ref([]);
const timeSlots = ref([]);
const availableTimes = ref([]);

const form = ref({
  hoten: "",
  sdt: "",
  diachi: "",
  ngaytao: "",
  nhucau: "",
  bacsi_id: "",
  giokham: "",
});

watch(() => form.value.bacsi_id, loadAvailableTimes);
watch(() => form.value.ngaytao, loadAvailableTimes);
async function loadAvailableTimes() {
  if (!form.value.bacsi_id || !form.value.ngaytao) {
    availableTimes.value = timeSlots.value;
    return;
  }
  const busy = await getBusyHours(form.value.bacsi_id, form.value.ngaytao);
  availableTimes.value = timeSlots.value.filter((t) => !busy.includes(t));
}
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

const fetchDoctors = async () => {
  try {
    doctors.value = await getDoctors();
    console.log("Dữ liệu bác sĩ: ", doctors.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu bác sĩ: ", error);
  } finally {
    loading.value = false;
  }
};

const submitBooking = async () => {
  try {
    const busy = await getBusyHours(form.value.bacsi_id, form.value.ngaytao);
    if (busy.includes(form.value.giokham)) {
      alert("Bác sĩ đã có lịch khám ở giờ này! Vui lòng chọn giờ khác.");
      return;
    }
    if (editMode.value) {
      await updateBooking(editMode.value, form.value);
      alert("Cập nhật lịch khám thành công!");
    } else {
      await addBooking(form.value);
      alert("Cảm ơn bạn đã đặt lịch khám tại bệnh viện. Hãy đến đúng giờ nh");
    }
    await fetchBookings();

    form.value = {
      hoten: "",
      sdt: "",
      diachi: "",
      ngaytao: "",
      nhucau: "",
      bacsi_id: "",
      giokham: "",
    };
    editMode.value = null;
  } catch (error) {
    console.error("Lỗi thêm lịch khám: ", error);
  }
};

const createTimeSlots = () => {
  const times = [];
  let hour = 8;
  let minute = 0;
  while (hour < 17 || (hour === 17 && minute === 0)) {
    const hh = String(hour).padStart(2, "0");
    const mm = String(minute).padStart(2, "0");
    times.push(`${hh}:${mm}`);

    minute += 30;
    if (minute === 60) {
      minute = 0;
      hour++;
    }
  }
  timeSlots.value = times;
};
onMounted(() => {
  fetchBookings();
  fetchDoctors();
  createTimeSlots();
});
</script>
