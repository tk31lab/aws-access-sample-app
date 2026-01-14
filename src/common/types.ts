export type ApiResult<T, E> =
  | {
      success: true
      data: T
    }
  | {
      success: false
      error: E
    }
