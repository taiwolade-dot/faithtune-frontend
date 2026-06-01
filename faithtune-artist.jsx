import { useState, useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from "recharts";

// ── Mock Data ──────────────────────────────────────────────
const streamHistory = [
  { week: "W1 Apr", streams: 820, listeners: 310 },
  { week: "W2 Apr", streams: 1140, listeners: 430 },
  { week: "W3 Apr", streams: 980,  listeners: 370 },
  { week: "W4 Apr", streams: 1560, listeners: 590 },
  { week: "W1 May", streams: 2100, listeners: 780 },
  { week: "W2 May", streams: 1870, listeners: 680 },
  { week: "W3 May", streams: 2540, listeners: 940 },
];

const earningsData = [
  { month: "Jan", streams: 12400, tips: 3200, sponsored: 0 },
  { month: "Feb", streams: 14800, tips: 4100, sponsored: 8000 },
  { month: "Mar", streams: 18200, tips: 5400, sponsored: 0 },
  { month: "Apr", streams: 22600, tips: 6800, sponsored: 12000 },
  { month: "May", streams: 28400, tips: 8200, sponsored: 15000 },
];

const SONGS = [
  { id: 1, title: "Holy Spirit Fall", genre: "Worship", duration: "5:42", streams: 18420, likes: 2340, playlists: 87, status: "published", uploadDate: "Jan 15", trending: true },
  { id: 2, title: "God of Miracles", genre: "Nigerian Gospel", duration: "4:18", streams: 12870, likes: 1560, playlists: 54, status: "published", uploadDate: "Feb 3", trending: false },
  { id: 3, title: "My Testimony", genre: "Contemporary", duration: "3:55", streams: 9340, likes: 1120, playlists: 38, status: "published", uploadDate: "Mar 20", trending: false },
  { id: 4, title: "Kingdom Come", genre: "Worship", duration: "6:10", streams: 7210, likes: 890, playlists: 29, status: "published", uploadDate: "Apr 8", trending: false },
  { id: 5, title: "Battle Cry [New]", genre: "Gospel Hip-Hop", duration: "3:28", streams: 0, likes: 0, playlists: 0, status: "pending", uploadDate: "May 22", trending: false },
];

const PLAYLISTS = [
  { name: "Worship Essentials 2026", curator: "FaithTune Editorial", songs: 24, followers: 4320, yourSongs: 3 },
  { name: "Nigerian Gospel Hits", curator: "TaiwoLade Ministry", songs: 18, followers: 2870, yourSongs: 2 },
  { name: "Morning Devotion Mix", curator: "Grace Afolabi", songs: 12, followers: 1540, yourSongs: 1 },
  { name: "Youth Worship Night", curator: "FaithTune Editorial", songs: 30, followers: 5100, yourSongs: 2 },
];

const GENRES = ["Worship", "Nigerian Gospel", "Contemporary", "Gospel Hip-Hop", "Instrumental", "Christian R&B"];

// ── Helpers ────────────────────────────────────────────────
const fmt = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(8,4,22,0.97)", border: "1px solid rgba(168,85,247,0.3)",
      borderRadius: 10, padding: "10px 14px", fontSize: 12,
    }}>
      <div style={{ color: "rgba(216,180,254,0.6)", marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: 3 }}>
          {p.name}: <strong>{p.value > 999 ? `₦${fmt(p.value)}` : fmt(p.value)}</strong>
        </div>
      ))}
    </div>
  );
};

const StatPill = ({ icon, value, label, color }) => (
  <div style={{
    borderRadius: 14, padding: "18px 20px",
    background: "rgba(255,255,255,0.025)",
    border: `1px solid ${color}22`,
    position: "relative", overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: -20, right: -20, width: 80, height: 80,
      borderRadius: "50%", background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
    }} />
    <div style={{ fontSize: 22, marginBottom: 10 }}>{icon}</div>
    <div style={{ fontSize: 26, fontWeight: "bold", color, letterSpacing: -0.5, fontFamily: "Georgia, serif" }}>{value}</div>
    <div style={{ fontSize: 12, color: "rgba(216,180,254,0.5)", marginTop: 3 }}>{label}</div>
  </div>
);

// ── Upload Modal ───────────────────────────────────────────
const UploadModal = ({ onClose, onUpload }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title: "", genre: "", coverDone: false, audioDone: false });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const simulateUpload = () => {
    setUploading(true);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 18;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => { setUploading(false); onUpload(form); onClose(); }, 500);
      }
    }, 200);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 999,
      background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        width: 480, borderRadius: 20,
        background: "#0D0622", border: "1px solid rgba(168,85,247,0.25)",
        boxShadow: "0 40px 80px rgba(0,0,0,0.8)",
        animation: "slideUp 0.3s ease",
      }}>
        {/* Header */}
        <div style={{
          padding: "22px 26px", borderBottom: "1px solid rgba(168,85,247,0.12)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: "bold", color: "#EDE9FE", fontFamily: "Georgia, serif" }}>Upload New Song</div>
            <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginTop: 2 }}>Step {step} of 3</div>
          </div>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.06)", border: "none", borderRadius: 8,
            width: 30, height: 30, color: "rgba(216,180,254,0.5)", cursor: "pointer", fontSize: 16,
          }}>✕</button>
        </div>

        {/* Step indicators */}
        <div style={{ display: "flex", gap: 6, padding: "16px 26px 0" }}>
          {["Details", "Files", "Publish"].map((s, i) => (
            <div key={s} style={{ flex: 1, textAlign: "center" }}>
              <div style={{
                height: 3, borderRadius: 2, marginBottom: 6,
                background: i < step ? "#A855F7" : "rgba(168,85,247,0.15)",
              }} />
              <div style={{ fontSize: 10, color: i + 1 === step ? "#C084FC" : "rgba(216,180,254,0.3)", letterSpacing: 1 }}>{s.toUpperCase()}</div>
            </div>
          ))}
        </div>

        <div style={{ padding: "20px 26px 26px" }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ fontSize: 12, color: "rgba(216,180,254,0.5)", marginBottom: 6, display: "block", letterSpacing: 1 }}>SONG TITLE *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. Holy Spirit Fall"
                  style={{
                    width: "100%", background: "rgba(168,85,247,0.08)",
                    border: "1px solid rgba(168,85,247,0.25)", borderRadius: 10,
                    padding: "11px 14px", color: "#EDE9FE", fontSize: 14, outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: "rgba(216,180,254,0.5)", marginBottom: 6, display: "block", letterSpacing: 1 }}>GENRE *</label>
                <select
                  value={form.genre}
                  onChange={e => setForm(f => ({ ...f, genre: e.target.value }))}
                  style={{
                    width: "100%", background: "#0D0622",
                    border: "1px solid rgba(168,85,247,0.25)", borderRadius: 10,
                    padding: "11px 14px", color: form.genre ? "#EDE9FE" : "rgba(216,180,254,0.3)",
                    fontSize: 14, outline: "none", cursor: "pointer",
                  }}>
                  <option value="" disabled>Select genre...</option>
                  {GENRES.map(g => <option key={g} value={g} style={{ background: "#0D0622" }}>{g}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "rgba(216,180,254,0.5)", marginBottom: 6, display: "block", letterSpacing: 1 }}>LYRICS (OPTIONAL)</label>
                <textarea
                  placeholder="Paste lyrics here..."
                  rows={4}
                  style={{
                    width: "100%", background: "rgba(168,85,247,0.08)",
                    border: "1px solid rgba(168,85,247,0.25)", borderRadius: 10,
                    padding: "11px 14px", color: "#EDE9FE", fontSize: 13,
                    outline: "none", resize: "none", fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <button
                onClick={() => form.title && form.genre && setStep(2)}
                style={{
                  width: "100%", padding: "12px", borderRadius: 12, border: "none",
                  background: form.title && form.genre ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "rgba(168,85,247,0.15)",
                  color: form.title && form.genre ? "#fff" : "rgba(216,180,254,0.3)",
                  fontSize: 14, fontWeight: "bold", cursor: form.title && form.genre ? "pointer" : "default",
                  transition: "all 0.2s",
                }}>Continue →</button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Audio drop zone */}
              {["Audio File (.mp3 / .wav)", "Cover Image (.jpg / .png)"].map((label, i) => {
                const done = i === 0 ? form.audioDone : form.coverDone;
                const key = i === 0 ? "audioDone" : "coverDone";
                return (
                  <div key={label}
                    onClick={() => setForm(f => ({ ...f, [key]: true }))}
                    style={{
                      borderRadius: 14, padding: "24px",
                      border: `2px dashed ${done ? "rgba(52,211,153,0.4)" : "rgba(168,85,247,0.25)"}`,
                      background: done ? "rgba(52,211,153,0.05)" : "rgba(168,85,247,0.04)",
                      textAlign: "center", cursor: "pointer", transition: "all 0.2s",
                    }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{done ? "✅" : (i === 0 ? "🎵" : "🖼️")}</div>
                    <div style={{ fontSize: 13, color: done ? "#34D399" : "rgba(216,180,254,0.6)" }}>
                      {done ? `${label.split(" ")[0]} file ready` : `Click to upload ${label}`}
                    </div>
                    {!done && <div style={{ fontSize: 11, color: "rgba(216,180,254,0.3)", marginTop: 4 }}>Max 50MB</div>}
                  </div>
                );
              })}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(1)} style={{
                  flex: 1, padding: "11px", borderRadius: 12, border: "1px solid rgba(168,85,247,0.2)",
                  background: "transparent", color: "rgba(216,180,254,0.5)", cursor: "pointer", fontSize: 14,
                }}>← Back</button>
                <button onClick={() => form.audioDone && form.coverDone && setStep(3)} style={{
                  flex: 2, padding: "11px", borderRadius: 12, border: "none",
                  background: form.audioDone && form.coverDone ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "rgba(168,85,247,0.15)",
                  color: form.audioDone && form.coverDone ? "#fff" : "rgba(216,180,254,0.3)",
                  fontSize: 14, fontWeight: "bold",
                  cursor: form.audioDone && form.coverDone ? "pointer" : "default",
                }}>Continue →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{
                borderRadius: 14, padding: 18,
                background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.2)",
              }}>
                <div style={{ fontSize: 13, color: "rgba(216,180,254,0.5)", marginBottom: 10, letterSpacing: 1 }}>UPLOAD SUMMARY</div>
                {[["Title", form.title], ["Genre", form.genre], ["Audio", "✅ Ready"], ["Cover", "✅ Ready"]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "rgba(216,180,254,0.4)" }}>{k}</span>
                    <span style={{ color: "#EDE9FE" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{
                borderRadius: 14, padding: "14px 16px",
                background: "rgba(255,215,0,0.06)", border: "1px solid rgba(255,215,0,0.2)",
                fontSize: 12, color: "rgba(255,215,0,0.7)", lineHeight: 1.6,
              }}>
                ⚠️ Your song will be reviewed by the FaithTune admin team within 24–48 hours before going live.
              </div>
              {uploading && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6, color: "rgba(216,180,254,0.5)" }}>
                    <span>Uploading...</span><span>{Math.floor(progress)}%</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(168,85,247,0.15)", borderRadius: 3 }}>
                    <div style={{
                      height: "100%", borderRadius: 3, transition: "width 0.2s",
                      width: `${progress}%`,
                      background: "linear-gradient(90deg, #7C3AED, #A855F7, #FFD700)",
                    }} />
                  </div>
                </div>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(2)} style={{
                  flex: 1, padding: "11px", borderRadius: 12, border: "1px solid rgba(168,85,247,0.2)",
                  background: "transparent", color: "rgba(216,180,254,0.5)", cursor: "pointer", fontSize: 14,
                }}>← Back</button>
                <button onClick={simulateUpload} disabled={uploading} style={{
                  flex: 2, padding: "12px", borderRadius: 12, border: "none",
                  background: uploading ? "rgba(168,85,247,0.3)" : "linear-gradient(135deg, #7C3AED, #A855F7)",
                  color: "#fff", fontSize: 14, fontWeight: "bold", cursor: uploading ? "default" : "pointer",
                }}>
                  {uploading ? "Uploading…" : "🚀 Submit for Review"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Main Component ─────────────────────────────────────────
export default function ArtistDashboard() {
  const [tab, setTab] = useState("overview");
  const [songs, setSongs] = useState(SONGS);
  const [showUpload, setShowUpload] = useState(false);
  const [toast, setToast] = useState(null);
  const [promoting, setPromoting] = useState(null);

  const showToast = (msg, color = "#34D399") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2800);
  };

  const handleUpload = (form) => {
    setSongs(prev => [{
      id: prev.length + 1, title: form.title, genre: form.genre,
      duration: "?:??", streams: 0, likes: 0, playlists: 0,
      status: "pending", uploadDate: "Today", trending: false,
    }, ...prev]);
    showToast(`🎵 "${form.title}" submitted for review!`);
  };

  const TABS = [
    { id: "overview", icon: "◈", label: "Overview" },
    { id: "songs", icon: "♫", label: "My Songs" },
    { id: "analytics", icon: "◆", label: "Analytics" },
    { id: "earnings", icon: "◉", label: "Earnings" },
    { id: "playlists", icon: "≡", label: "Playlists" },
    { id: "promote", icon: "✦", label: "Promote" },
  ];

  const totalStreams = songs.filter(s => s.status === "published").reduce((a, s) => a + s.streams, 0);
  const totalLikes = songs.filter(s => s.status === "published").reduce((a, s) => a + s.likes, 0);
  const totalPlaylists = songs.filter(s => s.status === "published").reduce((a, s) => a + s.playlists, 0);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #070414 0%, #0E0626 60%, #070414 100%)",
      fontFamily: "'Palatino Linotype', Georgia, serif",
      color: "#EDE9FE",
    }}>
      <style>{`
        @keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes pulse   { 0%,100%{opacity:.7;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
        @keyframes toastIn { from{transform:translateY(-24px);opacity:0} to{transform:translateY(0);opacity:1} }
        .tab-btn { border: none; cursor: pointer; transition: all .18s; background: none; font-family: inherit; }
        .tab-btn:hover { color: #C084FC !important; }
        .song-row { transition: background .15s; cursor: default; }
        .song-row:hover { background: rgba(168,85,247,0.07) !important; }
        .action-btn { cursor: pointer; border: none; transition: all .15s; font-family: inherit; }
        .action-btn:hover { transform: scale(1.05); }
        .promo-card { transition: all .2s; cursor: pointer; }
        .promo-card:hover { transform: translateY(-3px); border-color: rgba(168,85,247,0.4) !important; }
        select option { background: #0D0622; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(168,85,247,0.25); border-radius: 2px; }
      `}</style>

      {showUpload && <UploadModal onClose={() => setShowUpload(false)} onUpload={handleUpload} />}

      {toast && (
        <div style={{
          position: "fixed", top: 18, left: "50%", transform: "translateX(-50%)",
          zIndex: 900, background: "rgba(8,4,22,0.97)",
          border: `1px solid ${toast.color}`,
          borderRadius: 12, padding: "12px 24px",
          fontSize: 14, color: toast.color, fontWeight: "bold",
          boxShadow: `0 0 24px ${toast.color}40`,
          animation: "toastIn 0.3s ease", whiteSpace: "nowrap",
        }}>{toast.msg}</div>
      )}

      {/* ── TOP HEADER ── */}
      <div style={{
        padding: "18px 32px", display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: "1px solid rgba(168,85,247,0.12)",
        background: "rgba(8,4,22,0.7)", backdropFilter: "blur(16px)",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Artist avatar */}
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: "linear-gradient(135deg, #7C3AED, #D97706)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, boxShadow: "0 0 18px rgba(124,58,237,0.4)",
          }}>🎤</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: "bold", color: "#EDE9FE" }}>Dunsin Oyekan</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
              <div style={{
                fontSize: 10, padding: "2px 8px", borderRadius: 20, letterSpacing: 1,
                background: "rgba(255,215,0,0.12)", color: "#FFD700", border: "1px solid rgba(255,215,0,0.25)",
              }}>✓ VERIFIED ARTIST</div>
              <span style={{ fontSize: 11, color: "rgba(216,180,254,0.4)" }}>Nigerian Gospel · Worship</span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            padding: "8px 16px", borderRadius: 10, fontSize: 13,
            background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)",
            color: "#34D399", display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ fontWeight: "bold" }}>₦51,600</span>
            <span style={{ fontSize: 11, opacity: 0.6 }}>Balance</span>
          </div>
          <button className="action-btn" onClick={() => setShowUpload(true)} style={{
            padding: "10px 20px", borderRadius: 12,
            background: "linear-gradient(135deg, #7C3AED, #A855F7)",
            color: "#fff", fontSize: 13, fontWeight: "bold",
            boxShadow: "0 0 18px rgba(124,58,237,0.35)",
          }}>+ Upload Song</button>
        </div>
      </div>

      {/* ── TAB BAR ── */}
      <div style={{
        display: "flex", gap: 4, padding: "12px 32px",
        borderBottom: "1px solid rgba(168,85,247,0.1)",
        background: "rgba(8,4,22,0.5)", overflowX: "auto",
      }}>
        {TABS.map(t => (
          <button key={t.id} className="tab-btn" onClick={() => setTab(t.id)} style={{
            padding: "9px 18px", borderRadius: 10, fontSize: 13,
            color: tab === t.id ? "#C084FC" : "rgba(216,180,254,0.4)",
            background: tab === t.id ? "rgba(168,85,247,0.15)" : "transparent",
            border: tab === t.id ? "1px solid rgba(168,85,247,0.28)" : "1px solid transparent",
            fontWeight: tab === t.id ? "bold" : "normal", whiteSpace: "nowrap",
            display: "flex", alignItems: "center", gap: 7,
          }}>
            <span style={{ fontFamily: "serif", fontSize: 16 }}>{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div style={{ padding: "26px 32px", maxWidth: 1100, margin: "0 auto" }}>

        {/* ══ OVERVIEW ══ */}
        {tab === "overview" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            {/* Stat pills */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
              <StatPill icon="🎵" value={fmt(totalStreams)} label="Total Streams" color="#A855F7" />
              <StatPill icon="❤️" value={fmt(totalLikes)} label="Total Likes" color="#F87171" />
              <StatPill icon="📋" value={totalPlaylists} label="Playlist Inclusions" color="#FFD700" />
              <StatPill icon="👥" value="14.2k" label="Monthly Listeners" color="#34D399" />
            </div>

            {/* Charts row */}
            <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16, marginBottom: 16 }}>
              {/* Stream trend */}
              <div style={{
                borderRadius: 18, padding: 22,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)",
              }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 4 }}>Stream Trend</div>
                <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginBottom: 18 }}>Weekly streams & listeners</div>
                <ResponsiveContainer width="100%" height={170}>
                  <AreaChart data={streamHistory}>
                    <defs>
                      <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD700" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="week" stroke="rgba(216,180,254,0.15)" tick={{ fill: "rgba(216,180,254,0.45)", fontSize: 10 }} />
                    <YAxis stroke="rgba(216,180,254,0.08)" tick={{ fill: "rgba(216,180,254,0.35)", fontSize: 10 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="streams" stroke="#A855F7" strokeWidth={2} fill="url(#sg)" name="Streams" />
                    <Area type="monotone" dataKey="listeners" stroke="#FFD700" strokeWidth={2} fill="url(#lg)" name="Listeners" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Top song */}
              <div style={{
                borderRadius: 18, padding: 22,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)",
              }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 18 }}>🏆 Top Performing</div>
                {songs.filter(s => s.status === "published").sort((a, b) => b.streams - a.streams).slice(0, 4).map((s, i) => (
                  <div key={s.id} style={{
                    display: "flex", alignItems: "center", gap: 10, marginBottom: 12,
                  }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                      background: i === 0 ? "rgba(255,215,0,0.2)" : "rgba(168,85,247,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, color: i === 0 ? "#FFD700" : "rgba(216,180,254,0.4)",
                      fontWeight: "bold",
                    }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: "#EDE9FE" }}>{s.title}</div>
                      <div style={{ fontSize: 11, color: "rgba(216,180,254,0.4)" }}>{s.genre}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "#A855F7", fontWeight: "bold" }}>{fmt(s.streams)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Playlist appearances */}
            <div style={{
              borderRadius: 18, padding: 22,
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)",
            }}>
              <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 18 }}>📋 Featured In Playlists</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
                {PLAYLISTS.map(pl => (
                  <div key={pl.name} style={{
                    borderRadius: 12, padding: "14px 16px",
                    background: "rgba(168,85,247,0.05)", border: "1px solid rgba(168,85,247,0.12)",
                  }}>
                    <div style={{ fontSize: 14, color: "#EDE9FE", marginBottom: 4 }}>{pl.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginBottom: 8 }}>by {pl.curator}</div>
                    <div style={{ display: "flex", gap: 16, fontSize: 11, color: "rgba(216,180,254,0.5)" }}>
                      <span>👥 {fmt(pl.followers)} followers</span>
                      <span style={{ color: "#A855F7" }}>🎵 {pl.yourSongs} of your songs</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ MY SONGS ══ */}
        {tab === "songs" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div style={{ display: "flex", gap: 10 }}>
                {[["All", songs.length, "#A855F7"], ["Published", songs.filter(s => s.status === "published").length, "#34D399"], ["Pending", songs.filter(s => s.status === "pending").length, "#FFD700"]].map(([lb, ct, cl]) => (
                  <div key={lb} style={{
                    padding: "5px 14px", borderRadius: 20, fontSize: 12,
                    background: `${cl}10`, border: `1px solid ${cl}28`, color: cl,
                  }}>{lb}: <strong>{ct}</strong></div>
                ))}
              </div>
              <button className="action-btn" onClick={() => setShowUpload(true)} style={{
                padding: "9px 18px", borderRadius: 10,
                background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                color: "#fff", fontSize: 13, fontWeight: "bold",
              }}>+ Upload</button>
            </div>

            <div style={{
              borderRadius: 18, overflow: "hidden",
              border: "1px solid rgba(168,85,247,0.14)",
              background: "rgba(255,255,255,0.018)",
            }}>
              <div style={{
                display: "grid", gridTemplateColumns: "2.5fr 1fr 1fr 1fr 1fr 1fr",
                padding: "12px 20px", borderBottom: "1px solid rgba(168,85,247,0.12)",
                fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase",
                color: "rgba(216,180,254,0.35)",
              }}>
                <span>Title</span><span>Streams</span><span>Likes</span>
                <span>Playlists</span><span>Status</span><span>Actions</span>
              </div>

              {songs.map((song, i) => (
                <div key={song.id} className="song-row" style={{
                  display: "grid", gridTemplateColumns: "2.5fr 1fr 1fr 1fr 1fr 1fr",
                  padding: "14px 20px", alignItems: "center",
                  borderBottom: i < songs.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  background: "transparent",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                      background: "linear-gradient(135deg, #4C1D95, #1E1B4B)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                    }}>🎵</div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 14, color: "#EDE9FE" }}>{song.title}</span>
                        {song.trending && (
                          <span style={{
                            fontSize: 9, padding: "2px 6px", borderRadius: 20,
                            background: "rgba(248,113,113,0.12)", color: "#F87171", letterSpacing: 0.5,
                          }}>🔥 TRENDING</span>
                        )}
                      </div>
                      <div style={{ fontSize: 11, color: "rgba(216,180,254,0.4)", marginTop: 2 }}>{song.genre} · {song.duration}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: "#A855F7", fontWeight: "bold" }}>{fmt(song.streams)}</div>
                  <div style={{ fontSize: 13, color: "#F87171" }}>{fmt(song.likes)}</div>
                  <div style={{ fontSize: 13, color: "#FFD700" }}>{song.playlists}</div>
                  <div>
                    <span style={{
                      fontSize: 11, padding: "3px 10px", borderRadius: 20,
                      background: song.status === "published" ? "rgba(52,211,153,0.1)" : "rgba(255,215,0,0.1)",
                      color: song.status === "published" ? "#34D399" : "#FFD700",
                      border: `1px solid ${song.status === "published" ? "rgba(52,211,153,0.25)" : "rgba(255,215,0,0.25)"}`,
                    }}>{song.status}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="action-btn" onClick={() => showToast(`📊 Opening stats for "${song.title}"`, "#A855F7")} style={{
                      padding: "5px 10px", borderRadius: 8, fontSize: 11,
                      background: "rgba(168,85,247,0.1)", color: "#C084FC",
                      border: "1px solid rgba(168,85,247,0.25)",
                    }}>Stats</button>
                    <button className="action-btn" onClick={() => { setPromoting(song); setTab("promote"); }} style={{
                      padding: "5px 10px", borderRadius: 8, fontSize: 11,
                      background: "rgba(255,215,0,0.08)", color: "#FFD700",
                      border: "1px solid rgba(255,215,0,0.2)",
                    }}>Boost</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ ANALYTICS ══ */}
        {tab === "analytics" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
              <StatPill icon="📈" value="+23%" label="Stream Growth" color="#34D399" />
              <StatPill icon="⏱" value="3m 42s" label="Avg Listen Time" color="#A855F7" />
              <StatPill icon="🔁" value="68%" label="Repeat Listen Rate" color="#FFD700" />
              <StatPill icon="📤" value="1,240" label="Song Shares" color="#F87171" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {/* Listener distribution */}
              <div style={{ borderRadius: 18, padding: 22, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)" }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 4 }}>Listener Demographics</div>
                <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginBottom: 18 }}>By age group</div>
                <ResponsiveContainer width="100%" height={170}>
                  <BarChart data={[{ group: "13–17", pct: 22 }, { group: "18–24", pct: 41 }, { group: "25–34", pct: 28 }, { group: "35+", pct: 9 }]}>
                    <XAxis dataKey="group" stroke="rgba(216,180,254,0.15)" tick={{ fill: "rgba(216,180,254,0.45)", fontSize: 11 }} />
                    <YAxis stroke="rgba(216,180,254,0.08)" tick={{ fill: "rgba(216,180,254,0.35)", fontSize: 10 }} tickFormatter={v => `${v}%`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="pct" radius={[6, 6, 0, 0]} name="Listeners %">
                      {[{ c: "#7C3AED" }, { c: "#A855F7" }, { c: "#C084FC" }, { c: "#DDD6FE" }].map((e, i) => (
                        <Cell key={i} fill={e.c} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Top locations */}
              <div style={{ borderRadius: 18, padding: 22, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)" }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 18 }}>📍 Top Listener Locations</div>
                {[["🇳🇬 Nigeria", 62, "#A855F7"], ["🇬🇭 Ghana", 14, "#FFD700"], ["🇬🇧 United Kingdom", 9, "#34D399"], ["🇺🇸 United States", 8, "#F87171"], ["🇿🇦 South Africa", 7, "#60A5FA"]].map(([loc, pct, col]) => (
                  <div key={loc} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(216,180,254,0.7)", marginBottom: 5 }}>
                      <span>{loc}</span><span style={{ color: col, fontWeight: "bold" }}>{pct}%</span>
                    </div>
                    <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
                      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 3, background: col }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly streams full */}
            <div style={{ borderRadius: 18, padding: 22, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)" }}>
              <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 4 }}>Weekly Streams (7 weeks)</div>
              <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginBottom: 18 }}>All songs combined</div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={streamHistory}>
                  <XAxis dataKey="week" stroke="rgba(216,180,254,0.15)" tick={{ fill: "rgba(216,180,254,0.45)", fontSize: 10 }} />
                  <YAxis stroke="rgba(216,180,254,0.08)" tick={{ fill: "rgba(216,180,254,0.35)", fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="streams" stroke="#A855F7" strokeWidth={2.5} dot={{ fill: "#A855F7", r: 4 }} name="Streams" />
                  <Line type="monotone" dataKey="listeners" stroke="#FFD700" strokeWidth={2} dot={{ fill: "#FFD700", r: 3 }} strokeDasharray="5 3" name="Listeners" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ══ EARNINGS ══ */}
        {tab === "earnings" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }}>
              <StatPill icon="💰" value="₦51,600" label="Withdrawable Balance" color="#34D399" />
              <StatPill icon="📢" value="₦28,400" label="Stream Revenue (May)" color="#A855F7" />
              <StatPill icon="🤝" value="₦15,000" label="Sponsored Content" color="#FFD700" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16, marginBottom: 16 }}>
              <div style={{ borderRadius: 18, padding: 22, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)" }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 4 }}>Monthly Earnings Breakdown</div>
                <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginBottom: 18 }}>Streams · Tips · Sponsored</div>
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={earningsData}>
                    <XAxis dataKey="month" stroke="rgba(216,180,254,0.15)" tick={{ fill: "rgba(216,180,254,0.45)", fontSize: 11 }} />
                    <YAxis stroke="rgba(216,180,254,0.08)" tick={{ fill: "rgba(216,180,254,0.35)", fontSize: 10 }} tickFormatter={v => `₦${v / 1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="streams" fill="#7C3AED" radius={[4, 4, 0, 0]} name="Streams" stackId="a" />
                    <Bar dataKey="tips" fill="#FFD700" radius={[0, 0, 0, 0]} name="Tips" stackId="a" />
                    <Bar dataKey="sponsored" fill="#34D399" radius={[4, 4, 0, 0]} name="Sponsored" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Payout panel */}
              <div style={{ borderRadius: 18, padding: 22, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)" }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 18 }}>💳 Withdraw Earnings</div>
                <div style={{
                  borderRadius: 12, padding: "14px 16px", marginBottom: 14,
                  background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)",
                }}>
                  <div style={{ fontSize: 12, color: "rgba(216,180,254,0.4)", marginBottom: 4 }}>Available</div>
                  <div style={{ fontSize: 28, fontWeight: "bold", color: "#34D399", fontFamily: "Georgia, serif" }}>₦51,600</div>
                </div>
                {[["Bank Transfer", "GTBank ****4402", "🏦"], ["OPay Wallet", "070352609**", "📱"], ["Paystack Split", "Auto-split", "⚡"]].map(([method, detail, ic]) => (
                  <div key={method} style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                    borderRadius: 10, marginBottom: 8,
                    background: "rgba(168,85,247,0.05)", border: "1px solid rgba(168,85,247,0.12)",
                    cursor: "pointer",
                  }}>
                    <span style={{ fontSize: 20 }}>{ic}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: "#EDE9FE" }}>{method}</div>
                      <div style={{ fontSize: 11, color: "rgba(216,180,254,0.35)" }}>{detail}</div>
                    </div>
                    <span style={{ color: "rgba(216,180,254,0.3)", fontSize: 14 }}>›</span>
                  </div>
                ))}
                <button className="action-btn" onClick={() => showToast("💰 Withdrawal of ₦51,600 initiated!", "#34D399")} style={{
                  width: "100%", marginTop: 8, padding: "12px", borderRadius: 12,
                  background: "linear-gradient(135deg, #059669, #34D399)",
                  color: "#fff", fontSize: 14, fontWeight: "bold",
                }}>Withdraw Now</button>
              </div>
            </div>

            {/* Revenue history table */}
            <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid rgba(168,85,247,0.14)", background: "rgba(255,255,255,0.018)" }}>
              <div style={{
                padding: "14px 20px", borderBottom: "1px solid rgba(168,85,247,0.12)",
                fontSize: 15, fontWeight: "bold", color: "#EDE9FE",
              }}>Transaction History</div>
              {[
                { date: "May 23", desc: "Stream revenue — week 3", amount: "+₦6,400", color: "#34D399" },
                { date: "May 16", desc: "Sponsored playlist: Youth Worship Night", amount: "+₦15,000", color: "#FFD700" },
                { date: "May 10", desc: "Stream revenue — week 2", amount: "+₦5,200", color: "#34D399" },
                { date: "May 2",  desc: "Withdrawal to GTBank", amount: "−₦30,000", color: "#F87171" },
                { date: "Apr 28", desc: "Stream revenue — Apr final", amount: "+₦9,800", color: "#34D399" },
              ].map((tx, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "13px 20px",
                  borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}>
                  <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <div style={{ fontSize: 11, color: "rgba(216,180,254,0.35)", width: 44 }}>{tx.date}</div>
                    <div style={{ fontSize: 13, color: "#EDE9FE" }}>{tx.desc}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: tx.color }}>{tx.amount}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ PLAYLISTS ══ */}
        {tab === "playlists" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }}>
              <StatPill icon="📋" value={PLAYLISTS.length} label="Playlists Featured In" color="#A855F7" />
              <StatPill icon="👥" value="13.8k" label="Total Playlist Followers" color="#FFD700" />
              <StatPill icon="🎵" value={songs.reduce((a, s) => a + s.playlists, 0)} label="Total Inclusions" color="#34D399" />
            </div>
            {PLAYLISTS.map(pl => (
              <div key={pl.name} style={{
                borderRadius: 16, padding: "18px 22px", marginBottom: 12,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.14)",
                display: "flex", alignItems: "center", gap: 16,
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                  background: "linear-gradient(135deg, #4C1D95, #1E1B4B)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
                }}>📋</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 3 }}>{pl.name}</div>
                  <div style={{ fontSize: 12, color: "rgba(216,180,254,0.45)" }}>Curated by {pl.curator} · {pl.songs} songs total</div>
                  <div style={{ display: "flex", gap: 18, marginTop: 8, fontSize: 12 }}>
                    <span style={{ color: "rgba(216,180,254,0.5)" }}>👥 {fmt(pl.followers)} followers</span>
                    <span style={{ color: "#A855F7" }}>🎵 {pl.yourSongs} of your songs</span>
                  </div>
                </div>
                <button className="action-btn" onClick={() => showToast(`🔗 Sharing ${pl.name}...`, "#A855F7")} style={{
                  padding: "8px 16px", borderRadius: 10, fontSize: 12,
                  background: "rgba(168,85,247,0.1)", color: "#C084FC",
                  border: "1px solid rgba(168,85,247,0.25)",
                }}>↗ Share</button>
              </div>
            ))}
          </div>
        )}

        {/* ══ PROMOTE ══ */}
        {tab === "promote" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            {promoting && (
              <div style={{
                borderRadius: 14, padding: "14px 18px", marginBottom: 20,
                background: "rgba(255,215,0,0.07)", border: "1px solid rgba(255,215,0,0.25)",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div style={{ fontSize: 14, color: "#FFD700" }}>🚀 Promoting: <strong>{promoting.title}</strong></div>
                <button onClick={() => setPromoting(null)} style={{
                  background: "none", border: "none", color: "rgba(216,180,254,0.4)", cursor: "pointer", fontSize: 16,
                }}>✕</button>
              </div>
            )}

            <div style={{ fontSize: 13, color: "rgba(216,180,254,0.45)", marginBottom: 18 }}>
              Boost your music's visibility across FaithTune — reach more listeners, get featured in playlists, and grow your ministry.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 22 }}>
              {[
                { icon: "🏆", title: "Featured Artist Spot", desc: "Your name displayed on the Home page hero section for 7 days", price: "₦12,000", reach: "~8,400 impressions", color: "#FFD700" },
                { icon: "📋", title: "Sponsored Playlist", desc: "Add your song to a curated editorial playlist for 14 days", price: "₦8,000", reach: "~5,200 new listeners", color: "#A855F7" },
                { icon: "📢", title: "Push Notification Blast", desc: "Your song announced via push to all FaithTune users once", price: "₦5,000", reach: "~12,800 devices", color: "#34D399" },
                { icon: "🎯", title: "Targeted Genre Boost", desc: "Algorithmically boosted in your genre's discovery feed for 30 days", price: "₦3,500", reach: "Genre-matched users", color: "#F87171" },
              ].map(p => (
                <div key={p.title} className="promo-card" style={{
                  borderRadius: 16, padding: 20,
                  background: "rgba(255,255,255,0.02)", border: `1px solid ${p.color}20`,
                }} onClick={() => showToast(`🚀 Boost activated: ${p.title}`, p.color)}>
                  <div style={{ fontSize: 30, marginBottom: 10 }}>{p.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 6 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(216,180,254,0.5)", lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: p.color, fontFamily: "Georgia, serif" }}>{p.price}</div>
                    <div style={{ fontSize: 11, color: "rgba(216,180,254,0.35)" }}>{p.reach}</div>
                  </div>
                  <div style={{
                    marginTop: 14, padding: "9px", borderRadius: 10, textAlign: "center",
                    background: `${p.color}12`, border: `1px solid ${p.color}25`,
                    fontSize: 13, fontWeight: "bold", color: p.color,
                  }}>Activate →</div>
                </div>
              ))}
            </div>

            {/* Select song to promote */}
            <div style={{
              borderRadius: 16, padding: 20,
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(168,85,247,0.15)",
            }}>
              <div style={{ fontSize: 15, fontWeight: "bold", color: "#EDE9FE", marginBottom: 14 }}>Select Song to Promote</div>
              {songs.filter(s => s.status === "published").map(s => (
                <div key={s.id} onClick={() => setPromoting(s)} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                  borderRadius: 10, marginBottom: 6, cursor: "pointer",
                  background: promoting?.id === s.id ? "rgba(168,85,247,0.15)" : "rgba(168,85,247,0.04)",
                  border: `1px solid ${promoting?.id === s.id ? "rgba(168,85,247,0.4)" : "rgba(168,85,247,0.1)"}`,
                  transition: "all 0.15s",
                }}>
                  <span style={{ fontSize: 18 }}>🎵</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: "#EDE9FE" }}>{s.title}</div>
                    <div style={{ fontSize: 11, color: "rgba(216,180,254,0.4)" }}>{s.genre} · {fmt(s.streams)} streams</div>
                  </div>
                  {promoting?.id === s.id && <span style={{ color: "#A855F7", fontSize: 16 }}>✓</span>}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
