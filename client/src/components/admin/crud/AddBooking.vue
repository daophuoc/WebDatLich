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
        <div>
          <label class="block text-gray-600 font-medium mb-1">
            Chọn bác sĩ
          </label>
          <select v-model="form.bacsi_id">
            <option value="" disabled>Chọn bác sĩ</option>
            <option v-for="bacsi in doctors" :key="bacsi.id" :value="bacsi.id">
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
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
import { onMounted, ref, watch } from "vue";
import { addBooking, getBusyHours, getDoctors } from "../../../api/bookApi";
import router from "../../../router";

const timeSlots = ref([]);
const availableTimes = ref([]);
const loading = ref(true);
const doctors = ref([]);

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
const fetchBookings = async () => {
  try {
    doctors.value = await getDoctors();
    console.log("Dữ liệu bác sĩ: ", doctors.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu bác sĩ: ", error);
  }
};
const createTimeSlots = () => {
  const time = [];
  let hour = 8;
  let minute = 0;
  while (hour < 17 || (hour === 17 && minute === 0)) {
    const hh = String(hour).padStart(2, "0");
    const mm = String(minute).padStart(2, "0");
    time.push(`${hh}:${mm}`);

    minute += 30;
    if (minute === 60) {
      minute = 0;
      hour += 1;
    }
  }
  timeSlots.value = time;
};

onMounted(() => {
  createTimeSlots();
  fetchBookings();
});
</script>
