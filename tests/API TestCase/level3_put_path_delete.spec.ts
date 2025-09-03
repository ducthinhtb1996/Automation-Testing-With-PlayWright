import { test, expect } from '@playwright/test';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Level 3: Update & Delete (requires auth)', async ({ request }) => {
    // get access token
    const responseAuth = await request.post(`${BASE_URL}/auth`, {
        data: {
            "username": "admin",
            "password": "password123"
        }
    })
    const responseAuthBody = await responseAuth.json();
    const authToken = responseAuthBody.token;

    // 7.	Update a booking using PUT
    const updateBooking = await request.put(`${BASE_URL}/booking/221`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${authToken}`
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
    const updateBookingBody = await updateBooking.json();
    expect(updateBookingBody).toHaveProperty("firstname", "Thinh_Edit");
    expect(updateBooking.ok()).toBeTruthy();
    expect(updateBooking.status()).toBe(200);

    // 8.	Partially update a booking using PATCH
    const partiallyUpdate = await request.patch(`${BASE_URL}/booking/221`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${authToken}`
        },
        data: {
            "bookingdates": {
                "checkin": "2018-01-02",
                "checkout": "2019-01-02"
            }
        }
    })
    const partiallyUpdateBody = await partiallyUpdate.json();
    expect(partiallyUpdate.ok()).toBeTruthy();
    expect(partiallyUpdate.status()).toBe(200);
    expect(partiallyUpdateBody.bookingdates).toHaveProperty("checkout", "2019-01-02");


    // 9.	Delete a booking
    const deleteBooking = await request.delete(`${BASE_URL}/booking/3653`, {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${authToken}`
        }
    })
    const deleteBookingBody = await deleteBooking.json();
    expect(deleteBooking.ok()).toBeTruthy();
    expect(deleteBooking.status()).toBe(404);

})