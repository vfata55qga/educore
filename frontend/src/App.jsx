import { useState } from "react";

const NAV_ITEMS = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "students", icon: "🎓", label: "Students" },
  { id: "teachers", icon: "👨‍🏫", label: "Teachers" },
  { id: "attendance", icon: "✅", label: "Attendance" },
  { id: "grades", icon: "📊", label: "Grades" },
  { id: "timetable", icon: "🗓", label: "Timetable" },
  { id: "fees", icon: "💳", label: "Fees" },
  { id: "parents", icon: "👨‍👩‍👧", label: "Parents" },
];

const STATS = [
  { label: "Total Students", value: "1,248", change: "+12", color: "#00C896" },
  { label: "Teachers", value: "86", change: "+3", color: "#6C63FF" },
  { label: "Attendance Today", value: "94.2%", change: "+1.2%", color: "#FFB347" },
  { label: "Fees Collected", value: "$48,200", change: "+8%", color: "#FF6B6B" },
];

const STUDENTS = [
  { id: "S001", name: "Amina Hassan", grade: "Grade 10", status: "Active", fee: "Paid", avatar: "AH" },
  { id: "S002", name: "Abdi Warsame", grade: "Grade 8", status: "Active", fee: "Pending", avatar: "AW" },
  { id: "S003", name: "Faadumo Ali", grade: "Grade 11", status: "Active", fee: "Paid", avatar: "FA" },
  { id: "S004", name: "Mohamed Idle", grade: "Grade 9", status: "Inactive", fee: "Overdue", avatar: "MI" },
  { id: "S005", name: "Hodan Nur", grade: "Grade 12", status: "Active", fee: "Paid", avatar: "HN" },
];

const TEACHERS = [
  { id: "T001", name: "Mr. Abdirahman", subject: "Mathematics", classes: 4, avatar: "MA" },
  { id: "T002", name: "Ms. Sahra Osman", subject: "English", classes: 5, avatar: "SO" },
  { id: "T003", name: "Mr. Yusuf Garad", subject: "Science", classes: 3, avatar: "YG" },
  { id: "T004", name: "Ms. Ifrah Duale", subject: "History", classes: 4, avatar: "ID" },
];

const TIMETABLE = [
  { time: "08:00", mon: "Math", tue: "English", wed: "Science", thu: "History", fri: "Art" },
  { time: "09:00", mon: "English", tue: "Math", wed: "History", thu: "Science", fri: "PE" },
  { time: "10:00", mon: "Science", tue: "History", wed: "Math", thu: "English", fri: "Math" },
  { time: "11:00", mon: "—", tue: "—", wed: "—", thu: "—", fri: "—" },
  { time: "12:00", mon: "History", tue: "Science", wed: "English", thu: "Art", fri: "Science" },
  { time: "13:00", mon: "Art", tue: "PE", wed: "PE", thu: "Math", fri: "English" },
];

const GRADES = [
  { student: "Amina Hassan", math: 92, english: 88, science: 95, history: 79, avg: 88.5 },
  { student: "Abdi Warsame", math: 75, english: 82, science: 70, history: 85, avg: 78.0 },
  { student: "Faadumo Ali", math: 88, english: 91, science: 84, history: 90, avg: 88.3 },
  { student: "Mohamed Idle", math: 60, english: 65, science: 58, history: 72, avg: 63.8 },
  { student: "Hodan Nur", math: 97, english: 94, science: 99, history: 91, avg: 95.3 },
];

const FEES = [
  { student: "Amina Hassan", amount: 1200, paid: 1200, due: 0, status: "Paid" },
  { student: "Abdi Warsame", amount: 1200, paid: 600, due: 600, status: "Pending" },
  { student: "Faadumo Ali", amount: 1200, paid: 1200, due: 0, status: "Paid" },
  { student: "Mohamed Idle", amount: 1200, paid: 0, due: 1200, status: "Overdue" },
  { student: "Hodan Nur", amount: 1200, paid: 1200, due: 0, status: "Paid" },
];

const ATTENDANCE = [
  { student: "Amina Hassan", present: 28, absent: 2, late: 0, pct: "93%" },
  { student: "Abdi Warsame", present: 25, absent: 4, late: 1, pct: "83%" },
  { student: "Faadumo Ali", present: 30, absent: 0, late: 0, pct: "100%" },
  { student: "Mohamed Idle", present: 20, absent: 8, late: 2, pct: "67%" },
  { student: "Hodan Nur", present: 29, absent: 1, late: 0, pct: "97%" },
];

const feeColor = (s) => s === "Paid" ? "#00C896" : s === "Pending" ? "#FFB347" : "#FF6B6B";
const statusColor = (s) => s === "Active" ? "#00C896" : "#FF6B6B";

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");

  return (
    <div style={{
      display: "flex", minHeight: "100vh", background: "#0D0F1A",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "#E8EAF6"
    }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 240 : 70, background: "#13152A",
        borderRight: "1px solid #1E2040", transition: "width 0.3s cubic-bezier(.4,0,.2,1)",
        display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh",
        overflow: "hidden", flexShrink: 0
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px", borderBottom: "1px solid #1E2040", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#6C63FF,#00C896)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0
          }}>🏫</div>
          {sidebarOpen && <div>
            <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.3px" }}>EduCore</div>
            <div style={{ fontSize: 11, color: "#5B5E80" }}>School System</div>
          </div>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => setActive(item.id)} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer",
              background: active === item.id ? "linear-gradient(90deg,#6C63FF22,#6C63FF11)" : "transparent",
              borderLeft: active === item.id ? "3px solid #6C63FF" : "3px solid transparent",
              color: active === item.id ? "#6C63FF" : "#7C7FA8",
              fontWeight: active === item.id ? 600 : 400,
              fontSize: 14, transition: "all 0.2s", textAlign: "left", whiteSpace: "nowrap"
            }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
              {sidebarOpen && item.label}
            </button>
          ))}
        </nav>

        {/* Toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
          margin: 12, padding: "10px", borderRadius: 10, border: "1px solid #1E2040",
          background: "#1A1D35", color: "#7C7FA8", cursor: "pointer", fontSize: 16
        }}>{sidebarOpen ? "◀" : "▶"}</button>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <header style={{
          padding: "16px 32px", borderBottom: "1px solid #1E2040",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "#13152A", position: "sticky", top: 0, zIndex: 10
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>
              {NAV_ITEMS.find(n => n.id === active)?.label}
            </h1>
            <p style={{ margin: 0, fontSize: 12, color: "#5B5E80" }}>
              {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search..." style={{
                padding: "8px 16px", borderRadius: 20, border: "1px solid #1E2040",
                background: "#0D0F1A", color: "#E8EAF6", fontSize: 13, outline: "none", width: 200
              }} />
            <div style={{
              width: 38, height: 38, borderRadius: "50%",
              background: "linear-gradient(135deg,#6C63FF,#00C896)",
              display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14
            }}>A</div>
          </div>
        </header>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: 32 }}>
          {active === "dashboard" && <Dashboard />}
          {active === "students" && <Students search={search} />}
          {active === "teachers" && <Teachers />}
          {active === "attendance" && <AttendancePage />}
          {active === "grades" && <GradesPage />}
          {active === "timetable" && <TimetablePage />}
          {active === "fees" && <FeesPage />}
          {active === "parents" && <ParentsPage />}
        </div>
      </main>
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "#13152A", border: "1px solid #1E2040",
      borderRadius: 16, padding: 24, ...style
    }}>{children}</div>
  );
}

function Badge({ label, color }) {
  return (
    <span style={{
      background: color + "22", color, border: `1px solid ${color}44`,
      borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600
    }}>{label}</span>
  );
}

function Avatar({ initials, gradient = "135deg,#6C63FF,#00C896" }) {
  return (
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      background: `linear-gradient(${gradient})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 700, fontSize: 12, flexShrink: 0
    }}>{initials}</div>
  );
}

function Dashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {STATS.map(s => (
          <Card key={s.label} style={{ borderTop: `3px solid ${s.color}` }}>
            <div style={{ fontSize: 12, color: "#5B5E80", marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#00C896", marginTop: 6 }}>↑ {s.change} this month</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        {/* Recent Students */}
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600 }}>Recent Students</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1E2040" }}>
                {["Student", "Grade", "Status", "Fee"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 0", fontSize: 11, color: "#5B5E80", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STUDENTS.slice(0, 4).map(s => (
                <tr key={s.id} style={{ borderBottom: "1px solid #1E2040" }}>
                  <td style={{ padding: "12px 0", display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar initials={s.avatar} />
                    <span style={{ fontSize: 14 }}>{s.name}</span>
                  </td>
                  <td style={{ fontSize: 13, color: "#7C7FA8" }}>{s.grade}</td>
                  <td><Badge label={s.status} color={statusColor(s.status)} /></td>
                  <td><Badge label={s.fee} color={feeColor(s.fee)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Quick Stats */}
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600 }}>Today's Overview</h3>
          {[
            { label: "Classes Today", val: 18, color: "#6C63FF" },
            { label: "Present Students", val: "1,174", color: "#00C896" },
            { label: "Absent Students", val: 74, color: "#FF6B6B" },
            { label: "New Admissions", val: 3, color: "#FFB347" },
          ].map(item => (
            <div key={item.label} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 0", borderBottom: "1px solid #1E2040"
            }}>
              <span style={{ fontSize: 13, color: "#7C7FA8" }}>{item.label}</span>
              <span style={{ fontWeight: 700, color: item.color, fontSize: 18 }}>{item.val}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Students({ search }) {
  const filtered = STUDENTS.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>All Students ({filtered.length})</h3>
        <button style={{
          padding: "8px 18px", borderRadius: 10, border: "none",
          background: "linear-gradient(135deg,#6C63FF,#8B85FF)", color: "#fff",
          fontWeight: 600, cursor: "pointer", fontSize: 13
        }}>+ Add Student</button>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1E2040" }}>
            {["ID", "Student", "Grade", "Status", "Fee Status", "Actions"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "10px 8px", fontSize: 11, color: "#5B5E80", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr key={s.id} style={{ borderBottom: "1px solid #1E2040" }}>
              <td style={{ padding: "14px 8px", fontSize: 12, color: "#5B5E80" }}>{s.id}</td>
              <td style={{ padding: "14px 8px", display: "flex", alignItems: "center", gap: 10 }}>
                <Avatar initials={s.avatar} />
                <span style={{ fontSize: 14, fontWeight: 500 }}>{s.name}</span>
              </td>
              <td style={{ padding: "14px 8px", fontSize: 13, color: "#7C7FA8" }}>{s.grade}</td>
              <td style={{ padding: "14px 8px" }}><Badge label={s.status} color={statusColor(s.status)} /></td>
              <td style={{ padding: "14px 8px" }}><Badge label={s.fee} color={feeColor(s.fee)} /></td>
              <td style={{ padding: "14px 8px" }}>
                <button style={{ padding: "4px 12px", borderRadius: 6, border: "1px solid #6C63FF", background: "transparent", color: "#6C63FF", cursor: "pointer", fontSize: 12, marginRight: 6 }}>Edit</button>
                <button style={{ padding: "4px 12px", borderRadius: 6, border: "1px solid #FF6B6B", background: "transparent", color: "#FF6B6B", cursor: "pointer", fontSize: 12 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function Teachers() {
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Teachers ({TEACHERS.length})</h3>
        <button style={{ padding: "8px 18px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#6C63FF,#8B85FF)", color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>+ Add Teacher</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        {TEACHERS.map(t => (
          <div key={t.id} style={{
            background: "#0D0F1A", border: "1px solid #1E2040", borderRadius: 14, padding: 20,
            display: "flex", alignItems: "center", gap: 16
          }}>
            <Avatar initials={t.avatar} gradient="135deg,#FF6B6B,#FFB347" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{t.name}</div>
              <div style={{ fontSize: 12, color: "#6C63FF", marginTop: 2 }}>{t.subject}</div>
              <div style={{ fontSize: 12, color: "#5B5E80", marginTop: 4 }}>{t.classes} classes assigned</div>
            </div>
            <button style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #1E2040", background: "#13152A", color: "#7C7FA8", cursor: "pointer", fontSize: 12 }}>View</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AttendancePage() {
  return (
    <Card>
      <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700 }}>Attendance — May 2026</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1E2040" }}>
            {["Student", "Present", "Absent", "Late", "Rate"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "10px 8px", fontSize: 11, color: "#5B5E80", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ATTENDANCE.map(a => (
            <tr key={a.student} style={{ borderBottom: "1px solid #1E2040" }}>
              <td style={{ padding: "14px 8px", fontWeight: 500 }}>{a.student}</td>
              <td style={{ padding: "14px 8px", color: "#00C896", fontWeight: 600 }}>{a.present}</td>
              <td style={{ padding: "14px 8px", color: "#FF6B6B", fontWeight: 600 }}>{a.absent}</td>
              <td style={{ padding: "14px 8px", color: "#FFB347", fontWeight: 600 }}>{a.late}</td>
              <td style={{ padding: "14px 8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ flex: 1, height: 6, background: "#1E2040", borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: a.pct, background: parseInt(a.pct) > 85 ? "#00C896" : "#FF6B6B", borderRadius: 10 }} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, minWidth: 36 }}>{a.pct}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function GradesPage() {
  return (
    <Card>
      <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700 }}>Grades & Results</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1E2040" }}>
            {["Student", "Math", "English", "Science", "History", "Average"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "10px 8px", fontSize: 11, color: "#5B5E80", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {GRADES.map(g => (
            <tr key={g.student} style={{ borderBottom: "1px solid #1E2040" }}>
              <td style={{ padding: "14px 8px", fontWeight: 500 }}>{g.student}</td>
              {[g.math, g.english, g.science, g.history].map((score, i) => (
                <td key={i} style={{ padding: "14px 8px", color: score >= 90 ? "#00C896" : score >= 70 ? "#FFB347" : "#FF6B6B", fontWeight: 600 }}>{score}</td>
              ))}
              <td style={{ padding: "14px 8px" }}>
                <Badge label={g.avg.toFixed(1)} color={g.avg >= 85 ? "#00C896" : g.avg >= 70 ? "#FFB347" : "#FF6B6B"} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function TimetablePage() {
  const days = ["mon", "tue", "wed", "thu", "fri"];
  const dayLabels = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const colors = { Math: "#6C63FF", English: "#00C896", Science: "#FFB347", History: "#FF6B6B", Art: "#F48FB1", PE: "#80DEEA", "—": "transparent" };
  return (
    <Card>
      <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700 }}>Weekly Timetable</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ padding: "10px 12px", fontSize: 11, color: "#5B5E80", textAlign: "left" }}>TIME</th>
            {dayLabels.map(d => <th key={d} style={{ padding: "10px 12px", fontSize: 11, color: "#5B5E80", textAlign: "left" }}>{d.toUpperCase()}</th>)}
          </tr>
        </thead>
        <tbody>
          {TIMETABLE.map(row => (
            <tr key={row.time} style={{ borderTop: "1px solid #1E2040" }}>
              <td style={{ padding: "12px", color: "#5B5E80", fontSize: 13, fontWeight: 600 }}>{row.time}</td>
              {days.map(d => (
                <td key={d} style={{ padding: "8px 12px" }}>
                  {row[d] !== "—" ? (
                    <span style={{
                      background: (colors[row[d]] || "#fff") + "22",
                      color: colors[row[d]] || "#fff",
                      border: `1px solid ${(colors[row[d]] || "#fff")}44`,
                      padding: "4px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600
                    }}>{row[d]}</span>
                  ) : <span style={{ color: "#2A2D45" }}>—</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function FeesPage() {
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Fee Management</h3>
        <div style={{ display: "flex", gap: 12 }}>
          {[["Paid", "#00C896"], ["Pending", "#FFB347"], ["Overdue", "#FF6B6B"]].map(([label, color]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 12, color: "#7C7FA8" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1E2040" }}>
            {["Student", "Total Amount", "Paid", "Due", "Status", "Action"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "10px 8px", fontSize: 11, color: "#5B5E80", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FEES.map(f => (
            <tr key={f.student} style={{ borderBottom: "1px solid #1E2040" }}>
              <td style={{ padding: "14px 8px", fontWeight: 500 }}>{f.student}</td>
              <td style={{ padding: "14px 8px", color: "#7C7FA8" }}>${f.amount}</td>
              <td style={{ padding: "14px 8px", color: "#00C896", fontWeight: 600 }}>${f.paid}</td>
              <td style={{ padding: "14px 8px", color: f.due > 0 ? "#FF6B6B" : "#5B5E80", fontWeight: 600 }}>${f.due}</td>
              <td style={{ padding: "14px 8px" }}><Badge label={f.status} color={feeColor(f.status)} /></td>
              <td style={{ padding: "14px 8px" }}>
                {f.due > 0 && <button style={{ padding: "4px 12px", borderRadius: 6, border: "none", background: "linear-gradient(135deg,#6C63FF,#8B85FF)", color: "#fff", cursor: "pointer", fontSize: 12 }}>Remind</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function ParentsPage() {
  const parents = [
    { name: "Hassan Ali", child: "Amina Hassan", phone: "+252 61 234 5678", email: "hassan@email.com" },
    { name: "Warsame Idle", child: "Abdi Warsame", phone: "+252 61 876 5432", email: "warsame@email.com" },
    { name: "Ali Farah", child: "Faadumo Ali", phone: "+252 61 111 2233", email: "ali@email.com" },
    { name: "Idle Mohamed", child: "Mohamed Idle", phone: "+252 61 999 8877", email: "idle@email.com" },
  ];
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Parent Portal ({parents.length})</h3>
        <button style={{ padding: "8px 18px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#6C63FF,#8B85FF)", color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>+ Add Parent</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
        {parents.map(p => (
          <div key={p.name} style={{ background: "#0D0F1A", border: "1px solid #1E2040", borderRadius: 14, padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <Avatar initials={p.name.split(" ").map(n => n[0]).join("")} gradient="135deg,#FFB347,#FF6B6B" />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#5B5E80" }}>Parent of {p.child}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#7C7FA8", lineHeight: 1.8 }}>
              📞 {p.phone}<br />✉️ {p.email}
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <button style={{ flex: 1, padding: "6px", borderRadius: 8, border: "1px solid #6C63FF", background: "transparent", color: "#6C63FF", cursor: "pointer", fontSize: 12 }}>Message</button>
              <button style={{ flex: 1, padding: "6px", borderRadius: 8, border: "1px solid #1E2040", background: "transparent", color: "#7C7FA8", cursor: "pointer", fontSize: 12 }}>View Report</button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}