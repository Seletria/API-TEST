import { test, expect } from "@playwright/test"

test("Put Example", async ({ request }) => {

  const authData = {
    "username": "admin",
    "password": "password123"
  };

  const response = await request.post("https://restful-booker.herokuapp.com/auth", {
    headers: { "Content-type": "application/json" }, data: authData
  })

  const jsonresp = await response.json();
  const authToken = jsonresp.token;

  console.log('Token is', authToken);

  const newBookingData = {
    "firstname": "Esra",
    "lastname": "Brown",
    "totalprice": 222,
    "depositpaid": true,
    "bookingdates": {
      "checkin": "2018-01-01",
      "checkout": "2019-01-01"
    },
    "additionalneeds": "Breakfast"
  };

  const newBookingResponse = await request.post("https://restful-booker.herokuapp.com/booking", {
    headers: { "Content-type": "application/json" },
    data: newBookingData
  });
  const newBookingResponseJson = await newBookingResponse.json();
  const bookingID = newBookingResponseJson.bookingid;

  console.log("New Booking ID is", bookingID);

  const updatingBookingData = {
    "firstname": "Dogucan",
    "lastname": "Durmuslar",
    "totalprice": 333,
    "depositpaid": false,
    "bookingdates": {
      "checkin": "2025-01-01",
      "checkout": "2026-02-01"
    },
    "additionalneeds": "Breakfast"
  };

  const updatedResponse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
    headers: { "Content-type": "application/json", "Accept": "application/json", "Cookie": `token=${authToken}` },
    data: updatingBookingData
  })

  const updatedResponseJson = await updatedResponse.json();

  console.log(updatedResponseJson)
})