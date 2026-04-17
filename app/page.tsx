"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const puzzleWrapRef = useRef<HTMLDivElement>(null);
  const tagARef = useRef<HTMLDivElement>(null);
  const tagBRef = useRef<HTMLDivElement>(null);
  const tagCRef = useRef<HTMLDivElement>(null);
  const s2Ref = useRef<HTMLDivElement>(null);
  const s3Ref = useRef<HTMLDivElement>(null);
  const s4Ref = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lenis: any;
    let gsap: any;
    let ScrollTrigger: any;
    let raf: number;

    async function init() {
      const [lenisModule, gsapModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
      ]);
      const { default: ST } = await import("gsap/ScrollTrigger");

      gsap = gsapModule.gsap;
      ScrollTrigger = ST;
      gsap.registerPlugin(ScrollTrigger);

      lenis = new lenisModule.default({
        duration: 1.6,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      // ── Hero puzzle parallax ──
      gsap.to(puzzleWrapRef.current, {
        y: -140,
        rotation: 8,
        scale: 0.9,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.8,
        },
      });

      // floating sticker tags parallax at different speeds
      gsap.to(tagARef.current, {
        y: -80, x: 20, rotation: 15,
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.2 },
      });
      gsap.to(tagBRef.current, {
        y: -50, x: -30, rotation: -10,
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.9 },
      });
      gsap.to(tagCRef.current, {
        y: -110, x: 10, rotation: 20,
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.5 },
      });

      // Hero text parallax
      gsap.to(".hero-headline", {
        y: -100, opacity: 0.1,
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.4 },
      });
      gsap.to(".hero-sub", {
        y: -60, opacity: 0,
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "70% top", scrub: 1 },
      });

      // Section 2
      gsap.fromTo(".s2-left", { x: -60, opacity: 0 }, {
        x: 0, opacity: 1,
        scrollTrigger: { trigger: s2Ref.current, start: "top 75%", end: "top 30%", scrub: 1.2 },
      });
      gsap.fromTo(".s2-right", { x: 60, opacity: 0 }, {
        x: 0, opacity: 1,
        scrollTrigger: { trigger: s2Ref.current, start: "top 70%", end: "top 25%", scrub: 1.2 },
      });

      // Section 3 cards stagger
      gsap.fromTo(".svc-card", { y: 70, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.1,
        scrollTrigger: { trigger: s3Ref.current, start: "top 72%", end: "top 20%", scrub: 1.1 },
      });

      // Section 4 CTA
      gsap.fromTo(".s4-inner", { y: 60, opacity: 0 }, {
        y: 0, opacity: 1,
        scrollTrigger: { trigger: s4Ref.current, start: "top 75%", end: "top 30%", scrub: 1 },
      });

      // Progress bar
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0 },
      });

      function tick(time: number) {
        raf = requestAnimationFrame(tick);
        lenis.raf(time);
      }
      raf = requestAnimationFrame(tick);
    }

    init();
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root { --bg:#F2EDE6; --ink:#1A1410; --red:#8B2D4A; --blue:#8FB8CC; --cream:#E8DFC8; }
        html { scroll-behavior: auto; }
        body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--ink); overflow-x: hidden; }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        @keyframes floatUp { from{opacity:0;transform:translateY(32px);}to{opacity:1;transform:translateY(0);} }
        .float { animation: floatUp 0.9s ease both; }
        .float-d1 { animation-delay: 0.15s; }
        .float-d2 { animation-delay: 0.3s; }
        .float-d3 { animation-delay: 0.45s; }
        @keyframes gentleFloat { 0%,100%{transform:translateY(0) rotate(var(--rot,0deg));}50%{transform:translateY(-10px) rotate(var(--rot,0deg));} }
        .gentle { animation: gentleFloat 4s ease-in-out infinite; }
        nav { position: fixed; top:0; left:0; right:0; z-index:200; display:flex; justify-content:space-between; align-items:center; padding: 20px 6vw; }
        .cta-pill { background:var(--ink); color:var(--bg); border:none; padding:10px 24px; border-radius:50px; font-size:13px; font-weight:500; cursor:pointer; font-family:inherit; transition:background 0.2s, transform 0.15s; }
        .cta-pill:hover { background:var(--red); transform:translateY(-1px); }
        .section { padding: clamp(80px,12vh,140px) 6vw; }
        .tag { display:inline-block; font-size:11px; font-weight:600; letter-spacing:2.5px; text-transform:uppercase; padding:5px 16px; border-radius:50px; }
      `}</style>

      {/* Progress bar */}
      <div ref={progressRef} style={{ position:"fixed", top:0, left:0, right:0, height:2, background:"var(--red)", transformOrigin:"left", transform:"scaleX(0)", zIndex:300 }} />

      {/* NAV */}
      <nav>
        <div style={{ fontSize:16, fontWeight:700, letterSpacing:"-0.5px" }}>Puzzle Studio</div>
        <button className="cta-pill">Let's talk</button>
      </nav>

      {/* ── HERO ── */}
      <section ref={heroRef} style={{ minHeight:"100svh", display:"grid", gridTemplateColumns:"1fr 1fr", alignItems:"center", padding:"0 6vw", gap:"clamp(24px,4vw,60px)", maxWidth:1440, margin:"0 auto", position:"relative" }}>
        {/* Left */}
        <div style={{ paddingTop:"8vh" }}>
          <div className="tag float" style={{ background:"var(--ink)", color:"var(--bg)", marginBottom:28 }}>Creative · Interactive</div>
          <h1 className="hero-headline float float-d1" style={{ fontSize:"clamp(54px,8.5vw,128px)", fontWeight:800, lineHeight:0.92, letterSpacing:"-3px", marginBottom:28 }}>
            Every<br/>
            piece<br/>
            <em style={{ color:"var(--red)", fontStyle:"italic" }}>fits.</em>
          </h1>
          <p className="hero-sub float float-d2" style={{ fontSize:"clamp(14px,1.7vw,18px)", color:"rgba(26,20,16,0.5)", lineHeight:1.8, maxWidth:420, marginBottom:40 }}>
            Scroll-driven experiences where every detail connects — design and development working as one.
          </p>
          <button className="cta-pill float float-d3" style={{ fontSize:15, padding:"15px 36px" }}
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}>
            See what we do ↓
          </button>
        </div>

        {/* Right — puzzle */}
        <div ref={puzzleWrapRef} style={{ position:"relative", height:"clamp(420px,65vh,780px)", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div className="gentle" style={{ "--rot":"-6deg", width:"min(90%,520px)", filter:"drop-shadow(0 32px 64px rgba(0,0,0,0.18))" } as React.CSSProperties}>
            <Image
              src="/puzzle.png"
              alt="3D puzzle pieces with stickers"
              width={900}
              height={720}
              style={{ width:"100%", height:"auto", objectFit:"contain" }}
              priority
            />
          </div>

          {/* Floating sticker tags */}
          <div ref={tagARef} style={{ position:"absolute", top:"14%", right:"6%", background:"white", borderRadius:50, padding:"7px 18px", fontSize:13, fontWeight:700, boxShadow:"0 8px 28px rgba(0,0,0,0.1)", transform:"rotate(10deg)", whiteSpace:"nowrap" }}>WOW ✦</div>
          <div ref={tagBRef} style={{ position:"absolute", bottom:"20%", left:"2%", background:"#FDE68A", borderRadius:50, padding:"7px 18px", fontSize:12, fontWeight:700, boxShadow:"0 8px 28px rgba(0,0,0,0.1)", transform:"rotate(-8deg)", whiteSpace:"nowrap" }}>GIRL BOSS</div>
          <div ref={tagCRef} style={{ position:"absolute", top:"42%", left:"0%", background:"white", borderRadius:"50%", width:50, height:50, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, boxShadow:"0 8px 24px rgba(0,0,0,0.1)", transform:"rotate(-4deg)" }}>☺</div>
          <div style={{ position:"absolute", bottom:"38%", right:"4%", background:"var(--red)", color:"white", borderRadius:50, padding:"6px 16px", fontSize:11, fontWeight:700, letterSpacing:"1px", transform:"rotate(6deg)", whiteSpace:"nowrap" }}>NICE ♡</div>
        </div>

        {/* Scroll cue */}
        <div style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:11, letterSpacing:"2px", textTransform:"uppercase", color:"rgba(26,20,16,0.3)" }}>Scroll</span>
          <div style={{ width:1, height:48, background:"linear-gradient(var(--ink), transparent)" }} />
        </div>
      </section>

      {/* ── SECTION 2 — About ── */}
      <section ref={s2Ref} className="section" style={{ background:"var(--ink)", color:"var(--bg)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(32px,6vw,100px)", alignItems:"center" }}>
          <div className="s2-left">
            <div className="tag" style={{ background:"rgba(242,237,230,0.1)", color:"rgba(242,237,230,0.5)", marginBottom:28 }}>About</div>
            <h2 style={{ fontSize:"clamp(34px,5.5vw,72px)", fontWeight:800, lineHeight:0.95, letterSpacing:"-2px" }}>
              Where ideas<br/>
              <span style={{ color:"var(--blue)", fontStyle:"italic" }}>interlock</span>
            </h2>
          </div>
          <div className="s2-right">
            <p style={{ fontSize:"clamp(15px,1.7vw,19px)", lineHeight:1.85, color:"rgba(242,237,230,0.55)", marginBottom:24 }}>
              The best work happens when creativity and craft are inseparable. Like puzzle pieces — each element designed to connect with everything around it.
            </p>
            <p style={{ fontSize:"clamp(15px,1.7vw,19px)", lineHeight:1.85, color:"rgba(242,237,230,0.55)" }}>
              From concept to launch, we bring vision and execution together. No loose pieces. No gaps.
            </p>
            <div style={{ display:"flex", gap:24, marginTop:40 }}>
              {[["89+","Projects"], ["6yr","Experience"], ["100%","Committed"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontSize:"clamp(26px,3.5vw,42px)", fontWeight:800, color:"var(--bg)", letterSpacing:"-1px" }}>{n}</div>
                  <div style={{ fontSize:12, color:"rgba(242,237,230,0.35)", letterSpacing:"1px", textTransform:"uppercase", marginTop:4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3 — Services ── */}
      <section ref={s3Ref} className="section" style={{ background:"var(--bg)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:20, marginBottom:56 }}>
            <div>
              <div className="tag" style={{ background:"var(--cream)", color:"var(--ink)", marginBottom:20 }}>Services</div>
              <h2 style={{ fontSize:"clamp(30px,5vw,66px)", fontWeight:800, lineHeight:0.95, letterSpacing:"-2px" }}>
                What we<br/><em style={{ color:"var(--red)" }}>do</em>
              </h2>
            </div>
            <p style={{ fontSize:"clamp(13px,1.5vw,16px)", color:"rgba(26,20,16,0.45)", maxWidth:300, lineHeight:1.75 }}>
              Strategy, design, and development that fit together — because separated they're just pieces.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:18 }}>
            {[
              { n:"01", t:"Creative Direction", b:"Shaping vision from brand identity to campaign concept. Every piece pointing the same direction.", accent:"var(--red)" },
              { n:"02", t:"Interactive Design", b:"Scroll-driven, Lenis-powered experiences. Parallax depth and motion that earns attention.", accent:"var(--blue)" },
              { n:"03", t:"Web Development", b:"React, Next.js, Three.js. Built exactly as designed — pixel perfect, fast, production ready.", accent:"var(--red)" },
              { n:"04", t:"3D & Motion", b:"Floating product renders to full scene compositions. Physical objects brought into the digital world.", accent:"var(--blue)" },
            ].map(s => (
              <div key={s.n} className="svc-card" style={{ background:"white", borderRadius:20, padding:"clamp(22px,2.8vw,36px)", display:"flex", flexDirection:"column", gap:14, boxShadow:"0 2px 24px rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize:11, fontWeight:700, color:s.accent, letterSpacing:"2px" }}>{s.n}</div>
                <h3 style={{ fontSize:"clamp(17px,2vw,23px)", fontWeight:700, letterSpacing:"-0.5px", lineHeight:1.2 }}>{s.t}</h3>
                <p style={{ fontSize:"clamp(13px,1.4vw,15px)", color:"rgba(26,20,16,0.5)", lineHeight:1.75, flex:1 }}>{s.b}</p>
                <div style={{ width:32, height:2, background:s.accent, borderRadius:2, marginTop:8 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — CTA ── */}
      <section ref={s4Ref} className="section" style={{ background:"var(--red)", color:"white", textAlign:"center" }}>
        <div className="s4-inner" style={{ maxWidth:680, margin:"0 auto" }}>
          <div className="tag" style={{ background:"rgba(255,255,255,0.12)", color:"rgba(255,255,255,0.7)", marginBottom:28 }}>Let's connect</div>
          <h2 style={{ fontSize:"clamp(40px,8vw,100px)", fontWeight:800, lineHeight:0.9, letterSpacing:"-3px", marginBottom:28 }}>
            Ready to<br/>
            <em style={{ opacity:0.65 }}>connect</em><br/>
            the pieces?
          </h2>
          <p style={{ fontSize:"clamp(14px,1.7vw,18px)", color:"rgba(255,255,255,0.55)", lineHeight:1.8, marginBottom:48 }}>
            Whether you have a full brief or just an idea — bring it. We'll figure out what fits.
          </p>
          <button style={{ background:"white", color:"var(--red)", border:"none", padding:"18px 52px", borderRadius:50, fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"inherit", transition:"transform 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.transform="translateY(-3px)")}
            onMouseLeave={e => (e.currentTarget.style.transform="translateY(0)")}>
            Start a conversation →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"var(--ink)", color:"rgba(242,237,230,0.3)", padding:"28px 6vw", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div style={{ fontSize:15, fontWeight:700, color:"rgba(242,237,230,0.7)" }}>Puzzle Studio</div>
        <div style={{ fontSize:12 }}>Built with Lenis · Smooth scroll &amp; parallax · © 2026</div>
      </footer>
    </>
  );
}
