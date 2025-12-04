<template>
  <div class="max-w-6xl mx-auto p-6">
    <div v-if="doctors" class="bg-white shadow-lg rounded-xl overflow-hidden">
      <!-- Header -->
      <div class="flex flex-col md:flex-row">
        <!-- Avatar -->
        <div class="md:w-1/3 bg-gray-50 flex justify-center p-6">
          <img
            v-if="doctors.avatar"
            :src="`/assets/${doctors.avatar}`"
            alt="doctor"
            class="w-64 h-80 object-contain rounded-lg shadow-md"
          />
        </div>

        <!-- Thông tin -->
        <div class="md:w-2/3 p-6 flex flex-col justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-800 mb-2">
              {{ doctors.ho_ten }}
            </h1>

            <p class="text-gray-700 leading-relaxed whitespace-pre-line">
              {{ doctors.mota }}
            </p>
          </div>
          <div class="mt-6">
            <router-link
              :to="`/bacsi`"
              class="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              ← Quay lại danh sách
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-gray-500">Đang tải...</div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getDoctorId } from "../../api/doctorApi";
const route = useRoute();
const loading = ref(true);
const doctors = ref(null);

onMounted(async () => {
  try {
    if (route.params.id) {
      doctors.value = await getDoctorId(route.params.id);
    }
  } catch (err) {
    console.error("Lỗi không tìm thấy bác sĩ: ", err);
  } finally {
    loading.value = false;
  }
});
</script>
