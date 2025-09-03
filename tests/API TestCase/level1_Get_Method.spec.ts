import { test, expect } from '@playwright/test';
import { request } from 'http';

test.describe('API Testing Level 1', () => {

    const BASE_URL = 'https://restful-booker.herokuapp.com';

    test('1.	Get a list of all bookings', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/booking`);
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        console.log(responseBody)
        expect(responseBody.length).toBeGreaterThan(0);

    })

    test('2.	Get details of a specific booking by ID', async ({ request }) => {
        // Get a list of all bookings
        const response = await request.get(`${BASE_URL}/booking`);
        const responseBody = await response.json();

        // GET /booking/{id}
        const bookingID = responseBody[5].bookingid;
        const response1 = await request.get(`${BASE_URL}/booking/${bookingID}`);
        console.log(await response1.json());
        expect(response1.status()).toBe(200);
        expect(response1.ok()).toBeTruthy();

        // Try different IDs, check what happens if it doesn’t exist.
        const differentBookingID = 'abc123456789'
        const response2 = await request.get(`${BASE_URL}/booking/${differentBookingID}`);
        expect(response2.status()).toBe(404);
    })

    test('3.	Search bookings by first name / last name', async ({ request }) => {
        const firstName = 'Jane';
        const lastName = 'Doe';
        const response = await request.get(`${BASE_URL}/booking`, {
            data: {
                firstname: `${firstName}`,
                lastname: `${lastName}`
            }
        });
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        console.log(await response.json())
    })

})