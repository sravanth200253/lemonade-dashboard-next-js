"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Props = {
  goToNextTab: () => void;
};

type RowType = {
  id: number;
  item: string;
  qty: string;
  price: string;
};

export default function PnLTab({ goToNextTab }: Props) {

  /* ---------------- INCOME ROWS ---------------- */
  const [incomeRows, setIncomeRows] = useState<RowType[]>([
    {
      id: 1,
      item: "",
      qty: "",
      price: "",
    },
  ]);

  /* ---------------- EXPENSE ROWS ---------------- */
  const [expenseRows, setExpenseRows] = useState<RowType[]>([
    {
      id: 1,
      item: "",
      qty: "",
      price: "",
    },
  ]);

  /* ---------------- UPDATE ROW ---------------- */
  const updateRow = (
    type: "income" | "expense",
    id: number,
    field: keyof RowType,
    value: string
  ) => {

    if (type === "income") {
      setIncomeRows((rows) =>
        rows.map((row) =>
          row.id === id
            ? { ...row, [field]: value }
            : row
        )
      );
    } else {
      setExpenseRows((rows) =>
        rows.map((row) =>
          row.id === id
            ? { ...row, [field]: value }
            : row
        )
      );
    }
  };

  /* ---------------- ADD ROWS ---------------- */
  const addIncomeRow = () => {
    setIncomeRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        item: "",
        qty: "",
        price: "",
      },
    ]);
  };

  const addExpenseRow = () => {
    setExpenseRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        item: "",
        qty: "",
        price: "",
      },
    ]);
  };

  /* ---------------- CALCULATIONS ---------------- */

  const totalIncome = incomeRows.reduce((sum, row) => {
    const qty = Number(row.qty) || 0;
    const price = Number(row.price) || 0;

    return sum + qty * price;
  }, 0);

  const totalExpenses = expenseRows.reduce((sum, row) => {
    const qty = Number(row.qty) || 0;
    const price = Number(row.price) || 0;

    return sum + qty * price;
  }, 0);

  const netProfit = totalIncome - totalExpenses;

  const profitMargin =
    totalIncome > 0
      ? ((netProfit / totalIncome) * 100).toFixed(1)
      : "0";

  return (

    <div className="mt-3 space-y-5">

      {/* TOP STATS */}
      <div className="grid gap-3 md:grid-cols-4">

        {[
          {
            title: "Total Income",
            value: `₹${totalIncome}`,
            color: "text-green-400",
          },
          {
            title: "Total Expenses",
            value: `₹${totalExpenses}`,
            color: "text-red-400",
          },
          {
            title: "Net Profit/Loss",
            value: `₹${netProfit}`,
            color:
              netProfit >= 0
                ? "text-orange-400"
                : "text-red-400",
          },
          {
            title: "Profit Margin",
            value: `${profitMargin}%`,
            color: "text-blue-400",
          },
        ].map((card) => (

          <motion.div
            key={card.title}
            whileHover={{ y: -2 }}
            className="
              rounded-xl
              border border-white/10
              bg-[#0f1728]
              p-4
            "
          >

            <p
              className="
                mb-1
                text-[10px]
                font-bold
                uppercase
                tracking-[1px]
                text-[#667085]
              "
            >
              {card.title}
            </p>

            <h2
              className={`text-[22px] font-black ${card.color}`}
            >
              {card.value}
            </h2>

          </motion.div>
        ))}
      </div>

      {/* TABLE */}
      <div
        className="
          overflow-hidden
          rounded-2xl
          border border-white/10
          bg-[#0f1728]
        "
      >

        {/* HEADER */}
        <div
          className="
            grid grid-cols-4
            border-b border-white/10
            bg-[#111827]
            px-4 py-3
            text-[11px]
            font-bold
            uppercase
            tracking-[1px]
            text-[#98A2B3]
          "
        >
          <div>Item / Description</div>
          <div>Qty</div>
          <div>Unit Price</div>
          <div>Total</div>
        </div>

        {/* ---------------- INCOME ---------------- */}
        <div className="border-b border-white/5">

          <div
            className="
              bg-green-500/5
              px-4 py-2.5
              text-[13px]
              font-bold
              text-green-400
            "
          >
            ▲ Income / Revenue
          </div>

          {incomeRows.map((row) => {

            const total =
              (Number(row.qty) || 0) *
              (Number(row.price) || 0);

            return (
              <div
                key={row.id}
                className="
                  grid grid-cols-4
                  gap-2
                  border-t border-white/5
                  px-4 py-2.5
                "
              >

                {/* ITEM */}
                <input
                  type="text"
                  placeholder="YouTube Ads"
                  value={row.item}
                  onChange={(e) =>
                    updateRow(
                      "income",
                      row.id,
                      "item",
                      e.target.value
                    )
                  }
                  className="
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3 py-2
                    text-[12px]
                    text-white
                    outline-none
                    placeholder:text-white/20
                  "
                />

                {/* QTY */}
                <input
                  type="number"
                  placeholder="0"
                  value={row.qty}
                  onChange={(e) =>
                    updateRow(
                      "income",
                      row.id,
                      "qty",
                      e.target.value
                    )
                  }
                  className="
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3 py-2
                    text-[12px]
                    text-white
                    outline-none
                  "
                />

                {/* PRICE */}
                <input
                  type="number"
                  placeholder="0"
                  value={row.price}
                  onChange={(e) =>
                    updateRow(
                      "income",
                      row.id,
                      "price",
                      e.target.value
                    )
                  }
                  className="
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3 py-2
                    text-[12px]
                    text-white
                    outline-none
                  "
                />

                {/* TOTAL */}
                <div
                  className="
                    flex items-center
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3
                    text-[12px]
                    font-bold
                    text-green-400
                  "
                >
                  ₹{total}
                </div>

              </div>
            );
          })}

          {/* TOTAL */}
          <div
            className="
              bg-green-500/5
              px-4 py-2.5
              text-[13px]
              font-bold
              text-green-400
            "
          >
            TOTAL INCOME ₹{totalIncome}
          </div>
        </div>

        {/* ---------------- EXPENSES ---------------- */}
        <div>

          <div
            className="
              bg-red-500/5
              px-4 py-2.5
              text-[13px]
              font-bold
              text-red-400
            "
          >
            ▼ Expenses / Costs
          </div>

          {expenseRows.map((row) => {

            const total =
              (Number(row.qty) || 0) *
              (Number(row.price) || 0);

            return (
              <div
                key={row.id}
                className="
                  grid grid-cols-4
                  gap-2
                  border-t border-white/5
                  px-4 py-2.5
                "
              >

                {/* ITEM */}
                <input
                  type="text"
                  placeholder="Editing Tools"
                  value={row.item}
                  onChange={(e) =>
                    updateRow(
                      "expense",
                      row.id,
                      "item",
                      e.target.value
                    )
                  }
                  className="
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3 py-2
                    text-[12px]
                    text-white
                    outline-none
                    placeholder:text-white/20
                  "
                />

                {/* QTY */}
                <input
                  type="number"
                  placeholder="0"
                  value={row.qty}
                  onChange={(e) =>
                    updateRow(
                      "expense",
                      row.id,
                      "qty",
                      e.target.value
                    )
                  }
                  className="
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3 py-2
                    text-[12px]
                    text-white
                    outline-none
                  "
                />

                {/* PRICE */}
                <input
                  type="number"
                  placeholder="0"
                  value={row.price}
                  onChange={(e) =>
                    updateRow(
                      "expense",
                      row.id,
                      "price",
                      e.target.value
                    )
                  }
                  className="
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3 py-2
                    text-[12px]
                    text-white
                    outline-none
                  "
                />

                {/* TOTAL */}
                <div
                  className="
                    flex items-center
                    rounded-lg
                    border border-white/10
                    bg-[#111827]
                    px-3
                    text-[12px]
                    font-bold
                    text-red-400
                  "
                >
                  ₹{total}
                </div>

              </div>
            );
          })}

          {/* TOTAL */}
          <div
            className="
              bg-red-500/5
              px-4 py-2.5
              text-[13px]
              font-bold
              text-red-400
            "
          >
            TOTAL EXPENSES ₹{totalExpenses}
          </div>
        </div>

        {/* NET */}
        <div
          className="
            flex items-center justify-between
            border-t border-white/10
            bg-gradient-to-r
            from-[#1A1A40]
            to-[#12192B]
            px-4 py-3
          "
        >

          <span className="text-[13px] font-bold text-white">
            NET PROFIT / LOSS
          </span>

          <span
            className={`
              text-lg font-black
              ${
                netProfit >= 0
                  ? "text-green-400"
                  : "text-red-400"
              }
            `}
          >
            ₹{netProfit}
          </span>

        </div>

        {/* ACTION BUTTONS */}
        <div className="border-t border-white/10">

          <button
            onClick={addIncomeRow}
            className="
              w-full
              border-b border-white/5
              px-4 py-3
              text-left
              text-[13px]
              font-medium
              text-blue-400
              transition-all
              hover:bg-white/5
            "
          >
            + Add Income Row
          </button>

          <button
            onClick={addExpenseRow}
            className="
              w-full
              px-4 py-3
              text-left
              text-[13px]
              font-medium
              text-orange-400
              transition-all
              hover:bg-white/5
            "
          >
            + Add Expense Row
          </button>

        </div>
      </div>

      {/* NOTES */}
      <div
        className="
          rounded-2xl
          border border-white/10
          bg-[#0f1728]
          p-5
        "
      >

        <h2
          className="
            mb-4
            text-[16px]
            font-bold
            text-white
          "
        >
          🧮 My Calculations & Notes
        </h2>

        <div
          className="
            mb-4
            rounded-xl
            border border-green-500/20
            bg-[#111827]
            p-4
            text-[13px]
            text-green-400
          "
        >
          <p>
            Net Profit = Total Income - Total Expenses
          </p>

          <p className="mt-2">
            Profit Margin = (Net Profit ÷ Total Income) × 100
          </p>
        </div>

        <textarea
          placeholder="Show your working, formulas, and business calculations..."
          className="
            min-h-[110px]
            w-full
            rounded-xl
            border border-white/10
            bg-[#111827]
            p-4
            text-[13px]
            text-white
            outline-none
            placeholder:text-white/25
            transition-all
            focus:border-orange-500/40
          "
        />

      </div>

      {/* BUTTON */}
      <button
        onClick={goToNextTab}
        className="
          rounded-xl
          bg-orange-500
          px-6 py-3
          text-[13px]
          font-bold
          text-white
          shadow-lg shadow-orange-500/20
          transition-all
          hover:scale-[1.02]
        "
      >
        Continue to Reflection →
      </button>

    </div>
  );
}