import { createRouter, createWebHistory } from "vue-router";
import PostList from "../components/home/PostList.vue";
import PostDetail from "../components/detail/PostDetail.vue";
import Main from "../components/home/Main.vue";
import DoctorList from "../components/home/DoctorList.vue";
import BookTable from "../components/detail/BookTable.vue";
import DoctorDetail from "../components/detail/DoctorDetail.vue";
import DepartmentDetail from "../components/detail/DepartmentDetail.vue";
import ServiceDetail from "../components/detail/ServiceDetail.vue";
import DoctorSidebar from "../components/sidebar/DoctorSidebar.vue";
import RecruimentList from "../components/home/RecruimentList.vue";
import RecruimentDetail from "../components/detail/RecruimentDetail.vue";
import TabBook from "../components/detail/TabBook.vue";
import AdminDashboard from "../components/admin/manager/AdminDashboard.vue";
import BookingManager from "../components/admin/manager/BookingManager.vue";
import UserManager from "../components/admin/manager/UserManager.vue";
import ThongKeManager from "../components/admin/manager/ThongKeManager.vue";
import ChatManager from "../components/admin/manager/ChatManager.vue";
import EditUser from "../components/admin/crud/EditUser.vue";
import EditBooking from "../components/admin/crud/EditBooking.vue";
import AddUser from "../components/admin/crud/AddUser.vue";
import AddBooking from "../components/admin/crud/AddBooking.vue";
import Profile from "../components/home/Profile.vue";
import ChatBox from "../components/home/chat/ChatBox.vue";
import Login from "../login/Login.vue";
import Register from "../login/Register.vue";
import ChangePassword from "../login/ChangePassword.vue";
import Home from "../components/Home.vue";

const routes = [
  {
    path: "/",
    name: "Login",
    component: Login,
  },
  {
    path: "/dangky",
    name: "Register",
    component: Register,
  },
  {
    path: "/reset-password",
    name: "ChangePassword",
    component: ChangePassword,
  },

  {
    path: "/home",
    component: Home,
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "Main",
        component: Main,
      },
      {
        path: "/baiviet",
        name: "PostList",
        component: PostList,
      },
      {
        path: "/baiviet/:id",
        name: "PostDetail",
        component: PostDetail,
      },
      {
        path: "/bacsi",
        name: "DoctorList",
        component: DoctorList,
      },
      {
        path: "/bacsi/:id",
        name: "DoctorDetail",
        component: DoctorDetail,
      },
      {
        path: "/chuyenkhoa/:id",
        name: "DepartmentDetail",
        component: DepartmentDetail,
      },
      {
        path: "/dichvu/:id",
        name: "ServiceDetail",
        component: ServiceDetail,
      },
      {
        path: "/bacsi/department/:departmentId",
        name: "DoctorSidebar",
        component: DoctorSidebar,
      },
      {
        path: "/tuyendung",
        name: "RecruimentList",
        component: RecruimentList,
      },
      {
        path: "/tuyendung/department/:departmentId",
        name: "RecruimentDetail",
        component: RecruimentDetail,
      },
      {
        path: "/lichkham",
        name: "TabBook",
        component: TabBook,
      },
      {
        path: "/lichkham/canhan/:id",
        name: "BookTable",
        component: BookTable,
      },
      {
        path: "/nguoidung/canhan/:id",
        name: "Profile",
        component: Profile,
      },
      {
        path: "/chat",
        name: "ChatBox",
        component: ChatBox,
      },

      {
        path: "/admin",
        name: "AdminDashboard",
        component: AdminDashboard,
        children: [
          {
            path: "nguoidung",
            name: "UserManager",
            component: UserManager,
          },
          {
            path: "lichkham",
            name: "BookingManager",
            component: BookingManager,
          },
          {
            path: "thongke",
            name: "ThongKeManager",
            component: ThongKeManager,
          },
          {
            path: "nguoidung/sua/:id",
            name: "EditUser",
            component: EditUser,
          },
          {
            path: "lichkham/sua/:id",
            name: "EditBooking",
            component: EditBooking,
          },
          {
            path: "nguoidung/them",
            name: "AddUser",
            component: AddUser,
          },
          {
            path: "lichkham/them",
            name: "AddBooking",
            component: AddBooking,
          },
          {
            path: "chat",
            name: "ChatManager",
            component: ChatManager,
          },
        ],
      },
    ],
  },
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});
router.beforeEach((to, from, next) => {
  const user = localStorage.getItem("user");
  if (to.meta.requiresAuth && !user) {
    next("/");
  } else {
    next();
  }
});
export default router;
