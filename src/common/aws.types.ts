export type AwsConfig = {
  region?: string
  credentials?: {
    accessKeyId: string
    secretAccessKey: string
    sessionToken: string
  }
  endpoint?: string
}

export type AwsHeadObjectParams = {
  config: AwsConfig
  Bucket: string
  Key: string
}

export type AwsHeadObjectInfo = {
  AcceptRanges?: string | undefined
  ContentLength?: number | undefined
  ContentType?: string | undefined
  ETag?: string | undefined
  LastModified?: Date | undefined
}
