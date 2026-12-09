import { test as base } from '@playwright/test';
import { Authservice } from '../services/AuthService';
import { UserService } from '../services/UserService';

type MyFixture = { userservice: UserService };

export const test = base.extend<MyFixture>({
    userservice: async ({ request }, use) => {
        const authService = new Authservice(request);
        const token = await authService.login('emilys', 'emilyspass');

        if (!token) {
            throw new Error('Authentication token was not returned');
        }

        const userService = new UserService(request, token);
        await use(userService);
    }
});

export { expect } from '@playwright/test';
//uname - incorrect, pwd - correct - token will not generate
//uname - correct, pwd - incorrect - token will not generate
//both incorrect - token will not generate
//token generate - getProfile
//Suite - 45 mins, token - 30 mins
//31st min Suite token - 401 unauthorized
//0-30 mins token is valid - request succeeding
//refresh token -login - retry all requests
//Token (Auth service) -> API Request endpoint

//Token generation - Authservice.ts (correct username & password)
//Token storage - UserService.ts
//TOken expiration - Server 
//Token refresh - fixtures is ensuring refresh token - reinforcing the steps from beginning
//401 unauthorized - authentication is missing or invalid or token is invalid