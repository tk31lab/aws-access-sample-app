import { defineStore } from 'pinia'
import { ref } from 'vue'
import { extractCreds, type AwsSettings } from './aws.types'
import { AwsConfig } from 'src/common/aws.types'

export const useAwsSettingsStore = defineStore('awsSettings', () => {
  const settings = ref<AwsSettings>({
    creds: '',
    region: 'ap-northeast-1',
    awsEndpointUrl: '',
  })

  const update = (newVal: AwsSettings) => {
    settings.value = newVal
    sessionStorage.setItem('AWS_SETTINGS', JSON.stringify(newVal))
  }

  const restore = () => {
    const rawVal = sessionStorage.getItem('AWS_SETTINGS')
    if (rawVal === null) {
      return
    }
    const v = JSON.parse(rawVal) as AwsSettings
    settings.value = v
  }

  const toAwsConfig = (): AwsConfig => {
    const creds = extractCreds(settings.value.creds)
    const config: AwsConfig = {
      credentials: creds,
    }
    if (settings.value.region !== '') {
      config.region = settings.value.region
    }
    if (settings.value.awsEndpointUrl !== '') {
      config.endpoint = settings.value.awsEndpointUrl
    }
    return config
  }

  return {
    settings,
    update,
    restore,
    toAwsConfig,
  }
})
