import { validateTransactions } from "./transactionValidationService";

function getTomorrowUTCString(): string {
  const today = new Date();
  const tomorrowUtc = new Date(
    Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate() + 1,
    ),
  );

  const year = tomorrowUtc.getUTCFullYear().toString();
  const month = (tomorrowUtc.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = tomorrowUtc.getUTCDate().toString().padStart(2, "0");
  return `${year}${month}${day}`;
}

describe("validateTransactions", () => {
  it("returns errors per transaction when data is invalid", () => {
    const result = validateTransactions({
      account: 9999,
      transactions: [
        {
          dtTransaction: "29990101",
          description: "ab",
          value: -1,
        },
        {
          dtTransaction: "20260310",
          description: "Transfer",
          value: 200,
        },
      ],
    });

    expect(result[0].errors).toEqual([
      "value must be positive",
      "dtTransaction cannot be in the future",
      "description must have at least 3 characters",
    ]);
    expect(result[1].errors).toEqual([]);
  });

  it("validates Investiment, Stock buy and ICPA business rules", () => {
    const tomorrow = getTomorrowUTCString();

    const result = validateTransactions({
      account: 9999,
      transactions: [
        {
          dtTransaction: "20260310",
          description: "Investiment",
          value: 1000,
        },
        {
          dtTransaction: "20260310",
          description: "Stock buy",
          value: 10,
        },
        {
          dtTransaction: "20260310",
          description: "ICPA",
          value: 11,
        },
        {
          dtTransaction: tomorrow,
          description: "Stock buy",
          value: 12,
        },
      ],
    });

    expect(result[0].errors).toEqual([
      "Investiment value must be greater than 1000",
    ]);
    expect(result[1].errors).toEqual([
      "Stock buy value must be divisible by 3",
      "Stock buy dtTransaction must be D+1",
    ]);
    expect(result[2].errors).toEqual(["ICPA value cannot be a prime number"]);
    expect(result[3].errors).toEqual([]);
  });
});
