import { useState, useEffect, useRef } from "react";

const SONGS = [
  { id: 1, title: "Glorious God", artist: "Nathaniel Bassey", genre: "Worship", duration: "4:32", points: 5, cover: "🎵" },
  { id: 2, title: "Champion", artist: "Maverick City", genre: "Gospel", duration: "3:58", points: 5, cover: "🎶" },
  { id: 3, title: "Yahweh", artist: "Sinach", genre: "Nigerian Gospel", duration: "5:10", points: 5, cover: "🎼" },
  { id: 4, title: "Way Maker", artist: "Leeland", genre: "Worship", duration: "4:20", points: 5, cover: "🎹" },
  { id: 5, title: "Grace Changes Everything", artist: "Influence Music", genre: "Contemporary", duration: "3:45", points: 5, cover: "🎸" },
];

const REWARDS = [
  { icon: "📱", label: "Airtime", points: 500, color: "#FFD700" },
  { icon: "👑", label: "Premium", points: 1000, color: "#C084FC" },
  { icon: "📖", label: "Christian eBook", points: 300, color: "#34D399" },
  { icon: "🎟️", label: "Event Ticket", points: 800, color: "#F87171" },
];

const MISSIONS = [
  { title: "Nigeria Church Planting", progress: 68, goal: "₦500,000", raised: "₦340,000", tag: "ACTIVE" },
  { title: "Youth Bible Camp 2026", progress: 45, goal: "₦200,000", raised: "₦90,000", tag: "URGENT" },
  { title: "Gospel Tract Distribution", progress: 92, goal: "₦80,000", raised: "₦73,600", tag: "NEARLY DONE" },
];

export default function FaithTune() {
  const [tab, setTab] = useState("home");
  const [playing, setPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(SONGS[0]);
  const [progress, setProgress] = useState(34);
  const [points, setPoints] = useState(1240);
  const [likedSongs, setLikedSongs] = useState([3]);
  const [streak, setStreak] = useState(7);
  const [checkedIn, setCheckedIn] = useState(false);
  const [toast, setToast] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress(p => p >= 100 ? 0 : p + 0.3);
      }, 100);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing]);

  const showToast = (msg, color = "#FFD700") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2500);
  };

  const playSong = (song) => {
    setCurrentSong(song);
    setPlaying(true);
    setProgress(0);
    setPoints(p => p + 2);
    showToast(`Now playing: ${song.title} +2pts`);
  };

  const toggleLike = (id) => {
    setLikedSongs(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const checkIn = () => {
    if (!checkedIn) {
      setCheckedIn(true);
      setPoints(p => p + 10);
      setStreak(s => s + 1);
      showToast("✅ Daily Check-in! +10 Points", "#34D399");
    }
  };

  const TABS = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "music", icon: "🎵", label: "Music" },
    { id: "rewards", icon: "⭐", label: "Rewards" },
    { id: "missions", icon: "✝️", label: "Missions" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];

  return (
    <div style={{
      background: "linear-gradient(135deg, #0D0620 0%, #130834 50%, #0D0620 100%)",
      minHeight: "100vh",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#F0E6FF",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient background orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(138,43,226,0.12) 0%, transparent 70%)",
          top: -100, left: -100, animation: "pulse 8s ease-in-out infinite"
        }} />
        <div style={{
          position: "absolute", width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)",
          bottom: 100, right: -50, animation: "pulse 6s ease-in-out infinite 2s"
        }} />
        <div style={{
          position: "absolute", width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(192,132,252,0.1) 0%, transparent 70%)",
          top: "40%", left: "50%", animation: "pulse 10s ease-in-out infinite 4s"
        }} />
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.15);opacity:1} }
        @keyframes slideUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes toastIn { from{transform:translateX(120%);opacity:0} to{transform:translateX(0);opacity:1} }
        .tab-btn { background:none; border:none; cursor:pointer; transition: all 0.2s; }
        .tab-btn:hover { transform: translateY(-2px); }
        .song-row:hover { background: rgba(138,43,226,0.15) !important; transform: translateX(4px); }
        .song-row { transition: all 0.2s; cursor: pointer; }
        .btn-gold { cursor:pointer; border:none; transition: all 0.2s; }
        .btn-gold:hover { transform: scale(1.05); box-shadow: 0 0 20px rgba(255,215,0,0.4); }
        .mission-card:hover { transform: translateY(-3px); }
        .mission-card { transition: all 0.2s; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(138,43,226,0.4); border-radius: 2px; }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 1000,
          background: "rgba(13,6,32,0.95)", border: `1px solid ${toast.color}`,
          borderRadius: 12, padding: "12px 20px", fontSize: 14,
          boxShadow: `0 0 20px ${toast.color}40`,
          animation: "toastIn 0.3s ease", color: toast.color, fontWeight: "bold"
        }}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(13,6,32,0.85)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(138,43,226,0.2)",
        padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #7C3AED, #FFD700)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 14px rgba(124,58,237,0.5)"
          }}>🎵</div>
          <div>
            <div style={{ fontFamily: "'Georgia', serif", fontSize: 18, fontWeight: "bold", letterSpacing: 1, color: "#FFD700" }}>FaithTune</div>
            <div style={{ fontSize: 9, color: "rgba(192,132,252,0.7)", letterSpacing: 2, textTransform: "uppercase" }}>Christian Music & Rewards</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            background: "rgba(255,215,0,0.12)", border: "1px solid rgba(255,215,0,0.3)",
            borderRadius: 20, padding: "5px 14px", fontSize: 13,
            display: "flex", alignItems: "center", gap: 6
          }}>
            <span style={{ color: "#FFD700" }}>⭐</span>
            <span style={{ color: "#FFD700", fontWeight: "bold" }}>{points.toLocaleString()}</span>
          </div>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg, #7C3AED, #A855F7)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16
          }}>👤</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "0 0 120px", position: "relative", zIndex: 1 }}>

        {/* HOME TAB */}
        {tab === "home" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            {/* Daily Verse Banner */}
            <div style={{
              margin: "16px 16px 0", borderRadius: 16,
              background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(255,215,0,0.15))",
              border: "1px solid rgba(255,215,0,0.25)",
              padding: 18, position: "relative", overflow: "hidden"
            }}>
              <div style={{
                position: "absolute", top: -20, right: -20, fontSize: 80,
                opacity: 0.06, transform: "rotate(-15deg)"
              }}>✝️</div>
              <div style={{ fontSize: 10, color: "#FFD700", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>Daily Verse</div>
              <div style={{ fontSize: 14, fontStyle: "italic", color: "#E0D0FF", lineHeight: 1.6 }}>
                "Sing to the LORD a new song; sing to the LORD, all the earth."
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,215,0,0.7)", marginTop: 6 }}>— Psalm 96:1</div>
            </div>

            {/* Streak + Check-in */}
            <div style={{ margin: "14px 16px 0", display: "flex", gap: 10 }}>
              <div style={{
                flex: 1, borderRadius: 14,
                background: "rgba(255,100,50,0.1)", border: "1px solid rgba(255,100,50,0.25)",
                padding: "14px 16px", textAlign: "center"
              }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>🔥</div>
                <div style={{ fontSize: 22, fontWeight: "bold", color: "#FF6432" }}>{streak}</div>
                <div style={{ fontSize: 11, color: "rgba(240,230,255,0.6)" }}>Day Streak</div>
              </div>
              <div style={{ flex: 2 }}>
                <button className="btn-gold" onClick={checkIn} style={{
                  width: "100%", height: "100%", borderRadius: 14,
                  background: checkedIn
                    ? "rgba(52,211,153,0.1)"
                    : "linear-gradient(135deg, rgba(255,215,0,0.2), rgba(124,58,237,0.2))",
                  border: `1px solid ${checkedIn ? "rgba(52,211,153,0.4)" : "rgba(255,215,0,0.4)"}`,
                  padding: "14px 16px", cursor: checkedIn ? "default" : "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6
                }}>
                  <div style={{ fontSize: 24 }}>{checkedIn ? "✅" : "🎁"}</div>
                  <div style={{ fontSize: 13, fontWeight: "bold", color: checkedIn ? "#34D399" : "#FFD700" }}>
                    {checkedIn ? "Checked In!" : "Daily Check-In"}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(240,230,255,0.5)" }}>+10 Points</div>
                </button>
              </div>
            </div>

            {/* Now Playing Mini */}
            <div style={{
              margin: "14px 16px 0", borderRadius: 16,
              background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
              padding: "14px 16px"
            }}>
              <div style={{ fontSize: 10, color: "rgba(192,132,252,0.7)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
                {playing ? "▶ Now Playing" : "⏸ Paused"}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: "linear-gradient(135deg, #7C3AED, #4C1D95)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, boxShadow: "0 4px 16px rgba(124,58,237,0.4)",
                  animation: playing ? "spin 4s linear infinite" : "none"
                }}>{currentSong.cover}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: "bold", color: "#E0D0FF" }}>{currentSong.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(192,132,252,0.7)" }}>{currentSong.artist}</div>
                  <div style={{ marginTop: 8, height: 3, background: "rgba(255,255,255,0.1)", borderRadius: 2 }}>
                    <div style={{
                      width: `${progress}%`, height: "100%", borderRadius: 2,
                      background: "linear-gradient(90deg, #7C3AED, #FFD700)",
                      transition: "width 0.1s linear"
                    }} />
                  </div>
                </div>
                <button onClick={() => setPlaying(p => !p)} style={{
                  width: 42, height: 42, borderRadius: "50%", border: "none",
                  background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                  color: "white", fontSize: 16, cursor: "pointer",
                  boxShadow: "0 0 14px rgba(124,58,237,0.5)"
                }}>{playing ? "⏸" : "▶"}</button>
              </div>
            </div>

            {/* Trending */}
            <div style={{ margin: "18px 16px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 16, fontWeight: "bold", color: "#E0D0FF" }}>🔥 Trending Gospel</div>
                <div style={{ fontSize: 12, color: "#7C3AED", cursor: "pointer" }}>See All →</div>
              </div>
              {SONGS.slice(0, 3).map((song, i) => (
                <div key={song.id} className="song-row" onClick={() => playSong(song)} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                  borderRadius: 12, marginBottom: 6,
                  background: currentSong.id === song.id ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                  border: currentSong.id === song.id ? "1px solid rgba(124,58,237,0.4)" : "1px solid transparent"
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `linear-gradient(135deg, hsl(${i * 40 + 260},70%,30%), hsl(${i * 40 + 290},70%,20%))`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
                  }}>{song.cover}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: "bold", color: "#E0D0FF" }}>{song.title}</div>
                    <div style={{ fontSize: 12, color: "rgba(192,132,252,0.6)" }}>{song.artist} · {song.genre}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: "rgba(240,230,255,0.5)" }}>{song.duration}</div>
                    <div style={{ fontSize: 11, color: "#FFD700", marginTop: 2 }}>+{song.points}pts</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Missions Teaser */}
            <div style={{ margin: "18px 16px 0" }}>
              <div style={{ fontSize: 16, fontWeight: "bold", color: "#E0D0FF", marginBottom: 12 }}>✝️ Active Missions</div>
              <div style={{
                borderRadius: 16, padding: 16,
                background: "linear-gradient(135deg, rgba(20,10,50,0.8), rgba(40,20,80,0.8))",
                border: "1px solid rgba(124,58,237,0.3)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: "#E0D0FF" }}>{MISSIONS[0].title}</div>
                  <div style={{
                    fontSize: 10, padding: "3px 8px", borderRadius: 20,
                    background: "rgba(52,211,153,0.15)", color: "#34D399", letterSpacing: 1
                  }}>{MISSIONS[0].tag}</div>
                </div>
                <div style={{ height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 3, marginBottom: 8 }}>
                  <div style={{
                    width: `${MISSIONS[0].progress}%`, height: "100%", borderRadius: 3,
                    background: "linear-gradient(90deg, #34D399, #059669)"
                  }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                  <span style={{ color: "#34D399" }}>{MISSIONS[0].raised} raised</span>
                  <span style={{ color: "rgba(240,230,255,0.5)" }}>Goal: {MISSIONS[0].goal}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MUSIC TAB */}
        {tab === "music" && (
          <div style={{ animation: "slideUp 0.4s ease", padding: "16px 16px 0" }}>
            {/* Full Player */}
            <div style={{
              borderRadius: 20, padding: 24,
              background: "linear-gradient(145deg, rgba(124,58,237,0.2), rgba(13,6,32,0.8))",
              border: "1px solid rgba(124,58,237,0.3)", marginBottom: 20, textAlign: "center"
            }}>
              <div style={{
                width: 120, height: 120, borderRadius: "50%", margin: "0 auto 20px",
                background: "linear-gradient(135deg, #7C3AED, #4C1D95)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 50, boxShadow: "0 0 40px rgba(124,58,237,0.5)",
                animation: playing ? "spin 6s linear infinite" : "none"
              }}>{currentSong.cover}</div>
              <div style={{ fontSize: 22, fontWeight: "bold", color: "#E0D0FF", marginBottom: 4 }}>{currentSong.title}</div>
              <div style={{ fontSize: 14, color: "rgba(192,132,252,0.7)", marginBottom: 20 }}>{currentSong.artist}</div>

              <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, marginBottom: 8 }}>
                <div style={{
                  width: `${progress}%`, height: "100%", borderRadius: 2,
                  background: "linear-gradient(90deg, #7C3AED, #FFD700)", transition: "width 0.1s linear"
                }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(240,230,255,0.4)", marginBottom: 20 }}>
                <span>{Math.floor(progress / 100 * 232)}s</span><span>{currentSong.duration}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
                <button onClick={() => toggleLike(currentSong.id)} style={{
                  background: "none", border: "none", fontSize: 22, cursor: "pointer",
                  color: likedSongs.includes(currentSong.id) ? "#F87171" : "rgba(240,230,255,0.4)"
                }}>♥</button>
                <button style={{
                  background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%",
                  width: 44, height: 44, fontSize: 18, cursor: "pointer", color: "#F0E6FF"
                }}>⏮</button>
                <button onClick={() => setPlaying(p => !p)} style={{
                  width: 64, height: 64, borderRadius: "50%", border: "none",
                  background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                  color: "white", fontSize: 24, cursor: "pointer",
                  boxShadow: "0 0 24px rgba(124,58,237,0.6)"
                }}>{playing ? "⏸" : "▶"}</button>
                <button style={{
                  background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%",
                  width: 44, height: 44, fontSize: 18, cursor: "pointer", color: "#F0E6FF"
                }}>⏭</button>
                <button style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "rgba(240,230,255,0.4)" }}>↗</button>
              </div>
            </div>

            <div style={{ fontSize: 14, color: "rgba(192,132,252,0.7)", marginBottom: 10, letterSpacing: 1 }}>UP NEXT</div>
            {SONGS.map((song) => (
              <div key={song.id} className="song-row" onClick={() => playSong(song)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                borderRadius: 12, marginBottom: 6,
                background: currentSong.id === song.id ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${currentSong.id === song.id ? "rgba(124,58,237,0.4)" : "transparent"}`
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: "linear-gradient(135deg, #5B21B6, #3730A3)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20
                }}>{song.cover}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: "#E0D0FF" }}>{song.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(192,132,252,0.6)" }}>{song.artist}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 11, color: "#FFD700" }}>+{song.points}</span>
                  <button onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }} style={{
                    background: "none", border: "none", fontSize: 16, cursor: "pointer",
                    color: likedSongs.includes(song.id) ? "#F87171" : "rgba(240,230,255,0.3)"
                  }}>♥</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* REWARDS TAB */}
        {tab === "rewards" && (
          <div style={{ animation: "slideUp 0.4s ease", padding: "16px 16px 0" }}>
            {/* Points Card */}
            <div style={{
              borderRadius: 20, padding: 24,
              background: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(124,58,237,0.2))",
              border: "1px solid rgba(255,215,0,0.3)", textAlign: "center", marginBottom: 16
            }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: "rgba(255,215,0,0.7)", textTransform: "uppercase", marginBottom: 8 }}>Total Points</div>
              <div style={{ fontSize: 52, fontWeight: "bold", color: "#FFD700", textShadow: "0 0 30px rgba(255,215,0,0.3)" }}>
                {points.toLocaleString()}
              </div>
              <div style={{ fontSize: 13, color: "rgba(240,230,255,0.5)", marginTop: 4 }}>Keep earning to unlock rewards</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 20 }}>
                {[["🎵", "Listening", "+5/10min"], ["📅", "Daily Login", "+10"], ["👥", "Referral", "+50"]].map(([ic, lb, pt]) => (
                  <div key={lb} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{ic}</div>
                    <div style={{ fontSize: 11, color: "rgba(240,230,255,0.5)" }}>{lb}</div>
                    <div style={{ fontSize: 12, color: "#FFD700", marginTop: 2 }}>{pt}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Redemption Options */}
            <div style={{ fontSize: 16, fontWeight: "bold", color: "#E0D0FF", marginBottom: 12 }}>Redeem Rewards</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {REWARDS.map(r => (
                <div key={r.label} style={{
                  borderRadius: 16, padding: 18, textAlign: "center",
                  background: "rgba(255,255,255,0.03)", border: `1px solid ${r.color}30`,
                  cursor: "pointer", transition: "all 0.2s"
                }} onClick={() => {
                  if (points >= r.points) {
                    setPoints(p => p - r.points);
                    showToast(`${r.icon} ${r.label} redeemed!`, r.color);
                  } else {
                    showToast(`❌ Need ${r.points - points} more points`, "#F87171");
                  }
                }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>{r.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: "#E0D0FF", marginBottom: 4 }}>{r.label}</div>
                  <div style={{
                    fontSize: 12, padding: "4px 12px", borderRadius: 20,
                    background: `${r.color}15`, color: r.color, display: "inline-block"
                  }}>{r.points.toLocaleString()} pts</div>
                </div>
              ))}
            </div>

            {/* Daily Challenges */}
            <div style={{ fontSize: 16, fontWeight: "bold", color: "#E0D0FF", marginBottom: 12 }}>Daily Challenges</div>
            {[
              { icon: "🎵", task: "Listen to 3 songs", progress: 2, max: 3, pts: 15 },
              { icon: "📖", task: "Complete today's devotional", progress: 1, max: 1, pts: 20 },
              { icon: "🤝", task: "Share a playlist", progress: 0, max: 1, pts: 10 },
            ].map(ch => (
              <div key={ch.task} style={{
                borderRadius: 14, padding: "14px 16px", marginBottom: 8,
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                display: "flex", alignItems: "center", gap: 12
              }}>
                <div style={{ fontSize: 24 }}>{ch.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: "#E0D0FF", marginBottom: 6 }}>{ch.task}</div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
                    <div style={{
                      width: `${(ch.progress / ch.max) * 100}%`, height: "100%", borderRadius: 2,
                      background: ch.progress >= ch.max ? "#34D399" : "#7C3AED"
                    }} />
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(240,230,255,0.4)", marginTop: 4 }}>{ch.progress}/{ch.max}</div>
                </div>
                <div style={{ fontSize: 12, color: "#FFD700", fontWeight: "bold" }}>+{ch.pts}</div>
              </div>
            ))}

            {/* Referral */}
            <div style={{
              borderRadius: 16, padding: 18, marginTop: 8,
              background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)"
            }}>
              <div style={{ fontSize: 15, fontWeight: "bold", color: "#E0D0FF", marginBottom: 4 }}>👥 Refer & Earn</div>
              <div style={{ fontSize: 13, color: "rgba(192,132,252,0.7)", marginBottom: 12 }}>Invite friends and earn 50 points each!</div>
              <div style={{
                background: "rgba(255,215,0,0.08)", border: "1px dashed rgba(255,215,0,0.3)",
                borderRadius: 10, padding: "10px 16px", textAlign: "center",
                fontFamily: "monospace", fontSize: 16, color: "#FFD700", letterSpacing: 3
              }}>FAITH-TW4502</div>
              <button className="btn-gold" onClick={() => showToast("📋 Referral code copied!", "#FFD700")} style={{
                width: "100%", marginTop: 12, padding: "12px",
                background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                borderRadius: 12, color: "white", fontSize: 14, fontWeight: "bold"
              }}>Copy Referral Code</button>
            </div>
          </div>
        )}

        {/* MISSIONS TAB */}
        {tab === "missions" && (
          <div style={{ animation: "slideUp 0.4s ease", padding: "16px 16px 0" }}>
            <div style={{
              borderRadius: 20, padding: 20, marginBottom: 16, textAlign: "center",
              background: "linear-gradient(135deg, rgba(20,10,50,0.9), rgba(40,20,80,0.6))",
              border: "1px solid rgba(124,58,237,0.3)", position: "relative", overflow: "hidden"
            }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 200, opacity: 0.03 }}>✝️</div>
              <div style={{ fontSize: 11, color: "rgba(192,132,252,0.6)", letterSpacing: 3, marginBottom: 8 }}>GREAT COMMISSION</div>
              <div style={{ fontSize: 18, fontWeight: "bold", color: "#E0D0FF", marginBottom: 4 }}>Support the Gospel Advance</div>
              <div style={{ fontSize: 13, color: "rgba(192,132,252,0.6)" }}>Every point you earn fuels missions across Nigeria & Africa</div>
            </div>

            {MISSIONS.map((m, i) => (
              <div key={m.title} className="mission-card" style={{
                borderRadius: 16, padding: 18, marginBottom: 12,
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(124,58,237,0.2)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ fontSize: 15, fontWeight: "bold", color: "#E0D0FF", flex: 1, marginRight: 10 }}>{m.title}</div>
                  <div style={{
                    fontSize: 9, padding: "3px 8px", borderRadius: 20, letterSpacing: 1, whiteSpace: "nowrap",
                    background: i === 0 ? "rgba(52,211,153,0.15)" : i === 1 ? "rgba(248,113,113,0.15)" : "rgba(255,215,0,0.15)",
                    color: i === 0 ? "#34D399" : i === 1 ? "#F87171" : "#FFD700"
                  }}>{m.tag}</div>
                </div>
                <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 4, marginBottom: 10 }}>
                  <div style={{
                    width: `${m.progress}%`, height: "100%", borderRadius: 4,
                    background: i === 0 ? "linear-gradient(90deg, #34D399, #059669)" : i === 1 ? "linear-gradient(90deg, #F87171, #DC2626)" : "linear-gradient(90deg, #FFD700, #D97706)"
                  }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 12, color: "rgba(240,230,255,0.5)" }}>
                    <span style={{ color: "#E0D0FF", fontWeight: "bold" }}>{m.raised}</span> of {m.goal}
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(192,132,252,0.6)" }}>{m.progress}% funded</div>
                </div>
                <button className="btn-gold" onClick={() => showToast("🙏 Thank you for supporting missions!", "#34D399")} style={{
                  width: "100%", marginTop: 14, padding: "10px",
                  background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.4)",
                  borderRadius: 10, color: "#C084FC", fontSize: 13, fontWeight: "bold"
                }}>🤲 Give / Pray</button>
              </div>
            ))}

            {/* Prayer requests */}
            <div style={{ fontSize: 16, fontWeight: "bold", color: "#E0D0FF", marginBottom: 12 }}>🙏 Prayer Requests</div>
            {["Open doors for village church planting in Kogi State", "Safety for missionaries in conflict zones", "More Christian youth content creators raised up"].map((req, i) => (
              <div key={i} style={{
                borderRadius: 12, padding: "12px 16px", marginBottom: 8,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                fontSize: 13, color: "rgba(224,208,255,0.8)", lineHeight: 1.6
              }}>🙏 {req}</div>
            ))}
          </div>
        )}

        {/* PROFILE TAB */}
        {tab === "profile" && (
          <div style={{ animation: "slideUp 0.4s ease", padding: "16px 16px 0" }}>
            {/* Profile card */}
            <div style={{
              borderRadius: 20, padding: 24, textAlign: "center", marginBottom: 16,
              background: "linear-gradient(145deg, rgba(124,58,237,0.2), rgba(13,6,32,0.8))",
              border: "1px solid rgba(124,58,237,0.3)"
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%", margin: "0 auto 14px",
                background: "linear-gradient(135deg, #7C3AED, #FFD700)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 36, boxShadow: "0 0 30px rgba(124,58,237,0.4)"
              }}>✝️</div>
              <div style={{ fontSize: 20, fontWeight: "bold", color: "#E0D0FF", marginBottom: 4 }}>Rev. Taiwo Lade</div>
              <div style={{ fontSize: 13, color: "rgba(192,132,252,0.6)", marginBottom: 16 }}>@taiwolade · Nigerian Gospel Lover</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 30 }}>
                {[["🎵", "247", "Streams"], ["⭐", points.toLocaleString(), "Points"], ["🔥", streak, "Streak"]].map(([ic, val, lb]) => (
                  <div key={lb} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 18 }}>{ic}</div>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: "#FFD700" }}>{val}</div>
                    <div style={{ fontSize: 11, color: "rgba(240,230,255,0.5)" }}>{lb}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Banner */}
            <div style={{
              borderRadius: 16, padding: 18, marginBottom: 14,
              background: "linear-gradient(135deg, rgba(255,215,0,0.12), rgba(180,83,9,0.2))",
              border: "1px solid rgba(255,215,0,0.3)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: "#FFD700" }}>👑 Go Premium</div>
                  <div style={{ fontSize: 12, color: "rgba(240,230,255,0.5)", marginTop: 4 }}>Ad-free · Exclusive playlists · AI Recommendations</div>
                </div>
                <button className="btn-gold" onClick={() => showToast("👑 Upgrading to Premium...", "#FFD700")} style={{
                  padding: "8px 16px", borderRadius: 10,
                  background: "linear-gradient(135deg, #D97706, #F59E0B)",
                  border: "none", color: "#000", fontSize: 12, fontWeight: "bold"
                }}>Upgrade</button>
              </div>
            </div>

            {/* Menu Items */}
            {[
              ["🎵", "Listening History", "247 songs played"],
              ["❤️", "Liked Songs", "12 songs"],
              ["📋", "My Playlists", "3 playlists"],
              ["👥", "Referrals", "4 friends invited"],
              ["📖", "Devotional History", "23 completed"],
              ["⚙️", "Settings", "Account & notifications"],
              ["🤝", "Support Missions", "Give & pray"],
            ].map(([ic, lb, sub]) => (
              <div key={lb} style={{
                display: "flex", alignItems: "center", gap: 14, padding: "14px 16px",
                borderRadius: 12, marginBottom: 6,
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)",
                cursor: "pointer", transition: "all 0.2s"
              }}>
                <div style={{ fontSize: 20 }}>{ic}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: "#E0D0FF" }}>{lb}</div>
                  <div style={{ fontSize: 12, color: "rgba(192,132,252,0.5)" }}>{sub}</div>
                </div>
                <div style={{ color: "rgba(192,132,252,0.4)", fontSize: 16 }}>›</div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(10,4,26,0.95)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(124,58,237,0.2)",
        display: "flex", justifyContent: "space-around", padding: "8px 0 12px"
      }}>
        {TABS.map(t => (
          <button key={t.id} className="tab-btn" onClick={() => setTab(t.id)} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "6px 14px",
            color: tab === t.id ? "#A855F7" : "rgba(192,132,252,0.4)"
          }}>
            <div style={{
              fontSize: 22, transition: "transform 0.2s",
              transform: tab === t.id ? "scale(1.2)" : "scale(1)"
            }}>{t.icon}</div>
            <div style={{ fontSize: 10, fontWeight: tab === t.id ? "bold" : "normal", letterSpacing: 0.5 }}>{t.label}</div>
            {tab === t.id && (
              <div style={{
                width: 4, height: 4, borderRadius: "50%",
                background: "#A855F7", boxShadow: "0 0 6px #A855F7"
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
