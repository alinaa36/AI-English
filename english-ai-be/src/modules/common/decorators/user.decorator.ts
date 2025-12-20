import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const User = createParamDecorator(
  (data: string, ctx: ExecutionContext) => {
    let request;
    const gqlContext = GqlExecutionContext.create(ctx);
    request = gqlContext.getContext().req;

    const user = request.user;
    return data ? user?.[data] : user;
  },
);
