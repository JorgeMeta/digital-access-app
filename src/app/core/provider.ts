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
      (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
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
