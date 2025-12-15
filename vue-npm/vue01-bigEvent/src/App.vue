<script setup>
import TestDemo from './components/TestDemo.vue'
// import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from './stores/user' //导入 使用
// const router = useRouter()
// const route = useRoute()
const userStore = useUserStore() //起别名
</script>
<template>
  <router-view></router-view>

  <div>我是app</div>
  <el-button @click="$router.push('/home')">跳首页</el-button>
  <el-button @click="goList">跳列表页</el-button>
  <TestDemo></TestDemo>
  <p>{{ userStore.token }}</p>
  <el-button @click="userStore.setToken('dfjfhggjityiyi')">登录</el-button>
</template>
<style scoped></style>
