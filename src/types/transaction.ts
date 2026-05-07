export interface Transaction {
  dtTransaction: string;
  description: string;
  value: number;
}

export interface TransactionsPayload {
  account: number;
  transactions: Transaction[];
}

export interface TransactionValidationResult {
  transaction: Transaction;
  errors: string[];
}
