import { inject, isDevMode } from "@angular/core";
import {HttpClient, HttpContext, HttpErrorResponse, HttpEvent, HttpEventType, HttpResponse} from "@angular/common/http";
import { Observable, catchError, map, throwError, filter } from "rxjs";
import { HttpErrorHandler } from "./http.error-handler";
import { ConfigService } from "../../shared/services/config.service";

export const filterHttpResponse = <T extends any>() => (obs: Observable<HttpEvent<T>>) => obs.pipe(
  filter((httpEvent: HttpEvent<T>) => httpEvent.type === HttpEventType.Response),
  map((httpEvent) => (<HttpResponse<T>>httpEvent).body)
);


const trimStr = (str: string, trim: string) => {

  const firstNonTrimIdx = str.split('').findIndex(c => c !== trim);
  const lastNonTrimIdx = str.length - str.split('').reverse().findIndex(c => c !== trim);
  return str.substring(firstNonTrimIdx, lastNonTrimIdx);

}

const joinUrls = (...urlParts: string[]) => {

  return urlParts
    .filter(Boolean)
    .map((urlPart) => trimStr(urlPart, '/'))
    .join('/')
}

export abstract class ApiBaseService {

  abstract get apiKey(): string;

  private readonly _handleHttpError = <T extends any>(errorHandler?: HttpErrorHandler) =>
    <T extends any>(obs: Observable<T>): Observable<T> =>
      obs.pipe(
        catchError((error: HttpErrorResponse) => {

          if (!errorHandler) {
            return throwError(() => ({type: 'error', error}));
          }

          return errorHandler.handleError(error);
        }),
        // filter((passedObj) => (passedObj as any).type !== 'error'),
        map((passedObj) => passedObj as T)
      )

  get apiUrl() {
    const isDev = isDevMode();
    if (isDev) {
      return joinUrls(this._configService.config.api.url, this._configService.config.api.contextRoot)
    }
    return joinUrls(window.location.origin, this._configService.config.api.contextRoot)
  }

  private readonly _configService = inject(ConfigService)
  private readonly _httpClient = inject(HttpClient)
  private readonly _httpErrorHandler = inject(HttpErrorHandler, {optional: true});

  constructor() {
  }

  delete<T extends any>(path: string, params?: { [key: string]: string },) {

    return this._httpClient.delete<T>(this.getFullUrl(path), { params:this._prepareQueryParams(params), observe: 'events', withCredentials: false },)
      .pipe(
        this._handleHttpError(this._httpErrorHandler),
        filterHttpResponse()
      )
  }

  get<T extends any = Object>(path: string, params?: { [key: string]: string | number | boolean, }, options?: {
    withCredentials?: boolean,
    context?: HttpContext
  }) {

    return this._httpClient.get<T>(this.getFullUrl(path), {
      params: this._clearUndefinedParams(params),
      observe: 'events', ...(options || {})
    })
      .pipe(
        this._handleHttpError(this._httpErrorHandler),
        filterHttpResponse()
      )

  }

  post<T extends any = Object>(path: string, body: unknown, params?: { [key: string]: string }) {

    return this._httpClient.post<T>(this.getFullUrl(path), body, {params, observe: 'events'})
      .pipe(
        this._handleHttpError(this._httpErrorHandler),
        filterHttpResponse()
      )

  }

  put<T extends any = Object>(path: string, body?: unknown, params?: { [key: string]: string }) {

    return this._httpClient.put<T>(this.getFullUrl(path), body, {params, observe: 'events'})
      .pipe(
        this._handleHttpError(this._httpErrorHandler),
        filterHttpResponse()
      )

  }


  getFullUrl(path: string) {
    return this.apiUrl + '/' + path;
  }

  private _flattenObjectQueryParams(params: any) {

    if (!params) {
      return params
    }

    return Object.entries(params)
      .flatMap(([key, value]) => {

        if (typeof value === 'object' && !Array.isArray(value)) {
          return Object.entries(value)
        }

        return [[key, value]]
      })
      .reduce<any>((total, [key, value]) => {
          total[key as any] = value;
          return total;
        },
        {}
      )

  }

  private _prepareQueryParams(params: any) {

    const cleared = this._clearUndefinedParams(params);
    return this._flattenObjectQueryParams(cleared);
  }

  private _clearUndefinedParams(params: any) {

    if (!params) {
      return params;
    }

    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined) {
        delete params[key]
      }
    })

    return params;
  }

  readonly setDeepFieldValue = (value: any, deepKey: string, setter: (prevValue: any) => any) => {

    if (!deepKey.includes('.')) {

      if (Array.isArray(value[deepKey])) {
        value[deepKey] = value[deepKey].map(setter);
        return;
      }

      value[deepKey] = setter(value[deepKey]);
      return;
    }

    const [prefix, ...rest] = (deepKey as string).split('.');
    if (!value[prefix]) {
      return;
    }

    if (Array.isArray(value[prefix])) {

      value[prefix].forEach((part: any) => {
        this.setDeepFieldValue(part, rest.join('.'), setter)
      })

      return;
    }

    this.setDeepFieldValue(value[prefix], rest.join('.'), setter)
  }

}
