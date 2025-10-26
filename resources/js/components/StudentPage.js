import React, { useState, useEffect } from "react";

export default function StudentPage() {
  const e = React.createElement;
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);

  // Load students from backend
  useEffect(() => {
    fetch("/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error loading students:", err));
  }, []);

  function openModal(student = null) {
    setCurrentStudent(student);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setCurrentStudent(null);
  }

  function saveStudent(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const url = currentStudent
      ? `/api/students/${currentStudent.id}`
      : "/api/students";

    const method = currentStudent ? "PUT" : "POST";

    fetch(url, { method, body: formData })
      .then((res) => res.json())
      .then(() => {
        closeModal();
        return fetch("/api/students")
          .then((r) => r.json())
          .then(setStudents);
      })
      .catch((err) => console.error("Save failed:", err));
  }

  return e(
    "div",
    { className: "students-content" },
    e("h2", null, "Student Management"),
    e(
      "div",
      { className: "toolbar" },
      e("button", { onClick: () => openModal() }, "Add Student")
    ),
    e(
      "table",
      { className: "student-table" },
      e(
        "thead",
        null,
        e(
          "tr",
          null,
          e("th", null, "ID"),
          e("th", null, "Name"),
          e("th", null, "Course"),
          e("th", null, "Year Level"),
          e("th", null, "Status")
        )
      ),
      e(
        "tbody",
        null,
        students.map((s) =>
          e(
            "tr",
            { key: s.id, onClick: () => openModal(s) },
            e("td", null, s.student_id),
            e("td", null, s.name),
            e("td", null, s.course),
            e("td", null, s.year_level),
            e("td", null, s.status)
          )
        )
      )
    ),
    showModal &&
      e(
        "div",
        { className: "modal-overlay" },
        e(
          "div",
          { className: "modal" },
          e(
            "form",
            { onSubmit: saveStudent },
            e("h3", null, currentStudent ? "Edit Student" : "Add Student"),
            e("input", {
              name: "student_id",
              defaultValue: currentStudent?.student_id || "",
              placeholder: "Student ID",
              required: true,
            }),
            e("input", {
              name: "name",
              defaultValue: currentStudent?.name || "",
              placeholder: "Full Name",
              required: true,
            }),
            e("input", {
              name: "course",
              defaultValue: currentStudent?.course || "",
              placeholder: "Course",
              required: true,
            }),
            e("input", {
              name: "year_level",
              defaultValue: currentStudent?.year_level || "",
              placeholder: "Year Level",
              required: true,
            }),
            e("input", {
              name: "status",
              defaultValue: currentStudent?.status || "",
              placeholder: "Status",
              required: true,
            }),
            e(
              "div",
              { className: "modal-actions" },
              e("button", { type: "submit" }, "Save"),
              e("button", { type: "button", onClick: closeModal }, "Cancel")
            )
          )
        )
      )
  );
}
