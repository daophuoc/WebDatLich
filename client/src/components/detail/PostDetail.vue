<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <!-- Loading -->
    <div v-if="!post" class="flex justify-center items-center h-64">
      <div
        class="animate-spin rounded-full h-10 w-10 border-4 border-blue-400 border-t-transparent"
      ></div>
    </div>

    <!-- Nội dung bài viết -->
    <div v-else class="space-y-6">
      <!-- Tiêu đề -->
      <h1
        class="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text"
      >
        {{ post.tieude }}
      </h1>

      <!-- Ảnh -->
      <div class="overflow-hidden rounded-2xl shadow-lg">
        <img
          v-if="post.image"
          :src="`/assets/${post.image}`"
          alt="image"
          class="w-full h-80 object-cover hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <!-- Nội dung -->
      <article
        class="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line"
      >
        {{ post.noidung }}
      </article>

      <!-- Quay lại -->
      <div class="pt-6">
        <router-link
          :to="`/baiviet`"
          class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-medium px-6 py-3 rounded-xl shadow hover:shadow-lg hover:from-blue-700 hover:to-indigo-600 transition"
        >
          ← Quay lại danh sách
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getPostId } from "../../api/postApi";
const route = useRoute();
const post = ref(null);

onMounted(async () => {
  try {
    if (route.params.id) {
      post.value = await getPostId(route.params.id);
    }
  } catch (err) {
    console.error("Lỗi dữ liệu bài viết:", err);
  }
});
</script>
