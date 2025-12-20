import {
  Catch,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';

@Catch()
export class GraphqlExceptionFilter implements GqlExceptionFilter {
  catch(exception: unknown) {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse() as any;
      console.log('GraphqlExceptionFilter caught an exception:', status, response);

      return new GraphQLError(
        response?.message || exception.message,
        {
          extensions: {
            code: this.toApolloCode(status),
            statusCode: status,
          },
        },
      );
    }

    return new GraphQLError('Internal server error', {
      extensions: { code: 'INTERNAL_SERVER_ERROR' },
    });
  }

  private toApolloCode(status: number) {
    console.log('Mapping HTTP status to Apollo code:', status); 
    switch (status) {
      case HttpStatus.UNAUTHORIZED:
        return 'UNAUTHENTICATED';
      case HttpStatus.FORBIDDEN:
        return 'FORBIDDEN';
      case HttpStatus.BAD_REQUEST:
        return 'BAD_USER_INPUT';
      default:
        return 'INTERNAL_SERVER_ERROR';
    }
  }
}
