/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface DsDosageDrugs {
  adult_dose?: number;
  concentration?: number;
  created_at?: string;
  creator?: DsUser;
  creator_id?: number;
  description?: string;
  id?: number;
  image_key?: string;
  status?: string;
  title?: string;
  video_key?: string;
}

export interface DsDrugFeedSerializer {
  adult_dose?: number;
  concentration?: number;
  created_at?: string;
  creator?: DsUser;
  creator_id?: number;
  description?: string;
  id?: number;
  image_key?: string;
  is_liked?: boolean;
  like_count?: number;
  status?: string;
  title?: string;
  video_key?: string;
}

export interface DsDrugListSerializer {
  adult_dose?: number;
  concentration?: number;
  created_at?: string;
  creator?: DsUser;
  creator_id?: number;
  description?: string;
  id?: number;
  image_key?: string;
  is_liked?: boolean;
  is_mine?: boolean;
  like_count?: number;
  status?: string;
  title?: string;
  video_key?: string;
}

export interface DsUser {
  id?: number;
  is_moderator?: boolean;
  login?: string;
}

export interface HandlerDrugFeedResponse {
  data?: DsDrugFeedSerializer;
  /** @example "success" */
  status?: string;
}

export interface HandlerDrugListResponse {
  data?: DsDrugListSerializer[];
  /** @example "success" */
  status?: string;
}

export interface HandlerDrugResponse {
  data?: DsDosageDrugs;
  /** @example "опубликовано" */
  message?: string;
  /** @example "success" */
  status?: string;
}

export interface HandlerErrorResponse {
  /** @example "описание ошибки" */
  message?: string;
  /** @example "error" */
  status?: string;
}

export interface HandlerLikeRequest {
  /** @example 1 */
  value?: 0 | 1;
}

export interface HandlerLikeResponse {
  /** @example true */
  is_liked?: boolean;
  /** @example 3 */
  like_count?: number;
  /** @example "success" */
  status?: string;
}

export interface HandlerLoginData {
  /** @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." */
  access_token?: string;
  /** @example 3600 */
  expires_in?: number;
  /** @example "Bearer" */
  token_type?: string;
  user?: HandlerUserInfo;
}

export interface HandlerLoginRequest {
  /** @example "test" */
  login?: string;
  /** @example "test123" */
  password?: string;
}

export interface HandlerLoginResponse {
  data?: HandlerLoginData;
  /** @example "success" */
  status?: string;
}

export interface HandlerPublishRequest {
  /** @example 15 */
  adult_dose?: number;
  /** @example 2.4 */
  concentration_percent?: number;
  /** @example "Жаропонижающее и обезболивающее средство" */
  description?: string;
  /** @example "Парацетамол" */
  title?: string;
}

export interface HandlerRegisterRequest {
  /** @example "ivanov" */
  login?: string;
  /** @example "secret123" */
  password?: string;
}

export interface HandlerRegisterResponse {
  data?: HandlerUserInfo;
  /** @example "success" */
  status?: string;
}

export interface HandlerSuccessResponse {
  /** @example "выполнено" */
  message?: string;
  /** @example "success" */
  status?: string;
}

export interface HandlerUserInfo {
  /** @example 2 */
  id?: number;
  /** @example "ivanov" */
  login?: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "http://localhost:8090/api",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Dosage Drugs API
 * @version 1.0
 * @baseUrl http://localhost:8090/api
 * @contact
 *
 * Веб-сервис дозирования лекарств для детей. Чтение доступно гостю, методы создателя — по JWT.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  dosageDrugs = {
    /**
     * @description Доступно гостю. Поиск по названию и фильтр по дозе. Для авторизованного пользователя заполняются is_mine и is_liked.
     *
     * @tags dosage_drugs
     * @name ListDrugs
     * @summary Список опубликованных препаратов
     * @request GET:/dosage_drugs
     */
    listDrugs: (
      query?: {
        /** Поиск по названию */
        search?: string;
        /** Доза от, мг/кг */
        dose_min?: number;
        /** Доза до, мг/кг */
        dose_max?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<HandlerDrugListResponse, HandlerErrorResponse>({
        path: `/dosage_drugs`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Создатель загружает название, фото и видео (файлы уходят в MinIO). Поле creator_id заполняется автоматически из JWT.
     *
     * @tags dosage_drugs
     * @name CreateDrug
     * @summary Создание черновика препарата
     * @request POST:/dosage_drugs
     * @secure
     */
    createDrug: (
      data: {
        /** Название препарата */
        title: string;
        /**
         * Фото
         * @format binary
         */
        image?: File;
        /**
         * Видео
         * @format binary
         */
        video?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<HandlerDrugResponse, HandlerErrorResponse>({
        path: `/dosage_drugs`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Возвращает незавершённый черновик препарата авторизованного создателя.
     *
     * @tags dosage_drugs
     * @name GetDraft
     * @summary Черновик текущего пользователя
     * @request GET:/dosage_drugs/draft
     * @secure
     */
    getDraft: (params: RequestParams = {}) =>
      this.request<HandlerDrugResponse, HandlerErrorResponse>({
        path: `/dosage_drugs/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Без id — первый опубликованный препарат; с id — выбранный; с id и next=true — следующий после указанного (по кругу). Доступно гостю; is_liked заполняется только для авторизованного.
     *
     * @tags dosage_drugs
     * @name GetFeedDrug
     * @summary Лента препаратов
     * @request GET:/dosage_drugs/feed
     */
    getFeedDrug: (
      query?: {
        /** ID препарата */
        id?: number;
        /** Вернуть следующий после id */
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<HandlerDrugFeedResponse, HandlerErrorResponse>({
        path: `/dosage_drugs/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Меняет статус на «Удален». Только владелец.
     *
     * @tags dosage_drugs
     * @name DeleteDrug
     * @summary Логическое удаление препарата
     * @request DELETE:/dosage_drugs/{id}
     * @secure
     */
    deleteDrug: (id: number, params: RequestParams = {}) =>
      this.request<HandlerSuccessResponse, HandlerErrorResponse>({
        path: `/dosage_drugs/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description value=1 ставит лайк, value=0 снимает. Доступно авторизованному пользователю.
     *
     * @tags dosage_drugs
     * @name LikeDrug
     * @summary Поставить или снять лайк
     * @request POST:/dosage_drugs/{id}/like
     * @secure
     */
    likeDrug: (
      id: number,
      body: HandlerLikeRequest,
      params: RequestParams = {},
    ) =>
      this.request<HandlerLikeResponse, HandlerErrorResponse>({
        path: `/dosage_drugs/${id}/like`,
        method: "POST",
        body: body,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Заполняет дозу, концентрацию и описание и переводит препарат в статус «опубликован». Только владелец.
     *
     * @tags dosage_drugs
     * @name PublishDrug
     * @summary Публикация препарата
     * @request PUT:/dosage_drugs/{id}/publish
     * @secure
     */
    publishDrug: (
      id: number,
      body: HandlerPublishRequest,
      params: RequestParams = {},
    ) =>
      this.request<HandlerDrugResponse, HandlerErrorResponse>({
        path: `/dosage_drugs/${id}/publish`,
        method: "PUT",
        body: body,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  users = {
    /**
     * @description Проверяет логин и пароль, выдаёт JWT. Токен возвращается в теле ответа и дополнительно ставится в HttpOnly-cookie access_token. Доступно гостю.
     *
     * @tags users
     * @name LoginCreate
     * @summary Аутентификация
     * @request POST:/users/login
     */
    loginCreate: (body: HandlerLoginRequest, params: RequestParams = {}) =>
      this.request<HandlerLoginResponse, HandlerErrorResponse>({
        path: `/users/login`,
        method: "POST",
        body: body,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Помещает текущий JWT в blacklist Redis (до истечения его срока) и сбрасывает cookie. Доступно создателю.
     *
     * @tags users
     * @name LogoutCreate
     * @summary Деавторизация
     * @request POST:/users/logout
     * @secure
     */
    logoutCreate: (params: RequestParams = {}) =>
      this.request<HandlerSuccessResponse, HandlerErrorResponse>({
        path: `/users/logout`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Создаёт нового пользователя. Пароль хранится в виде bcrypt-хеша. Доступно гостю.
     *
     * @tags users
     * @name RegisterCreate
     * @summary Регистрация пользователя
     * @request POST:/users/register
     */
    registerCreate: (
      body: HandlerRegisterRequest,
      params: RequestParams = {},
    ) =>
      this.request<HandlerRegisterResponse, HandlerErrorResponse>({
        path: `/users/register`,
        method: "POST",
        body: body,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
}
