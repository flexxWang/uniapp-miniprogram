import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useScanHistoryStore = defineStore('scanHistory', () => {
  const list = ref<string[]>(
    JSON.parse(uni.getStorageSync('scanHistory') || '[]')
  )

  const addScan = (result: string) => {
    list.value.unshift(result)
    list.value = list.value.slice(0, 50)
  }

  // 自动持久化
  watch(
    list,
    (val) => {
      uni.setStorageSync('scanHistory', JSON.stringify(val))
    },
    { deep: true }
  )

  return { list, addScan }
})
