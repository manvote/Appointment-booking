import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);

  const menu = [
    { title: "Dashboard", path: "/admin/dashboard", icon: "🏠" },
    {
      title: "Staff Management",
      icon: "👩‍💼",
      submenu: [
        { title: "All Staff", path: "/admin/staff", icon: "📋" },
        { title: "Add Staff", path: "/admin/staff/add", icon: "➕" },
        { title: "Staff Calendar", path: "/admin/staff/calendar", icon: "🗓️" },
        { title: "Staff Availability", path: "/admin/staff/availability", icon: "🕓" },
      ],
    },
    { title: "Services", path: "/admin/services", icon: "💇‍♀️" },
    { title: "Customers", path: "/admin/customers", icon: "👥" },
    { title: "Bookings", path: "/admin/bookings", icon: "📅" },
    { title: "Reports", path: "/admin/reports", icon: "📊" },
{ title: "Report Periods", path: "/admin/reports/period", icon: "📅" },
{ title: "Export Reports", path: "/admin/reports/export", icon: "📄" },

    { title: "Settings", path: "/admin/settings", icon: "⚙️" },
    { title: "Calendar", path: "/admin/calendar", icon: "🗓️" },
{ title: "Sync Settings", path: "/admin/calendar/sync", icon: "🔄" },
{ title: "Overview", path: "/admin/calendar/overview", icon: "👀" },

{ title: "Refund / Cancellation", path: "/admin/refund-cancellation", icon: "💰" },

{ title: "Notifications", path: "/admin/notifications", icon: "🔔" },
{ title: "Security", path: "/admin/security/roles", icon: "🔒" },
{ title: "Access Control", path: "/admin/security/access", icon: "🛡️" },
{ title: "Audit Logs", path: "/admin/security/audit", icon: "📜" },


  ];

  return (
   <div
  style={{
    width: "230px",
    height: "100vh",
    backgroundColor: "#1f3c88",
    color: "white",
    position: "fixed",
    overflowY: "auto",      // ✨ makes it scrollable
    scrollbarWidth: "thin", // Firefox scrollbar
  }}
>

      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>👑 Admin Panel</h2>

      {menu.map((item, index) => (
        <div key={index}>
          {/* Normal single item */}
          {!item.submenu ? (
            <button
              onClick={() => navigate(item.path)}
              style={btnStyle}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#b3d1f2")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              <span style={{ marginRight: "8px" }}>{item.icon}</span> {item.title}
            </button>
          ) : (
            // Section with Submenu
            <>
              <button
                onClick={() =>
                  setOpenMenu(openMenu === index ? null : index)
                }
                style={{
                  ...btnStyle,
                  fontWeight: "bold",
                }}
              >
                <span style={{ marginRight: "8px" }}>{item.icon}</span>
                {item.title} {openMenu === index ? "" : ""}
              </button>

              {openMenu === index && (
                <div style={{ marginLeft: "15px" }}>
                  {item.submenu.map((sub, subIndex) => (
                    <button
                      key={subIndex}
                      onClick={() => navigate(sub.path)}
                      style={subBtnStyle}
                      onMouseEnter={(e) =>
                        (e.target.style.backgroundColor = "#b3d1f2")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.backgroundColor = "transparent")
                      }
                    >
                      <span style={{ marginRight: "8px" }}>{sub.icon}</span>{" "}
                      {sub.title}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

const btnStyle = {
  display: "block",
  width: "100%",
  background: "none",
  color: "white",
  border: "none",
  textAlign: "left",
  padding: "10px",
  cursor: "pointer",
  borderRadius: "8px",
  fontSize: "16px",
};

const subBtnStyle = {
  display: "block",
  width: "100%",
  background: "none",
  color: "white",
  border: "none",
  textAlign: "left",
  padding: "8px 10px",
  cursor: "pointer",
  borderRadius: "6px",
  fontSize: "15px",
};

export default Sidebar;
