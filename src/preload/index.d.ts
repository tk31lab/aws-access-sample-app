import { ElectronAPI } from '@electron-toolkit/preload'
import { ApiDef } from './index.ts'

declare global {
  interface Window {
    electron: ElectronAPI
    api: ApiDef
  }
}
