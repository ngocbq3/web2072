<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";

const categories = ref([]);

const fetchCategories = async () => {
  try {
    const res = await axios.get("http://localhost:3000/categories");
    categories.value = res.data;
  } catch (err) {
    console.log("Không thể tải dữ liệu: ", err);
  }
};

onMounted(fetchCategories);
</script>
<template>
  <header>
    <nav>
      <RouterLink to="/">Trang chủ</RouterLink> |
      <RouterLink
        v-for="c in categories"
        :key="c.id"
        :to="{ name: 'categories', params: { slug: c.slug } }"
      >
        {{ c.name }} |
      </RouterLink>
    </nav>
  </header>
</template>
