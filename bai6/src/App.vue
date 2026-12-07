<script setup>
import { ref } from "vue";
import LifeCircle from "./components/LifeCircle.vue";
import AxiosCRUD from "./components/AxiosCRUD.vue";
const show = ref(true);
</script>

<template>
  <button @click="show = !show">{{ show ? "Ẩn" : "Hiện" }}</button>
  <LifeCircle v-if="show" />

  <h2>CRUD todo</h2>
  <AxiosCRUD />
</template>

<style scoped></style>
