import { useDialog } from 'naive-ui'
import { h } from 'vue'
import { ref } from 'vue'
import AwsSettingsInput from '../../components/aws/AwsSettingsInput.vue'
import type { AwsSettings } from './aws.types'

export const useAwsSettingsDialog = () => {
  const dialog = useDialog()

  const creds = ref<string>('')
  const region = ref<string>('')
  const awsEndpointUrl = ref<string>('')

  const show = (init?: AwsSettings): Promise<AwsSettings | undefined> => {
    creds.value = init?.creds ?? ''
    region.value = init?.region ?? ''
    awsEndpointUrl.value = init?.awsEndpointUrl ?? ''

    return new Promise((resolve) => {
      dialog.info({
        style: { minWidth: '680px' },
        title: 'AWS設定',
        positiveText: '設定',
        negativeText: 'キャンセル',
        maskClosable: false,
        closeOnEsc: true,
        closable: false,
        content: () =>
          h(AwsSettingsInput, {
            creds: creds.value,
            'onUpdate:creds': (val) => {
              creds.value = val
            },
            region: region.value,
            'onUpdate:region': (val) => {
              region.value = val
            },
            awsEndpointUrl: awsEndpointUrl.value,
            'onUpdate:awsEndpointUrl': (val) => {
              awsEndpointUrl.value = val
            },
          }),
        onPositiveClick: () => {
          resolve({
            creds: creds.value,
            region: region.value,
            awsEndpointUrl: awsEndpointUrl.value,
          })
        },
        onNegativeClick: () => resolve(undefined),
        onClose: () => resolve(undefined),
        onEsc: () => resolve(undefined),
      })
    })
  }

  return { show }
}
