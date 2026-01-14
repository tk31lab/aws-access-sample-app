<script setup lang="ts">
const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')
</script>
<template>
  <p>Main View</p>
  <button @click="ipcHandle">Send IPC</button>
</template>
