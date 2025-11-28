import { useState } from "react";

export default function App() {
  const [courses, setCourses] = useState([
    "Full Stack Development",
    "Data Structures and Algorithms",
    "Machine Learning Basics",
    "Web Design Fundamentals",
    "Cloud Computing Essentials"
  ]);

  const [courseName, setCourseName] = useState("");

  const [events, setEvents] = useState({});
  const [eventText, setEventText] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const addCourse = () => {
    if (!courseName.trim()) return;
    setCourses([...courses, courseName]);
    setCourseName("");
  };

  const addEvent = () => {
    if (!selectedDate || !eventText.trim()) return;

    setEvents({
      ...events,
      [selectedDate]: [...(events[selectedDate] || []), eventText]
    });

    setEventText("");
  };

  const generateCalendar = () => {
    const calendar = [];
    let currentDate = 1;

    for (let week = 0; week < 6; week++) {
      const row = [];

      for (let day = 0; day < 7; day++) {
        if ((week === 0 && day < firstDay) || currentDate > daysInMonth) {
          row.push("");
        } else {
          row.push(currentDate);
          currentDate++;
        }
      }

      calendar.push(row);
    }

    return calendar;
  };

  const calendar = generateCalendar();

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", fontFamily: "Arial" }}>
      {/* Title */}
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Course Registration and Calendar Events
      </h1>

      {/* Courses Section */}
      <div
        style={{
          padding: "20px",
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          marginBottom: "40px"
        }}
      >
        <h2>Courses</h2>

        <input
          type="text"
          placeholder="Enter course name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            margin: "10px 0",
            borderRadius: "6px",
            border: "1px solid #bbb"
          }}
        />

        <button
          onClick={addCourse}
          style={{
            padding: "10px 16px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginBottom: "20px"
          }}
        >
          Add Course
        </button>

        <ul>
          {courses.map((c, i) => (
            <li key={i} style={{ padding: "6px 0" }}>
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Calendar Section */}
      <div
        style={{
          padding: "20px",
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}
      >
        <h2>Calendar Events</h2>
        <h3>
          {today.toLocaleString("default", { month: "long" })} {year}
        </h3>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
            marginTop: "20px"
          }}
        >
          <thead>
            <tr>
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <th
                  key={d}
                  style={{
                    padding: "10px",
                    borderBottom: "2px solid #ccc",
                    background: "#f8f8f8"
                  }}
                >
                  {d}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {calendar.map((week, i) => (
              <tr key={i}>
                {week.map((day, j) => (
                  <td
                    key={j}
                    onClick={() =>
                      day && setSelectedDate(`${year}-${month + 1}-${day}`)
                    }
                    style={{
                      padding: "15px",
                      border: "1px solid #eee",
                      background:
                        selectedDate === `${year}-${month + 1}-${day}`
                          ? "#e6ffe6"
                          : "transparent",
                      cursor: day ? "pointer" : "default",
                      height: "80px",
                      verticalAlign: "top"
                    }}
                  >
                    <div style={{ fontWeight: "bold" }}>{day || ""}</div>

                    <div
                      style={{
                        fontSize: "12px",
                        marginTop: "5px",
                        color: "green",
                        textAlign: "left"
                      }}
                    >
                      {events[`${year}-${month + 1}-${day}`]?.map((ev, idx) => (
                        <div key={idx}>• {ev}</div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Add Event Section */}
        <h3 style={{ marginTop: "20px" }}>Add Event</h3>

        <p>
          Selected Date:{" "}
          <span style={{ fontWeight: "bold" }}>
            {selectedDate || "None"}
          </span>
        </p>

        <input
          type="text"
          placeholder="Event details"
          value={eventText}
          onChange={(e) => setEventText(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #bbb"
          }}
        />

        <button
          onClick={addEvent}
          style={{
            padding: "10px 16px",
            background: "green",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Add Event
        </button>
      </div>
    </div>
  );
}
