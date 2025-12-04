<template>
  <div class="max-w-7xl mx-auto p-6">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-8">
        <!-- Tiêu đề -->
        <div class="mb-10">
          <h1 class="text-3xl font-bold text-gray-800">Đội Ngũ Bác Sĩ</h1>
          <p class="text-lg text-gray-600">
            Bệnh viện Đa khoa Phương Đông quy tụ đội ngũ chuyên gia, giáo sư,
            bác sĩ đầu ngành, có nhiều năm kinh nghiệm công tác tại các bệnh
            viện tuyến đầu và tu nghiệp tại các trung tâm chăm sóc sức khỏe lớn
            trong và ngoài nước.
          </p>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-gray-500 text-center">
          Đang tải dữ liệu...
        </div>

        <!-- Danh sách bác sĩ -->
        <div v-else class="space-y-8">
          <div
            v-for="dt in doctors"
            :key="dt.id"
            class="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col md:flex-row"
          >
            <!-- Avatar -->
            <div class="md:w-1/3 flex justify-center items-center bg-gray-50">
              <img
                v-if="dt.avatar"
                :src="`/assets/${dt.avatar}`"
                alt="avatar"
                class="w-full h-80 object-contain p-6"
              />
            </div>

            <!-- Thông tin -->
            <div class="p-6 md:w-2/3 flex flex-col justify-between">
              <div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">
                  {{ dt.ho_ten }}
                </h2>
                <p class="text-blue-600 font-medium mb-3">
                  {{ dt.chucvu || "Bác sĩ chuyên khoa" }}
                </p>
                <p class="text-gray-700 leading-relaxed line-clamp-4">
                  {{ dt.mota }}
                </p>
              </div>
              <div class="mt-4">
                <router-link
                  :to="`/bacsi/${dt.id}`"
                  class="inline-block text-blue-600 font-semibold hover:text-blue-800 transition"
                >
                  Xem chi tiết →
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <aside class="lg:col-span-1">
        <DoctorDepartment />
      </aside>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getDoctor } from "../../api/doctorApi";
import DoctorDepartment from "../menu/DoctorDepartment.vue";
const loading = ref(true);
const doctors = ref([]);

onMounted(async () => {
  try {
    doctors.value = await getDoctor();
    console.log("Doctor: ", doctors.value);
  } catch (err) {
    console.log("Lỗi không tìm thấy bác sĩ: ", err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.line-clamp-4 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
