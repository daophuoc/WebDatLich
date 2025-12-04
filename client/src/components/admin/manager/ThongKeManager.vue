<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-6 text-gray-800">Bảng Báo Cáo Thống Kê</h2>

    <div class="flex flex-wap gap-4 mb-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Ngày</label>
        <input
          type="date"
          v-model="filterDate"
          class="border p-2 rounded w-48"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Tháng</label
        >
        <input
          type="month"
          v-model="filterMonth"
          class="border p-2 rounded w-48"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Năm</label>
        <input
          type="number"
          placeholder="2025"
          v-model="filterYear"
          class="border p-2 rounded w-48"
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Role</label>
        <select v-model="filterRole" class="border p-2 rounded w-48">
          <option value="">-- Tất cả --</option>
          <option value="staff">Nhân viên</option>
          <option value="patient">Khách hàng</option>
          <option value="doctor">Bác sĩ</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Địa chỉ</label>
        <input
          type="text"
          v-model="filterAddress"
          placeholder="Hà Nội"
          class="border p-2 rounded w-48"
        />
      </div>
    </div>
    <div class="overflow-x-auto">
      <table
        class="min-w-full bg-white border border-gray-200 rounded-lg shadow"
      >
        <thead class="bg-green-600 text-white">
          <tr>
            <th class="py-3 px-4 text-left font-semibold">Số tài khoản</th>
            <th class="py-3 px-4 text-left font-semibold">Số ca khám</th>
            <th class="py-3 px-4 text-left font-semibold">Tổng</th>
          </tr>
        </thead>

        <tbody class="divide-y divide-gray-200">
          <tr class="hover:bg-gray-50">
            <td class="py-3 px-4 text-gray-800">{{ filterUser.length }}</td>
            <td class="py-3 px-4 text-gray-800">
              {{ filterAppointments.length }}
            </td>
            <td class="py-3 px-4 font-semibold text-blue-600">
              {{ filterUser.length + filterAppointments.length }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { getAllUser } from "../../../api/userApi";
import { getBookings } from "../../../api/bookApi";
import { FlagFilled } from "@ant-design/icons-vue";

const loading = ref(false);
const book = ref([]);
const users = ref([]);
const filterDate = ref("");
const filterMonth = ref("");
const filterYear = ref("");
const filterRole = ref("");
const filterAddress = ref("");

const fetchBookings = async () => {
  try {
    loading.value = true;
    book.value = await getBookings();
  } finally {
    loading.value = false;
  }
};

const fetchUsers = async () => {
  try {
    loading.value = true;
    users.value = await getAllUser();
  } finally {
    loading.value = false;
  }
};

const totalApoitments = computed(() => book.value.length);
const totalUser = computed(() => users.value.length - 1);

const filterAppointments = computed(() => {
  return book.value.filter((item) => {
    const d = new Date(item.date || item.ngaytao);

    if (filterDate.value) {
      const selected = new Date(filterDate.value);
      if (
        d.getFullYear() !== selected.getFullYear() ||
        d.getMonth() !== selected.getMonth() ||
        d.getDate() !== selected.getDate()
      ) {
        return false;
      }
    }

    if (filterMonth.value) {
      const [year, month] = filterMonth.value.split("-");
      const monthNumber = Number(month) - 1;
      if (d.getFullYear() !== Number(year) || d.getMonth() !== monthNumber) {
        return false;
      }
    }

    if (filterYear.value) {
      if (d.getFullYear() !== Number(filterYear.value)) {
        return false;
      }
    }
    return true;
  });
});

const filterUser = computed(() => {
  return users.value.filter((u) => {
    if (filterRole.value) {
      if (u.role !== filterRole.value) return false;
    }
    if (filterAddress.value) {
      if (!u.diachi.toLowerCase().includes(filterAddress.value.toLowerCase())) {
        return false;
      }
    }
    return true;
  });
});

onMounted(() => {
  fetchBookings();
  fetchUsers();
});
</script>
