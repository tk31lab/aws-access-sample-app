<script setup lang="ts">
import { NGrid } from 'naive-ui'
import { NGridItem } from 'naive-ui'
import { NInput } from 'naive-ui'
import { NP } from 'naive-ui'
import { NSpace } from 'naive-ui'

const creds = defineModel<string>('creds', {
  required: false,
  default: '',
})

const region = defineModel<string>('region', {
  required: false,
  default: '',
})

const awsEndpointUrl = defineModel<string>('awsEndpointUrl', {
  required: false,
  default: '',
})
</script>

<template>
  <div style="padding: 16px">
    <n-grid cols="1" y-gap="16px">
      <n-grid-item>
        <n-space vertical>
          <n-p>認証情報（環境変数形式）</n-p>
          <n-input v-model:value="creds" type="textarea" rows="10" />
        </n-space>
      </n-grid-item>
      <n-grid-item>
        <n-space vertical>
          <n-p>Region</n-p>
          <n-input v-model:value="region" type="text" />
        </n-space>
      </n-grid-item>
      <n-grid-item>
        <n-space vertical>
          <n-p>AWS Endpoint URL</n-p>
          <n-input v-model:value="awsEndpointUrl" type="text" />
        </n-space>
      </n-grid-item>
    </n-grid>
  </div>
</template>
