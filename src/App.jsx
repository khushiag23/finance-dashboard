import React, { useState } from "react";
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import Header from "./components/Header";
import OverviewCard from "./components/OverviewCard";
import ExpensePieChart from "./components/ExpensePieChart";
import CashFlowChart from "./components/CashFlowChart";
import IncomeExpenseChart from "./components/IncomeExpenseChart";
import TransactionTable from "./components/TransactionTable";
import BudgetTracker from "./components/BudgetTracker";
import {
  overviewData,
  expensesByCategory,
  cashFlowData,
  incomeVsExpenseData,
  transactions,
  budgetData,
} from "./data/dummyData";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const formatCurrency = (amount) => {
    return `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const getCurrentDate = () => {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date().toLocaleDateString("en-US", options);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        getCurrentDate={getCurrentDate}
      />

      {/* Main Content */}
      <main className="app-main">
        {/* Overview Cards */}
        <section className="overview-section">
          <div className="overview-grid">
            <OverviewCard
              title="Total Balance"
              value={formatCurrency(overviewData.totalBalance)}
              icon={Wallet}
              trend="up"
              trendValue="12.5%"
              color="#2563eb"
            />
            <OverviewCard
              title="Monthly Income"
              value={formatCurrency(overviewData.monthlyIncome)}
              icon={TrendingUp}
              trend="up"
              trendValue="8.2%"
              color="#10b981"
            />
            <OverviewCard
              title="Monthly Expenses"
              value={formatCurrency(overviewData.monthlyExpenses)}
              icon={TrendingDown}
              trend="down"
              trendValue="3.1%"
              color="#ef4444"
            />
            <OverviewCard
              title="Savings Rate"
              value={`${overviewData.savingsRate}%`}
              icon={PiggyBank}
              trend="up"
              trendValue="5.3%"
              color="#f59e0b"
            />
          </div>
        </section>

        {/* Charts Section */}
        <section className="charts-section">
          <div className="charts-grid">
            <ExpensePieChart data={expensesByCategory} />
            <CashFlowChart data={cashFlowData} />
            <IncomeExpenseChart data={incomeVsExpenseData} />
          </div>
        </section>

        {/* Transactions and Budget Section */}
        <section className="content-section">
          <div className="content-grid">
            <div className="content-main">
              <TransactionTable transactions={transactions} />
            </div>
            <div className="content-sidebar">
              <BudgetTracker budgets={budgetData} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p className="text-sm text-tertiary">
          © 2026 Finance Dashboard. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
