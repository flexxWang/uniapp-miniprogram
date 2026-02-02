<template>
  <scroll-view scroll-y style="height: 100vh;" @scrolltolower="loadMore">
    <view v-for="(item, index) in pagedList" :key="index" class="list-item">{{ item }}</view>
    <view v-if="loading" class="loading">加载中...</view>
    <view v-if="!hasMore && pagedList.length" class="loading">没有更多了</view>
    <view v-if="pagedList.length === 0" class="loading">暂无记录</view>
  </scroll-view>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useScanHistoryStore } from '@/stores/scanHistory'

const scanHistoryStore = useScanHistoryStore()
const page = ref(1)
const pageSize = 10
const loading = ref(false)
const pagedList = computed(() => scanHistoryStore.list.slice(0, page.value * pageSize))
const hasMore = computed(() => pagedList.value.length < scanHistoryStore.list.length)

const loadMore = () => {
  if (!hasMore.value) return
  loading.value = true
  setTimeout(() => { page.value += 1; loading.value = false }, 300)
}
</script>

<style scoped>
.list-item { padding: 15px; border-bottom: 1px solid #eee; }
.loading { text-align: center; padding: 10px; color: #888; }
</style>
