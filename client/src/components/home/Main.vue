<template>
  <div class="relative mx-auto overflow-hidden rounded-lg">
    <div class="w-full h-[500px] overflow-hidden">
      <img
        :src="bannerImage[currentIndex].image"
        alt="banner"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Nút trái -->
    <button
      @click="prevSlide"
      class="absolute top-1/2 left-4 transform -translate-y-1/2 bg-opacity-70 hover:bg-opacity-100 p-2 rounded-full shadow"
    >
      <LeftOutlined />
    </button>

    <!-- Nút phải -->
    <button
      @click="nextSlide"
      class="absolute top-1/2 right-4 transform -translate-y-1/2 bg-opacity-70 hover:bg-opacity-100 p-2 rounded-full shadow"
    >
      <RightOutlined />
    </button>
  </div>
  <TaskBook></TaskBook>
  <Banner />
</template>
<script setup>
import { ref, onMounted } from "vue";
import { RightOutlined, LeftOutlined } from "@ant-design/icons-vue";
import TaskBook from "./TaskBook.vue";
import Banner from "./Banner.vue";
const currentIndex = ref(0);
const bannerImage = ref([
  {
    title: "Đội Ngũ Y Bác Sĩ Chuyên Nghiệp",
    image: "./assets/banner.jpg",
  },
  {
    title: "Cơ Sở Vật Chất Hiện Đại",
    image: "./assets/banner1.jpg",
  },
]);

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % bannerImage.value.length;
};

const prevSlide = () => {
  currentIndex.value =
    (currentIndex.value - 1 + bannerImage.value.length) %
    bannerImage.value.length;
};

onMounted(() => {
  setInterval(() => {
    nextSlide();
  }, 5000);
});
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>
