<template>
  <div class="max-w-6xl mx-auto p-6">
    <div v-if="loading" class="text-center text-gray-500 text-lg">
      Đang tải chi tiết tuyển dụng...
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Cột trái: Chi tiết bài viết (2/3) -->
      <div class="lg:col-span-2 bg-white shadow-md rounded-lg p-6">
        <div v-for="value in recruimentDepart" :key="value.id">
          <h1 class="font-bold text-3xl mb-3">{{ value.title1 }}</h1>
          <p class="mt-2 text-gray-600 mb-5">{{ value.mota1 }}</p>

          <h2 v-if="value.title2" class="font-bold text-xl text-blue-500 mb-2">
            {{ value.title2 }}
          </h2>

          <img
            v-if="value.image1"
            :src="`/tuyendung/${value.image1}`"
            alt="Hình tuyển dụng"
            class="w-full h-64 object-cover rounded-lg mb-6"
          />
        </div>

        <!-- Bảng thông tin tuyển dụng -->
        <div class="overflow-x-auto mt-6">
          <table class="min-w-full border border-gray-200 text-left">
            <thead class="bg-gray-100">
              <tr>
                <th class="px-4 py-2 font-semibold">STT</th>
                <th class="px-4 py-2 font-semibold">Khoa/Trung tâm</th>
                <th class="px-4 py-2 font-semibold">Vị trí tuyển dụng</th>
                <th class="px-4 py-2 font-semibold">Số lượng</th>
                <th class="px-4 py-2 font-semibold">Hình thức làm việc</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(value, index) in recruimentDepart"
                :key="value.id"
                class="odd:bg-white even:bg-gray-50"
              >
                <td class="px-4 py-2">{{ index + 1 }}</td>
                <td class="px-4 py-2">
                  {{ department.tenkhoa || "Chưa kết nối được" }}
                </td>
                <td class="px-4 py-2">{{ value.vitri }}</td>
                <td class="px-4 py-2">{{ value.soluong }}</td>
                <td class="px-4 py-2">{{ value.hinhthuc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-for="value in recruimentDepart">
          <div>
            <h2 class="font-bold text-xl text-blue-500 mb-2">
              {{ value.title3 }}
            </h2>
            <article
              class="prose prose-xl max-w-none text-gray-700 leading-relaxed whitespace-pre-line"
            >
              {{ value.mota3 }}
            </article>
          </div>
          <div class="mt-1">
            <h2>
              {{ value.title4 }}
            </h2>
            <article
              class="prose prose-xl max-w-none text-gray-700 leading-relaxed whitespace-pre-line"
            >
              {{ value.mota4 }}
            </article>
          </div>
          <div class="mt-4">
            <h2>
              {{ value.title5 }}
            </h2>
            <article
              class="prose prose-xl max-w-none text-gray-700 leading-relaxed whitespace-pre-line"
            >
              {{ value.mota5 }}
            </article>
          </div>
        </div>

        <div class="mt-4">
          <router-link
            to="/tuyendung"
            class="text-blue-600 hover:text-blue-800 font-semibold"
          >
            ← Quay lại danh sách tuyển dụng
          </router-link>
        </div>
      </div>

      <!-- Cột phải: Danh sách bài viết mới (1/3) -->
      <div class="lg:col-span-1 space-y-4">
        <h2 class="text-xl font-bold mb-3">Bài viết mới</h2>

        <div
          v-for="recruiment in recruimentDepart"
          :key="recruiment.id"
          class="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
        >
          <img
            v-if="recruiment.image1"
            :src="`/tuyendung/${recruiment.image1}`"
            alt="Hình tuyển dụng"
            class="w-full h-36 object-cover"
          />

          <h3 class="text-lg font-bold mb-2">{{ recruiment.title1 }}</h3>
          <p class="text-gray-600 line-clamp-3 mb-3">
            {{ recruiment.mota1 }}
          </p>
          <router-link
            :to="`/tuyendung/department/${recruiment.chuyenkhoa_id}`"
            class="inline-block text-blue-600 hover:text-blue-800 font-semibold"
          >
            Xem chi tiết &rarr;
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getRecruimentDepart } from "../../api/recruimentApi";
import { getDepartmentId } from "../../api/departmentApi";

const loading = ref(true);
const recruimentDepart = ref([]);
const department = ref({});
const route = useRoute();

const fetchRecuimentDepart = async () => {
  try {
    const departmentId = route.params.departmentId;
    recruimentDepart.value = await getRecruimentDepart(departmentId);
    department.value = await getDepartmentId(departmentId);
    console.log("Dữ liệu tuyển dụng id: ", recruimentDepart.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu tuyển dụng id: ", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchRecuimentDepart();
});
</script>
