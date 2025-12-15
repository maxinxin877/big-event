// import { tr } from "element-plus/es/locale";
import { defineStore } from 'pinia'
import { ref } from 'vue'
export const useUserStore = defineStore(
  'big-user', //第一个参数：别名
  () => {
    //第二个参数：箭头函数
    const token = ref('') //一开始是空
    const setToken = (newToken) => {
      token.value = newToken
    }
    return {
      token,
      setToken
    }
  },
  {
    //第三个参数：持久化
    persist: true
  }
)
