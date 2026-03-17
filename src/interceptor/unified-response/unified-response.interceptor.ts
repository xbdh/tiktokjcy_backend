// import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
// import { Observable } from 'rxjs';

// @Injectable()
// export class UnifiedResponseInterceptor implements NestInterceptor {
//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     return next.handle();
//   }
// }

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';
import { 
  UnifiedResponse, 
  SuccessResponse, 
  PaginatedResponse,
  PaginationData 
} from 'src/interface/unified-response/unified-response.interface';

@Injectable()
export class UnifiedResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<UnifiedResponse> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    
    return next.handle().pipe(
      map((data) => {
        // 检查是否是分页数据格式
        const isPaginatedData = this.isPaginationData(data);
        
        // 基础响应信息
        const baseResponse = {
          //success: true,
          code: response.statusCode,
          message: 'success',
          timestamp: new Date().toISOString(),
          path: request.url,
        };

        // 如果是分页数据，构建分页响应
        if (isPaginatedData) {
          const paginatedResponse: PaginatedResponse = {
            ...baseResponse,
            success: true, // Ensure 'success' is the literal 'true'
            data: data.items,
            error: null,         // 成功时 error 为 null
            pagination: data.pagination,
          };
          return paginatedResponse;
        }

        // 普通成功响应
        const successResponse: SuccessResponse = {
          ...baseResponse,
          success: true, // Ensure 'success' is the literal 'true'
          data: data,
          error: null,           // 成功时 error 为 null
          pagination: null,      // 普通响应没有分页信息
        };

        return successResponse;
      }),
    );
  }

  /**
   * 检查数据是否为分页格式
   */
  private isPaginationData(data: any): data is PaginationData {
    return (
      data &&
      typeof data === 'object' &&
      Array.isArray(data.items) &&
      data.pagination &&
      typeof data.pagination === 'object' &&
      typeof data.pagination.total === 'number' &&
      typeof data.pagination.page === 'number' &&
      typeof data.pagination.pageSize === 'number' &&
      typeof data.pagination.totalPages === 'number'
    );
  }
}
