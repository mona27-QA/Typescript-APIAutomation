import { APIRequestContext } from "@playwright/test";
import { APIclient } from "../core/APIClient";

export class Authservice extends APIclient
{
    private token: string| null=null;

    constructor(request:APIRequestContext)
    {
        super('https://dummyjson.com', request)
    }

    async login(username:string, password:string)
    {
        const response= await this.post('/auth/login',{username, password});
        const body= await response.json();
        console.log('Login response', body);
        if(!body.accessToken)
        {
            throw new Error('Token not received');

        }
        this.token= body.accessToken;
        console.log('Token generated', this.token);
        return this.token;
    }
}


//create Auth service class -> calls APiClient constructor - Store Base URL ->
//call login() -> Post() - Receive response -> check accessToken
//1 . if token goes missing - throw error
//2. if token is present - save token - return token