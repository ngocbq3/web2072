<script setup>
import axios from "axios";
import { ref, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const post = ref({});
const loading = ref(false);

const fetchPost = async (slug) => {
  try {
    //Lấy dữ liệu bài viết theo slug
    const res = await axios.get(`http://localhost:3000/posts`, {
      params: { slug: slug },
    });
    post.value = res.data[0];
  } catch (err) {
    console.log("Không load được dữ liệu: ", err);
  }
};

//Theo dõi sự thay đổi của slug
watch(() => route.params.slug, fetchPost, { immediate: true });
</script>
<template>
  <h2>Chi tiết</h2>
  <div>
    <h3>{{ post.title }}</h3>
    <img :src="post.thumbnail" width="150" alt="" />
    <p>
      {{ post.content }}
    </p>
  </div>
</template>
