import { APIRequestContext } from "@playwright/test";

export class APIclient {
    readonly baseurl: string;
    readonly request: APIRequestContext;

    constructor(baseURL: string, request: APIRequestContext) {
        this.baseurl = baseURL;
        this.request = request;
    }

    async get(endpoint: string, headers?: Record<string, string>) {
        return this.request.get(`${this.baseurl}${endpoint}`, { headers });
    }

    async post(endpoint: string, data?: Record<string, unknown>, headers?: Record<string, string>) {
        return this.request.post(`${this.baseurl}${endpoint}`, { data, headers });
    }
}