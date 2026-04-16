import { test, expect } from "@playwright/test"

test("Delete Example", async ({ request }) => {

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

  console.log("****************************")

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

  console.log(newBookingResponseJson)

  const bookingID = newBookingResponseJson.bookingid;

  console.log("New Booking ID is", bookingID);

  console.log("****************************")

  const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
    headers: { "Content-type": "application/json", "Cookie": `token=${authToken}` },
  })

  expect(deleteResponse.status()).toBe(201);
  expect(deleteResponse.statusText()).toBe("Created");

  const getResponse = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingID}`);

  expect(getResponse.status()).toBe(404);
})