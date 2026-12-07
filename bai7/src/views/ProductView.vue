<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute(); //dùng để đọc dữ liệu của route
const router = useRouter(); //dùng để hành động đến router

const id = ref("");

const getId = () => {
  id.value = route.params.id;
};

const goHome = () => {
  router.push({ name: "home" }); //hành đồng điều hướng đến trang home
};
onMounted(getId);
</script>
<template>
  <h2>Bạn đang xem sản phẩm: {{ id }}</h2>
  <button @click="goHome">Trang chủ</button>
</template>
