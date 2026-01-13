import React from "react";

const OverviewCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  color = "#2563eb",
}) => {
  const isPositive = trend === "up";

  return (
    <div className="card animate-fade-in">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: 1 }}>
          <p
            className="text-sm text-secondary"
            style={{ marginBottom: "0.5rem" }}
          >
            {title}
          </p>
          <h2
            className="text-3xl font-bold"
            style={{ color: color, marginBottom: "0.75rem" }}
          >
            {value}
          </h2>
          {trendValue && (
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
            >
              <span
                className="text-sm font-medium"
                style={{
                  color: isPositive
                    ? "var(--color-success)"
                    : "var(--color-danger)",
                }}
              >
                {isPositive ? "↑" : "↓"} {trendValue}
              </span>
              <span className="text-xs text-tertiary">vs last month</span>
            </div>
          )}
        </div>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "var(--radius-lg)",
            background: `${color}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon size={24} color={color} strokeWidth={2} />
        </div>
      </div>
    </div>
  );
};

export default OverviewCard;
