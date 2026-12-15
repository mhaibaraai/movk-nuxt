import type { Suggest } from '@movk/core'
import type { Toast } from '@nuxt/ui/composables/useToast'

/**
 * API 响应配置
 * @description 定义业务状态码判断规则和数据/消息字段的映射关系
 */
export interface ApiResponseConfig {
  /**
   * 表示成功的业务状态码列表
   * @defaultValue [200, 0]
   */
  successCodes?: (number | string)[]
  /**
   * 响应中业务状态码的字段名
   * @defaultValue 'code'
   */
  codeKey?: string
  /**
   * 响应中消息内容的字段名
   * @defaultValue 'message'
   */
  messageKey?: string
  /**
   * 响应中业务数据的字段名
   * @defaultValue 'data'
   */
  dataKey?: string
  /**
   * 是否按 successCodes 校验业务状态码，关闭后任何 2xx 响应都视为成功
   * @description 请求级 `businessCheck` 显式值优先
   * @defaultValue true
   */
  businessCheck?: boolean
  /**
   * 是否按 dataKey 解包业务数据，关闭后调用方拿到原始响应体
   * @description 请求级 `unwrap` 显式值优先；裸资源端点（直接返回数组 / 对象）同时关闭 businessCheck 与 unwrap
   * @defaultValue true
   */
  unwrap?: boolean
}

/**
 * API 认证配置
 * @description 定义认证令牌的来源、格式和请求头配置
 */
export interface ApiAuthConfig {
  /**
   * 是否启用认证
   * @defaultValue false
   */
  enabled?: boolean
  /**
   * 令牌来源类型
   * @defaultValue 'session'
   */
  tokenSource?: Suggest<'session' | 'public-runtime-config'>
  /**
   * 令牌在会话对象中的路径（支持点号分隔的嵌套路径）
   * @defaultValue 'token'
   * @example 'token' | 'user.accessToken' | 'auth.credentials.token'
   */
  sessionTokenPath?: string
  /**
   * 令牌在 runtimeConfig.public 中的路径（支持点号分隔的嵌套路径），仅当 tokenSource 为 'public-runtime-config' 时生效
   * @defaultValue 'apiToken'
   * @example 'llmApiKey' | 'api.token'
   */
  tokenPath?: string
  /**
   * 令牌类型前缀
   * @defaultValue 'Bearer'
   */
  tokenType?: Suggest<'Bearer' | 'Basic' | 'Custom'>
  /**
   * 自定义令牌类型前缀（当 tokenType 为 'Custom' 时使用）
   */
  customTokenType?: string
  /**
   * 认证请求头名称
   * @defaultValue 'Authorization'
   */
  headerName?: string
  /**
   * 401 未授权处理配置
   */
  unauthorized?: {
    /** 是否自动重定向到登录页 @defaultValue true */
    redirect?: boolean
    /** 登录页路径 @defaultValue '/login' */
    loginPath?: string
    /** 是否清除用户会话 @defaultValue true */
    clearSession?: boolean
  }
}

export interface ApiToast extends Partial<Toast> {
  /**
   * 是否显示提示
   * @defaultValue true
   */
  show?: boolean
}

/**
 * 全局 / 端点级的单类型 Toast 配置
 * @description 在 ApiToast 基础上增加方法白名单，请求级配置不含 methods
 */
export interface ApiToastTypeConfig extends ApiToast {
  /**
   * 仅在这些 HTTP 方法上显示（大小写不敏感），未声明表示不限制
   * @example `['POST', 'PUT', 'PATCH', 'DELETE']`
   */
  methods?: Suggest<'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS'>[]
}

/**
 * Toast 提示配置
 * @description 定义成功和错误提示的全局样式和行为
 */
export interface ApiToastConfig {
  /**
   * 是否启用 Toast 提示
   * @defaultValue true
   */
  enabled?: boolean
  /**
   * 成功提示配置
   */
  success?: ApiToastTypeConfig
  /**
   * 错误提示配置
   */
  error?: ApiToastTypeConfig
}

export interface ApiTransportConfig {
  /** 普通请求超时，单位毫秒，默认 15000 */
  timeout?: number
  /** 自动重试次数，默认关闭 */
  retry?: number | false
}

/** 端点公共配置，可在客户端访问 */
export interface ApiEndpointPublicConfig extends ApiTransportConfig {
  /**
   * 端点的基础 URL
   */
  baseURL: string
  /**
   * 端点别名（用于标识）
   */
  alias?: string
  /**
   * 该端点的公开请求头，会进入 public runtimeConfig，服务端与客户端均注入
   * @description 仅用于非机密固定头（如 API 版本、租户标识），机密请用 headers
   */
  publicHeaders?: Record<string, string>
  /**
   * 端点级别的认证配置（覆盖全局配置）
   */
  auth?: ApiAuthConfig
  /**
   * 端点级别的 Toast 配置（覆盖全局配置）
   */
  toast?: ApiToastConfig
  /**
   * 端点级别的响应配置（覆盖全局配置）
   */
  response?: ApiResponseConfig
}
