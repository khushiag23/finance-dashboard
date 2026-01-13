import React from "react";

const BudgetTracker = ({ budgets }) => {
  const getPercentage = (spent, budget) => {
    return Math.min((spent / budget) * 100, 100);
  };

  const getStatusColor = (spent, budget) => {
    const percentage = (spent / budget) * 100;
    if (percentage >= 100) return "var(--color-danger)";
    if (percentage >= 80) return "var(--color-warning)";
    return "var(--color-success)";
  };

  const formatCurrency = (amount) => {
    return `$${amount.toLocaleString()}`;
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Budget Tracker</h3>
        <p className="text-sm text-secondary">Monthly budget vs spending</p>
      </div>
      <div className="card-body">
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
        >
          {budgets.map((budget, index) => {
            const percentage = getPercentage(budget.spent, budget.budget);
            const statusColor = getStatusColor(budget.spent, budget.budget);
            const isOverBudget = budget.spent > budget.budget;

            return (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: budget.color,
                      }}
                    />
                    <span className="text-sm font-medium">
                      {budget.category}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span
                      className="text-sm font-semibold"
                      style={{ color: statusColor }}
                    >
                      {formatCurrency(budget.spent)}
                    </span>
                    <span className="text-xs text-tertiary">
                      / {formatCurrency(budget.budget)}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div
                  style={{
                    width: "100%",
                    height: "8px",
                    backgroundColor: "var(--color-bg-tertiary)",
                    borderRadius: "999px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: "100%",
                      backgroundColor: statusColor,
                      borderRadius: "999px",
                      transition:
                        "width 0.5s ease-out, background-color 0.3s ease",
                    }}
                  />
                </div>

                {/* Status Text */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "0.25rem",
                  }}
                >
                  <span className="text-xs" style={{ color: statusColor }}>
                    {percentage.toFixed(0)}% used
                  </span>
                  {isOverBudget && (
                    <span
                      className="text-xs font-medium"
                      style={{ color: "var(--color-danger)" }}
                    >
                      Over by {formatCurrency(budget.spent - budget.budget)}
                    </span>
                  )}
                  {!isOverBudget && (
                    <span className="text-xs text-tertiary">
                      {formatCurrency(budget.budget - budget.spent)} remaining
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BudgetTracker;
