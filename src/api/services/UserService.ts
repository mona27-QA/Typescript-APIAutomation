import { APIRequestContext } from "@playwright/test";
import { APIclient } from "../core/APIClient";

export class UserService extends APIclient {
    private token: string | null = null;

    constructor(request: APIRequestContext, token: string) {
        super('https://dummyjson.com', request);
        this.token = token;
    }

    async getProfile() {
        return await super.get('/auth/me', {
            Authorization: `Bearer ${this.token}`
        });
    }

    async getprofile() {
        return this.getProfile();
    }
}