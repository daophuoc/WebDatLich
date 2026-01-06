<template>
  <div class="min-h-screen p-10 bg-gradient-to-br from-gray-100 to-gray-200">
    <div
      class="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
    >
      <h1
        class="text-3xl font-extrabold text-gray-800 mb-8 text-center tracking-wide"
      >
        📋 Quản lý người dùng
      </h1>

      <div class="overflow-x-auto rounded-xl shadow-md border border-gray-200">
        <table class="min-w-full text-sm text-gray-700">
          <thead>
            <tr class="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
              <th class="px-6 py-4 font-semibold text-center">STT</th>
              <th class="px-6 py-4 font-semibold">Họ tên</th>
              <th class="px-6 py-4 font-semibold">Địa chỉ</th>
              <th class="px-6 py-4 font-semibold">Số điện thoại</th>
              <th class="px-6 py-4 font-semibold">Email</th>
              <th class="px-6 py-4 font-semibold text-center">Quyền</th>
              <th class="px-6 py-4 font-semibold text-center">Chức năng</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(user, index) in users"
              :key="user.id"
              class="border-b hover:bg-gray-100 transition duration-300"
            >
              <td class="px-6 py-4 text-center font-semibold">
                {{ index + 1 }}
              </td>

              <td class="px-6 py-4">{{ user.ho_ten }}</td>
              <td class="px-6 py-4">{{ user.diachi }}</td>
              <td class="px-6 py-4">{{ user.sdt }}</td>
              <td class="px-6 py-4">{{ user.email }}</td>

              <td class="px-6 py-4 text-center">
                <span
                  class="px-3 py-1 rounded-full font-bold shadow-sm whitespace-nowrap inline-block"
                  :class="{
                    'bg-green-500 text-white': user.role === 'admin',
                    'bg-yellow-400 text-gray-900': user.role === 'staff',
                    'bg-orange-500 text-white': user.role === 'patient',
                    'bg-blue-500 text-white': user.role === 'doctor',
                  }"
                >
                  {{
                    user.role === "admin"
                      ? "Quản lý"
                      : user.role === "staff"
                      ? "Nhân viên"
                      : user.role === "doctor"
                      ? "Bác sĩ"
                      : "Khách hàng"
                  }}
                </span>
              </td>

              <td
                class="px-6 py-4 text-center flex items-center justify-center gap-3"
              >
                <router-link
                  :to="`/admin/nguoidung/them`"
                  v-if="role === 'staff' || role === 'admin'"
                  class="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 shadow transition"
                  title="Thêm người dùng"
                >
                  <UserAddOutlined />
                </router-link>

                <router-link
                  :to="`/admin/nguoidung/sua/${user.id}`"
                  v-if="role === 'admin'"
                  class="p-2 bg-yellow-400 text-white rounded-full hover:bg-yellow-500 shadow transition"
                  title="Chỉnh sửa"
                >
                  <EditOutlined />
                </router-link>

                <button
                  v-if="role === 'admin'"
                  @click="handleDeleteUser(user.id)"
                  class="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 shadow transition"
                  title="Xóa"
                >
                  <DeleteOutlined />
                </button>

                <button
                  v-if="role === 'admin' && user.role === 'patient'"
                  @click="approveUser(user.id)"
                  class="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 shadow transition"
                  title="Cấp quyền nhân viên"
                >
                  <CheckOutlined />
                </button>

                <button
                  v-if="role === 'admin' && user.role === 'doctor'"
                  @click="deleteRole(user.id)"
                  class="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 shadow transition"
                  title="Hủy quyền"
                >
                  <CloseOutlined />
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
import {
  EditOutlined,
  DeleteOutlined,
  UserAddOutlined,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons-vue";
import { getAllUser, deleteUser, updatedRole } from "../../../api/userApi";

const users = ref([]);
const loading = ref(false);
const role = localStorage.getItem("role");

const fetchUsers = async () => {
  try {
    loading.value = true;
    const allUser = await getAllUser();
    users.value = allUser.filter((u) => u.role == "patient");
    console.log("Danh sách người dùng:", users.value);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu người dùng:", error);
  } finally {
    loading.value = false;
  }
};
const handleDeleteUser = async (userId) => {
  try {
    if (
      !window.confirm(
        `Bạn có chắc chắn muốn xóa người dùng với id = ${userId} không ?`
      )
    ) {
      return;
    }
    const res = await deleteUser(userId);
    await fetchUsers();
    alert("Xóa người dùng thành công!");
  } catch (error) {
    console.error("Lỗi xóa người dùng:", error);
    alert("Xóa người dùng thất bại!");
  }
};

const approveUser = async (id, role) => {
  try {
    loading.value = true;
    if (!confirm(`Bạn muốn đổi trạng thái đặt lịch sang ${status}`)) {
      return;
    }
    await updatedRole(id, role);
    await fetchBookings();
    alert("Cập nhập trạng thái thành công");
  } catch (error) {
    console.error("Lỗi cập nhập trạng thái: ", error);
    alert("Cập nhập trạng thái thất bại!");
  }
};

const deleteRole = async (id) => {
  try {
    loading.value = true;
    if (!confirm("Bạn có chắc chắn muốn hủy quyền người dùng này không?")) {
      return;
    }

    await updatedRole(id, "patient");
    await fetchUsers();
    alert("Hủy quyền thành công!");
  } catch (error) {
    console.error("Lỗi hủy quyền:", error);
    alert("Hủy quyền thất bại!");
  }
};

onMounted(fetchUsers);
</script>
