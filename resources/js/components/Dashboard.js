import React from "react";


const e = React.createElement;

function Dashboard() {
  const [activePage, setActivePage] = React.useState("students");

  function renderMainContent() {
    switch (activePage) {
      case "students":
        return e("div", { className: "content students-content" },
          e("h2", null, "Student Management"),
          e("p", null, "Manage student records below."),
          e("button", {
            className: "btn",
            onClick: () => alert("Add Student feature coming soon")
          }, "Add Student")
        );
      case "faculty":
        return e("div", { className: "content faculty-content" },
          e("h2", null, "Faculty Management"),
          e("p", null, "Manage faculty records here."),
          e("button", {
            className: "btn",
            onClick: () => alert("Add Faculty feature coming soon")
          }, "Add Faculty")
        );
      default:
        return e("div", { className: "content" }, e("p", null, "Select a menu item."));
    }
  }

  return e("div", { className: "dashboard-container" },
    // Sidebar
    e("aside", { className: "sidebar" },
      e("h1", { className: "sidebar-title" }, "Dashboard"),
      e("nav", { className: "sidebar-nav" },
        [
          { name: "Dashboard", key: "dashboard" },  
          { name: "Students", key: "students" },
          { name: "Faculty", key: "faculty" },
          { name: "Departments", key: "departments" },
          { name: "Activity Logs", key: "activity" },
          { name: "System Settings", key: "settings" },
          { name: "Profile", key: "profile" },
        ].map(item =>
          e("a", {
            href: "#",
            className: activePage === item.key ? "nav-link active" : "nav-link",
            onClick: () => setActivePage(item.key)
          }, item.name)
        )
      )
    ),

    // Main Section
    e("section", { className: "main-section" }, renderMainContent()),

    // Footer
    e("footer", { className: "footer" }, "Computer Studies Program • v0.1")
  );
}

export default Dashboard;
