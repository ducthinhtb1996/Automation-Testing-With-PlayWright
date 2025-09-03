import { test, expect } from '@playwright/test';
import { request } from 'http';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Use HTTP POST and Authentication', async ({ request }) => {
    // 4. Create a new booking
    const response = await request.post(`${BASE_URL}/booking`, {
        data: {
            "firstname": "Nguyen",
            "lastname": "Duc Thinh",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2025-08-31",
                "checkout": "2025-09-06"
            },
            "additionalneeds": "Breakfast"
        }
    })
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    // 5. Check response and extract bookingid
    const responseBody = await response.json();
    console.log(responseBody);

    const bookingid = responseBody.bookingid;
    console.log(bookingid);


    // 6. Create an auth token (login)
    const responseAuth = await request.post(`${BASE_URL}/auth`, {
        data: {
            "username": "admin",
            "password": "password123"
        }
    })
    expect(responseAuth.ok()).toBeTruthy();
    expect(responseAuth.status()).toBe(200);
    const responseAuthBody = await responseAuth.json();
    const authToken = responseAuthBody.token;
    console.log('Authen Token: ', authToken);

})