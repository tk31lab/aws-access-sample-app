import { ipcMain } from 'electron'
import { s3HeadObject } from './aws/s3'
import { AwsHeadObjectParams } from '../common/aws.types'

export const registerApi = (): void => {
  ipcMain.handle('aws:s3-head-object', async (_event, params: AwsHeadObjectParams) =>
    s3HeadObject(params),
  )
}
