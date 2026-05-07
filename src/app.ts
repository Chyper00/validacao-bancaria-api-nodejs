import express, { Request, Response } from "express";

import { validateTransactions } from "./services/transactionValidationService";
import { TransactionsPayload } from "./types/transaction";

export const app = express();

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.post(
  "/transactions",
  (req: Request<unknown, unknown, TransactionsPayload>, res: Response) => {
    const payload = req.body;
    const results = validateTransactions(payload);

    res.status(200).json({
      account: payload.account,
      results,
    });
  },
);

app.post(
  "/transacoes",
  (req: Request<unknown, unknown, TransactionsPayload>, res: Response) => {
    const payload = req.body;
    const results = validateTransactions(payload);

    res.status(200).json({
      account: payload.account,
      results,
    });
  },
);
