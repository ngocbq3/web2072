<script setup>
import axios from "axios";
import { ref, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const posts = ref([]);
const category = ref({});
const loading = ref(false);

const fetchPosts = async (slug) => {
  try {
    //Lấy dữ liệu của category
    const { data: cats } = await axios.get(`http://localhost:3000/categories`, {
      params: { slug: slug },
    });
    category.value = cats[0];

    //Lấy danh sách bài viết theo categoryID
    const res = await axios.get(`http://localhost:3000/posts`, {
      params: {
        categoryId: category.value.id,
      },
    });
    posts.value = res.data;
  } catch (err) {
    console.log("Lỗi không load được dữ liệu: ", err);
  }
};

watch(() => route.params.slug, fetchPosts, { immediate: true });
</script>
<template>
  <h2>Danh mục</h2>
  <div>
    <ul>
      <li v-for="p in posts" :key="p.id">
        <RouterLink :to="{ name: 'post-detail', params: { slug: p.slug } }">
          {{ p.title }}
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
