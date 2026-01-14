export type AwsSettings = {
  creds: string
  region: string
  awsEndpointUrl: string
}

export const extractCreds = (
  creds: string,
): { accessKeyId: string; secretAccessKey: string; sessionToken: string } => {
  const accessKeyIdMatch = creds.match(/AWS_ACCESS_KEY_ID="([^"]+)"/)
  const secretAccessKeyMatch = creds.match(/AWS_SECRET_ACCESS_KEY="([^"]+)"/)
  const sessionTokenMatch = creds.match(/AWS_SESSION_TOKEN="([^"]+)"/)

  if (!accessKeyIdMatch || !secretAccessKeyMatch || !sessionTokenMatch) {
    return {
      accessKeyId: '',
      secretAccessKey: '',
      sessionToken: '',
    }
  }

  return {
    accessKeyId: accessKeyIdMatch[1] ?? '',
    secretAccessKey: secretAccessKeyMatch[1] ?? '',
    sessionToken: sessionTokenMatch[1] ?? '',
  }
}
