<script setup lang="ts">
import { useAwsSettingsDialog } from '../composables/aws/useAwsSettingsDialog'
import { NSpace } from 'naive-ui'
import { useAwsSettingsStore } from '../composables/aws/useAwsSettingsStore'
import { ref } from 'vue'
import { useAwsS3 } from '@renderer/composables/aws/useAwsS3'

const awsSettingsStore = useAwsSettingsStore()
awsSettingsStore.restore()

const awsSettingsDialog = useAwsSettingsDialog()
const awsS3 = useAwsS3()

const bucket = ref<string>('')
const key = ref<string>('')
const result = ref<string>('')

const handleClick = async () => {
  console.log('Button clicked')
  const newVal = await awsSettingsDialog.show(awsSettingsStore.settings)
  if (newVal === undefined) return
  console.log(newVal)
  awsSettingsStore.update(newVal)
}

const handleHeadObject = async () => {
  const r = await awsS3.headObject(awsSettingsStore.toAwsConfig(), bucket.value, key.value)
  switch (r.success) {
    case true:
      result.value = `${r.data}`
      break
    case false:
      result.value = r.error
      break
  }
}
</script>

<template>
  <n-space style="padding: 8px">
    <button @click="handleClick">設定</button>
    <button @click="handleHeadObject">Head Object</button>
  </n-space>
  <n-space style="padding: 8px">
    <label>
      Bucket:
      <input v-model="bucket" />
    </label>
    <label>
      Key:
      <input v-model="key" />
    </label>
  </n-space>
  <pre>{{ awsSettingsStore.settings }}</pre>
  <pre>{{ result }}</pre>
</template>
