<template>
  <footer class="bg-gray-800 text-gray-200 py-10">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
      <!-- Phần 1 -->
      <div>
        <h1 class="text-2xl font-bold mb-4 text-white">
          CÔNG TY TNHH TỔ HỢP Y TẾ PHƯƠNG ĐÔNG
        </h1>
        <p class="mb-2 text-sm leading-relaxed">
          Giấy phép hoạt động cơ sở khám chữa bệnh số 234/BYT-GPHD do Bộ Y tế
          cấp ngày 24/09/2018
        </p>
        <p class="mb-1 text-sm">
          Email:
          <a
            href="mailto:benhvienpd@gmail.com"
            class="hover:text-blue-400 transition"
            >benhvienpd@gmail.com</a
          >
        </p>
        <p class="mb-1 text-sm">
          SĐT:
          <a href="tel:0123456789" class="hover:text-blue-400 transition"
            >0123456789</a
          >
        </p>
        <p class="text-sm">
          Địa chỉ: Số 9, Phố Viên, Phường Đông Ngạc, Thành phố Hà Nội, Việt Nam
        </p>
      </div>

      <!-- Phần 2 -->
      <div>
        <h2 class="text-xl font-semibold mb-3 text-white">GIỜ LÀM VIỆC</h2>
        <h3 class="text-base font-medium mt-2">Phòng Khám</h3>
        <ul class="text-sm space-y-1 mt-1">
          <li>Từ thứ 2 - thứ 7</li>
          <li>Khám nội: 6h30 - 19h</li>
          <li>Khám sản: 7h - 19h</li>
          <li>Khám Ngoại, Nhi, TMH, PHCT: 7h30 - 19h</li>
          <li>Chủ nhật: 6h30 - 16h30</li>
        </ul>

        <h3 class="text-base font-medium mt-4">Nhà Thuốc</h3>
        <p class="text-sm mt-1">
          Thứ 2 - Thứ 7: 7h - 20h <br />
          Chủ Nhật: 7h - 18h
        </p>
        <p class="text-sm mt-1">
          Hotline Nhà Thuốc:
          <a href="tel:0987654321" class="hover:text-blue-400 transition"
            >0987654321</a
          >
        </p>
        <p class="mt-1 text-red-400 font-semibold">Cấp cứu: 24/24</p>
      </div>

      <!-- Phần 3 -->
      <div>
        <h2 class="text-xl font-semibold mb-3 text-white">LIÊN HỆ</h2>
        <ul class="text-sm space-y-1">
          <li>
            Cấp cứu:
            <a href="tel:0833015115" class="hover:text-red-400 font-medium"
              >0833 015 115</a
            >
          </li>
          <li>
            Hotline Tiêm Chủng:
            <a href="tel:0911615115" class="hover:text-red-400 font-medium"
              >0911 615 115</a
            >
          </li>
          <li>
            Hotline Khoa Sản:
            <a href="tel:0969804966" class="hover:text-red-400 font-medium"
              >0969 804 966</a
            >
          </li>
          <li>
            Đặt lịch khám:
            <a href="tel:19001806" class="hover:text-red-400 font-medium"
              >1900 1806</a
            >
          </li>
        </ul>

        <h2 class="text-xl font-semibold mt-5 mb-3 text-white">
          KẾT NỐI VỚI CHÚNG TÔI
        </h2>
        <div class="flex space-x-4 text-2xl">
          <a
            href="https://www.facebook.com/benhviendakhoaphuongdong"
            class="hover:text-blue-500 transition"
          >
            <FacebookFilled />
          </a>
          <a
            href="https://www.youtube.com/@benhviendakhoaphuongdong"
            class="hover:text-red-500 transition"
          >
            <YoutubeFilled />
          </a>
          <a
            href="https://www.instagram.com/benhvienphuongdong.vn/"
            class="hover:text-pink-400 transition"
          >
            <InstagramFilled />
          </a>
        </div>
      </div>
    </div>

    <!-- Dòng cuối -->
    <div
      class="border-t border-gray-600 mt-10 pt-4 text-center text-sm text-gray-400"
    >
      © 2025 Bệnh viện Đa khoa Phương Đông. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import {
  FacebookFilled,
  YoutubeFilled,
  InstagramFilled,
} from "@ant-design/icons-vue";
</script>
