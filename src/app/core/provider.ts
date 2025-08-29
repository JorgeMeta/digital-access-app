import {
  provideHttpClient,
  withInterceptors,
  HttpRequest,
  HttpEvent,
  HttpHandlerFn,
} from '@angular/common/http';
import { Observable } from 'rxjs';

export const CORE_PROVIDERS = [
  provideHttpClient(
    withInterceptors([
      (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
        const authToken = localStorage.getItem('token') ?? '';
        const authReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${authToken}`,
          },
        });
        return next(authReq);
      },
    ])
  ),
];
