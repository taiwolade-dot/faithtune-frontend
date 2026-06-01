import { useState, useEffect, useRef } from "react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// ── Mock Data ──────────────────────────────────────────────
const streamData = [
  { day: "Mon", streams: 1240, users: 340 },
  { day: "Tue", streams: 1890, users: 520 },
  { day: "Wed", streams: 1560, users: 430 },
  { day: "Thu", streams: 2340, users: 680 },
  { day: "Fri", streams: 3100, users: 870 },
  { day: "Sat", streams: 2780, users: 760 },
  { day: "Sun", streams: 3450, users: 940 },
];

const revenueData = [
  { month: "Jan", ads: 42000, premium: 18000, donations: 9000 },
  { month: "Feb", ads: 38000, premium: 22000, donations: 11000 },
  { month: "Mar", ads: 55000, premium: 28000, donations: 14000 },
  { month: "Apr", ads: 61000, premium: 35000, donations: 19000 },
  { month: "May", ads: 58000, premium: 41000, donations: 22000 },
  { month: "Jun", ads: 74000, premium: 52000, donations: 28000 },
];

const genreData = [
  { name: "Worship", value: 38, color: "#7C3AED" },
  { name: "Nigerian Gospel", value: 27, color: "#FFD700" },
  { name: "Contemporary", value: 18, color: "#34D399" },
  { name: "Hip-Hop Gospel", value: 12, color: "#F87171" },
  { name: "Instrumental", value: 5, color: "#60A5FA" },
];

const USERS = [
  { id: 1, name: "Adaeze Okonkwo", email: "adaeze@gmail.com", points: 3240, status: "active", joined: "Jan 12", premium: true, streams: 142, referrals: 6 },
  { id: 2, name: "Emmanuel Bello", email: "emma.bello@yahoo.com", points: 1870, status: "active", joined: "Feb 3", premium: false, streams: 89, referrals: 2 },
  { id: 3, name: "Grace Afolabi", email: "grace.afolabi@outlook.com", points: 5100, status: "active", joined: "Dec 28", premium: true, streams: 310, referrals: 14 },
  { id: 4, name: "Joshua Musa", email: "josh.musa@gmail.com", points: 420, status: "suspended", joined: "Mar 15", premium: false, streams: 22, referrals: 0 },
  { id: 5, name: "Blessing Eze", email: "blessingeze@gmail.com", points: 2650, status: "active", joined: "Feb 20", premium: false, streams: 178, referrals: 5 },
  { id: 6, name: "Daniel Osei", email: "d.osei@gmail.com", points: 980, status: "active", joined: "Mar 8", premium: false, streams: 67, referrals: 1 },
  { id: 7, name: "Favour Nwachukwu", email: "favour.n@outlook.com", points: 4320, status: "active", joined: "Jan 5", premium: true, streams: 258, referrals: 9 },
];

const PENDING_SONGS = [
  { id: 1, title: "Holy Spirit Fall", artist: "Dunsin Oyekan", genre: "Worship", duration: "5:42", uploaded: "2h ago", size: "8.4 MB", flag: null },
  { id: 2, title: "God of Miracles", artist: "Tope Alabi", genre: "Nigerian Gospel", duration: "4:18", uploaded: "5h ago", size: "6.1 MB", flag: null },
  { id: 3, title: "Kingdom Come", artist: "Frank Edwards", genre: "Contemporary", duration: "3:55", uploaded: "1d ago", size: "5.7 MB", flag: "lyrics_review" },
  { id: 4, title: "Battle Cry", artist: "UPPERROOM", genre: "Worship", duration: "7:12", uploaded: "1d ago", size: "10.3 MB", flag: null },
  { id: 5, title: "My Testimony", artist: "Mercy Chinwo", genre: "Nigerian Gospel", duration: "4:30", uploaded: "2d ago", size: "6.8 MB", flag: null },
];

const NOTIFICATIONS = [
  { type: "user", msg: "New user registered: Chiamaka Peters", time: "2m ago", icon: "👤" },
  { type: "song", msg: "Song approved: 'Way Maker' by Leeland", time: "14m ago", icon: "✅" },
  { type: "revenue", msg: "Premium subscription: ₦4,500 received", time: "32m ago", icon: "💰" },
  { type: "flag", msg: "Song flagged for review: 'Battle Cry'", time: "1h ago", icon: "🚩" },
  { type: "referral", msg: "Referral milestone: Grace Afolabi hit 14 referrals", time: "2h ago", icon: "🏆" },
];

// ── Sub-components ─────────────────────────────────────────
const StatCard = ({ icon, label, value, sub, color, trend }) => (
  <div style={{
    borderRadius: 16, padding: "20px 22px",
    background: "rgba(255,255,255,0.03)",
    border: `1px solid ${color}22`,
    position: "relative", overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: -18, right: -18,
      width: 80, height: 80, borderRadius: "50%",
      background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
    }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{
        width: 42, height: 42, borderRadius: 12,
        background: `${color}15`, border: `1px solid ${color}30`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
      }}>{icon}</div>
      {trend && (
        <div style={{
          fontSize: 11, padding: "3px 8px", borderRadius: 20,
          background: trend > 0 ? "rgba(52,211,153,0.12)" : "rgba(248,113,113,0.12)",
          color: trend > 0 ? "#34D399" : "#F87171",
        }}>{trend > 0 ? "▲" : "▼"} {Math.abs(trend)}%</div>
      )}
    </div>
    <div style={{ marginTop: 16, fontSize: 28, fontWeight: "bold", color, fontFamily: "'Georgia', serif", letterSpacing: -0.5 }}>{value}</div>
    <div style={{ fontSize: 13, color: "rgba(200,185,240,0.7)", marginTop: 2 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: "rgba(200,185,240,0.4)", marginTop: 4 }}>{sub}</div>}
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(10,5,28,0.95)", border: "1px solid rgba(124,58,237,0.3)",
      borderRadius: 10, padding: "10px 14px", fontSize: 12,
    }}>
      <div style={{ color: "rgba(200,185,240,0.6)", marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: 3 }}>
          {p.name}: <strong>{typeof p.value === "number" && p.value > 999 ? `₦${(p.value/1000).toFixed(0)}k` : p.value}</strong>
        </div>
      ))}
    </div>
  );
};

// ── Main Dashboard ─────────────────────────────────────────
export default function FaithTuneAdmin() {
  const [activeSection, setActiveSection] = useState("overview");
  const [songs, setSongs] = useState(PENDING_SONGS);
  const [users, setUsers] = useState(USERS);
  const [userSearch, setUserSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);

  const showToast = (msg, color = "#34D399") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2800);
  };

  const approveSong = (id) => {
    setSongs(s => s.filter(x => x.id !== id));
    showToast("✅ Song approved & published!");
  };

  const rejectSong = (id) => {
    setSongs(s => s.filter(x => x.id !== id));
    showToast("❌ Song rejected & artist notified.", "#F87171");
  };

  const toggleUserStatus = (id) => {
    setUsers(u => u.map(x => x.id === id
      ? { ...x, status: x.status === "active" ? "suspended" : "active" }
      : x
    ));
    const user = users.find(x => x.id === id);
    showToast(user.status === "active" ? `⛔ ${user.name} suspended` : `✅ ${user.name} reactivated`,
      user.status === "active" ? "#F87171" : "#34D399");
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const NAV = [
    { id: "overview", icon: "◈", label: "Overview" },
    { id: "users", icon: "◎", label: "Users" },
    { id: "songs", icon: "♫", label: "Song Approvals" },
    { id: "revenue", icon: "◆", label: "Revenue" },
    { id: "missions", icon: "✦", label: "Missions" },
    { id: "notifications", icon: "◉", label: "Notifications" },
    { id: "settings", icon: "⊙", label: "Settings" },
  ];

  return (
    <div style={{
      display: "flex", minHeight: "100vh",
      background: "#080618",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', 'Georgia', serif",
      color: "#E8DEFF",
      position: "relative",
    }}>
      <style>{`
        @keyframes slideIn { from{transform:translateX(-20px);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes fadeUp { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes pulse { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.08)} }
        @keyframes toastIn { from{transform:translateY(-30px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .nav-item { transition: all 0.18s; cursor: pointer; border-radius: 10px; }
        .nav-item:hover { background: rgba(124,58,237,0.12) !important; }
        .nav-item.active { background: rgba(124,58,237,0.22) !important; }
        .row-hover { transition: background 0.15s; }
        .row-hover:hover { background: rgba(124,58,237,0.08) !important; }
        .action-btn { cursor: pointer; border: none; transition: all 0.15s; }
        .action-btn:hover { transform: scale(1.06); }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(124,58,237,0.3); border-radius: 2px; }
        input::placeholder { color: rgba(200,185,240,0.3); }
      `}</style>

      {/* ── SIDEBAR ── */}
      <div style={{
        width: sidebarOpen ? 230 : 68, flexShrink: 0,
        background: "rgba(12,6,32,0.95)",
        borderRight: "1px solid rgba(124,58,237,0.15)",
        display: "flex", flexDirection: "column",
        transition: "width 0.25s ease",
        overflow: "hidden",
        position: "sticky", top: 0, height: "100vh",
      }}>
        {/* Logo */}
        <div style={{
          padding: "22px 18px 20px",
          borderBottom: "1px solid rgba(124,58,237,0.12)",
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: "linear-gradient(135deg, #7C3AED, #D97706)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 14px rgba(124,58,237,0.4)",
          }}>🎵</div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize: 16, fontWeight: "bold", color: "#FFD700", letterSpacing: 0.5 }}>FaithTune</div>
              <div style={{ fontSize: 9, color: "rgba(192,132,252,0.5)", letterSpacing: 2, textTransform: "uppercase" }}>Admin Console</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ padding: "14px 10px", flex: 1, overflowY: "auto" }}>
          {NAV.map(n => (
            <div key={n.id} className={`nav-item ${activeSection === n.id ? "active" : ""}`}
              onClick={() => setActiveSection(n.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 12px", marginBottom: 3,
                color: activeSection === n.id ? "#C084FC" : "rgba(200,185,240,0.45)",
              }}>
              <span style={{ fontSize: 18, flexShrink: 0, fontFamily: "serif" }}>{n.icon}</span>
              {sidebarOpen && (
                <span style={{ fontSize: 13, fontWeight: activeSection === n.id ? "bold" : "normal", whiteSpace: "nowrap" }}>
                  {n.label}
                  {n.id === "songs" && songs.length > 0 && (
                    <span style={{
                      marginLeft: 8, fontSize: 10, background: "#7C3AED",
                      borderRadius: 10, padding: "1px 7px", color: "#fff"
                    }}>{songs.length}</span>
                  )}
                </span>
              )}
            </div>
          ))}
        </nav>

        {/* Sidebar toggle */}
        <div style={{
          padding: "16px 10px", borderTop: "1px solid rgba(124,58,237,0.12)",
          cursor: "pointer", display: "flex", justifyContent: sidebarOpen ? "flex-end" : "center",
        }} onClick={() => setSidebarOpen(o => !o)}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, color: "rgba(192,132,252,0.6)",
          }}>{sidebarOpen ? "◀" : "▶"}</div>
        </div>
      </div>

      {/* ── MAIN AREA ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>

        {/* Toast */}
        {toast && (
          <div style={{
            position: "fixed", top: 18, left: "50%", transform: "translateX(-50%)",
            zIndex: 9999, background: "rgba(10,5,28,0.97)",
            border: `1px solid ${toast.color}`,
            borderRadius: 12, padding: "12px 24px", fontSize: 14, color: toast.color,
            boxShadow: `0 0 24px ${toast.color}40`, animation: "toastIn 0.3s ease",
            whiteSpace: "nowrap", fontWeight: "bold",
          }}>{toast.msg}</div>
        )}

        {/* Top Bar */}
        <div style={{
          padding: "16px 28px", display: "flex", justifyContent: "space-between", alignItems: "center",
          borderBottom: "1px solid rgba(124,58,237,0.12)",
          background: "rgba(10,5,28,0.8)", backdropFilter: "blur(16px)",
          position: "sticky", top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: "#E8DEFF" }}>
              {NAV.find(n => n.id === activeSection)?.label}
            </div>
            <div style={{ fontSize: 12, color: "rgba(200,185,240,0.4)", marginTop: 2 }}>
              FaithTune Platform · Admin Console · May 2026
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Live indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#34D399" }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%", background: "#34D399",
                animation: "blink 2s ease infinite",
              }} />
              Live
            </div>

            {/* Notif bell */}
            <div style={{ position: "relative", cursor: "pointer" }}
              onClick={() => setNotifOpen(o => !o)}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              }}>🔔</div>
              <div style={{
                position: "absolute", top: -4, right: -4,
                width: 18, height: 18, borderRadius: "50%",
                background: "#F87171", fontSize: 10, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold",
              }}>5</div>

              {/* Notif panel */}
              {notifOpen && (
                <div style={{
                  position: "absolute", top: 46, right: 0,
                  width: 300, borderRadius: 14,
                  background: "rgba(12,6,32,0.98)",
                  border: "1px solid rgba(124,58,237,0.25)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
                  zIndex: 200, overflow: "hidden",
                }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid rgba(124,58,237,0.12)", fontSize: 13, fontWeight: "bold", color: "#C084FC" }}>
                    Recent Activity
                  </div>
                  {NOTIFICATIONS.map((n, i) => (
                    <div key={i} style={{
                      padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)",
                      display: "flex", gap: 10, alignItems: "flex-start",
                    }}>
                      <span style={{ fontSize: 18 }}>{n.icon}</span>
                      <div>
                        <div style={{ fontSize: 12, color: "#E8DEFF", lineHeight: 1.5 }}>{n.msg}</div>
                        <div style={{ fontSize: 11, color: "rgba(200,185,240,0.4)", marginTop: 2 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Admin avatar */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
              }}>👑</div>
              <div style={{ fontSize: 13 }}>
                <div style={{ color: "#E8DEFF", fontWeight: "bold" }}>Super Admin</div>
                <div style={{ color: "rgba(200,185,240,0.4)", fontSize: 11 }}>Rev. Taiwo Lade</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div style={{ padding: "24px 28px", flex: 1 }}>

          {/* ══ OVERVIEW ══ */}
          {activeSection === "overview" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              {/* Stat Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
                <StatCard icon="👥" label="Total Users" value="12,847" sub="+234 this week" color="#7C3AED" trend={8.4} />
                <StatCard icon="🎵" label="Total Streams" value="94,210" sub="This month" color="#FFD700" trend={12.1} />
                <StatCard icon="💰" label="Revenue (₦)" value="₦2.34M" sub="May 2026" color="#34D399" trend={5.7} />
                <StatCard icon="⭐" label="Points Redeemed" value="184,320" sub="Across all users" color="#F87171" trend={-2.3} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
                {/* Streams Chart */}
                <div style={{
                  borderRadius: 18, padding: 22,
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.18)",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: "bold", color: "#E8DEFF" }}>Weekly Streams</div>
                      <div style={{ fontSize: 12, color: "rgba(200,185,240,0.4)", marginTop: 2 }}>Streams vs Active Users</div>
                    </div>
                    <div style={{ display: "flex", gap: 14, fontSize: 11 }}>
                      <span style={{ color: "#7C3AED" }}>◆ Streams</span>
                      <span style={{ color: "#FFD700" }}>◆ Users</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={streamData}>
                      <defs>
                        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="ug" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FFD700" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="rgba(200,185,240,0.2)" tick={{ fill: "rgba(200,185,240,0.5)", fontSize: 11 }} />
                      <YAxis stroke="rgba(200,185,240,0.1)" tick={{ fill: "rgba(200,185,240,0.4)", fontSize: 10 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="streams" stroke="#7C3AED" strokeWidth={2} fill="url(#sg)" />
                      <Area type="monotone" dataKey="users" stroke="#FFD700" strokeWidth={2} fill="url(#ug)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Genre Pie */}
                <div style={{
                  borderRadius: 18, padding: 22,
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.18)",
                }}>
                  <div style={{ fontSize: 15, fontWeight: "bold", color: "#E8DEFF", marginBottom: 4 }}>Genre Breakdown</div>
                  <div style={{ fontSize: 12, color: "rgba(200,185,240,0.4)", marginBottom: 16 }}>By stream count</div>
                  <ResponsiveContainer width="100%" height={140}>
                    <PieChart>
                      <Pie data={genreData} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                        dataKey="value" stroke="none">
                        {genreData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip content={({ active, payload }) => active && payload?.length ? (
                        <div style={{ background: "rgba(10,5,28,0.95)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: payload[0].payload.color }}>
                          {payload[0].payload.name}: {payload[0].value}%
                        </div>
                      ) : null} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ marginTop: 8 }}>
                    {genreData.map(g => (
                      <div key={g.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "rgba(200,185,240,0.6)" }}>
                          <div style={{ width: 8, height: 8, borderRadius: 2, background: g.color }} />
                          {g.name}
                        </div>
                        <div style={{ fontSize: 12, color: g.color, fontWeight: "bold" }}>{g.value}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Revenue Bar Chart */}
              <div style={{
                borderRadius: 18, padding: 22,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.18)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: "bold", color: "#E8DEFF" }}>Revenue Breakdown (₦)</div>
                    <div style={{ fontSize: 12, color: "rgba(200,185,240,0.4)", marginTop: 2 }}>Ads · Premium · Donations</div>
                  </div>
                  <div style={{ display: "flex", gap: 14, fontSize: 11 }}>
                    <span style={{ color: "#7C3AED" }}>◆ Ads</span>
                    <span style={{ color: "#FFD700" }}>◆ Premium</span>
                    <span style={{ color: "#34D399" }}>◆ Donations</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={revenueData} barGap={4}>
                    <XAxis dataKey="month" stroke="rgba(200,185,240,0.2)" tick={{ fill: "rgba(200,185,240,0.5)", fontSize: 11 }} />
                    <YAxis stroke="rgba(200,185,240,0.1)" tick={{ fill: "rgba(200,185,240,0.4)", fontSize: 10 }} tickFormatter={v => `₦${v/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="ads" fill="#7C3AED" radius={[4,4,0,0]} />
                    <Bar dataKey="premium" fill="#FFD700" radius={[4,4,0,0]} />
                    <Bar dataKey="donations" fill="#34D399" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Quick actions row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginTop: 16 }}>
                {[
                  { icon: "🎵", label: "Pending Songs", count: songs.length, color: "#FFD700", action: () => setActiveSection("songs") },
                  { icon: "👤", label: "Total Users", count: "12,847", color: "#7C3AED", action: () => setActiveSection("users") },
                  { icon: "🔔", label: "Notifications", count: 5, color: "#F87171", action: () => setActiveSection("notifications") },
                  { icon: "✝️", label: "Active Missions", count: 3, color: "#34D399", action: () => setActiveSection("missions") },
                ].map(q => (
                  <div key={q.label} onClick={q.action} style={{
                    borderRadius: 14, padding: "16px 18px",
                    background: `${q.color}08`, border: `1px solid ${q.color}25`,
                    cursor: "pointer", transition: "all 0.18s", textAlign: "center",
                  }} className="nav-item">
                    <div style={{ fontSize: 26, marginBottom: 6 }}>{q.icon}</div>
                    <div style={{ fontSize: 22, fontWeight: "bold", color: q.color }}>{q.count}</div>
                    <div style={{ fontSize: 12, color: "rgba(200,185,240,0.5)", marginTop: 2 }}>{q.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ USERS ══ */}
          {activeSection === "users" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              {/* Search + Stats bar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ display: "flex", gap: 10 }}>
                  {[["Total", users.length, "#7C3AED"], ["Active", users.filter(u => u.status === "active").length, "#34D399"], ["Premium", users.filter(u => u.premium).length, "#FFD700"], ["Suspended", users.filter(u => u.status === "suspended").length, "#F87171"]].map(([lb, ct, cl]) => (
                    <div key={lb} style={{
                      padding: "6px 14px", borderRadius: 20, fontSize: 12,
                      background: `${cl}12`, border: `1px solid ${cl}30`, color: cl,
                    }}>{lb}: <strong>{ct}</strong></div>
                  ))}
                </div>
                <input
                  value={userSearch}
                  onChange={e => setUserSearch(e.target.value)}
                  placeholder="Search users..."
                  style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.25)",
                    borderRadius: 10, padding: "9px 16px", color: "#E8DEFF", fontSize: 13,
                    outline: "none", width: 220,
                  }}
                />
              </div>

              {/* Table */}
              <div style={{
                borderRadius: 18, overflow: "hidden",
                border: "1px solid rgba(124,58,237,0.15)",
                background: "rgba(255,255,255,0.02)",
              }}>
                {/* Header */}
                <div style={{
                  display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr 1fr 1fr",
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(124,58,237,0.15)",
                  fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase",
                  color: "rgba(200,185,240,0.4)",
                }}>
                  <span>Name</span><span>Email</span><span>Points</span>
                  <span>Streams</span><span>Referrals</span><span>Status</span><span>Actions</span>
                </div>

                {filteredUsers.map((user, i) => (
                  <div key={user.id} className="row-hover" style={{
                    display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr 1fr 1fr",
                    padding: "14px 20px", alignItems: "center",
                    borderBottom: i < filteredUsers.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    background: "transparent",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                        background: `hsl(${user.id * 45 + 240},60%,25%)`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 14,
                      }}>{user.name[0]}</div>
                      <div>
                        <div style={{ fontSize: 13, color: "#E8DEFF" }}>{user.name}</div>
                        {user.premium && <div style={{ fontSize: 10, color: "#FFD700" }}>👑 Premium</div>}
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(200,185,240,0.5)" }}>{user.email}</div>
                    <div style={{ fontSize: 13, color: "#FFD700", fontWeight: "bold" }}>{user.points.toLocaleString()}</div>
                    <div style={{ fontSize: 13, color: "rgba(200,185,240,0.7)" }}>{user.streams}</div>
                    <div style={{ fontSize: 13, color: "rgba(200,185,240,0.7)" }}>{user.referrals}</div>
                    <div>
                      <span style={{
                        fontSize: 11, padding: "3px 10px", borderRadius: 20,
                        background: user.status === "active" ? "rgba(52,211,153,0.12)" : "rgba(248,113,113,0.12)",
                        color: user.status === "active" ? "#34D399" : "#F87171",
                      }}>{user.status}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="action-btn" onClick={() => toggleUserStatus(user.id)} style={{
                        padding: "5px 10px", borderRadius: 8, fontSize: 11,
                        background: user.status === "active" ? "rgba(248,113,113,0.12)" : "rgba(52,211,153,0.12)",
                        color: user.status === "active" ? "#F87171" : "#34D399",
                        border: `1px solid ${user.status === "active" ? "rgba(248,113,113,0.3)" : "rgba(52,211,153,0.3)"}`,
                      }}>{user.status === "active" ? "Suspend" : "Restore"}</button>
                    </div>
                  </div>
                ))}
                {filteredUsers.length === 0 && (
                  <div style={{ padding: "40px", textAlign: "center", color: "rgba(200,185,240,0.3)", fontSize: 14 }}>
                    No users match your search.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ══ SONG APPROVALS ══ */}
          {activeSection === "songs" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18,
              }}>
                <div style={{ fontSize: 13, color: "rgba(200,185,240,0.5)" }}>
                  {songs.length} song{songs.length !== 1 ? "s" : ""} awaiting review
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="action-btn" onClick={() => { songs.forEach(s => approveSong(s.id)); setSongs([]); showToast(`✅ All ${songs.length} songs approved!`); }} style={{
                    padding: "8px 16px", borderRadius: 10, fontSize: 12, fontWeight: "bold",
                    background: "rgba(52,211,153,0.12)", color: "#34D399",
                    border: "1px solid rgba(52,211,153,0.3)",
                  }}>Approve All</button>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {songs.length === 0 && (
                  <div style={{
                    borderRadius: 18, padding: 60, textAlign: "center",
                    background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.12)",
                    color: "rgba(200,185,240,0.3)", fontSize: 14,
                  }}>
                    <div style={{ fontSize: 40, marginBottom: 14 }}>✅</div>
                    All songs reviewed — queue is clear!
                  </div>
                )}
                {songs.map((song) => (
                  <div key={song.id} style={{
                    borderRadius: 16, padding: "18px 22px",
                    background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.14)",
                    display: "flex", alignItems: "center", gap: 18,
                  }}>
                    {/* Cover */}
                    <div style={{
                      width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                      background: "linear-gradient(135deg, #4C1D95, #1E1B4B)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
                    }}>🎵</div>

                    {/* Info */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ fontSize: 15, fontWeight: "bold", color: "#E8DEFF" }}>{song.title}</div>
                        {song.flag && (
                          <div style={{
                            fontSize: 10, padding: "2px 8px", borderRadius: 20,
                            background: "rgba(248,113,113,0.12)", color: "#F87171",
                            letterSpacing: 0.5, border: "1px solid rgba(248,113,113,0.3)",
                          }}>🚩 {song.flag.replace("_", " ")}</div>
                        )}
                      </div>
                      <div style={{ fontSize: 13, color: "rgba(200,185,240,0.5)", marginTop: 3 }}>
                        {song.artist} · {song.genre}
                      </div>
                      <div style={{ display: "flex", gap: 16, marginTop: 6, fontSize: 11, color: "rgba(200,185,240,0.35)" }}>
                        <span>⏱ {song.duration}</span>
                        <span>📁 {song.size}</span>
                        <span>🕐 Uploaded {song.uploaded}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                      <button className="action-btn" style={{
                        padding: "8px 14px", borderRadius: 10, fontSize: 12,
                        background: "rgba(124,58,237,0.12)", color: "#C084FC",
                        border: "1px solid rgba(124,58,237,0.3)",
                      }}>▶ Preview</button>
                      <button className="action-btn" onClick={() => approveSong(song.id)} style={{
                        padding: "8px 16px", borderRadius: 10, fontSize: 12, fontWeight: "bold",
                        background: "rgba(52,211,153,0.12)", color: "#34D399",
                        border: "1px solid rgba(52,211,153,0.3)",
                      }}>✓ Approve</button>
                      <button className="action-btn" onClick={() => rejectSong(song.id)} style={{
                        padding: "8px 16px", borderRadius: 10, fontSize: 12, fontWeight: "bold",
                        background: "rgba(248,113,113,0.12)", color: "#F87171",
                        border: "1px solid rgba(248,113,113,0.3)",
                      }}>✕ Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ REVENUE ══ */}
          {activeSection === "revenue" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }}>
                <StatCard icon="📢" label="Ad Revenue" value="₦74,000" sub="This month" color="#7C3AED" trend={14.2} />
                <StatCard icon="👑" label="Premium Revenue" value="₦52,000" sub="This month" color="#FFD700" trend={25.8} />
                <StatCard icon="🤝" label="Donations" value="₦28,000" sub="This month" color="#34D399" trend={6.3} />
              </div>
              <div style={{
                borderRadius: 18, padding: 24,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.15)",
                marginBottom: 16,
              }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#E8DEFF", marginBottom: 6 }}>6-Month Revenue Trend</div>
                <div style={{ fontSize: 12, color: "rgba(200,185,240,0.4)", marginBottom: 20 }}>All revenue streams combined</div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={revenueData.map(r => ({ ...r, total: r.ads + r.premium + r.donations }))}>
                    <defs>
                      <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="rgba(200,185,240,0.2)" tick={{ fill: "rgba(200,185,240,0.5)", fontSize: 11 }} />
                    <YAxis stroke="rgba(200,185,240,0.1)" tick={{ fill: "rgba(200,185,240,0.4)", fontSize: 10 }} tickFormatter={v => `₦${v/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="total" stroke="#7C3AED" strokeWidth={2.5} fill="url(#tg)" name="Total Revenue" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{ borderRadius: 18, padding: 24, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.15)" }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#E8DEFF", marginBottom: 18 }}>Revenue by Stream</div>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={revenueData}>
                    <XAxis dataKey="month" stroke="rgba(200,185,240,0.2)" tick={{ fill: "rgba(200,185,240,0.5)", fontSize: 11 }} />
                    <YAxis stroke="rgba(200,185,240,0.1)" tick={{ fill: "rgba(200,185,240,0.4)", fontSize: 10 }} tickFormatter={v => `₦${v/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="ads" fill="#7C3AED" radius={[4,4,0,0]} name="Ads" />
                    <Bar dataKey="premium" fill="#FFD700" radius={[4,4,0,0]} name="Premium" />
                    <Bar dataKey="donations" fill="#34D399" radius={[4,4,0,0]} name="Donations" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* ══ MISSIONS ══ */}
          {activeSection === "missions" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }}>
                <StatCard icon="✝️" label="Active Campaigns" value="3" color="#34D399" trend={0} />
                <StatCard icon="💰" label="Total Raised" value="₦503,600" color="#FFD700" trend={18} />
                <StatCard icon="🙏" label="Prayer Requests" value="47" color="#C084FC" trend={5} />
              </div>
              {[
                { title: "Nigeria Church Planting", prog: 68, goal: "₦500,000", raised: "₦340,000", donors: 142, color: "#34D399" },
                { title: "Youth Bible Camp 2026", prog: 45, goal: "₦200,000", raised: "₦90,000", donors: 63, color: "#FFD700" },
                { title: "Gospel Tract Distribution", prog: 92, goal: "₦80,000", raised: "₦73,600", donors: 89, color: "#C084FC" },
              ].map((m, i) => (
                <div key={m.title} style={{
                  borderRadius: 16, padding: 22,
                  background: "rgba(255,255,255,0.02)", border: `1px solid ${m.color}20`,
                  marginBottom: 12,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div style={{ fontSize: 16, fontWeight: "bold", color: "#E8DEFF" }}>{m.title}</div>
                    <div style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, background: `${m.color}15`, color: m.color }}>{m.prog}% funded</div>
                  </div>
                  <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, marginBottom: 12 }}>
                    <div style={{ width: `${m.prog}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${m.color}, ${m.color}99)` }} />
                  </div>
                  <div style={{ display: "flex", gap: 24, fontSize: 12 }}>
                    <span style={{ color: "rgba(200,185,240,0.5)" }}>Raised: <strong style={{ color: m.color }}>{m.raised}</strong></span>
                    <span style={{ color: "rgba(200,185,240,0.5)" }}>Goal: <strong style={{ color: "#E8DEFF" }}>{m.goal}</strong></span>
                    <span style={{ color: "rgba(200,185,240,0.5)" }}>Donors: <strong style={{ color: "#E8DEFF" }}>{m.donors}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ══ NOTIFICATIONS ══ */}
          {activeSection === "notifications" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ fontSize: 13, color: "rgba(200,185,240,0.5)" }}>Recent platform activity</div>
                <button className="action-btn" style={{
                  padding: "8px 16px", borderRadius: 10, fontSize: 12,
                  background: "rgba(124,58,237,0.12)", color: "#C084FC",
                  border: "1px solid rgba(124,58,237,0.3)",
                }}>📣 Send Push Notification</button>
              </div>
              {[...NOTIFICATIONS, ...NOTIFICATIONS].map((n, i) => (
                <div key={i} style={{
                  display: "flex", gap: 14, alignItems: "flex-start",
                  padding: "16px 20px", borderRadius: 14, marginBottom: 8,
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                  }}>{n.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: "#E8DEFF", lineHeight: 1.5 }}>{n.msg}</div>
                    <div style={{ fontSize: 11, color: "rgba(200,185,240,0.35)", marginTop: 4 }}>{n.time}</div>
                  </div>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: i < 3 ? "#7C3AED" : "transparent", marginTop: 6,
                  }} />
                </div>
              ))}
            </div>
          )}

          {/* ══ SETTINGS ══ */}
          {activeSection === "settings" && (
            <div style={{ animation: "fadeUp 0.4s ease", maxWidth: 600 }}>
              {[
                { section: "Platform Settings", items: [["Platform Name", "FaithTune", "text"], ["Max Daily Points (Listening)", "50", "number"], ["Referral Bonus Points", "50", "number"], ["Premium Price (₦/month)", "4500", "number"]] },
                { section: "Reward Limits", items: [["Max Listening Rewards/Day", "5 sessions", "text"], ["Referral Verification", "Required", "text"], ["Fraud Detection", "Enabled", "text"]] },
                { section: "Admin Access", items: [["Admin Email", "admin@faithtune.ng", "text"], ["Two-Factor Auth", "Enabled", "text"]] },
              ].map(group => (
                <div key={group.section} style={{
                  borderRadius: 16, padding: 22, marginBottom: 14,
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.15)",
                }}>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: "#C084FC", marginBottom: 16, letterSpacing: 0.5 }}>{group.section}</div>
                  {group.items.map(([label, val]) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <div style={{ fontSize: 13, color: "rgba(200,185,240,0.7)" }}>{label}</div>
                      <input defaultValue={val} style={{
                        background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.25)",
                        borderRadius: 8, padding: "7px 14px", color: "#E8DEFF", fontSize: 13,
                        outline: "none", textAlign: "right", width: 180,
                      }} />
                    </div>
                  ))}
                  <button className="action-btn" onClick={() => showToast("⚙️ Settings saved!")} style={{
                    padding: "9px 18px", borderRadius: 10, fontSize: 12, fontWeight: "bold",
                    background: "rgba(124,58,237,0.15)", color: "#C084FC",
                    border: "1px solid rgba(124,58,237,0.3)", marginTop: 4,
                  }}>Save Changes</button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
