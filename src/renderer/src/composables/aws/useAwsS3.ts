import { AwsConfig, AwsHeadObjectParams } from 'src/common/aws.types'

export const useAwsS3 = () => {
  const headObject = async (config: AwsConfig, bucket: string, key: string) => {
    const params: AwsHeadObjectParams = {
      config: config,
      Bucket: bucket,
      Key: key,
    }

    const r = await window.api.s3HeadObject(params)
    return r
  }

  return {
    headObject,
  }
}
