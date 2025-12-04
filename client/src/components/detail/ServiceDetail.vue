<template>
  <div class="max-w-6xl mx-auto px-6 py-10">
    <!-- Loading -->
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div
        class="animate-spin rounded-full h-10 w-10 border-4 border-blue-400 border-t-transparent"
      ></div>
    </div>

    <!-- Nội dung -->
    <div v-else-if="dichvu" class="space-y-10">
      <!-- Tiêu đề -->
      <div class="text-left space-y-2">
        <h1
          class="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text cursor-pointer"
        >
          {{ dichvu.ten_dichvu }}
        </h1>
        <p class="text-gray-500 text-xl">Khám phá dịch vụ y tế</p>
      </div>

      <!-- Select -->
      <div class="">
        <select
          v-model="selectedSection"
          @change="scrollToSection"
          class="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option disabled value="">-- Chọn nội dung --</option>
          <option value="section1">{{ dichvu.tieude1 }}</option>
          <option value="section2">{{ dichvu.tieude2 }}</option>
        </select>
      </div>
      <hr class="my-5 border-t-2 border-gray-200" />
      <!-- Nội dung (side by side) -->
      <div class="grid grid-cols-1 gap-10">
        <!-- Nội dung 1 -->
        <div id="section1" class="bg-white rounded-2xl p-6">
          <h2 class="text-2xl md:text-3xl font-bold text-blue-600 mb-6">
            {{ dichvu.tieude1 }}
          </h2>
          <img
            v-if="dichvu.image1"
            :src="`/dichvu/${dichvu.image1}`"
            alt="image1"
            class="w-full h-72 object-cover rounded-xl"
          />
          <p class="text-gray-700 leading-relaxed whitespace-pre-line">
            {{ dichvu.mota1 }}
          </p>
        </div>

        <!-- Nội dung 2 -->
        <div id="section2" class="bg-white rounded-2xl p-6">
          <h2 class="text-2xl md:text-3xl font-bold text-blue-600 mb-6">
            {{ dichvu.tieude2 }}
          </h2>
          <img
            v-if="dichvu.image2"
            :src="`/dichvu/${dichvu.image2}`"
            alt="image2"
            class="w-full h-auto object-cover rounded-xl"
          />
          <p class="text-gray-700 leading-relaxed whitespace-pre-line">
            {{ dichvu.mota2 }}
          </p>
        </div>
      </div>

      <!-- Nút quay lại -->
      <div class="text-center">
        <router-link
          :to="`/`"
          class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-medium px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-600 transition"
        >
          <span>← Quay lại danh sách</span>
        </router-link>
      </div>
    </div>

    <!-- Không có dữ liệu -->
    <div v-else class="text-center text-gray-500">
      Không tìm thấy dữ liệu...
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { getServiceId } from "../../api/serviceApi";
const route = useRoute();
const loading = ref(true);
const dichvu = ref(null);
const selectedSection = ref("");

const fetchServie = async () => {
  try {
    if (route.params.id) {
      dichvu.value = await getServiceId(route.params.id);
    }
  } catch (err) {
    console.error("Lỗi dữ liệu CK: ", err);
  } finally {
    loading.value = false;
  }
};
onMounted(() => {
  fetchServie(route.params.id);
});
watch(
  () => route.params.id,
  (newId) => fetchServie(newId)
);

// Scroll đến nội dung khi chọn trong select
const scrollToSection = () => {
  if (selectedSection.value) {
    const section = document.getElementById(selectedSection.value);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
};
</script>
