import request from "supertest";

import { app } from "../app";

describe("POST /transactions", () => {
  it("returns validation errors for each transaction", async () => {
    const response = await request(app).post("/transactions").send({
      account: 9999,
      transactions: [
        {
          dtTransaction: "20260311",
          description: "Payment",
          value: 150.5,
        },
        {
          dtTransaction: "29990101",
          description: "xy",
          value: 0,
        },
      ],
    });

    expect(response.status).toBe(200);
    expect(response.body.account).toBe(9999);
    expect(response.body.results).toHaveLength(2);
    expect(response.body.results[0].errors).toEqual([]);
    expect(response.body.results[1].errors).toEqual([
      "value must be positive",
      "dtTransaction cannot be in the future",
      "description must have at least 3 characters",
    ]);
  });
});
