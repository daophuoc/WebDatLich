<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-10 px-4"
  >
    <div
      class="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-6 border border-gray-100 flex flex-col md:flex-row gap-6"
    >
      <!-- Danh sách khách hàng -->
      <div
        v-if="role === 'staff' || role === 'admin'"
        class="w-full md:w-1/3 bg-gray-50 rounded-2xl p-4 shadow-inner"
      >
        <h2 class="font-extrabold text-xl text-gray-700 mb-4 text-center">
          Danh sách khách hàng
        </h2>

        <div
          v-for="c in customers"
          :key="c.id"
          @click="selectCustomer(c.id)"
          class="p-3 rounded-xl cursor-pointer mb-3 transition duration-200 text-center font-semibold"
          :class="
            selectedCustomerId === c.id
              ? 'bg-blue-500 text-white shadow-lg scale-105'
              : 'bg-white hover:bg-gray-200 text-gray-700'
          "
        >
          {{ c.ho_ten }}
        </div>
      </div>

      <!-- Khung chat -->
      <div class="flex-1 flex flex-col bg-gray-50 p-5 rounded-2xl shadow-inner">
        <h2 class="font-extrabold text-xl mb-4 text-blue-600 text-center">
          Nhân viên hỗ trợ
        </h2>

        <div class="h-80 overflow-auto border rounded-xl p-4 bg-white shadow">
          <div v-for="m in messages" :key="m.id" class="my-2 flex">
            <div
              :class="
                m.sender_id === currentUserId
                  ? 'bg-blue-500 text-white ml-auto text-right'
                  : 'bg-gray-300 text-black mr-auto text-left'
              "
              class="px-4 py-2 rounded-2xl max-w-xs break-words shadow"
            >
              {{ m.message }}
            </div>
          </div>
        </div>

        <div class="flex gap-3 mt-4">
          <input
            v-model="text"
            type="text"
            class="flex-1 border p-3 rounded-xl shadow focus:ring focus:ring-blue-300 outline-none"
            placeholder="Nhập tin nhắn..."
            @keyup.enter="sendMessage"
          />

          <button
            @click="sendMessage"
            :disabled="!selectedCustomerId"
            class="px-5 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold rounded-xl shadow-lg transition"
          >
            Gửi
          </button>
        </div>
      </div>
    </div>

    <!-- Đánh giá -->
    <div
      class="max-w-5xl mx-auto mt-10 bg-white p-6 rounded-3xl shadow-xl border border-gray-100"
    >
      <h1 class="text-2xl font-extrabold text-gray-700 mb-4">Đánh giá chung</h1>

      <div class="flex gap-3">
        <input
          type="text"
          id="danhgia"
          class="flex-1 border p-3 rounded-xl shadow focus:ring focus:ring-blue-300 outline-none"
          v-model="form.danhgia"
          placeholder="Nhập đánh giá của bạn..."
        />

        <button
          @click="submitDanhGia"
          class="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg transition"
        >
          Gửi đánh giá
        </button>
      </div>

      <!-- Danh sách đánh giá -->
      <div
        class="mt-6 bg-gray-50 p-4 rounded-2xl shadow-inner max-h-64 overflow-auto"
      >
        <div
          v-for="m in danhgia"
          :key="m.id"
          class="mb-3 p-3 bg-white rounded-xl shadow"
        >
          <strong class="text-blue-600"
            >{{ m.user_id === currentUserId ? "Bạn" : "Khách hàng" }}:</strong
          >
          <span class="ml-2 text-gray-700">{{ m.danhgia }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import {
  sendMessageAPI,
  getMessagesAPI,
  updateDanhgiaByUser,
  getAllDanhgia,
} from "../../../api/messageAPI.js";
import { getAllUser } from "../../../api/userApi.js";

const staffId = 5;
const text = ref("");
const messages = ref([]);
const customers = ref([]);
const selectedCustomerId = ref(null);
const role = localStorage.getItem("role");
const currentUserId = Number(localStorage.getItem("userId"));
const danhgia = ref([]);
const form = ref({
  danhgia: "",
});

// Chọn khách hàng
const selectCustomer = async (id) => {
  selectedCustomerId.value = id;
  await loadMessages();
};

// Gửi tin nhắn
const sendMessage = async () => {
  if (!text.value.trim() || !selectedCustomerId.value) return;

  await sendMessageAPI(
    currentUserId,
    role === "staff" ? selectedCustomerId.value : staffId,
    text.value
  );
  text.value = "";

  await loadMessages();
};

const loadMessages = async () => {
  if (!selectedCustomerId.value) return;
  let user1, user2;
  if (role === "staff") {
    user1 = staffId;
    user2 = selectedCustomerId.value;
  } else {
    user1 = currentUserId;
    user2 = staffId;
  }

  const data = await getMessagesAPI(user1, user2);
  messages.value = data;
};

const loadCustomer = async () => {
  let allUser = await getAllUser();
  if (role === "staff") {
    customers.value = allUser.filter((u) => u.id % 2 === 0);
  }

  if (role === "patient") {
    selectedCustomerId.value = staffId;
    loadMessages();
  }
};

const getAllDanhgiaTV = async () => {
  try {
    const data = await getAllDanhgia();
    danhgia.value = data;
  } catch (error) {
    console.error("Lỗi đánh giá", error);
  }
};

const submitDanhGia = async () => {
  if (!form.value.danhgia.trim()) return alert("Nhập đánh giá");

  try {
    await updateDanhgiaByUser(currentUserId, form.value.danhgia);

    form.value.danhgia = "";
    await getAllDanhgiaTV();
    alert("Gửi đánh giá thành công");
  } catch (err) {
    console.error("Lỗi gửi đánh giá:", err);
    alert("Gửi đánh giá thất bại. Kiểm tra console server / network.");
  }
};

onMounted(() => {
  loadCustomer();
  setInterval(() => {
    if (selectedCustomerId.value) loadMessages();
  }, 2000);
  getAllDanhgiaTV();
});
</script>
