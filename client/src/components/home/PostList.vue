<template>
  <!--Danh sách bài viết-->
  <div class="max-w-6xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Danh sách tin tức</h1>
    <!--loading-->
    <div v-if="loading" class="text-gray-500">Đang tải bài viết...</div>

    <!--ds bài viết-->
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="post in posts"
        :key="post.id"
        class="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition"
      >
        <img
          v-if="post.image"
          :src="`/assets/${post.image}`"
          alt="image"
          class="w-full h-40 object-cover"
        />
        <div class="p-4">
          <h2 class="text-lg font-semibold mb-2">{{ post.tieude }}</h2>
          <p class="text-gray-600 line-clamp-3">
            {{ post.noidung }}
          </p>
          <a>
            <router-link
              :to="`/baiviet/${post.id}`"
              class="text-blue-600 hover:underline mt-3 block font-bold"
            >
              Xem chi tiết →
            </router-link>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { getPosts } from "../../api/postApi";
const loading = ref(true);
const posts = ref([]);

onMounted(async () => {
  try {
    posts.value = await getPosts();
    console.log("Dữ liệu bài viết: ", posts.value);
  } catch (err) {
    console.error("Lỗi không tìm thấy bài viết: ", err);
  } finally {
    loading.value = false;
  }
});
</script>
<style scoped>
/* Dùng line-clamp cho nội dung */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
