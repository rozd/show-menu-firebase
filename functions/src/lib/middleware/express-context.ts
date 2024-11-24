import {AsyncLocalStorage} from "async_hooks";
import {Request, Response} from "express";

export class RequestContext<TRequest = any, TResponse = any> {
  static storage = new AsyncLocalStorage<RequestContext>();

  static get currentContext(): RequestContext | undefined {
    return this.storage.getStore();
  }

  constructor(public readonly req: TRequest, public readonly res: TResponse) {}
}

export default function context() {
  return function (request: Request, response: Response, next: () => void) {
    RequestContext.storage.run(new RequestContext(request, response), next);
  };
}
