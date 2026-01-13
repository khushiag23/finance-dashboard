import React, { useState } from "react";
import { AlertTriangle, Bell, AlertCircle, Calendar, X } from "lucide-react";

const AlertsSection = ({ alerts: initialAlerts }) => {
  const [alerts, setAlerts] = useState(initialAlerts);

  const getIcon = (iconName) => {
    const icons = {
      "alert-triangle": AlertTriangle,
      bell: Bell,
      "alert-circle": AlertCircle,
      calendar: Calendar,
    };
    return icons[iconName] || Bell;
  };

  const getAlertStyle = (type) => {
    if (type === "warning") {
      return {
        backgroundColor: "var(--color-warning-light)",
        borderColor: "var(--color-warning)",
        iconColor: "var(--color-warning)",
      };
    }
    return {
      backgroundColor: "var(--color-info-light)",
      borderColor: "var(--color-info)",
      iconColor: "var(--color-info)",
    };
  };

  const dismissAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Alerts & Notifications</h3>
        <p className="text-sm text-secondary">
          {alerts.length} active alert{alerts.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="card-body">
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          {alerts.map((alert, index) => {
            const Icon = getIcon(alert.icon);
            const style = getAlertStyle(alert.type);

            return (
              <div
                key={alert.id}
                className="animate-slide-in"
                style={{
                  animationDelay: `${index * 75}ms`,
                  padding: "1rem",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: style.backgroundColor,
                  borderLeft: `4px solid ${style.borderColor}`,
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "flex-start",
                  position: "relative",
                  transition: "all var(--transition-base)",
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: "36px",
                    height: "36px",
                    borderRadius: "var(--radius-md)",
                    backgroundColor: "rgba(255, 255, 255, 0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={18} color={style.iconColor} strokeWidth={2.5} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4
                    className="font-semibold"
                    style={{ fontSize: "0.875rem", marginBottom: "0.25rem" }}
                  >
                    {alert.title}
                  </h4>
                  <p
                    className="text-sm text-secondary"
                    style={{ lineHeight: "1.5" }}
                  >
                    {alert.message}
                  </p>
                </div>

                <button
                  onClick={() => dismissAlert(alert.id)}
                  style={{
                    flexShrink: 0,
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: "0.25rem",
                    borderRadius: "var(--radius-sm)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all var(--transition-fast)",
                    color: "var(--color-text-tertiary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(0, 0, 0, 0.1)";
                    e.currentTarget.style.color = "var(--color-text-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "var(--color-text-tertiary)";
                  }}
                  aria-label="Dismiss alert"
                >
                  <X size={16} />
                </button>
              </div>
            );
          })}

          {alerts.length === 0 && (
            <div style={{ padding: "2rem", textAlign: "center" }}>
              <Bell
                size={32}
                color="var(--color-text-tertiary)"
                style={{ margin: "0 auto 0.5rem" }}
              />
              <p className="text-secondary">No active alerts</p>
              <p
                className="text-sm text-tertiary"
                style={{ marginTop: "0.25rem" }}
              >
                You're all caught up!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertsSection;
