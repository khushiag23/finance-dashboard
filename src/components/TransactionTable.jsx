import React, { useState } from "react";
import { categories } from "../data/dummyData";

const TransactionTable = ({ transactions }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDateRange, setSelectedDateRange] = useState("all");

  const filteredTransactions = transactions.filter((transaction) => {
    const categoryMatch =
      selectedCategory === "All" || transaction.category === selectedCategory;

    let dateMatch = true;
    if (selectedDateRange !== "all") {
      const transactionDate = new Date(transaction.date);
      const today = new Date();
      const daysDiff = Math.floor(
        (today - transactionDate) / (1000 * 60 * 60 * 24)
      );

      if (selectedDateRange === "7days") dateMatch = daysDiff <= 7;
      else if (selectedDateRange === "30days") dateMatch = daysDiff <= 30;
      else if (selectedDateRange === "90days") dateMatch = daysDiff <= 90;
    }

    return categoryMatch && dateMatch;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    const absAmount = Math.abs(amount);
    return amount >= 0
      ? `+$${absAmount.toFixed(2)}`
      : `-$${absAmount.toFixed(2)}`;
  };

  return (
    <div className="card">
      <div className="card-header">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h3 className="card-title">Recent Transactions</h3>
            <p className="text-sm text-secondary">
              Your latest financial activities
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              style={{ minWidth: "140px" }}
            >
              <option value="all">All Time</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ minWidth: "160px" }}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="card-body">
        {/* Desktop Table View */}
        <div style={{ display: "none" }} className="desktop-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th style={{ textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="text-sm text-secondary">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="text-sm font-medium">
                    {transaction.description}
                  </td>
                  <td>
                    <span className="badge badge-info">
                      {transaction.category}
                    </span>
                  </td>
                  <td
                    className="text-sm font-semibold"
                    style={{
                      textAlign: "right",
                      color:
                        transaction.type === "income"
                          ? "var(--color-success)"
                          : "var(--color-danger)",
                    }}
                  >
                    {formatAmount(transaction.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div style={{ display: "block" }} className="mobile-cards">
          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              style={{
                padding: "1rem",
                borderBottom: "1px solid var(--color-border-light)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  className="font-medium"
                  style={{ marginBottom: "0.25rem" }}
                >
                  {transaction.description}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <span className="text-xs text-tertiary">
                    {formatDate(transaction.date)}
                  </span>
                  <span
                    className="badge badge-info"
                    style={{ fontSize: "0.65rem" }}
                  >
                    {transaction.category}
                  </span>
                </div>
              </div>
              <div
                className="font-semibold"
                style={{
                  color:
                    transaction.type === "income"
                      ? "var(--color-success)"
                      : "var(--color-danger)",
                  whiteSpace: "nowrap",
                }}
              >
                {formatAmount(transaction.amount)}
              </div>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 && (
          <div style={{ padding: "3rem", textAlign: "center" }}>
            <p className="text-secondary">
              No transactions found for the selected filters.
            </p>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .desktop-table {
            display: block !important;
          }
          .mobile-cards {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default TransactionTable;
