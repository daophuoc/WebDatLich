<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-gradient-x"
  >
    <div
      class="w-full max-w-4xl bg-white/90 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row transition-all duration-500 hover:shadow-purple-300"
    >
      <!-- Left Banner -->
      <div
        class="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-500 to-purple-500 items-center justify-center text-white p-10 flex-col space-y-6"
      >
        <h2 class="text-5xl font-extrabold text-center leading-tight">
          Chào mừng trở lại!
        </h2>
        <p class="text-lg text-center opacity-90">
          Hãy đăng nhập để tiếp tục khám phá thế giới tuyệt vời bên trong 🌟
        </p>
        <div>
          <router-link :to="`/dangky`"> Đăng ký </router-link>
        </div>
      </div>

      <!-- Login Form -->
      <div class="flex-1 p-10 flex flex-col justify-center">
        <h1
          class="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6 text-center"
        >
          Đăng Nhập
        </h1>

        <div class="space-y-5">
          <div>
            <label class="block mb-2 font-semibold text-gray-700"
              >Số điện thoại</label
            >
            <input
              v-model="form.sdt"
              type="text"
              placeholder="Nhập số điện thoại..."
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
            />
          </div>

          <div>
            <label class="block mb-2 font-semibold text-gray-700"
              >Mật khẩu</label
            >
            <input
              v-model="form.mat_khau"
              type="password"
              placeholder="Nhập mật khẩu..."
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
            />
          </div>

          <router-link :to="`/reset-password`" class="text-blue-500">
            <span>Quên mật khẩu?</span>
          </router-link>
        </div>

        <button
          @click="handleLogin"
          class="w-full mt-6 py-3 flex items-center justify-center gap-2 text-lg font-semibold text-white rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-md"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          ></svg>
          Đăng nhập
        </button>

        <div class="flex items-center gap-3 my-6">
          <div class="flex-1 h-px bg-gray-300"></div>
          <span class="text-gray-500 text-sm font-medium">Hoặc</span>
          <div class="flex-1 h-px bg-gray-300"></div>
        </div>

        <button
          @click="loginwithGoogle"
          class="w-full py-3 flex items-center justify-center gap-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            class="w-6 h-6"
          />
          <span class="font-medium text-gray-700">Đăng nhập với Google</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebaseConfig.js";
import { loginUser } from "../api/userApi.js";

const router = useRouter();
const form = ref({
  sdt: "",
  mat_khau: "",
  role: "",
});

const user = localStorage.getItem("user");

const loginwithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    if (user) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        })
      );
    }
    alert("Đăng nhập với Google thành công");
    router.push("/home");
  } catch (error) {
    console.error("Lỗi đăng nhập với Google: ", error);
    alert("Đăng nhập với Google thất bại");
  }
};

async function handleLogin() {
  try {
    const res = await loginUser({
      sdt: form.value.sdt,
      mat_khau: form.value.mat_khau,
    });
    console.log("Đăng nhập thành công:", res);
    if (res.user) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: res.user.id,
          ho_ten: res.user.ho_ten,
          sdt: res.user.sdt,
          role: res.user.role,
        })
      );

      router.push("/home");
    } else {
      alert(res?.message || "Đăng nhập thất bại");
    }

    localStorage.setItem("role", res.user.role);
    localStorage.setItem("userId", res.user.id);
  } catch (err) {
    console.error("Đăng nhập thất bại", err);
    alert("Sai số điện thoại hoặc mật khẩu");
  }
}
</script>

<style scoped>
@keyframes gradient-x {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
.animate-gradient-x {
  background-size: 200% 200%;
  animation: gradient-x 8s ease infinite;
}
</style>
