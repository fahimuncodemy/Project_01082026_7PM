import {test, expect} from '@playwright/test';

let random= Math.floor(Math.random() * 1000000); // Generate a random number between 0 and 999999

export const  customTest= test.extend({
    testData: {
        UserRole: 'Blood Bank',
        BussName: 'Test Business',
        UserName: `test${Date.now()}User`,
        Email: `test${random}@yopmail.com`,
        Password: 'Test@1234',
    }
});

export{expect};