import { useState, useEffect, useRef } from "react";

/* ─── Design tokens ─────────────────────────────────────── */
const C = {
  bg:      "#05020F",
  bg2:     "#0B0520",
  purple:  "#8B5CF6",
  purpleL: "#A78BFA",
  gold:    "#F59E0B",
  goldL:   "#FCD34D",
  white:   "#FAF7FF",
  muted:   "rgba(250,247,255,0.45)",
  dim:     "rgba(250,247,255,0.18)",
  border:  "rgba(139,92,246,0.18)",
  borderG: "rgba(245,158,11,0.22)",
};

/* ─── Static data ───────────────────────────────────────── */
const FEATURES = [
  { icon:"🎵", title:"Gospel Music Discovery",    body:"Thousands of worship songs, Nigerian gospel hits, Christian hip-hop, and instrumentals — all in one sanctuary.",                                               color:C.purple  },
  { icon:"⭐", title:"Earn While You Worship",     body:"Collect reward points every time you listen, share, refer a friend, or complete a devotional. Redeem for airtime, premium access, and more.",               color:C.gold    },
  { icon:"✝️", title:"Missions & Prayer",          body:"Support active church-planting campaigns across Nigeria and Africa. Track progress, give, and pray — right from the app.",                                   color:"#34D399" },
  { icon:"📖", title:"Daily Devotionals",          body:"Scripture-powered daily devotionals, Bible reading plans, and memorisation challenges to deepen your walk with God.",                                        color:C.purpleL },
  { icon:"🤖", title:"AI-Powered Playlists",       body:"Our AI listens to your spirit. It builds personalised worship playlists by mood, scripture theme, or prayer atmosphere.",                                   color:C.goldL   },
  { icon:"👥", title:"Christian Community",        body:"Follow believers, share testimonies, comment on playlists, and grow together in a safe, faith-centred space.",                                              color:"#60A5FA" },
];

const TESTIMONIALS = [
  { name:"Adaeze Okonkwo",   role:"Choir Director, Lagos",             text:"FaithTune changed how our choir discovers new worship songs. The AI playlist feature is like having a spiritual music director in your pocket.", avatar:"A", color:"#A855F7" },
  { name:"Pastor Emeka Bello", role:"Youth Pastor, Abuja",             text:"My youth group is on fire for God partly because of FaithTune. The rewards system keeps them engaged with devotionals every single morning.",    avatar:"E", color:"#F59E0B" },
  { name:"Sister Grace Afolabi", role:"Missions Supporter, Port Harcourt", text:"I donated to the church-planting campaign through FaithTune and watched the progress bar fill up. It brought me to tears. This is kingdom technology.", avatar:"G", color:"#34D399" },
];

const PRICING = [
  {
    name:"Free", price:"₦0", period:"forever", color:C.dim, accent:C.muted,
    features:["Unlimited music streaming","Create up to 3 playlists","Daily devotionals","Reward points (basic)","Missions news feed","Ad-supported"],
    cta:"Get Started Free", highlighted:false,
  },
  {
    name:"Premium", price:"₦4,500", period:"/ month", color:C.purple, accent:C.purpleL,
    features:["Everything in Free","Zero ads — pure worship","AI-generated playlists","Offline listening","Exclusive devotionals","2× reward points","Priority song requests"],
    cta:"Go Premium", highlighted:true,
  },
  {
    name:"Ministry", price:"₦18,000", period:"/ month", color:C.gold, accent:C.goldL,
    features:["Everything in Premium","Artist dashboard access","Song upload & monetisation","Promoted playlist slots","Church event promotions","Missions campaign hosting","Dedicated support"],
    cta:"Start Ministry Plan", highlighted:false,
  },
];

const STATS = [
  { value:"50,000+", label:"Registered Believers" },
  { value:"2,400+",  label:"Gospel Songs"          },
  { value:"₦12M+",  label:"Missions Raised"        },
  { value:"18",      label:"African Countries"      },
];

/* ─── useInView hook ────────────────────────────────────── */
const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const AnimSection = ({ children, delay = 0, style = {} }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      ...style,
    }}>{children}</div>
  );
};

/* ─── Floating musical notes ────────────────────────────── */
const NOTES = ["♩","♪","♫","♬","𝄞","𝄢"];
const FloatingNote = ({ note, x, delay, duration, size, col }) => (
  <div style={{
    position:"absolute", left:`${x}%`, bottom:"-8%",
    fontSize:size, color:col,
    animation:`floatNote ${duration}s ease-in-out ${delay}s infinite`,
    pointerEvents:"none", userSelect:"none",
  }}>{note}</div>
);

/* ─── Sticky Nav ────────────────────────────────────────── */
const Nav = ({ scrolled }) => (
  <nav style={{
    position:"fixed", top:0, left:0, right:0, zIndex:200,
    padding:"0 5vw",
    background: scrolled ? "rgba(5,2,15,0.93)" : "transparent",
    backdropFilter: scrolled ? "blur(18px)" : "none",
    borderBottom: scrolled ? `1px solid ${C.border}` : "none",
    transition:"all 0.35s ease",
    display:"flex", alignItems:"center", justifyContent:"space-between",
    height:68,
  }}>
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{
        width:38, height:38, borderRadius:11,
        background:`linear-gradient(135deg,${C.purple},${C.gold})`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:20, boxShadow:`0 0 18px ${C.purple}55`,
      }}>🎵</div>
      <div>
        <div style={{ fontFamily:"'Cinzel','Georgia',serif", fontSize:20, fontWeight:"bold", color:C.goldL, letterSpacing:0.5 }}>FaithTune</div>
        <div style={{ fontSize:8, color:C.dim, letterSpacing:2.5, textTransform:"uppercase", marginTop:-2 }}>Music · Missions · Rewards</div>
      </div>
    </div>
    <div style={{ display:"flex", gap:28, alignItems:"center" }}>
      {["Features","Missions","Pricing","Artists"].map(l => (
        <a key={l} href={`#${l.toLowerCase()}`} style={{
          fontSize:13, color:C.muted, textDecoration:"none",
          letterSpacing:0.5, transition:"color 0.2s",
          fontFamily:"'Palatino Linotype',Georgia,serif",
        }}
        onMouseEnter={e=>e.target.style.color=C.white}
        onMouseLeave={e=>e.target.style.color=C.muted}
        >{l}</a>
      ))}
      <a href="#download" style={{
        padding:"9px 22px", borderRadius:10, fontSize:13, fontWeight:"bold",
        background:`linear-gradient(135deg,${C.purple},#6D28D9)`,
        color:"#fff", textDecoration:"none",
        boxShadow:`0 0 18px ${C.purple}45`,
        fontFamily:"'Palatino Linotype',Georgia,serif",
        transition:"all 0.2s", display:"inline-block",
      }}
      onMouseEnter={e=>{e.target.style.transform="scale(1.04)";e.target.style.boxShadow=`0 0 28px ${C.purple}70`;}}
      onMouseLeave={e=>{e.target.style.transform="scale(1)";e.target.style.boxShadow=`0 0 18px ${C.purple}45`;}}
      >Download App</a>
    </div>
  </nav>
);

/* ─── App ───────────────────────────────────────────────── */
export default function FaithTuneLanding() {
  const [scrolled, setScrolled]         = useState(false);
  const [emailVal, setEmailVal]         = useState("");
  const [submitted, setSubmitted]       = useState(false);
  const [activeTest, setActiveTest]     = useState(0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setActiveTest(t => (t+1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(iv);
  }, []);

  const handleSubmit = () => { if (emailVal.includes("@")) { setSubmitted(true); setEmailVal(""); } };

  const notes = Array.from({ length: 16 }, (_, i) => ({
    note: NOTES[i % NOTES.length],
    x: (i * 6.5 + 2) % 95,
    delay: i * 0.65,
    duration: 10 + (i % 5) * 2,
    size: 12 + (i % 4) * 4,
    col: i % 2 === 0 ? `${C.purple}55` : `${C.gold}45`,
  }));

  return (
    <div style={{
      background:C.bg, color:C.white,
      fontFamily:"'Palatino Linotype','Book Antiqua',Georgia,serif",
      overflowX:"hidden", minHeight:"100vh",
    }}>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        @keyframes floatNote{0%{transform:translateY(0) rotate(0deg);opacity:0}10%{opacity:.7}90%{opacity:.3}100%{transform:translateY(-105vh) rotate(22deg);opacity:0}}
        @keyframes heroReveal{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes glow{0%,100%{box-shadow:0 0 30px ${C.purple}40}50%{box-shadow:0 0 60px ${C.purple}80,0 0 100px ${C.gold}20}}
        @keyframes pulseDot{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(1.5);opacity:1}}
        @keyframes shimBar{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .hov-btn{transition:all .22s ease!important;}
        .hov-btn:hover{transform:scale(1.06)!important;}
        .feat-card{transition:transform .25s ease,border-color .25s ease!important;}
        .feat-card:hover{transform:translateY(-7px)!important;}
        .plan-card{transition:transform .25s ease,box-shadow .25s ease!important;}
        .plan-card:hover{transform:translateY(-8px)!important;}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:${C.bg}}
        ::-webkit-scrollbar-thumb{background:${C.purple}50;border-radius:3px}
        ::selection{background:${C.purple}50;color:#fff}
        a{cursor:pointer}
      `}</style>

      <Nav scrolled={scrolled} />

      {/* ══ HERO ══ */}
      <section style={{
        minHeight:"100vh", position:"relative",
        display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        textAlign:"center", padding:"120px 24px 80px",
        overflow:"hidden",
      }}>
        {/* Ambient glows */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", background:`radial-gradient(ellipse 80% 55% at 50% 40%,${C.purple}22 0%,transparent 70%)` }} />
        <div style={{ position:"absolute", top:"15%", left:"3%", width:380, height:380, borderRadius:"50%", pointerEvents:"none", background:`radial-gradient(circle,${C.gold}10 0%,transparent 70%)` }} />
        <div style={{ position:"absolute", bottom:"8%", right:"5%", width:300, height:300, borderRadius:"50%", pointerEvents:"none", background:`radial-gradient(circle,${C.purple}16 0%,transparent 70%)` }} />

        {/* Floating notes */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden" }}>
          {notes.map((n,i) => <FloatingNote key={i} {...n} />)}
        </div>

        {/* Eyebrow */}
        <div style={{
          display:"inline-flex", alignItems:"center", gap:8,
          padding:"6px 18px", borderRadius:30,
          border:`1px solid ${C.borderG}`, background:`${C.gold}0D`,
          fontSize:12, color:C.goldL, letterSpacing:2, textTransform:"uppercase",
          marginBottom:28, animation:"heroReveal .6s ease .1s both",
        }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:C.gold, animation:"pulseDot 2s ease infinite" }} />
          Now Live Across Nigeria & Africa
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily:"'Cinzel','Georgia',serif",
          fontSize:"clamp(40px,7.5vw,90px)", fontWeight:900,
          lineHeight:1.05, letterSpacing:-1,
          marginBottom:26, maxWidth:880,
          animation:"heroReveal .7s ease .25s both",
        }}>
          <span style={{ color:C.white }}>Where Gospel </span>
          <span style={{ background:`linear-gradient(135deg,${C.purple},${C.gold} 60%,${C.purpleL})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Music</span>
          <br />
          <span style={{ color:C.white }}>Meets </span>
          <span style={{ background:`linear-gradient(135deg,${C.gold},${C.purple})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Kingdom Purpose</span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize:"clamp(15px,2vw,20px)", color:C.muted,
          maxWidth:600, lineHeight:1.85, marginBottom:44,
          animation:"heroReveal .7s ease .4s both",
        }}>
          Stream worship music, earn rewards, support missions, and grow in your faith — all in one beautifully crafted platform built for the African Christian generation.
        </p>

        {/* CTA row */}
        <div style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center", animation:"heroReveal .7s ease .55s both" }}>
          <a href="#download" className="hov-btn" style={{
            padding:"15px 36px", borderRadius:14, fontSize:15, fontWeight:"bold",
            background:`linear-gradient(135deg,${C.purple},#6D28D9)`,
            color:"#fff", textDecoration:"none",
            animation:"glow 3s ease infinite", display:"inline-block",
          }}>📱 Download Free App</a>
          <a href="#features" className="hov-btn" style={{
            padding:"15px 36px", borderRadius:14, fontSize:15, fontWeight:"bold",
            background:"transparent", border:`1px solid ${C.border}`,
            color:C.white, textDecoration:"none", display:"inline-block",
          }}>Explore Features →</a>
        </div>

        {/* Social proof */}
        <div style={{ marginTop:52, display:"flex", alignItems:"center", gap:16, animation:"heroReveal .7s ease .7s both" }}>
          <div style={{ display:"flex" }}>
            {["A","E","G","D","F"].map((l,i) => (
              <div key={l} style={{
                width:32, height:32, borderRadius:"50%",
                border:`2px solid ${C.bg}`,
                background:`hsl(${i*55+250},60%,32%)`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, fontWeight:"bold",
                marginLeft:i===0?0:-10, zIndex:5-i,
              }}>{l}</div>
            ))}
          </div>
          <div style={{ fontSize:13, color:C.muted }}>
            Joined by <strong style={{ color:C.white }}>50,000+</strong> believers
            <span style={{ display:"block", fontSize:11, color:C.dim, marginTop:1 }}>across Nigeria, Ghana, Kenya & beyond</span>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:6, animation:"heroReveal 1s ease 1s both" }}>
          <div style={{ fontSize:10, color:C.dim, letterSpacing:2.5, textTransform:"uppercase" }}>Scroll</div>
          <div style={{ width:1, height:38, background:`linear-gradient(to bottom,${C.purple}80,transparent)` }} />
        </div>
      </section>

      {/* ══ STATS BAND ══ */}
      <section style={{ borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}`, background:`linear-gradient(90deg,${C.bg2},${C.bg},${C.bg2})` }}>
        <AnimSection>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", maxWidth:960, margin:"0 auto" }}>
            {STATS.map((s,i) => (
              <div key={s.label} style={{ padding:"36px 20px", textAlign:"center", borderRight:i<3?`1px solid ${C.border}`:"none" }}>
                <div style={{
                  fontFamily:"'Cinzel',Georgia,serif",
                  fontSize:"clamp(26px,4vw,44px)", fontWeight:700,
                  background:i%2===0?`linear-gradient(135deg,${C.purpleL},${C.purple})`:`linear-gradient(135deg,${C.gold},${C.goldL})`,
                  WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                }}>{s.value}</div>
                <div style={{ fontSize:12, color:C.dim, marginTop:6, letterSpacing:0.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" style={{ padding:"100px 5vw" }}>
        <AnimSection style={{ textAlign:"center", marginBottom:64 }}>
          <div style={{ fontSize:11, color:C.goldL, letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>Everything You Need</div>
          <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(28px,5vw,52px)", fontWeight:700, color:C.white, marginBottom:14 }}>Built for the Kingdom</h2>
          <p style={{ fontSize:16, color:C.muted, maxWidth:520, margin:"0 auto", lineHeight:1.8 }}>Six powerful pillars that make FaithTune more than a music app — it's a digital discipleship ecosystem.</p>
        </AnimSection>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18, maxWidth:1100, margin:"0 auto" }}>
          {FEATURES.map((f,i) => (
            <AnimSection key={f.title} delay={i*0.08}>
              <div className="feat-card" style={{
                borderRadius:20, padding:"32px 28px",
                background:"rgba(255,255,255,0.02)", border:`1px solid ${f.color}22`,
                position:"relative", overflow:"hidden", height:"100%",
              }}>
                <div style={{ position:"absolute", top:-28, right:-28, width:110, height:110, borderRadius:"50%", background:`radial-gradient(circle,${f.color}12 0%,transparent 70%)` }} />
                <div style={{ width:52, height:52, borderRadius:14, background:`${f.color}14`, border:`1px solid ${f.color}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, marginBottom:22 }}>{f.icon}</div>
                <h3 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:17, fontWeight:700, color:C.white, marginBottom:12, lineHeight:1.3 }}>{f.title}</h3>
                <p style={{ fontSize:14, color:C.muted, lineHeight:1.8 }}>{f.body}</p>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section style={{ padding:"100px 5vw", background:`radial-gradient(ellipse 70% 50% at 50% 50%,${C.purple}12 0%,${C.bg} 70%)`, borderTop:`1px solid ${C.border}` }}>
        <AnimSection style={{ textAlign:"center", marginBottom:64 }}>
          <div style={{ fontSize:11, color:C.purpleL, letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>Simple & Rewarding</div>
          <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(28px,4vw,48px)", fontWeight:700, color:C.white }}>How FaithTune Works</h2>
        </AnimSection>

        <div style={{ display:"flex", maxWidth:920, margin:"0 auto", position:"relative" }}>
          <div style={{ position:"absolute", top:36, left:"11%", right:"11%", height:1, background:`linear-gradient(90deg,transparent,${C.purple}40,${C.gold}40,transparent)` }} />
          {[
            { step:"01", icon:"📲", title:"Download Free",    body:"Get FaithTune free on Android. Sign up in seconds with email or Google." },
            { step:"02", icon:"🎵", title:"Listen & Engage",  body:"Stream gospel music, complete devotionals, and share with fellow believers." },
            { step:"03", icon:"⭐", title:"Earn Points",      body:"Every stream, share, referral, and devotional adds to your reward balance." },
            { step:"04", icon:"🎁", title:"Redeem Rewards",   body:"Swap points for airtime, premium access, eBooks, or event tickets." },
          ].map((s,i) => (
            <AnimSection key={s.step} delay={i*0.12} style={{ flex:1, padding:"0 12px" }}>
              <div style={{ width:72, height:72, borderRadius:"50%", margin:"0 auto 20px", background:i%2===0?`${C.purple}16`:`${C.gold}12`, border:`1px solid ${i%2===0?C.border:C.borderG}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, position:"relative" }}>
                {s.icon}
                <div style={{ position:"absolute", top:-6, right:-6, width:22, height:22, borderRadius:"50%", background:i%2===0?C.purple:C.gold, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:"bold", color:"#fff" }}>{s.step}</div>
              </div>
              <h3 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:15, fontWeight:700, color:C.white, marginBottom:10, textAlign:"center" }}>{s.title}</h3>
              <p style={{ fontSize:13, color:C.muted, lineHeight:1.7, textAlign:"center" }}>{s.body}</p>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ══ MISSIONS ══ */}
      <section id="missions" style={{ padding:"100px 5vw", background:`linear-gradient(135deg,${C.bg2},rgba(18,7,44,0.95))`, borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
          <AnimSection>
            <div style={{ fontSize:11, color:"#34D399", letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>✝️ Great Commission</div>
            <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(26px,4vw,46px)", fontWeight:700, color:C.white, marginBottom:18, lineHeight:1.2 }}>Your Listening<br />Fuels Missions</h2>
            <p style={{ fontSize:15, color:C.muted, lineHeight:1.9, marginBottom:32 }}>Every stream, every devotional, every referral generates platform revenue — and a portion funds active church-planting and gospel outreach campaigns across West Africa.</p>
            {[
              ["Nigeria Church Planting", 68, "#34D399", "₦340K raised"],
              ["Youth Bible Camp 2026",   45, C.gold,    "₦90K raised" ],
              ["Gospel Tract Distribution", 92, C.purpleL, "Nearly complete!"],
            ].map(([label,pct,col,note]) => (
              <div key={label} style={{ marginBottom:16 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:7 }}>
                  <span style={{ color:C.white }}>{label}</span>
                  <span style={{ color:col }}>{note}</span>
                </div>
                <div style={{ height:7, background:"rgba(255,255,255,0.07)", borderRadius:4, overflow:"hidden" }}>
                  <div style={{ width:`${pct}%`, height:"100%", borderRadius:4, background:`linear-gradient(90deg,${col},${col}99)`, backgroundSize:"200% 100%", animation:"shimBar 2.5s linear infinite" }} />
                </div>
              </div>
            ))}
          </AnimSection>

          <AnimSection delay={0.2}>
            <div style={{ borderRadius:24, padding:32, background:"rgba(255,255,255,0.025)", border:"1px solid rgba(52,211,153,0.2)", textAlign:"center", boxShadow:"0 0 40px rgba(52,211,153,0.06)" }}>
              <div style={{ fontSize:64, marginBottom:16 }}>✝️</div>
              <div style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:30, fontWeight:700, color:"#34D399", marginBottom:8 }}>₦12,000,000+</div>
              <div style={{ fontSize:14, color:C.muted, marginBottom:28 }}>Raised for missions in 2025–2026</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:28 }}>
                {[["14","Campaigns Funded"],["6","Churches Planted"],["4,200","Tracts Distributed"],["3","Countries Reached"]].map(([val,lbl]) => (
                  <div key={lbl} style={{ padding:"14px 10px", borderRadius:14, background:"rgba(52,211,153,0.05)", border:"1px solid rgba(52,211,153,0.14)" }}>
                    <div style={{ fontSize:22, fontWeight:"bold", color:"#34D399", fontFamily:"'Cinzel',serif" }}>{val}</div>
                    <div style={{ fontSize:11, color:C.dim, marginTop:4 }}>{lbl}</div>
                  </div>
                ))}
              </div>
              <a href="#download" className="hov-btn" style={{ display:"block", padding:"14px", borderRadius:14, fontSize:14, fontWeight:"bold", background:"linear-gradient(135deg,#059669,#34D399)", color:"#fff", textDecoration:"none" }}>🤲 Join the Mission</a>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section style={{ padding:"100px 5vw", background:`radial-gradient(ellipse 80% 60% at 50% 50%,${C.purple}14 0%,${C.bg} 70%)` }}>
        <AnimSection style={{ textAlign:"center", marginBottom:52 }}>
          <div style={{ fontSize:11, color:C.purpleL, letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>Testimonies</div>
          <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:700, color:C.white }}>What Believers Say</h2>
        </AnimSection>

        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          {TESTIMONIALS.map((t,i) => (
            <div key={t.name} style={{ display:i===activeTest?"block":"none", animation:"heroReveal .5s ease" }}>
              <div style={{ fontSize:"clamp(15px,2.1vw,20px)", color:C.white, lineHeight:1.9, fontStyle:"italic", marginBottom:36, position:"relative", padding:"0 28px" }}>
                <span style={{ fontSize:64, color:`${t.color}38`, position:"absolute", top:-20, left:0, lineHeight:1 }}>"</span>
                {t.text}
                <span style={{ fontSize:64, color:`${t.color}38`, position:"absolute", bottom:-30, right:0, lineHeight:1 }}>"</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:14 }}>
                <div style={{ width:46, height:46, borderRadius:"50%", background:`linear-gradient(135deg,${t.color},${t.color}80)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:"bold", color:"#fff" }}>{t.avatar}</div>
                <div style={{ textAlign:"left" }}>
                  <div style={{ fontSize:15, color:C.white, fontWeight:"bold" }}>{t.name}</div>
                  <div style={{ fontSize:12, color:C.muted }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:36 }}>
            {TESTIMONIALS.map((_,i) => (
              <div key={i} onClick={()=>setActiveTest(i)} style={{ width:i===activeTest?24:8, height:8, borderRadius:4, background:i===activeTest?C.purple:C.dim, transition:"all .3s", cursor:"pointer" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRICING ══ */}
      <section id="pricing" style={{ padding:"100px 5vw", borderTop:`1px solid ${C.border}` }}>
        <AnimSection style={{ textAlign:"center", marginBottom:64 }}>
          <div style={{ fontSize:11, color:C.goldL, letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>Transparent Pricing</div>
          <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(28px,4vw,48px)", fontWeight:700, color:C.white, marginBottom:14 }}>Choose Your Plan</h2>
          <p style={{ fontSize:15, color:C.muted, maxWidth:460, margin:"0 auto" }}>Start free, upgrade when you're ready. All plans support the kingdom.</p>
        </AnimSection>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, maxWidth:980, margin:"0 auto" }}>
          {PRICING.map((plan,i) => (
            <AnimSection key={plan.name} delay={i*0.1}>
              <div className="plan-card" style={{
                borderRadius:22, padding:"32px 28px", height:"100%",
                background:plan.highlighted?`linear-gradient(145deg,rgba(139,92,246,0.18),rgba(109,40,217,0.12))`:"rgba(255,255,255,0.025)",
                border:`1px solid ${plan.highlighted?C.purple:C.border}`,
                position:"relative", overflow:"hidden",
                boxShadow:plan.highlighted?`0 0 40px ${C.purple}28`:"none",
              }}>
                {plan.highlighted && (
                  <div style={{ position:"absolute", top:18, right:18, fontSize:10, padding:"4px 12px", borderRadius:20, background:`linear-gradient(135deg,${C.purple},${C.gold})`, color:"#fff", fontWeight:"bold", letterSpacing:1, textTransform:"uppercase" }}>Most Popular</div>
                )}
                <div style={{ fontSize:13, color:plan.accent, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>{plan.name}</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:6 }}>
                  <span style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:36, fontWeight:700, color:plan.highlighted?C.purpleL:C.white }}>{plan.price}</span>
                  <span style={{ fontSize:13, color:C.muted }}>{plan.period}</span>
                </div>
                <div style={{ height:1, background:C.border, margin:"22px 0" }} />
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:28 }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display:"flex", gap:10, alignItems:"flex-start", fontSize:13, color:C.muted }}>
                      <span style={{ color:plan.highlighted?C.purpleL:"#34D399", marginTop:1, flexShrink:0 }}>✓</span>{f}
                    </div>
                  ))}
                </div>
                <a href="#download" className="hov-btn" style={{
                  display:"block", padding:"13px", borderRadius:12, textAlign:"center",
                  fontSize:14, fontWeight:"bold", textDecoration:"none",
                  background:plan.highlighted?`linear-gradient(135deg,${C.purple},#6D28D9)`:"transparent",
                  border:`1px solid ${plan.highlighted?"transparent":C.border}`,
                  color:plan.highlighted?"#fff":C.muted,
                  boxShadow:plan.highlighted?`0 0 20px ${C.purple}40`:"none",
                }}>{plan.cta}</a>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ══ ARTIST SECTION ══ */}
      <section id="artists" style={{ padding:"100px 5vw", background:`linear-gradient(135deg,${C.bg2},${C.bg})`, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
          <AnimSection delay={0.1}>
            <div style={{ borderRadius:24, padding:32, textAlign:"center", background:`linear-gradient(145deg,${C.gold}0D,rgba(5,2,15,0.85))`, border:`1px solid ${C.borderG}`, boxShadow:`0 0 40px ${C.gold}10` }}>
              <div style={{ fontSize:64, marginBottom:16 }}>🎤</div>
              <div style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:22, fontWeight:700, color:C.goldL, marginBottom:8 }}>Artist Dashboard</div>
              <div style={{ fontSize:13, color:C.muted, marginBottom:28, lineHeight:1.8 }}>Upload your gospel songs, track streams and earnings, get featured in editorial playlists, and reach believers across Africa.</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:24 }}>
                {[["📊","Real-time analytics"],["💰","Monthly payouts"],["🎯","Promoted slots"],["📋","Playlist inclusion"]].map(([ic,lb]) => (
                  <div key={lb} style={{ padding:"11px 12px", borderRadius:12, background:`${C.gold}07`, border:`1px solid ${C.borderG}`, display:"flex", gap:8, alignItems:"center", fontSize:12, color:C.muted, textAlign:"left" }}>
                    <span style={{ fontSize:18 }}>{ic}</span>{lb}
                  </div>
                ))}
              </div>
              <a href="#download" className="hov-btn" style={{ display:"block", padding:"13px", borderRadius:12, fontSize:14, fontWeight:"bold", background:`linear-gradient(135deg,#D97706,${C.gold})`, color:"#000", textDecoration:"none" }}>Apply as an Artist →</a>
            </div>
          </AnimSection>

          <AnimSection>
            <div style={{ fontSize:11, color:C.goldL, letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>For Gospel Creators</div>
            <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(26px,3.5vw,42px)", fontWeight:700, color:C.white, marginBottom:18, lineHeight:1.2 }}>Monetise Your<br />Ministry Music</h2>
            <p style={{ fontSize:15, color:C.muted, lineHeight:1.9, marginBottom:30 }}>FaithTune gives gospel artists a dedicated platform to reach their audience, grow their ministry, and earn sustainable income from their anointed music — without compromising on faith values.</p>
            {[
              ["🎵","Upload songs and cover art in minutes"],
              ["📈","Track streams, likes, and playlist inclusions"],
              ["💳","Monthly payouts via bank transfer or OPay"],
              ["🚀","Boost visibility with affordable promotion slots"],
            ].map(([ic,text]) => (
              <div key={text} style={{ display:"flex", gap:14, alignItems:"center", padding:"13px 0", borderBottom:`1px solid ${C.border}`, fontSize:14, color:C.muted }}>
                <span style={{ fontSize:20 }}>{ic}</span>{text}
              </div>
            ))}
          </AnimSection>
        </div>
      </section>

      {/* ══ DOWNLOAD / EMAIL CTA ══ */}
      <section id="download" style={{ padding:"100px 5vw", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 85% 65% at 50% 50%,${C.purple}1E 0%,${C.bg} 70%)`, pointerEvents:"none" }} />

        <AnimSection style={{ position:"relative", zIndex:1 }}>
          <div style={{ width:80, height:80, borderRadius:22, margin:"0 auto 28px", background:`linear-gradient(135deg,${C.purple},${C.gold})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:38, animation:"glow 3s ease infinite" }}>🎵</div>

          <h2 style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:"clamp(30px,5.5vw,62px)", fontWeight:900, color:C.white, marginBottom:14, lineHeight:1.1 }}>
            Start Your<br />
            <span style={{ background:`linear-gradient(135deg,${C.purple},${C.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Faith Journey Today</span>
          </h2>

          <p style={{ fontSize:16, color:C.muted, maxWidth:480, margin:"0 auto 40px", lineHeight:1.85 }}>
            Download FaithTune free, or leave your email to be notified of new features and platform updates.
          </p>

          {!submitted ? (
            <div style={{ display:"flex", gap:0, maxWidth:460, margin:"0 auto 24px", borderRadius:14, overflow:"hidden", border:`1px solid ${C.border}` }}>
              <input
                value={emailVal}
                onChange={e=>setEmailVal(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
                placeholder="your@email.com"
                style={{ flex:1, background:"rgba(255,255,255,0.04)", border:"none", padding:"15px 20px", color:C.white, fontSize:14, outline:"none", fontFamily:"inherit" }}
              />
              <button onClick={handleSubmit} style={{ padding:"15px 28px", background:`linear-gradient(135deg,${C.purple},#6D28D9)`, border:"none", color:"#fff", fontSize:14, fontWeight:"bold", cursor:"pointer", fontFamily:"inherit", transition:"opacity .2s" }}>Notify Me →</button>
            </div>
          ) : (
            <div style={{ display:"inline-flex", alignItems:"center", gap:10, padding:"14px 28px", borderRadius:14, marginBottom:24, background:"rgba(52,211,153,0.1)", border:"1px solid rgba(52,211,153,0.3)", color:"#34D399", fontSize:15, fontWeight:"bold" }}>✅ You're on the list! We'll be in touch.</div>
          )}

          <div style={{ display:"flex", justifyContent:"center", gap:14, flexWrap:"wrap", marginBottom:24 }}>
            {[["📱","Download on the","Google Play"],["🌐","Use on the","Web App"]].map(([ic,sub,main]) => (
              <a key={main} href="#" className="hov-btn" style={{ display:"flex", alignItems:"center", gap:10, padding:"13px 28px", borderRadius:14, fontSize:14, fontWeight:"bold", background:main==="Google Play"?"#000":"rgba(255,255,255,0.06)", border:`1px solid rgba(255,255,255,0.12)`, color:"#fff", textDecoration:"none" }}>
                <span style={{ fontSize:22 }}>{ic}</span>
                <div style={{ textAlign:"left" }}>
                  <div style={{ fontSize:10, opacity:.6, letterSpacing:.5 }}>{sub}</div>
                  <div>{main}</div>
                </div>
              </a>
            ))}
          </div>

          <div style={{ fontSize:12, color:C.dim }}>Free forever · No credit card required · Trusted by 50,000+ believers</div>
        </AnimSection>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ padding:"52px 5vw 28px", borderTop:`1px solid ${C.border}`, background:C.bg2 }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:48 }}>
            {/* Brand col */}
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${C.purple},${C.gold})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🎵</div>
                <div style={{ fontFamily:"'Cinzel',Georgia,serif", fontSize:18, color:C.goldL, fontWeight:700 }}>FaithTune</div>
              </div>
              <p style={{ fontSize:13, color:C.dim, lineHeight:1.8, maxWidth:260, marginBottom:20 }}>A Christian digital engagement ecosystem for music, discipleship, missions, and community rewards. Built for the African church generation.</p>
              <div style={{ display:"flex", gap:8 }}>
                {["𝕏","f","in","▶"].map(icon => (
                  <div key={icon} style={{ width:34, height:34, borderRadius:9, background:"rgba(255,255,255,0.05)", border:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:C.dim, cursor:"pointer", transition:"all .2s" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=C.purple;e.currentTarget.style.color=C.purpleL;}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.dim;}}
                  >{icon}</div>
                ))}
              </div>
            </div>

            {/* Link cols */}
            {[
              { title:"Platform",   links:["Features","Pricing","Missions","For Artists","Blog"] },
              { title:"Community",  links:["Testimonials","Prayer Wall","Gospel Charts","Referral Program","Events"] },
              { title:"Company",    links:["About Us","Contact","Privacy Policy","Terms of Use","Support"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize:12, color:C.purpleL, letterSpacing:2, textTransform:"uppercase", marginBottom:18 }}>{col.title}</div>
                {col.links.map(l => (
                  <div key={l} style={{ marginBottom:10 }}>
                    <a href="#" style={{ fontSize:13, color:C.dim, textDecoration:"none", transition:"color .2s" }}
                    onMouseEnter={e=>e.target.style.color=C.white}
                    onMouseLeave={e=>e.target.style.color=C.dim}
                    >{l}</a>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", fontSize:12, color:C.dim, flexWrap:"wrap", gap:10 }}>
            <div>© 2026 FaithTune. All rights reserved. Built for the Kingdom.</div>
            <div>
              Powered by <span style={{ color:C.purpleL }}>InChristAlone Digital & AI Solutions</span>
              {" · "}
              <span style={{ color:C.goldL }}>Rev. Taiwo Lade</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
