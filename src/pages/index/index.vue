<template>
  <view class="home-page">
    <button @click="scanCode">扫一扫</button>
    <view v-if="result">扫码结果: {{ result }}</view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useScanHistoryStore } from '@/stores/scanHistory'

interface ScanSuccess {
  result?: string;
  scanCode?: string;
}
const result = ref('')
const scanHistoryStore = useScanHistoryStore()

const scanCode = () => {
  uni.scanCode({
    onlyFromCamera: true,
    success: (res: ScanSuccess) => {
      const content = res.result || res.scanCode || "";
      const history = (uni.getStorageSync("scanHistory") || []) as string[];
      const newHistory = [content, ...history].slice(0, 50) as string[];
      uni.setStorageSync("scanHistory", newHistory);
      result.value = content;
      uni.showToast({ title: "扫描成功", icon: "success" });
      uni.switchTab({ url: "/pages/list/index" });
    },
    fail: () => {
      uni.showToast({ title: "扫描失败", icon: "none" });
    },
  });
}
</script>
