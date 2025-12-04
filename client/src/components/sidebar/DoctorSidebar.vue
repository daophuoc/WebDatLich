<template>
  <div class="bg-white rounded-2xl shadow-md p-6">
    <div v-if="department">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">
        Danh sách bác sĩ chuyên khoa {{ department.tenkhoa }}
      </h2>
    </div>

    <div v-if="doctor.length === 0" class="text-gray-500 text-center">
      Không có bác sĩ nào trong chuyên khoa này.
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="value in doctor"
        :key="value.id"
        class="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:shadow-md hover:border-blue-400 transition cursor-pointer"
      >
        <!-- Avatar -->
        <img
          :src="`/assets/${value.avatar}`"
          alt="avatar"
          class="w-30 h-30 object-cover rounded-full border border-gray-300"
        />

        <!-- Info -->
        <div class="flex-1">
          <p class="text-lg font-semibold text-gray-800">
            {{ value.ho_ten }}
          </p>
          <p class="text-sm text-blue-600">
            {{ department.tenkhoa || "Bác sĩ chuyên khoa" }}
          </p>
        </div>

        <!-- Link -->
        <router-link
          :to="`/bacsi/${value.id}`"
          class="text-sm font-medium text-blue-600 hover:text-blue-800 transition"
        >
          Xem →
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getDoctorDepartment } from "../../api/doctorApi";
import { getDepartmentId } from "../../api/departmentApi";
const route = useRoute();
const department = ref([]);
const doctor = ref([]);

onMounted(async () => {
  try {
    const departmentId = route.params.departmentId;
    console.log("ID chuyên khoa:", departmentId);
    if (departmentId) {
      doctor.value = await getDoctorDepartment(departmentId);
      console.log("Danh sách bác sĩ:", doctor.value);
    }
    department.value = await getDepartmentId(departmentId);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu: ", error);
  }
});
</script>
