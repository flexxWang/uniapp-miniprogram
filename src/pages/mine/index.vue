<template>
  <view>
    <view v-if="user.nickname">
      <image :src="user.avatarUrl" class="avatar" />
      <text>{{ user.nickname }}</text>
      <text v-if="user.phoneNumber">手机号: {{ user.phoneNumber }}</text>
    </view>
    <button v-else type="primary" open-type="getPhoneNumber" @getphonenumber="login">微信登录并授权手机号</button>
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/stores/user'
import { useWechatLogin } from '@/composables/useWechatLogin'

const userStore = useUserStore()
const user = userStore
const { login } = useWechatLogin()
</script>

<style scoped>
.avatar { width:80px; height:80px; border-radius:50%; margin-bottom:10px; }
button { margin-top:20px; }
</style>
