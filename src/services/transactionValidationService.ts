import {
  Transaction,
  TransactionValidationResult,
  TransactionsPayload,
} from "../types/transaction";

function parseDateYYYYMMDD(value: string): Date | null {
  if (!/^\d{8}$/.test(value)) {
    return null;
  }

  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(4, 6));
  const day = Number(value.slice(6, 8));
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

function isPrime(value: number): boolean {
  if (!Number.isInteger(value) || value <= 1) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(value); i += 1) {
    if (value % i === 0) {
      return false;
    }
  }

  return true;
}

function formatDateYYYYMMDD(date: Date): string {
  const year = date.getUTCFullYear().toString();
  const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = date.getUTCDate().toString().padStart(2, "0");
  return `${year}${month}${day}`;
}

function getTomorrowUTCString(): string {
  const today = new Date();
  const tomorrowUtc = new Date(
    Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate() + 1,
    ),
  );
  return formatDateYYYYMMDD(tomorrowUtc);
}

function validateTransaction(transaction: Transaction): string[] {
  const errors: string[] = [];
  const trimmedDescription = transaction.description.trim();
  const isStockBuy = trimmedDescription === "Stock buy";

  if (transaction.value <= 0) {
    errors.push("value must be positive");
  }

  const parsedDate = parseDateYYYYMMDD(transaction.dtTransaction);
  if (!parsedDate) {
    errors.push("dtTransaction must be a valid date in YYYYMMDD format");
  } else {
    const today = new Date();
    const todayUtc = Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate(),
    );

    if (parsedDate.getTime() > todayUtc && !isStockBuy) {
      errors.push("dtTransaction cannot be in the future");
    }
  }

  if (trimmedDescription.length < 3) {
    errors.push("description must have at least 3 characters");
  }

  if (trimmedDescription === "Investiment" && transaction.value <= 1000) {
    errors.push("Investiment value must be greater than 1000");
  }

  if (isStockBuy) {
    if (transaction.value % 3 !== 0) {
      errors.push("Stock buy value must be divisible by 3");
    }

    if (transaction.dtTransaction !== getTomorrowUTCString()) {
      errors.push("Stock buy dtTransaction must be D+1");
    }
  }

  if (trimmedDescription === "ICPA" && isPrime(transaction.value)) {
    errors.push("ICPA value cannot be a prime number");
  }

  return errors;
}

export function validateTransactions(
  payload: TransactionsPayload,
): TransactionValidationResult[] {
  return payload.transactions.map((transaction) => ({
    transaction,
    errors: validateTransaction(transaction),
  }));
}
