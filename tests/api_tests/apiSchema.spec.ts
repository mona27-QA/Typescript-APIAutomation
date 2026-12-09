import {test, expect} from '@playwright/test';
import {json, z} from 'zod';

const UserSchema = z.object({
    id: z.number(),
    name: z.string(),
    username: z.string(),
    email: z.string(),
    address: z.object({
        street: z.string(),
        suite: z.string(),
        city: z.string(),
        zipcode: z.string()
    }),
    phone: z.string(),
    website: z.string()
});

test('API Schema Validation', async({request})=>
{
    const response= await request.get('https://jsonplaceholder.typicode.com/users/1'
);

expect(response.status()).toBe(200);

const responseBody=await response.json();
const ValidationResult= UserSchema.safeParse(responseBody);
expect(
        ValidationResult.success,
        JSON.stringify(ValidationResult.success ? {} : ValidationResult.error.format())
    ).toBe(true);

    console.log('API Schema Validation Passed!');

})