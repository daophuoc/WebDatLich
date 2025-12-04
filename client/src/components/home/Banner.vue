<template>
  <div class="bg-gray-100 py-10 shadow-lg">
    <div class="max-w-7xl mx-auto px-4">
      <!-- Tiêu đề -->

      <h1
        class="text-3xl font-bold text-center text-gray-600 mb-6 underline decoration-gray-800"
      >
        DỊCH VỤ CỦA CHÚNG TÔI
      </h1>
      <p class="text-lg text-center text-gray-600 mb-10">
        Sở hữu không gian khám chữa bệnh văn minh, sang trọng, hiện đại, Bệnh
        Viện Phương Đông chú trọng đầu tư đồng bộ hệ thống trang thiết bị hiện
        đại hàng đầu thế giới, hỗ trợ hiệu quả cho việc chẩn đoán và điều trị.
      </p>

      <!-- Grid box -->
      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="(item, index) in boxImg"
          :key="index"
          class="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
        >
          <!-- Hình ảnh -->
          <img :src="item.img" alt="" class="w-full h-52 object-cover" />

          <!-- Nội dung -->
          <div
            :class="[
              'flex-1 p-4 flex flex-col justify-between',
              index === 0
                ? 'bg-green-700'
                : index === 1
                ? 'bg-cyan-800'
                : 'bg-teal-700',
            ]"
          >
            <div>
              <h2
                class="text-xl font-bold mb-2 text-gray-100 hover:text-orange-500"
              >
                {{ item.title }}
              </h2>
              <p class="text-sm text-gray-100">{{ item.text }}</p>
            </div>
            <div class="mt-4 flex justify-end">
              <button
                class="w-8 h-8 flex items-center justify-center rounded-full bg-white text-green-700 font-bold hover:bg-orange-500 transition-all duration-300"
              >
                <PlusOutlined />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!--Bác sĩ-->
  <div class="bg-gray-200 py-10 mt-1">
    <h1
      class="text-3xl text-left font-bold text-gray-600 pl-10 underline decoration-gray-800"
    >
      ĐỘI NGŨ CHUYÊN GIA
    </h1>
    <p class="text-lg text-gray-600 text-left pl-10 pt-5">
      Bệnh viện Đa khoa Phương Đông quy tụ đội ngũ chuyên gia, bác sĩ, dược sĩ
      và điều dưỡng được đào tạo bài bản đến chuyên sâu tại Việt Nam và nhiều
      nước có nền y học phát triển như Mỹ, Anh, Pháp... Luôn lấy người bệnh làm
      trung tâm, Phương Đông cam kết mang lại dịch vụ chăm sóc sức khỏe toàn
      diện và chất lượng cao cho khách hàng.
    </p>
    <div class="grid md:grid-cols-6 gap-6 mt-4">
      <div
        v-for="(dt, index) in doctors"
        :key="index"
        class="flex flex-col items-center text-center p-10 ml-45"
      >
        <!-- Avatar -->

        <router-link :to="`/bacsi/${dt.id}`"
          ><div
            class="w-50 h-50 bg-gray-300 mb-2 rounded-full overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
          >
            <img
              v-if="dt.avatar"
              :src="`/assets/${dt.avatar}`"
              alt="avatar"
              class="w-full h-full object-contain"
            />
          </div>
        </router-link>

        <!-- Thông tin -->
        <p class="text-sm text-gray-600 uppercase font-bold">{{ dt.ho_ten }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import { PlusOutlined } from "@ant-design/icons-vue";
const doctors = ref([]);
const loading = ref(true);
const boxImg = ref([
  {
    title: "Thai sản trọn gói Phương Đông",
    text: "Mang thai và sinh nở là một hành trình vô cùng kỳ diệu nhưng cũng lắm mệt mỏi, áp lực, thậm chí là nguy hiểm...",
    img: "/assets/sannhi.jpg",
  },
  {
    title: "Tầm soát Ung Thư: Phát hiện sớm, tăng khả năng điều trị bệnh!",
    text: "Trong bối cảnh tỉ lệ người mắc bệnh ung thư ngày càng gia tăng và có xu hướng trẻ hóa thì tầm soát sớm là rất cần thiết...",
    img: "/assets/cht.webp",
  },
  {
    title: "Các gói xét nghiệm",
    text: "Bệnh viện Đa khoa Phương Đông đã xây dựng sẵn các gói xét nghiệm cụ thể, chi tiết, khoa học, phù hợp với mọi nhu cầu...",
    img: "/assets/goi.jpg",
  },
]);

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:8080/bacsi");
    doctors.value = res.data;
    console.log("Doctor: ", doctors.value);
  } catch (err) {
    console.log("Lỗi không tìm thấy bác sĩ: ", err);
  } finally {
    loading.value = false;
  }
});
</script>
