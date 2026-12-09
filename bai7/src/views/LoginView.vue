<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const email = ref("");
const password = ref("");
const errorMessage = ref("");
const loading = ref(false);

const handleLogin = async () => {
  try {
    const res = await axios.post(`http://localhost:3000/login`, {
      email: email.value,
      password: password.value,
    });

    console.log(res.data);
    localStorage.setItem("access_token", res.data.accessToken);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    router.push({ name: "dashboard" });
  } catch (err) {
    errorMessage.value = "Email hoặc mật khẩu không đúng";
  }
};
</script>

<template>
  <h2>Login</h2>
  <form @submit.prevent="handleLogin">
    <div>
      <input type="email" v-model="email" required placeholder="Email" />
    </div>
    <div>
      <input type="password" v-model="password" placeholder="Password" />
    </div>
    <div>
      <button type="submit">Đăng nhập</button>
    </div>
  </form>
  <p v-if="errorMessage">{{ errorMessage }}</p>
</template>
