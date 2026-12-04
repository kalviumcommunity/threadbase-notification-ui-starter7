import { useNotifications } from "../context/NotificationContext.jsx";
import apiClient from "../services/apiClient.js";
import NotificationItem from "./NotificationItem.jsx";

export default function NotificationDropdown({ onClose }) {
  const { state, dispatch } = useNotifications();
  const unreadNotifications = state.notifications.filter(
    (notification) => !notification.isRead
  );

  async function markAllRead() {
    dispatch({ type: "MARK_ALL_READ" });

    await Promise.all(
      unreadNotifications.map((notification) =>
        apiClient.patch(`/api/notifications/${notification.id}/read`)
      )
    ).catch((error) =>
      console.error("[NotificationDropdown] mark-all error:", error)
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Notifications"
      style={{
        position: "absolute",
        top: "calc(100% + 8px)",
        right: 0,
        width: "360px",
        maxHeight: "420px",
        overflowY: "auto",
        backgroundColor: "#fff",
        color: "#1e293b",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.16)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.75rem 1rem",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <strong>Notifications</strong>
        <button
          type="button"
          onClick={markAllRead}
          disabled={unreadNotifications.length === 0}
          style={{
            border: "none",
            background: "none",
            color: unreadNotifications.length === 0 ? "#94a3b8" : "#4f46e5",
            cursor: unreadNotifications.length === 0 ? "default" : "pointer",
            fontSize: "0.8rem",
          }}
        >
          Mark all read
        </button>
      </div>

      {state.notifications.length === 0 ? (
        <p style={{ margin: 0, padding: "1.25rem", color: "#64748b" }}>
          No notifications
        </p>
      ) : (
        state.notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onClose={onClose}
          />
        ))
      )}
    </div>
  );
}
