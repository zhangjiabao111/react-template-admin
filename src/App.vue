<template>
  <router-view v-slot="{ Component, route }">
    <transition name="fade" mode="out-in">
      <suspense>
        <template #default>
          <component :is="Component" :key="route.path" />
        </template>
        <template #fallback>
          <div class="globa_spin">
            <el-icon class="is-loading" size="40">
              <Loading />
            </el-icon>
          </div>
        </template>
      </suspense>
    </transition>
  </router-view>
</template>

<script setup lang="ts">
import { Loading } from "@element-plus/icons-vue";
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
