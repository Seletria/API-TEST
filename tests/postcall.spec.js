import { test, expect } from "@playwright/test";

test("Post Call Example With Token", async ({ request }) => {
  const authdata = {
    "username": "admin",
    "password": "password123"
  }

  const response = await request.post("https://restful-booker.herokuapp.com/auth", {
    headers: { "Content-Type": "application/json" },
    data: authdata
  })

  const responseData = await response.json();
  // console.log(response.status());
  // console.log(await response.json());

  expect(responseData.token).not.toBeNull();
});

test("Post Call Example Booking ID", async ({ request }) => {
  const bookingData = {
    "firstname": "Jim",
    "lastname": "Brown",
    "totalprice": 111,
    "depositpaid": true,
    "bookingdates": {
      "checkin": "2018-01-01",
      "checkout": "2019-01-01"
    },
    "additionalneeds": "Breakfast"
  }

  const response = await request.post("https://restful-booker.herokuapp.com/booking", {
    headers: { "Content-Type": "application/json" },
    data: bookingData
  })

  console.log(response.status());

  const responseData = await response.json();
  console.log(responseData);
  expect(responseData.bookingid).not.toBeNull();
  expect(responseData.booking.firstname).toBe(bookingData.firstname);
  // expect(responseData.booking.firstname).toBe("esra");
}); 