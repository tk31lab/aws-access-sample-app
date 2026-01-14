import { S3Client } from '@aws-sdk/client-s3'
import { HeadObjectCommand } from '@aws-sdk/client-s3'
import { AwsConfig, AwsHeadObjectInfo, AwsHeadObjectParams } from '../../common/aws.types'
import type { ApiResult } from '../../common/types'

const newS3Client = (config: AwsConfig, s3EndpointUrl?: string): S3Client => {
  process.env.AWS_ENDPOINT_URL = ''
  process.env.AWS_ENDPOINT_URL_S3 = ''

  const endpointUrl = config.endpoint ?? ''
  if (endpointUrl !== '') {
    process.env.AWS_ENDPOINT_URL = endpointUrl
  }

  const argS3EndpointUrl = s3EndpointUrl ?? ''
  if (argS3EndpointUrl !== '') {
    process.env.AWS_ENDPOINT_URL_S3 = s3EndpointUrl
  }

  return new S3Client({
    region: config.region,
    credentials: config.credentials,
  })
}

export const s3HeadObject = async (
  params: AwsHeadObjectParams,
): Promise<ApiResult<AwsHeadObjectInfo, string>> => {
  try {
    const res = await newS3Client(params.config).send(
      new HeadObjectCommand({
        Bucket: params.Bucket,
        Key: params.Key,
      }),
    )
    return { success: true, data: res as AwsHeadObjectInfo }
  } catch (error) {
    return { success: false, error: `${error}` }
  }
}
