<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 flex flex-col justify-center items-center py-12 px-4"
  >
    <div
      class="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-3xl border border-gray-100 relative"
    >
      <div class="flex items-center justify-between gap-8">
        <div class="flex flex-col">
          <h1 class="text-4xl font-extrabold text-gray-900 leading-snug">
            {{ profile.ho_ten }}
          </h1>
          <p class="text-gray-500 text-lg mt-1">Thông tin cá nhân</p>
        </div>

        <img
          :src="`/assets/${profile.avatar}`"
          alt="avatar"
          class="w-36 h-36 rounded-2xl object-cover shadow-lg border border-gray-200"
        />
      </div>

      <div class="my-10 border-t border-gray-200"></div>

      <div class="space-y-6 text-lg">
        <div class="flex justify-between items-center">
          <span
            class="text-gray-500 text-sm uppercase tracking-widest font-semibold"
          >
            Email
          </span>
          <span class="text-gray-800 font-medium">
            {{ profile.email }}
          </span>
        </div>

        <div class="flex justify-between items-center">
          <span
            class="text-gray-500 text-sm uppercase tracking-widest font-semibold"
          >
            Số điện thoại
          </span>
          <span class="text-gray-800 font-medium">
            {{ profile.sdt }}
          </span>
        </div>

        <div class="flex justify-between items-center">
          <span
            class="text-gray-500 text-sm uppercase tracking-widest font-semibold"
          >
            Địa chỉ
          </span>
          <span class="text-gray-800 font-medium">
            {{ profile.diachi }}
          </span>
        </div>

        <div class="flex justify-between items-center">
          <span
            class="text-gray-500 text-sm uppercase tracking-widest font-semibold"
          >
            Chức vụ
          </span>
          <span class="text-gray-800 font-medium">
            {{ profile.chuc_vu }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getUserById } from "../../api/userApi";
import { useRoute } from "vue-router";
const profile = ref({});

const route = useRoute();

onMounted(async () => {
  try {
    const id = route.params.id;
    profile.value = await getUserById(id);
    console.log("Thông tin người dùng: ", profile.value);
  } catch (error) {
    console.error("Lỗi lấy thông tin:", error);
  }
});
</script>
