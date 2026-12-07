"use client";
import { useEffect, useRef, useState } from "react";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import styles from "./EnvelopeInvite.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const script = Pinyon_Script({ subsets: ["latin"], weight: "400" });

/* Guest message button: this is where a real endpoint goes later.
   Set GUEST_MESSAGE_ENDPOINT to your form / WhatsApp / API URL and the form will post there.
   Left null on purpose: right now nothing is sent and nothing is stored. */
const GUEST_MESSAGE_ENDPOINT = null;

const CLIP_T = "polygon(0% 0%,100% 0%,50% 100%)";
const CLIP_B = "polygon(0% 100%,100% 100%,50% 0%)";

/* Isolated burgundy satin ribbon image with a transparent background */
function SatinDrape() {
  return (
    <img
      className={styles.satinImage}
      src="/envelope/satin-ribbon.png"
      alt=""
      aria-hidden="true"
    />
  );
}

/* White blossom sitting at the top-left origin of the winding timeline path */
// function WhiteBlossom() {
//   return (
//     <svg className={styles.blossomSvg} viewBox="0 0 64 64" aria-hidden="true">
//       <defs>
//         <radialGradient id="petalGrad" cx="45%" cy="40%" r="60%">
//           <stop offset="0%" stopColor="#ffffff" />
//           <stop offset="72%" stopColor="#efe7db" />
//           <stop offset="100%" stopColor="#cfc1ae" />
//         </radialGradient>
//         <filter id="blossomDrop" x="-20%" y="-20%" width="140%" height="140%">
//           <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#130205" floodOpacity="0.5" />
//         </filter>
//       </defs>
//       <g filter="url(#blossomDrop)">
//         <circle cx="32" cy="18" r="11" fill="url(#petalGrad)" />
//         <circle cx="45" cy="28" r="11" fill="url(#petalGrad)" />
//         <circle cx="40" cy="43" r="11" fill="url(#petalGrad)" />
//         <circle cx="24" cy="43" r="11" fill="url(#petalGrad)" />
//         <circle cx="19" cy="28" r="11" fill="url(#petalGrad)" />
//         <circle cx="32" cy="32" r="10.5" fill="#fbf8f3" />
//         <circle cx="32" cy="32" r="5.2" fill="#e6c87a" />
//         <circle cx="32" cy="32" r="2.5" fill="#c99b42" />
//       </g>
//     </svg>
//   );
// }
function PathBud() {
  return (
    <svg className={styles.blossomSvg} viewBox="0 0 48 48" aria-hidden="true">
      <g fill="none" stroke="#f2eae0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="17" r="8" />
        <circle cx="20" cy="17" r="3.4" opacity="0.65" />
        <path d="M13.5 21 C10.5 26, 13 31, 20 31.5 C27 31, 29.5 26, 26.5 21" opacity="0.85" />
        <path d="M20 31.5 C20 36, 21.5 40, 23.5 44" />
        <path d="M21 38 C24.5 37, 27.5 34.5, 29 31.5" opacity="0.85" />
      </g>
    </svg>
  );
}

/* Hand-drawn heart sketch icon */
function SketchHeartIcon() {
  return (
    <svg className={styles.milestoneIcon} viewBox="0 0 80 72" aria-hidden="true">
      <g fill="none" stroke="#f2eae0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 60 C24 48, 12 34, 15 20 C17 11, 28 8, 36 16 C38 18, 39 21, 40 23 C42 18, 49 9, 59 12 C69 15, 69 29, 60 40 C53 49, 44 56, 40 60 Z" />
        <path
          d="M39 56 C25 45, 16 33, 18 21 C20 14, 29 12, 36 19 C38 21, 39 23, 40 25 C43 19, 50 13, 57 15 C64 17, 65 29, 57 38 C51 46, 44 52, 39 56 Z"
          opacity="0.55"
        />
      </g>
    </svg>
  );
}

/* Hand-drawn intertwined wedding rings with diamond sketch icon */
function SketchRingsIcon() {
  return (
    <svg className={styles.milestoneIcon} viewBox="0 0 96 72" aria-hidden="true">
      <g fill="none" stroke="#f2eae0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Left ring */}
        <ellipse cx="36" cy="40" rx="18" ry="16" transform="rotate(-14 36 40)" />
        <ellipse cx="36" cy="40" rx="14.5" ry="12.5" transform="rotate(-14 36 40)" opacity="0.65" />
        {/* Right ring with diamond */}
        <ellipse cx="60" cy="42" rx="18" ry="16" transform="rotate(14 60 42)" />
        <ellipse cx="60" cy="42" rx="14.5" ry="12.5" transform="rotate(14 60 42)" opacity="0.65" />
        {/* Solitaire diamond */}
        <path d="M58 24 L53 16 L59 11 L67 11 L73 16 L66 25 Z" />
        <path d="M53 16 L73 16 M59 11 L62 16 L67 11 M62 16 L62 24" opacity="0.8" />
      </g>
    </svg>
  );
}

/* Hand-drawn clinking champagne flutes sketch icon */
function SketchFlutesIcon() {
  return (
    <svg className={styles.milestoneIcon} viewBox="0 0 90 76" aria-hidden="true">
      <g fill="none" stroke="#f2eae0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Left flute */}
        <path d="M24 14 L36 11 L37 32 C37 38, 33 41, 29 41 C25 41, 22 37, 23 31 Z" />
        <path d="M29 41 L27 60 M21 61 L33 60" />
        <path d="M24 22 Q30 24 36 21" opacity="0.7" />
        {/* Right flute */}
        <path d="M52 11 L64 14 L65 31 C66 37, 63 41, 59 41 C55 41, 51 38, 51 32 Z" />
        <path d="M59 41 L61 60 M55 60 L67 61" />
        <path d="M52 21 Q58 24 64 22" opacity="0.7" />
        {/* Sparkles */}
        <path d="M44 8 L44 14 M41 11 L47 11" opacity="0.8" />
        <circle cx="44" cy="20" r="1.2" fill="#f2eae0" opacity="0.75" />
      </g>
    </svg>
  );
}


/* ===== Collage section (before the Timeline): envelope, chandelier, polaroids, bouquets, swan, vinyl, seal =====
   Everything appears one after another when the section first scrolls into view. */
/* ===== Fireworks for the "Dear friends and family" block =====
   Launches from the bottom of the block, bursts into shapes (heart, ring, star, spray),
   plays a fixed run of bursts, then settles so it never fights the reading. */
const FW_PALETTE = ["#ffd7a0", "#ffe9c6", "#f6c6ae", "#fff7ea", "#e9c489", "#ffb9a6"];

function Fireworks({ rootRef, enabled }) {
  const canvasRef = useRef(null);
  const [armed, setArmed] = useState(false);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    if (!enabled || played) return;
    const canvas = canvasRef.current;
    const root = rootRef && rootRef.current;
    if (!canvas || !root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setArmed(true);
            io.disconnect();
          }
        });
      },
      { root, threshold: 0.25, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(canvas);
    return () => io.disconnect();
  }, [enabled, played, rootRef]);

  useEffect(() => {
    if (!armed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    setPlayed(true);
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 1;
    let h = 1;
    const size = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    const parts = [];
    const launches = [
      { t: 0.2, shape: "heart" },
      { t: 0.95, shape: "ring" },
      { t: 1.85, shape: "star" },
      { t: 2.8, shape: "burst" },
      { t: 3.9, shape: "heart" },
      { t: 5.1, shape: "star" },
      { t: 6.4, shape: "ring" },
    ];
    let next = 0;
    let raf = 0;
    let last = performance.now() / 1000;
    let elapsed = 0;
    let dead = false;

    const shapePoint = (shape, i, n) => {
      const t = (i / n) * Math.PI * 2;
      if (shape === "heart") {
        const x = 16 * Math.sin(t) ** 3;
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        return { x: x / 17, y: y / 17 };
      }
      if (shape === "star") {
        const k = i % 2 === 0 ? 1 : 0.44;
        return { x: Math.sin(t) * k, y: -Math.cos(t) * k };
      }
      if (shape === "ring") return { x: Math.sin(t) * 0.94, y: -Math.cos(t) * 0.94 };
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random());
      return { x: Math.cos(a) * r, y: Math.sin(a) * r };
    };

    const explode = (x, y, shape) => {
      const n = shape === "burst" ? 104 : 92;
      const radius = Math.min(w, h) * (shape === "burst" ? 0.44 : 0.4);
      const c1 = FW_PALETTE[Math.floor(Math.random() * FW_PALETTE.length)];
      const c2 = FW_PALETTE[Math.floor(Math.random() * FW_PALETTE.length)];
      for (let i = 0; i < n; i += 1) {
        const pt = shapePoint(shape, i, n);
        const jitter = 0.9 + Math.random() * 0.2;
        const speed = radius * 6.1 * jitter;
        const life = 1.05 + Math.random() * 0.95;
        parts.push({
          kind: "spark",
          x,
          y,
          vx: pt.x * speed,
          vy: pt.y * speed,
          life,
          maxLife: life,
          size: 1.1 + Math.random() * 1.4,
          color: Math.random() < 0.72 ? c1 : c2,
          twinkle: Math.random() * Math.PI * 2,
        });
      }
      parts.push({ kind: "flash", x, y, life: 0.26, maxLife: 0.26, radius: radius * 0.8, color: c1 });
    };

    const launch = (shape) => {
      parts.push({
        kind: "rocket",
        x: w * (0.18 + Math.random() * 0.64),
        y: h + 4,
        vx: (Math.random() - 0.5) * 24,
        vy: -h * 0.95,
        targetY: h * (0.12 + Math.random() * 0.26),
        life: 2,
        maxLife: 2,
        size: 1.7,
        color: FW_PALETTE[0],
        shape,
      });
    };

    const frame = (nowMs) => {
      if (dead) return;
      const now = nowMs / 1000;
      const dt = Math.min(0.05, Math.max(0.001, now - last));
      last = now;
      elapsed += dt;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.24)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      while (next < launches.length && elapsed >= launches[next].t) {
        launch(launches[next].shape);
        next += 1;
      }

      for (let i = parts.length - 1; i >= 0; i -= 1) {
        const p = parts[i];
        if (p.kind === "flash") {
          p.life -= dt;
          if (p.life <= 0) {
            parts.splice(i, 1);
            continue;
          }
          const k = p.life / p.maxLife;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, p.color);
          grad.addColorStop(0.35, "rgba(255, 214, 150, 0.35)");
          grad.addColorStop(1, "rgba(255, 190, 120, 0)");
          ctx.globalAlpha = k * k * 0.34;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, 6.2832);
          ctx.fill();
          continue;
        }
        if (p.kind === "rocket") {
          p.vy += 130 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, 6.2832);
          ctx.fill();
          if (p.y <= p.targetY || p.vy >= -40) {
            explode(p.x, p.y, p.shape);
            parts.splice(i, 1);
          }
          continue;
        }
        const drag = Math.pow(0.9, dt * 60);
        p.vx *= drag;
        p.vy = p.vy * drag + 95 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        const k = p.life / p.maxLife;
        const twinkle = 0.6 + 0.4 * Math.sin((p.maxLife - p.life) * 20 + p.twinkle);
        ctx.globalAlpha = Math.max(0, k * k * twinkle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.45 + k * 0.75), 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (parts.length > 0 || next < launches.length) {
        raf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [armed]);

  return <canvas ref={canvasRef} className={styles.fireworks} aria-hidden="true" />;
}

function EnvelopeShowcase({ hostNames, rootRef, revealEnabled }) {
  const secRef = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const root = sec.closest(`.${styles.scroll}`);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { root, threshold: 0.3 }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  const polaroids = [
    { src: "/envelope/polaroid-photo-1.jpg", cls: styles.pol1 },
    { src: "/envelope/polaroid-photo-2.jpg", cls: styles.pol2 },
    { src: "/envelope/polaroid-photo-3.jpg", cls: styles.pol3 },
  ];

  return (
    <>
      <section className={`${styles.showSection} ${shown ? styles.showOn : ""}`} ref={secRef}>
        <div className={styles.collage}>
          <img className={`${styles.cBouquetBack} ${styles.ent} ${styles.e5}`} src="/envelope/bouquet-burgundy.png" alt="" draggable={false} />
          <img className={`${styles.cEnvelope} ${styles.ent} ${styles.e1}`} src="/envelope/envelope-card.png" alt={`${hostNames[0]} & ${hostNames[1]}`} draggable={false} />
          <img className={`${styles.cChandelier} ${styles.ent} ${styles.e1}`} src="/envelope/chandelier-red.png" alt="" draggable={false} />

          <img style={{zIndex:"1000000000"}} className={`${styles.cCalla} ${styles.ent} ${styles.e3}`} src="/envelope/flower-calla.png" alt="" draggable={false} />
          <div className={`${styles.polStack} ${styles.ent} ${styles.e3}`}>
            {polaroids.map((p, i) => (
              <div className={`${styles.polaroid} ${p.cls}`} key={i}>
                <img src={p.src} alt="" draggable={false} />
              </div>
            ))}
          </div>

          <img className={`${styles.cBouquetMini} ${styles.ent} ${styles.e4}`} src="/envelope/bouquet-burgundy.png" alt="" draggable={false} />
          <div className={`${styles.vinylWrap} ${styles.ent} ${styles.e4}`}>
            <div className={styles.vinyl}><span /></div>
          </div>
          <img className={`${styles.cBouquet} ${styles.ent} ${styles.e4}`} src="/envelope/bouquet-burgundy.png" alt="" draggable={false} />

          <img className={`${styles.cSwan} ${styles.ent} ${styles.e5}`} src="/envelope/swan-veil.png" alt="" draggable={false} />

          <div className={`${styles.seal2} ${styles.ent} ${styles.e6}`}>
            <img className={`${styles.cFrame} ${styles.ent} ${styles.e5}`} style={{ "--d": "2s" }} src="/envelope/framed-photo.png" alt="" draggable={false} />

            <span className={`${styles.sealMono} ${script.className}`}>
              {hostNames[0][0]}
              <i>&amp;</i>
              {hostNames[1][0]}
            </span>
          </div>
        </div>
      </section>

      <section className={`${styles.dearSection} ${styles.reveal}`} data-reveal>
        <Fireworks rootRef={rootRef} enabled={revealEnabled} />
        <h2 className={`${styles.dearTitle} ${script.className} ${styles.st}`} style={{ "--d": "0.15s" }}>
          Dear friends and family,
        </h2>
        <p className={`${styles.dearBody} ${styles.st}`} style={{ "--d": "0.55s" }}>
         Our favorite day wouldn’t be complete without you! We’ve put together all the details you need to know to be part of our special day. Take a look around, get ready for the celebration, and most importantly, get ready to make beautiful memories with us!
        </p>
    
      </section>
    </>
  );
}

export default function EnvelopeInvite({
  hostNames = ["Esraa", "Moamen"],
  dateLabel = "11. 11. 2027",
  photoSrc = "/envelope/hero-couple.jpg",
  venue = { script: "Our", title: "THE VENUE", subtitle: "Ceremony & Reception" },
  dressCode = {
    script: "Wedding",
    title: "DRESS CODE",
    copy: "We would be so grateful if you came in these shades.",
    swatches: ["#7a7a78", "#443d2d", "#2b241c", "#2e0b11", "#170304", "#110809"],
  },

  guestMessage = {
    heading: "Leave us a message",
    placeholder: "Write us a few words",
    action: "Send",
    thanks: "Thank you, your words are with us.",
  },
  closing = {
    line: "Our day won't be complete without you",
  },
  timelineTitle = "Timeline",
  milestones = [
    { icon: "heart", label: "Guests arrival & cocktails", time: "15:00" },
    { icon: "rings", label: "Wedding ceremony", time: "16:30" },
    { icon: "flutes", label: "Dinner & celebration", time: "18:30" },
  ],
}) {
  // 0: closed, 1: slow envelope opening + staged image reveal, 2: flaps fully open, 3: envelope fades away and scrolling unlocks
  const [step, setStep] = useState(0);
  const [now, setNow] = useState(null);
  const [matchReady, setMatchReady] = useState(false);
  const [matchLit, setMatchLit] = useState(false);
  const [matchOffset, setMatchOffset] = useState({ x: 0, y: 0 });
  const [matchDragging, setMatchDragging] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const matchStartRef = useRef({ x: 0, y: 0 });
  const [litCandles, setLitCandles] = useState([]);
  const [msgSent, setMsgSent] = useState(false);
  const [msgText, setMsgText] = useState("");
  const msgTimerRef = useRef(null);
  const strikerRef = useRef(null);
  const stageRef = useRef(null);
  const matchDragRef = useRef(false);
  const scRef = useRef(null);
  const timersRef = useRef([]);
useEffect(() => {
  setNow(new Date());
}, []);
  // Read the invitation date (DD.MM.YYYY) so the countdown follows dateLabel.
  const weddingDate = (() => {
    const parts = String(dateLabel).match(/(\d{1,2})\s*[.\/-]\s*(\d{1,2})\s*[.\/-]\s*(\d{4})/);
    if (!parts) return null;
    const date = new Date(Number(parts[3]), Number(parts[2]) - 1, Number(parts[1]), 0, 0, 0);
    return Number.isNaN(date.getTime()) ? null : date;
  })();

const remainingDays = weddingDate && now
  ? Math.max(
      0,
      Math.ceil((weddingDate.getTime() - now.getTime()) / 86400000)
    )
  : 0;
  const countdown = [
    { key: "years", label: "Years", value: Math.floor(remainingDays / 365) },
    { key: "months", label: "Months", value: Math.floor((remainingDays % 365) / 30) },
    { key: "days", label: "Days", value: remainingDays % 30 },
  ];

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const start = () => {
    if (step !== 0) return;
    clearTimers();
    setStep(1);
    // The hero settles before the scroll unlocks.
    timersRef.current.push(setTimeout(() => setScrollReady(true), 1900));
    timersRef.current.push(setTimeout(() => setStep(2), 5200));
    timersRef.current.push(setTimeout(() => setStep(3), 6200));
  };

  const submitMessage = (event) => {
    if (event) event.preventDefault();
    if (!msgText.trim()) return;
    // Nothing leaves the page. When GUEST_MESSAGE_ENDPOINT is set, post { message } to it here.
    if (GUEST_MESSAGE_ENDPOINT) {
      fetch(GUEST_MESSAGE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msgText }),
      }).catch(() => {});
    }
    setMsgSent(true);
    clearTimeout(msgTimerRef.current);
    msgTimerRef.current = setTimeout(() => {
      setMsgSent(false);
      setMsgText("");
    }, 4200);
  };

  // Tapping the rough strip lights the match; dragging the head across it still works too.
  const strikeMatch = () => {
    if (matchLit) return;
    setMatchReady(true);
    setMatchLit(true);
  };

  const replay = () => {
    clearTimers();
    if (scRef.current) scRef.current.scrollTo({ top: 0, behavior: "instant" });
    setStep(0);
    setScrollReady(false);
    setMatchLit(false);
    setMatchOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (typeof location !== "undefined" && location.hash === "#auto") {
      const id = setTimeout(start, 450);
      timersRef.current.push(id);
    }
    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const root = scRef.current;
    if (!root || step === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add(styles.in);
        });
      },
      { root, threshold: 0.14, rootMargin: "0px 0px -25% 0px" }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [step]);

  const renderIcon = (kind) => {
    if (kind === "rings") return <SketchRingsIcon />;
    if (kind === "flutes") return <SketchFlutesIcon />;
    return <SketchHeartIcon />;
  };

  return (
    <div className={`${styles.page} ${serif.className}`}>
      <div className={styles.stage} data-step={step} data-scroll={scrollReady ? "1" : "0"} ref={stageRef}>
        {/* ================= INNER EDITORIAL WEDDING INVITE ================= */}
        <div className={styles.card}>
          <div className={styles.scroll} ref={scRef}>
            {/* SECTION 1: Monochrome Staircase Hero + White Calligraphy + Satin Drape */}
            <section className={styles.heroSection}>
              <div className={styles.heroPhotoWrap}>
                <img
                  className={styles.heroPhoto}
                  src={photoSrc}
                  alt={`${hostNames[0]} and ${hostNames[1]}`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className={styles.heroVignette} />
                <div className={styles.heroOverlay}>
            
<h1 className={`${styles.heroNames} ${script.className}`}>
  {[hostNames[0], "&", hostNames[1]].map((w, i) => (
    <span key={i} className={styles.nameWord} style={{ "--d": `${0.3 + i * 0.35}s` }}>
      {w}
    </span>
  ))}
</h1>

                  <div className={styles.heroDate}>{dateLabel}</div>
                </div>
              </div>

              <div className={styles.drapeWrap}>
                <SatinDrape />
              </div>
            </section>

         <section className={`${styles.welcomeSection} ${styles.reveal}`} data-reveal>
              <p className={`${styles.welcomeText} ${script.className} ${styles.st}`} style={{ "--d": "0.3s" }}>
                Welcome to our wedding
              </p>
              <p className={`${styles.countdownIntro} ${styles.st}`} style={{ "--d": "0.8s" }}>THE COUNTDOWN</p>
              <div className={styles.countdownGrid}>
                {countdown.map((unit, ci) => (
                  <div className={styles.countdownUnit} key={unit.key}>
                    <span className={`${styles.countdownValue} ${styles.st}`} style={{ "--d": "1.3s" }}>
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className={`${styles.countdownLabel} ${styles.st}`} style={{ "--d": "1.3s" }}>{unit.label}</span>
                    <button
                      type="button"
                      className={`${styles.candle} ${styles.st} ${litCandles.includes(unit.key) ? styles.candleLit : ""}`}
                      data-candle-key={unit.key}
                      onClick={() => {
                        if (!matchLit || litCandles.includes(unit.key)) return;
                        setLitCandles((current) => [...current, unit.key]);
                      }}
                      aria-label={`Light ${unit.label.toLowerCase()} candle`}
                      style={{ "--d": `${1.8 + ci * 0.5}s` }}
                    >
                      <span className={styles.candleFlame} />
                      <img className={styles.candleImg} src="/envelope/candle.png" alt="" aria-hidden="true" draggable={false} />
                    </button>
                  </div>
                ))}
              </div>
              <div className={styles.matchboxArea}>
                <div className={`${styles.strikerAssembly} ${styles.st}`} style={{ "--d": "3.4s" }}>
                  <span className={styles.strikerLabel}>STRIKE TO LIGHT</span>
                  <div
                    className={styles.striker}
                    ref={strikerRef}
                    role="button"
                    tabIndex={0}
                    aria-label="Strike the match on the strip"
                    onPointerDown={(event) => {
                      event.preventDefault();
                      strikeMatch();
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        strikeMatch();
                      }
                    }}
                  >
                    <span className={styles.strikerTexture} />
                  </div>
                </div>
                <button
                  type="button"
                  className={`${styles.matchstick} ${styles.st} ${matchReady ? styles.matchReady : ""} ${matchLit ? styles.matchBurning : ""}`}
                  style={{ transform: `translate(${matchOffset.x}px, ${matchOffset.y}px) rotate(-28deg)`, "--d": "3.4s" }}
                  data-dragging={matchDragging ? "1" : "0"}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    event.currentTarget.setPointerCapture(event.pointerId);
                    matchDragRef.current = true;
                    setMatchDragging(true);
                    matchStartRef.current = { x: event.clientX - matchOffset.x, y: event.clientY - matchOffset.y };
                    setMatchReady(true);
                  }}
                  onPointerMove={(event) => {
                    if (!matchDragRef.current) return;
                    setMatchOffset({
                      x: event.clientX - matchStartRef.current.x,
                      y: event.clientY - matchStartRef.current.y,
                    });

                    const striker = strikerRef.current?.getBoundingClientRect();
                    const headX = event.clientX;
                    const headY = event.clientY;
                    const overStriker = striker && headX >= striker.left - 10 && headX <= striker.right + 10 && headY >= striker.top - 10 && headY <= striker.bottom + 10;
                    if (!matchLit && overStriker) setMatchLit(true);

                    if (matchLit) {
                      document.querySelectorAll(`[data-candle-key]`).forEach((candle) => {
                        const rect = candle.getBoundingClientRect();
                        const nearCandle = headX >= rect.left - 8 && headX <= rect.right + 8 && headY >= rect.top - 8 && headY <= rect.bottom + 8;
                        if (nearCandle) {
                          const key = candle.getAttribute("data-candle-key");
                          if (key) setLitCandles((current) => current.includes(key) ? current : [...current, key]);
                        }
                      });
                    }
                  }}
                  onPointerUp={(event) => {
                    if (!matchDragRef.current) return;
                    matchDragRef.current = false;
                    setMatchDragging(false);
                    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                      event.currentTarget.releasePointerCapture(event.pointerId);
                    }
                    // Dropped back near its home spot: the match goes out and snaps home.
                    if (Math.hypot(matchOffset.x, matchOffset.y) < 34) {
                      setMatchLit(false);
                      setMatchReady(false);
                      setMatchOffset({ x: 0, y: 0 });
                    }
                  }}
                  onPointerCancel={() => { matchDragRef.current = false; setMatchDragging(false); }}
                  aria-label={matchLit ? "Drag the lit match over a candle" : "Tap the strip first, then drag the match"}
                >
                  <span className={styles.matchHead} />
                  <span className={styles.matchWood} />
                  {matchLit && <span className={styles.matchSpark} />}
                </button>
                <p className={`${styles.matchHint} ${styles.st}`} style={{ "--d": "3.9s" }}>
                  {matchLit ? "Move the glowing match over each candle" : "Tap the strip to light the match"}
                </p>
              </div>
            </section>

            <EnvelopeShowcase hostNames={hostNames} rootRef={scRef} revealEnabled={step !== 0} />

<section className={`${styles.venueSection} ${styles.reveal}`} data-reveal>
  <div className={`${styles.venueCard} ${styles.st}`} style={{ "--d": "0.1s" }}>
    <img src="/envelope/venue-house.png" alt="" draggable={false} />
              </div>
              <img className={`${styles.venueBouquet} ${styles.st}`} style={{ "--d": "1.4s" }} src="/envelope/flower-calla.png" alt="" aria-hidden="true" draggable={false} />
  <div className={styles.venueTitle}>
<p className={`${styles.venueScript} ${script.className} ${styles.st}`} style={{ "--d": "0.45s" }}>
  {venue.script}
</p>
    <h2 className={`${styles.venueCaps} ${styles.st}`} style={{ "--d": "0.6s" }}>{venue.title}</h2>
    <div className={`${styles.venueRule} ${styles.st}`} style={{ "--d": "0.75s" }} />
    <p className={`${styles.venueSub} ${styles.st}`} style={{ "--d": "0.9s" }}>{venue.subtitle}</p>
              </div>
              </section>


            {/* SECTION 2: Deep Burgundy Winding Timeline Path */}
            <section className={`${styles.timelineSection} ${styles.reveal}`} data-reveal>
              <h2 className={`${styles.timelineTitle} ${script.className} ${styles.st}`} style={{ "--d": "0.1s" }}>
                {timelineTitle}
              </h2>

              <div className={styles.timelineCanvas}>
                {/* Flowing white S-curve line */}
                <svg
                  className={styles.curveSvg}
                  viewBox="0 0 360 560"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className={styles.curvePath}
      d="M28 16 C150 10, 290 45, 322 120 C340 175, 195 172, 145 205 C60 260, 60 300, 150 325 C245 352, 265 400, 240 440 C215 480, 185 498, 150 505"
                    fill="none"
                    stroke="#f1e8dc"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* White blossom perched at start of curve */}
                <div className={styles.blossomOrigin}>
                  <PathBud />
                </div>

                {/* Milestone 1: Upper-left curve */}
                {milestones[0] && (
                  <div className={`${styles.milestone} ${styles.mOne}`}>
                    {renderIcon(milestones[0].icon)}
                    <div className={`${styles.mLabel} ${script.className}`}>
                      {milestones[0].label}
                    </div>
                    <div className={styles.mTime}>{milestones[0].time}</div>
                  </div>
                )}

                {/* Milestone 2: Lower-right curve */}
                {milestones[1] && (
                  <div className={`${styles.milestone} ${styles.mTwo}`}>
                    {renderIcon(milestones[1].icon)}
                    <div className={`${styles.mLabel} ${script.className}`}>
                      {milestones[1].label}
                    </div>
                    <div className={styles.mTime}>{milestones[1].time}</div>
                  </div>
                )}

                {/* Milestone 3: Bottom-left curve */}
                {milestones[2] && (
                  <div className={`${styles.milestone} ${styles.mThree}`}>
                    {renderIcon(milestones[2].icon)}
                    <div className={`${styles.mLabel} ${script.className}`}>
                      {milestones[2].label}
                    </div>
                    <div className={styles.mTime}>{milestones[2].time}</div>
                  </div>
                )}
              </div>

            </section>
            <section className={`${styles.dressSection} ${styles.reveal}`} data-reveal>
              <div className={styles.dressStage}>
                <div className={`${styles.dressCardBody} ${styles.dp}`} style={{ "--d": "0.3s" }} />
                <div className={`${styles.dressSeal} ${styles.dp}`} style={{ "--d": "0.7s" }}>
                  <img src="/envelope/dress-code-seal.webp"  aria-hidden="true" />
                </div>
                <div className={`${styles.dressScript} ${script.className} ${styles.dp}`} style={{ "--d": "0.9s" }}>
                  {dressCode.script}
                </div>
                <div className={`${styles.dressTitle} ${styles.dp}`} style={{ "--d": "1.05s" }}>
                  {dressCode.title}
                </div>
                {dressCode.swatches.slice(0, 6).map((c, i) => (
                  <div
                    key={i}
                    className={styles.dressSwatchPos}
                    style={{
                      left: `${([291, 402, 517][i % 3] / 804) * 100}%`,
                      top: `${((i < 3 ? 573 : 694) / 1429) * 100}%`,
                    }}
                  >
                    <i
                      className={`${styles.dressSwatch} ${styles.dp}`}
                      style={{ "--d": `${1.3 + i * 0.18}s`, "--c": c }}
                    />
                  </div>
                ))}
                <p className={`${styles.dressCopy} ${styles.dp}`} style={{ "--d": "2.3s" }}>
                  {dressCode.copy}
                </p>
                <div className={`${styles.dressLace} ${styles.dp}`} style={{ "--d": "0.3s" }}>
                  <img src="/envelope/dress-code-lace.png" alt="" aria-hidden="true" />
                </div>
                <div className={`${styles.dressHand} ${styles.dp}`} style={{ "--d": "0.3s" }}>
                  <img src="/envelope/dress-code-hand.png" alt="" aria-hidden="true" />
                </div>
              </div>
            </section>

            {/* Satin ribbon divider between the dress code and the photo */}
            <section className={`${styles.satinBand} ${styles.reveal}`} data-reveal>
              <div className={`${styles.bandDrape} ${styles.st}`} style={{ "--d": "0.1s" }}>
                <SatinDrape />
              </div>
            </section>

            {/* Full-bleed couple photo with the guest message block over its lower half */}
            <section className={`${styles.photoSection} ${styles.reveal}`} data-reveal>
              <div className={styles.photoWrap}>
                <img
                  className={`${styles.guestPhoto} ${styles.st}`}
                  style={{ "--d": "0.1s" }}
                  src="/envelope/guest-message.jpg"
                  alt=""
                  draggable={false}
                />
                <div className={styles.photoScrim} />
                <div className={styles.msgBlock}>
                  <p className={`${styles.msgHeading} ${script.className} ${styles.st}`} style={{ "--d": "0.7s" }}>
                    {guestMessage.heading}
                  </p>
                  {msgSent ? (
                    <p className={`${styles.msgThanks} ${styles.st}`} style={{ "--d": "0s" }}>
                      {guestMessage.thanks}
                    </p>
                  ) : (
                    <>
                      <input
                        type="text"
                        className={`${styles.msgField} ${styles.st}`}
                        style={{ "--d": "0.95s" }}
                        value={msgText}
                        onChange={(event) => setMsgText(event.target.value)}
                        onKeyDown={(event) => { if (event.key === "Enter") submitMessage(event); }}
                        placeholder={guestMessage.placeholder}
                        aria-label={guestMessage.placeholder}
                      />
                      <button
                        type="button"
                        className={`${styles.msgSend} ${styles.st}`}
                        style={{ "--d": "1.2s" }}
                        onClick={submitMessage}
                        disabled={!msgText.trim()}
                      >
                        {guestMessage.action}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </section>
<img className={styles.pearlsTop} src="/envelope/pearls.png" alt="" aria-hidden="true" draggable={false} />
            {/* Closing: the love club artwork, then one line */}
            <section className={`${styles.closingSection} ${styles.reveal}`} data-reveal>
              <div className={`${styles.closingArt} ${styles.st}`} style={{ "--d": "0.15s" }}>
                <img src="/envelope/closing-love-club.png" alt="" draggable={false} />
              </div>
              <p className={`${styles.closingLine} ${script.className} ${styles.st}`} style={{ "--d": "0.85s" }}>
                {closing.line}
              </p>
            </section>
                     <div className={`${styles.footerWrap} `} style={{ "--d": "2s" }}>
                <button type="button" className={styles.replayBtn} onClick={replay}>
                  Replay Envelope
                </button>
              </div>
       
          </div>
        </div>

        {/* ================= BURGUNDY EMBOSSED 4-FLAP ENVELOPE ================= */}
        <div className={styles.env} aria-hidden={step >= 3}>
          <div className={`${styles.flap} ${styles.Bo}`}>
            <i className={styles.f} style={{ clipPath: CLIP_B }} />
            <i className={styles.b} style={{ clipPath: CLIP_B }} />
          </div>
          <div className={`${styles.flap} ${styles.T}`}>
            <i className={styles.f} style={{ clipPath: CLIP_T }} />
            <i className={styles.b} style={{ clipPath: CLIP_T }} />
          </div>
          <div className={`${styles.flap} ${styles.R}`}>
            <i className={styles.f} />
            <i className={styles.b} />
          </div>
          <div className={`${styles.flap} ${styles.L}`}>
            <i className={styles.f} />
            <i className={styles.b} />
            <button
              type="button"
              className={styles.seal}
              onClick={start}
              aria-label="Open the wedding invitation"
            />
          </div>
          <div className={styles.hint}>Tap the seal to open</div>
        </div>
      </div>
    </div>
  );
}
