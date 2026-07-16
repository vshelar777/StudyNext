import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      message =
        typeof res === 'string'
          ? res
          : (res as any).message;
    }

    // 🔥 Log full error internally
    // this.logger.error({
    //   path: request.url,
    //   method: request.method,
    //   statusCode: status,
    //   message,
    //   stack: (exception as any)?.stack,
    // });

    response.status(status).json({
      success: false,
      statusCode: status,
      message:
        process.env.NODE_ENV === 'production'
          ? 'Something went wrong'
          : message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}