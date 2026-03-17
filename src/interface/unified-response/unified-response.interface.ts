// 统一响应接口 - 所有响应都有相同字段
export interface UnifiedResponse {
  success: boolean;
  code: number;
  message: string;
  data: any;           // 成功时有数据，失败时为 null
  error: string | null; // 成功时为 null，失败时为错误消息字符串
  pagination: {        // 分页信息，没有分页时为 null
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  } | null;
  timestamp: string;
  path: string;
}

// 成功响应类型
export interface SuccessResponse<T = any> extends UnifiedResponse {
  success: true;
  data: T;
  error: null;         // 成功时 error 固定为 null
  pagination: null;    // 普通成功响应没有分页信息
}

// 错误响应类型
export interface ErrorResponse extends UnifiedResponse {
  success: false;
  data: null;          // 失败时 data 固定为 null
  error: string;       // 失败时 error 为错误消息字符串
  pagination: null;    // 错误响应没有分页信息
}

// 分页数据接口
export interface PaginationData<T = any> {
  items: T[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

// 分页响应类型
export interface PaginatedResponse<T = any> extends UnifiedResponse {
  success:true;
  data: T[];           // 分页数据数组
  error: null;         // 成功时为 null
  pagination: {        // 分页信息
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}