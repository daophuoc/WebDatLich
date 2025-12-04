<template>
  <div class="max-w-4xl mx-auto p-4">
    <h1 class="text-2xl font-bold mb-6 text-center">Danh sách tuyển dụng</h1>

    <div class="grid md:grid-cols-2 gap-6">
      <div
        v-for="recruiment in recruiments"
        :key="recruiment.id"
        class="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
      >
        <img
          v-if="recruiment.image1"
          :src="`/tuyendung/${recruiment.image1}`"
          alt="Hình tuyển dụng"
          class="w-full h-48 object-cover"
        />
        <div class="p-4">
          <h2 class="text-lg font-bold mb-2">{{ recruiment.title1 }}</h2>
          <p class="text-gray-600 line-clamp-3 mb-4">{{ recruiment.mota1 }}</p>
          <router-link
            :to="`/tuyendung/department/${recruiment.chuyenkhoa_id}`"
            class="inline-block text-blue-600 hover:text-blue-800 font-semibold"
          >
            Xem chi tiết &rarr;
          </router-link>
        </div>
      </div>
    </div>

    <div v-if="loading" class="text-center text-gray-500 mt-6">
      Đang tải dữ liệu...
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getRecruiment } from "../../api/recruimentApi";

const loading = ref(true);
const recruiments = ref([]);

const fetchRecuiment = async () => {
  try {
    recruiments.value = await getRecruiment();
    console.log("Dữ liệu tuyển dụng", recruiments.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu tuyển dụng: ", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchRecuiment();
});
</script>
