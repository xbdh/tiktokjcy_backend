import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ErrorResponse } from 'src/interface/unified-response/unified-response.interface';

@Catch()
export class UnifiedExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(UnifiedExceptionFilter.name);

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    
    let status: number;
    let message: string;

    // 处理不同类型的异常
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object') {
        // 支持多种消息格式
        message = (exceptionResponse as any).message || 
                  (exceptionResponse as any).error || 
                  exception.message;
      } else {
        message = exception.message;
      }
    } else {
      // 处理非 HTTP 异常（如系统错误、数据库错误等）
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = exception.message || 'Internal server error';
      
      // 记录系统错误日志
      // this.logger.error(
      //   `Unhandled exception: ${exception.message}`,
      //   exception.stack,
      //   `${request.method} ${request.url}`,
      // );

      this.logger.error(
        `Unhandled exception: ${exception.message}`,

        `${request.method} ${request.url}`,
      );
    }

    // 构建统一错误响应
    const errorResponse: ErrorResponse = {
      success: false,
      code: status,
      message: message,
      data: null,              // 失败时 data 为 null
      error: message,          // 失败时 error 为错误消息字符串
      pagination: null,        // 错误响应没有分页信息
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    //记录错误日志（HTTP 异常使用 warn 级别）
    if (exception instanceof HttpException) {
      this.logger.warn(
        `HTTP Exception: ${status} - ${message}`,
        `${request.method} ${request.url}`,
      );
    }

    // 统一返回 HTTP 200 状态码
    response.status(200).json(errorResponse);
  }
}