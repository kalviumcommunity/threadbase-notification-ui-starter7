import apiClient from "../services/apiClient.js";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function NotificationItem({ notification }) {
  const { dispatch } = useNotifications();

  function markRead() {
    if (notification.isRead) return;

    dispatch({ type: "MARK_READ", payload: notification.id });

    apiClient
      .patch(`/api/notifications/${notification.id}/read`)
      .catch((error) =>
        console.error("[NotificationItem] mark-read error:", error)
      );
  }

  return (
    <button
      type="button"
      onClick={markRead}
      style={{
        display: "block",
        width: "100%",
        textAlign: "left",
        border: "none",
        borderBottom: "1px solid #f1f5f9",
        borderRadius: 0,
        backgroundColor: notification.isRead ? "#fff" : "#eef2ff",
        padding: "0.85rem 1rem",
        cursor: "pointer",
        color: "#1e293b",
      }}
    >
      <span
        style={{
          display: "block",
          fontWeight: notification.isRead ? 400 : 700,
          marginBottom: "0.25rem",
        }}
      >
        {notification.message}
      </span>
      {notification.createdAt && (
        <time
          dateTime={notification.createdAt}
          style={{ color: "#64748b", fontSize: "0.75rem" }}
        >
          {new Date(notification.createdAt).toLocaleString()}
        </time>
      )}
    </button>
  );
}
