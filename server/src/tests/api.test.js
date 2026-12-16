import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import app from "../../server.js";
import { signToken, verifyToken } from "../utils/jwt.js";

const startTestServer = () =>
  new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });

test("JWT signToken and verifyToken roundtrip", () => {
  const token = signToken("507f1f77bcf86cd799439011");
  const decoded = verifyToken(token);
  assert.equal(decoded.id, "507f1f77bcf86cd799439011");
});

test("API routes respond properly without DB dependency where applicable", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.status, "OK");

    const hotelsRes = await fetch(`${baseUrl}/api/hotels?destination=Goa`);
    assert.equal(hotelsRes.status, 200);
    const hotelsJson = await hotelsRes.json();
    assert.ok(Array.isArray(hotelsJson));
    assert.ok(hotelsJson.length > 0);
    assert.ok(hotelsJson[0].name.includes("Goa"));

    const registerValidationRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Test", email: "test@example.com", password: "123" }),
    });
    assert.equal(registerValidationRes.status, 400);

    const profileAuthRes = await fetch(`${baseUrl}/api/auth/profile`);
    assert.equal(profileAuthRes.status, 401);

    const myBookingsAuthRes = await fetch(`${baseUrl}/api/bookings/my`);
    assert.equal(myBookingsAuthRes.status, 401);

    const enquiryValidationRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: "Test" }),
    });
    assert.equal(enquiryValidationRes.status, 400);

    const notFoundRes = await fetch(`${baseUrl}/api/does-not-exist`);
    assert.equal(notFoundRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
