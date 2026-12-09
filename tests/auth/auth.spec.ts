import {test, expect} from '@playwright/test';
import { request } from 'node:http';
import { Authservice } from '../../src/api/services/AuthService';

test('Login with wrong password returns 401 error', async({request})=>
{
    const auth = new Authservice(request);
    const response= await auth.get('https://dummyjson.com/auth/login', {username:'abcd', password:'Wrong'});

    expect(response.status()).toBe(401);
    const body= await response.json();
    expect(body).toHaveProperty('message');
    expect(body.message).toContain('Invalid Credentials');
    console.log(body.json);

})