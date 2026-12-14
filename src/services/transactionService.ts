import { supabase } from "../lib/supabase";

export interface CreateTransactionInput {
  userId?: string;
  direction: "USDT_TO_PM" | "PM_TO_USDT";
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  network: string;
  walletAddress?: string;
  eVoucher?: string;
  activationCode?: string;
  txId?: string;
  status: "success" | "unsuccess";
}

export interface TransactionRecord {
  id: string;
  user_id: string | null;
  direction: "USDT_TO_PM" | "PM_TO_USDT";
  from_currency: string;
  to_currency: string;
  amount: number;
  network: string;
  wallet_address: string | null;
  e_voucher: string | null;
  activation_code: string | null;
  tx_id: string | null;
  status: "success" | "unsuccess";
  created_at: string;
}

export const saveTransaction = async (input: CreateTransactionInput) => {
  const { error } = await supabase.from("transactions").insert({
    user_id: input.userId ?? null,
    direction: input.direction,
    from_currency: input.fromCurrency,
    to_currency: input.toCurrency,
    amount: input.amount,
    network: input.network,
    wallet_address: input.walletAddress || null,
    e_voucher: input.eVoucher || null,
    activation_code: input.activationCode || null,
    tx_id: input.txId || null,
    status: input.status,
  });

  if (error) {
    console.error("Failed to save transaction:", error.message);
  }
};

export const getUserTransactions = async (
  userId: string
): Promise<TransactionRecord[]> => {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch transactions:", error.message);
    return [];
  }

  return (data as TransactionRecord[]) ?? [];
};