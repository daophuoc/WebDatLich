<template>
  <div class="max-w-7xl mx-auto px-6 py-10">
    <!-- Loading -->
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div
        class="animate-spin rounded-full h-10 w-10 border-4 border-blue-400 border-t-transparent"
      ></div>
    </div>

    <!-- Nội dung -->
    <div v-else-if="chuyenkhoa" class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <!-- Cột trái: Nội dung chuyên khoa -->
      <div class="lg:col-span-2 space-y-10">
        <!-- Tiêu đề -->
        <div class="text-left max-w-3xl mx-auto">
          <h1
            class="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text"
          >
            {{ chuyenkhoa.tenkhoa }}
          </h1>
          <p class="text-gray-500 mt-2 text-lg">
            Khám phá chi tiết chuyên khoa
          </p>

          <!-- Select -->
          <div class="mt-3">
            <select
              v-model="selectedSection"
              @change="scrollToSection"
              class="px-5 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option disabled value="">Nội dung chính</option>
              <option value="section1">{{ chuyenkhoa.title1 }}</option>
              <option value="section2">{{ chuyenkhoa.title2 }}</option>
            </select>
          </div>
        </div>
        <hr class="my-10 border-t-2 border-gray-200" />
        <!-- Nội dung 1 -->
        <div id="section1" class="bg-white rounded-2xl p-6 md:p-5">
          <h2 class="text-2xl md:text-3xl font-bold mb-4 text-blue-600">
            {{ chuyenkhoa.title1 }}
          </h2>
          <img
            v-if="chuyenkhoa.image1"
            :src="`/chuyenkhoa/${chuyenkhoa.image1}`"
            alt="image1"
            class="w-full h-auto object-cover rounded-xl shadow-md mb-6 hover:scale-[1.02] transition-transform"
          />
          <p class="text-gray-700 leading-relaxed whitespace-pre-line">
            {{ chuyenkhoa.mota1 }}
          </p>
        </div>

        <!-- Nội dung 2 -->
        <div id="section2" class="bg-white rounded-2xl p-6 md:p-5 mt-8">
          <h2 class="text-2xl md:text-3xl font-bold mb-4 text-blue-600">
            {{ chuyenkhoa.title2 }}
          </h2>
          <img
            v-if="chuyenkhoa.image2"
            :src="`/chuyenkhoa/${chuyenkhoa.image2}`"
            alt="image2"
            class="w-full h-auto object-cover rounded-xl shadow-md mb-6 hover:scale-[1.02] transition-transform"
          />
          <p class="text-gray-700 leading-relaxed whitespace-pre-line">
            {{ chuyenkhoa.mota2 }}
          </p>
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

      <!-- Cột phải: ServiceDepartment -->
      <div>
        <ServiceDepartment />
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
import { getDepartmentId } from "../../api/departmentApi";
import ServiceDepartment from "../menu/ServiceDepartment.vue";
const selectedSection = ref("");
const route = useRoute();
const loading = ref(true);
const chuyenkhoa = ref(null);

const fetchDepartment = async () => {
  try {
    if (route.params.id) {
      chuyenkhoa.value = await getDepartmentId(route.params.id);
    }
  } catch (err) {
    console.error("Lỗi dữ liệu CK: ", err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchDepartment(route.params.id);
});

watch(
  () => route.params.id,
  (newId) => fetchDepartment(newId)
);
const scrollToSection = () => {
  if (selectedSection.value) {
    const section = document.getElementById(selectedSection.value);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
};
</script>
