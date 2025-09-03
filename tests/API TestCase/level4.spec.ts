import { test, expect } from '@playwright/test';
import { request } from 'http';

test.describe('', () => {
    const BASE_URL = 'https://restful-booker.herokuapp.com';

    // 10.	Try accessing a booking with an invalid ID
    test('10.	Try accessing a booking with an invalid ID', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/booking/abc1234`);
        console.log('Status: ', response.status());
    })

    // 11.	Try creating a booking with missing fields
    test('11.	Try creating a booking with missing fields', async ({ request }) => {
        const createBooking = await request.post(`${BASE_URL}/booking`, {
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
    })

    // 12.	Try updating or deleting a booking without authentication
    test('12.	Try updating or deleting a booking without authentication', async ({ request }) => {
        const responseAuth = await request.post(`${BASE_URL}/auth`, {
            data: {
                "username": "admin",
                "password": "password123"
            }
        })
        const responseAuthBody = await responseAuth.json();
        const authToken = responseAuthBody.token;
        const updateBooking = await request.put(`${BASE_URL}/booking/221`, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                // 'Cookie': `token=${authToken}`
            },
            data: {
                "firstname": "Thinh_Edit",
                "lastname": "Nguyen Edit",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            }
        })
    })

})