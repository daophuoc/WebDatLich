<template>
  <TaskHeader />
  <router-view />

  <TaskFooter />
</template>
<script setup>
import TaskFooter from "./home/TaskFooter.vue";
import TaskHeader from "./home/TaskHeader.vue";
</script>
