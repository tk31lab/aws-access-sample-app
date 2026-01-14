import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { AwsHeadObjectInfo, AwsHeadObjectParams } from '../common/aws.types'
import type { ApiResult } from '../common/types'

// Custom APIs for renderer
export type ApiDef = {
  s3HeadObject: (params: AwsHeadObjectParams) => Promise<ApiResult<AwsHeadObjectInfo, string>>
}

const api: ApiDef = {
  s3HeadObject: (params) => ipcRenderer.invoke('aws:s3-head-object', params),
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
