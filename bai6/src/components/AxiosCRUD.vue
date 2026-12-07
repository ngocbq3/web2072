<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const todos = ref([]);
const loading = ref(false);
const newTitle = ref(""); //tiêu đề được thêm

const API = "https://jsonplaceholder.typicode.com/todos";

//Lấy dữ liệu từ API
async function getTodos() {
  loading.value = true;
  try {
    const res = await axios.get(API, { params: { _limit: 10 } });
    todos.value = res.data;
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
}

//Thêm
async function addTodo() {
  const { data } = await axios.post(API, {
    userId: 1,
    title: newTitle.value,
    completed: false,
  });
  todos.value.unshift(data);
  newTitle.value = "";
}

//Xóa
async function removeTodo(id) {
  await axios.delete(`${API}/${id}`);
  todos.value = todos.value.filter((t) => t.id !== id);
}

//cập nhật trang thái

const toggleTodo = async (todo) => {
  const { data } = await axios.patch(`${API}/${todo.id}`, {
    completed: !todo.completed,
  });
  todo.completed = data.completed;
};
onMounted(getTodos());
</script>

<template>
  <div>
    <input v-model="newTitle" placeholder="Nhập nhiệm vụ mới .." />
    <button @click="addTodo">Thêm</button>
  </div>
  <!-- Hiển thị dữ liệu todos -->
  <p v-if="loading">Đang tải ...</p>
  <ul v-else>
    <li v-for="todo in todos" :key="todo.id">
      <input
        type="checkbox"
        :checked="todo.completed"
        id=""
        @change="toggleTodo(todo)"
      />
      <span
        :style="{ textDecoration: todo.completed ? 'line-through' : 'none' }"
        >{{ todo.title }}</span
      >
      <button @click="removeTodo(todo.id)">Xóa</button>
    </li>
  </ul>
</template>
