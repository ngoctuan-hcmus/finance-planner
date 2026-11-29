"use client";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { CATEGORY_BADGES, CATEGORY_LABELS, formatVND } from "@/lib/finance";
import { deleteTransaction } from "./actions";
import { TransactionForm, type TransactionInitial } from "./transaction-form";

export function TransactionItem({ item }: { item: TransactionInitial }) {
  const [editing, setEditing] = useState(false);
  const [pending, startTransition] = useTransition();

  if (editing) {
    return (
      <li className="list-none">
        <TransactionForm initial={item} onDone={() => setEditing(false)} />
      </li>
    );
  }

  function handleDelete() {
    startTransition(async () => {
      const res = await deleteTransaction(item.id);
      if (res.ok) toast.success(res.message);
      else toast.error(res.message);
    });
  }

  const isIncome = item.type === "INCOME";

  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border p-3.5">
      <div className="grid gap-1">
        <p className="font-semibold">{item.description}</p>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`${CATEGORY_BADGES[item.category]} inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold`}
          >
            {CATEGORY_LABELS[item.category]}
          </span>
          <span className="opacity-75">{item.date}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`font-bold tabular-nums ${
            isIncome
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-red-700 dark:text-red-400"
          }`}
        >
          {isIncome ? "+" : "−"}
          {formatVND(item.amount)}
        </span>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="px-2.5 py-1 text-xs"
        >
          Sửa
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={handleDelete}
          className="px-2.5 py-1 text-xs text-red-600 dark:text-red-400 disabled:opacity-50"
        >
          {pending ? "..." : "Xoá"}
        </button>
      </div>
    </li>
  );
}