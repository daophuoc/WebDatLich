<template>
  <div class="min-h-screen p-10 bg-gradient-to-br from-gray-100 to-gray-200">
    <div
      class="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
    >
      <h1
        class="text-3xl font-extrabold text-gray-800 mb-8 text-center tracking-wide"
      >
        Lịch sử chat
      </h1>

      <div class="overflow-x-auto rounded-xl shadow-md border border-gray-200">
        <table class="min-w-full text-sm text-gray-700">
          <thead>
            <tr class="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
              <th class="px-6 py-4 font-semibold text-center">STT</th>
              <th class="px-6 py-4 font-semibold">Người gửi</th>
              <th class="px-6 py-4 font-semibold">Người nhận</th>
              <th class="px-6 py-4 font-semibold">Nội dung</th>
              <th class="px-6 py-4 font-semibold">Thời gian</th>
              <th
                class="px-6 py-4 font-semibold text-center"
                v-if="role === 'admin'"
              >
                Chức năng
              </th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(m, index) in messages"
              :key="m.id"
              class="border-b hover:bg-gray-100 transition duration-300"
            >
              <td class="px-6 py-4 text-center font-semibold">
                {{ index + 1 }}
              </td>

              <td class="px-6 py-4">{{ m.sender_id }}</td>
              <td class="px-6 py-4">{{ m.receiver_id }}</td>
              <td class="px-6 py-4">{{ m.message }}</td>
              <td class="px-6 py-4">{{ m.created_at }}</td>

              <td
                class="px-6 py-4 text-center flex items-center justify-center gap-3"
              >
                <button
                  v-if="role === 'admin'"
                  @click="handleDelete(m.id)"
                  class="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 shadow transition"
                  title="Xóa"
                >
                  <DeleteOutlined />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { DeleteOutlined } from "@ant-design/icons-vue";
import { getAllMessages, deleteMessages } from "../../../api/messageAPI";

const messages = ref([]);
const loading = ref(false);
const role = localStorage.getItem("role");
const fetchMessages = async () => {
  try {
    loading.value = true;
    messages.value = await getAllMessages();
    console.log("Lịch sử chat: ", messages.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu chat:", error);
  } finally {
    loading.value = false;
  }
};
const handleDelete = async (id) => {
  try {
    if (
      !window.confirm(
        `Bạn có chắc chắn muốn xóa tin nhắn có id = ${id} không ?`
      )
    )
      return;

    const res = await deleteMessages(id);
    await fetchMessages();
    alert("Xóa tin nhắn thành công");
  } catch (error) {
    console.error("Lỗi xóa tin nhắn:", error);
    alert("Xóa tin nhắn thất bại!");
  }
};
onMounted(fetchMessages);
</script>
