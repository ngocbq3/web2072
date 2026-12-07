<script setup>
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
} from "vue";

const count = ref(1);

console.log("1. Bắt đầu: khi chạy chương trình");

onBeforeMount(() => {
  console.log("2. onBeforeMount: Khi chưa có DOM");
  console.log("  DOM: ", document.getElementById("box")); //null
});
onMounted(() => {
  console.log("3. onMounted: Đã render DOM");
  console.log("  DOM: ", document.getElementById("box").textContent);
});

onBeforeUpdate(() => {
  console.log("4. onBeforeUpdate: state đã thay đổi, nhưng DOM chưa cập nhật");
  console.log("  DOM: ", document.getElementById("box").textContent);
});

onUpdated(() => {
  console.log("5. onUpdate: DOM đã thay đổi");
  console.log("  DOM: ", document.getElementById("box").textContent);
});

onBeforeUnmount(() => console.log("6. onBeforeUnmount: Chuẩn bị dọn dẹp"));
onUnmounted(() => console.log("7. onUnmounted: đã dọn dẹp"));
</script>
<template>
  <div id="box">{{ count }}</div>
  <button @click="count++">Tăng</button>
</template>
