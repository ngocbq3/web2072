<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
//Lấy user được lưu trong localstorage
const storeUser = localStorage.getItem("user");

//Lấy user nếu có thì chuyển dữ liệu sang JSON
const user = ref(storeUser ? JSON.parse(storeUser) : {});
//Kiểm tra xem user chưa có thì chuyển sang login
if (Object.keys(user.value).length == 0) {
  router.push({ name: "login" });
}

//Xử lý việc logout của user
const handleLogout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user");
  router.push({ name: "login" });
};
</script>

<template>
  <div>
    <strong>{{ user.name }}</strong>
    <button @click="handleLogout">Logout</button>
  </div>
  <h2>Bảng điều khiển</h2>
</template>
