<script setup>
import { ref } from "vue";
import DataList from "./DataList.vue";

const users = ref([
  { id: 1, name: "Bùi", isOnline: true },
  { id: 2, name: "Long", isOnline: false },
  { id: 3, name: "Bình", isOnline: true },
  { id: 4, name: "Ánh", isOnline: false },
  { id: 5, name: "Thọ", isOnline: true },
]);
</script>
<template>
  <DataList :items="users">
    <template #items="{ item, index }">
      <div>
        <span>#{{ index + 1 }}</span>
        <strong>{{ item.name }}</strong>
        <span>{{ item.isOnline ? "Active" : "InActive" }}</span>
      </div>
    </template>
  </DataList>
</template>
