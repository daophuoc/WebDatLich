<template>
  <div class="bg-white rounded-2xl shadow-sm p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Dịch vụ y tế</h2>

    <div class="space-y-4">
      <div v-for="value in serviceId" :key="value.id" class="group">
        <router-link
          :to="`/baiviet/${value.id}`"
          class="flex items-center gap-2 text-gray-700 font-medium px-4 py-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition"
        >
          <DoubleRightOutlined
            class="text-base text-gray-500 group-hover:text-blue-600 transition"
          />
          <span>{{ value.ten_dichvu }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { DoubleRightOutlined } from "@ant-design/icons-vue";
import { getService } from "../../api/serviceApi";
const serviceId = ref([]);

const fetchSevice = async () => {
  try {
    serviceId.value = await getService();
  } catch (error) {
    console.error("Lỗi lấy dữ liệu: ", error);
  }
};
onMounted(() => {
  fetchSevice();
});
</script>
