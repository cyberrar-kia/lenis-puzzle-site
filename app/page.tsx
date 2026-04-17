"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const puzzleRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const marquee1Ref = useRef<HTMLDivElement>(null);
  const marquee2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lenis: any;
    let raf: number;

    async function init() {
      const [lenisModule, gsapModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
      ]);
      const { default: ST } = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.gsap;
      gsap.registerPlugin(ST);

      // ── LENIS ──
      lenis = new lenisModule.default({
        duration: 1.8,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
      });
      lenis.on("scroll", ST.update);

      // ── PUZZLE — pinned parallax like the hand on lenis.dev ──
      ST.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        onUpdate: (self: any) => {
          if (!puzzleRef.current) return;
          const p = self.progress;
          puzzleRef.current.style.transform = `
            translateY(${p * -120}px)
            rotate(${p * 22}deg)
            scale(${1 - p * 0.18})
          `;
          puzzleRef.current.style.opacity = String(1 - p * 0.6);
        },
      });

      // ── HERO TEXT — fade + move up ──
      gsap.to(heroTextRef.current, {
        y: -80, opacity: 0,
        scrollTrigger: { trigger: "#hero", start: "20% top", end: "80% top", scrub: 1.2 },
      });

      // ── SCROLL HINT — fade out fast ──
      gsap.to(scrollHintRef.current, {
        opacity: 0, y: -20,
        scrollTrigger: { trigger: "#hero", start: "5% top", end: "25% top", scrub: 0.8 },
      });

      // ── SECTION REVEALS ──
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el,
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none none" }
          }
        );
      });
      gsap.utils.toArray<HTMLElement>(".reveal-left").forEach((el) => {
        gsap.fromTo(el,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" }
          }
        );
      });
      gsap.utils.toArray<HTMLElement>(".reveal-right").forEach((el) => {
        gsap.fromTo(el,
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" }
          }
        );
      });

      // ── MARQUEE continuous scroll ──
      function animMarquee(el: HTMLDivElement | null, reverse = false) {
        if (!el) return;
        const target = el;
        let x = reverse ? -50 : 0;
        function tick() {
          x += reverse ? 0.04 : -0.04;
          if (x <= -50) x = 0;
          if (x >= 0) x = -50;
          target.style.transform = `translateX(${x}%)`;
          requestAnimationFrame(tick);
        }
        tick();
      }
      animMarquee(marquee1Ref.current, false);
      animMarquee(marquee2Ref.current, true);

      // ── STAT COUNTERS ──
      gsap.utils.toArray<HTMLElement>(".counter").forEach((el) => {
        const target = parseInt(el.getAttribute("data-target") || "0");
        gsap.fromTo({ val: 0 }, { val: target, duration: 1.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" },
          onUpdate: function () { el.textContent = Math.round(this.targets()[0].val) + (el.getAttribute("data-suffix") || ""); }
        }, { val: target });
      });

      // ── RAF ──
      function tick(t: number) {
        raf = requestAnimationFrame(tick);
        lenis.raf(t);
      }
      raf = requestAnimationFrame(tick);
    }

    init();
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const marqueeText = "Every piece fits · Scroll-driven · Interactive · 3D · Creative direction · ";

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }
        :root { --bg:#0C0C0A; --fg:#F0EBE3; --red:#8B2D4A; --blue:#8FB8CC; --mid:rgba(240,235,227,0.45); }
        html { background: var(--bg); }
        body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--fg); overflow-x: hidden; }
        ::selection { background: var(--red); color: white; }
        a { color: inherit; text-decoration: none; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);} }
        @keyframes blink { 0%,100%{opacity:1;}50%{opacity:0;} }
        .fade-in { opacity:0; animation: fadeUp 1s ease forwards; }
        .d1 { animation-delay:0.1s; }
        .d2 { animation-delay:0.25s; }
        .d3 { animation-delay:0.4s; }
        .d4 { animation-delay:0.55s; }
        nav { position:fixed; top:0; left:0; right:0; z-index:200; display:flex; justify-content:space-between; align-items:center; padding:22px 5vw; }
        .nav-logo { font-size:13px; font-weight:600; letter-spacing:2px; text-transform:uppercase; color:var(--fg); opacity:0.7; }
        .nav-btn { background:transparent; color:var(--fg); border:1px solid rgba(240,235,227,0.2); padding:9px 22px; border-radius:50px; font-size:12px; font-weight:500; cursor:pointer; font-family:inherit; letter-spacing:0.5px; transition:all 0.2s; }
        .nav-btn:hover { background:var(--fg); color:var(--bg); }
        .big-text { font-size:clamp(60px,10vw,152px); font-weight:800; line-height:0.9; letter-spacing:-4px; }
        .section-label { font-size:11px; font-weight:600; letter-spacing:3px; text-transform:uppercase; color:var(--mid); }
        .divider { width:100%; height:1px; background:rgba(240,235,227,0.08); }
        .marquee-outer { overflow:hidden; border-top:1px solid rgba(240,235,227,0.08); border-bottom:1px solid rgba(240,235,227,0.08); padding:18px 0; }
        .marquee-inner { display:flex; gap:0; white-space:nowrap; width:200%; }
        .marquee-text { font-size:clamp(13px,1.5vw,15px); font-weight:500; letter-spacing:0.5px; color:var(--mid); flex:1; }
        @media(max-width:768px){
          .hero-grid { grid-template-columns:1fr !important; }
          .about-grid { grid-template-columns:1fr !important; }
          .cards-grid { grid-template-columns:1fr !important; }
          .big-text { letter-spacing:-2px; }
          .puzzle-wrap { order:-1; height:50vw !important; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-logo fade-in d1">Puzzle Studio</div>
        <div style={{ display:"flex", gap:16, alignItems:"center" }}>
          <span style={{ fontSize:12, color:"rgba(240,235,227,0.3)" }} className="fade-in d2">scroll to explore</span>
          <button className="nav-btn fade-in d3">Get in touch</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{ minHeight:"100svh", display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:"0 5vw 6vh", position:"relative", overflow:"hidden" }}>

        {/* Puzzle — centre of page, parallax target */}
        <div ref={puzzleRef} style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-54%)", width:"clamp(320px,52vw,780px)", pointerEvents:"none", zIndex:1 }}>
          <Image
            src="/puzzle.png"
            alt="3D puzzle pieces"
            width={900}
            height={720}
            priority
            style={{ width:"100%", height:"auto", objectFit:"contain", filter:"drop-shadow(0 48px 96px rgba(0,0,0,0.7))" }}
          />
          {/* Floating sticker tags — match client's reference */}
          <div style={{ position:"absolute", top:"8%", right:"2%", background:"white", color:"#1a1a1a", borderRadius:50, padding:"6px 16px", fontSize:12, fontWeight:700, transform:"rotate(10deg)", boxShadow:"0 4px 20px rgba(0,0,0,0.3)", whiteSpace:"nowrap" }}>WOW ✦</div>
          <div style={{ position:"absolute", bottom:"18%", left:"2%", background:"#FDE68A", color:"#1a1a1a", borderRadius:50, padding:"6px 16px", fontSize:12, fontWeight:700, transform:"rotate(-8deg)", boxShadow:"0 4px 20px rgba(0,0,0,0.3)", whiteSpace:"nowrap" }}>GIRL BOSS</div>
          <div style={{ position:"absolute", top:"45%", left:"-2%", background:"white", borderRadius:"50%", width:46, height:46, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, transform:"rotate(-5deg)", boxShadow:"0 4px 20px rgba(0,0,0,0.3)" }}>☺</div>
          <div style={{ position:"absolute", bottom:"35%", right:"0%", background:"#8B2D4A", color:"white", borderRadius:50, padding:"5px 14px", fontSize:11, fontWeight:700, letterSpacing:"1px", transform:"rotate(6deg)", whiteSpace:"nowrap" }}>NICE ♡</div>
        </div>

        {/* Hero bottom text */}
        <div ref={heroTextRef} style={{ position:"relative", zIndex:2, display:"grid", gridTemplateColumns:"1fr 1fr", alignItems:"flex-end", gap:"clamp(20px,4vw,60px)" }} className="hero-grid">
          <div>
            <p className="fade-in d2" style={{ fontSize:"clamp(14px,1.7vw,18px)", color:"rgba(240,235,227,0.45)", lineHeight:1.8, maxWidth:380, marginBottom:28 }}>
              We design and build scroll-driven experiences where every detail connects — creative direction and interactive development as one.
            </p>
            <button style={{ background:"var(--red)", color:"white", border:"none", padding:"14px 32px", borderRadius:50, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s" }}
              className="fade-in d3">
              See our work ↓
            </button>
          </div>
          <div style={{ textAlign:"right" }}>
            <h1 className="big-text fade-in d1">
              Every<br/>
              piece<br/>
              <span style={{ color:"var(--red)", fontStyle:"italic" }}>fits.</span>
            </h1>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollHintRef} style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:8, zIndex:2 }}>
          <div style={{ width:1, height:52, background:"linear-gradient(transparent, rgba(240,235,227,0.4))", marginBottom:4 }} />
          <span style={{ fontSize:10, letterSpacing:"3px", textTransform:"uppercase", color:"rgba(240,235,227,0.25)" }}>scroll</span>
        </div>
      </section>

      {/* ── MARQUEE 1 ── */}
      <div className="marquee-outer">
        <div ref={marquee1Ref} className="marquee-inner">
          <div className="marquee-text">{marqueeText.repeat(6)}</div>
          <div className="marquee-text">{marqueeText.repeat(6)}</div>
        </div>
      </div>

      {/* ── WHY SECTION ── */}
      <section style={{ padding:"clamp(80px,12vh,160px) 5vw" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ marginBottom:80 }}>
            <div className="section-label reveal" style={{ marginBottom:20 }}>Why scroll-driven?</div>
            <h2 className="big-text reveal" style={{ fontSize:"clamp(42px,7vw,100px)" }}>
              Immersive<br/>
              <em style={{ color:"var(--red)" }}>by design</em>
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(40px,6vw,100px)" }} className="about-grid">
            <div className="reveal-left">
              <p style={{ fontSize:"clamp(15px,1.8vw,20px)", color:"rgba(240,235,227,0.55)", lineHeight:1.85 }}>
                Smoothing the scroll pulls users into the flow of the experience — so substantial they forget they're navigating a web page. Like puzzle pieces, every part connects.
              </p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:24 }} className="reveal-right">
              {[
                { n:"01", t:"Create immersive interfaces", b:"Unlock the creative potential of your web experiences." },
                { n:"02", t:"Normalize all inputs", b:"Same silky experience — trackpads, wheels, touch." },
                { n:"03", t:"Make animations flawless", b:"Synchronization with native scroll, zero jitter." },
              ].map(i => (
                <div key={i.n} style={{ borderTop:"1px solid rgba(240,235,227,0.08)", paddingTop:20, display:"flex", gap:20 }}>
                  <div style={{ fontSize:11, color:"var(--mid)", letterSpacing:"2px", flexShrink:0, paddingTop:2 }}>{i.n}</div>
                  <div>
                    <div style={{ fontSize:"clamp(14px,1.6vw,17px)", fontWeight:600, marginBottom:6 }}>{i.t}</div>
                    <div style={{ fontSize:"clamp(12px,1.4vw,14px)", color:"var(--mid)", lineHeight:1.7 }}>{i.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BIG PUZZLE REVEAL ── */}
      <section style={{ padding:"clamp(60px,10vh,120px) 5vw", background:"rgba(240,235,227,0.03)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(32px,5vw,80px)", alignItems:"center" }} className="about-grid">
          <div>
            <div className="section-label reveal" style={{ marginBottom:20 }}>The design</div>
            <h2 style={{ fontSize:"clamp(34px,5.5vw,72px)", fontWeight:800, lineHeight:0.95, letterSpacing:"-2px", marginBottom:28 }} className="reveal">
              Two pieces.<br/>
              <span style={{ color:"var(--blue)" }}>One vision.</span>
            </h2>
            <p style={{ fontSize:"clamp(14px,1.6vw,17px)", color:"rgba(240,235,227,0.5)", lineHeight:1.85, marginBottom:36 }} className="reveal">
              The puzzle pieces hero is a 3D model — two interlocking pieces with sticker textures. As you scroll, the pieces float, rotate, and respond to your movement. Replacing the hand from lenis.dev with something uniquely yours.
            </p>
            <div style={{ display:"flex", gap:32 }}>
              {[["3D","Model"],["∞","Animations"],["100%","Custom"]].map(([n,l]) => (
                <div key={l} className="reveal">
                  <div style={{ fontSize:"clamp(24px,3.5vw,38px)", fontWeight:800, color:"var(--fg)" }}>{n}</div>
                  <div style={{ fontSize:11, color:"var(--mid)", letterSpacing:"1.5px", textTransform:"uppercase", marginTop:4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position:"relative", display:"flex", justifyContent:"center", alignItems:"center" }} className="puzzle-wrap reveal-right">
            <div style={{ width:"min(100%,480px)", filter:"drop-shadow(0 32px 80px rgba(0,0,0,0.6))" }}>
              <Image src="/puzzle.png" alt="3D puzzle pieces detail" width={900} height={720} style={{ width:"100%", height:"auto" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE 2 ── */}
      <div className="marquee-outer">
        <div ref={marquee2Ref} className="marquee-inner">
          <div className="marquee-text" style={{ color:"var(--red)", opacity:0.6 }}>{("Puzzle pieces in motion · 3D rendered · Scroll + parallax · ").repeat(8)}</div>
          <div className="marquee-text" style={{ color:"var(--red)", opacity:0.6 }}>{("Puzzle pieces in motion · 3D rendered · Scroll + parallax · ").repeat(8)}</div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section style={{ padding:"clamp(80px,12vh,160px) 5vw" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:24, marginBottom:64 }}>
            <h2 style={{ fontSize:"clamp(34px,5.5vw,72px)", fontWeight:800, lineHeight:0.95, letterSpacing:"-2px" }} className="reveal">
              What we<br/><em style={{ color:"var(--red)" }}>do</em>
            </h2>
            <p style={{ fontSize:"clamp(13px,1.5vw,16px)", color:"var(--mid)", maxWidth:280, lineHeight:1.75 }} className="reveal">
              Every service is built to connect — nothing is a loose piece.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:1, border:"1px solid rgba(240,235,227,0.08)" }} className="cards-grid">
            {[
              { n:"01", t:"Creative Direction", b:"Shaping vision — brand identity to campaign concept." },
              { n:"02", t:"Scroll Design", b:"Lenis-powered parallax, smooth transitions, depth." },
              { n:"03", t:"Web Development", b:"React, Next.js. Pixel perfect, production ready." },
              { n:"04", t:"3D & Motion", b:"Models, renders, and motion that earns attention." },
            ].map((s, i) => (
              <div key={s.n} className="reveal" style={{ padding:"clamp(28px,3vw,44px)", background:"var(--bg)", borderRight: i < 3 ? "1px solid rgba(240,235,227,0.08)" : "none", transition:"background 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.background="rgba(240,235,227,0.03)")}
                onMouseLeave={e => (e.currentTarget.style.background="var(--bg)")}>
                <div style={{ fontSize:11, color:"var(--mid)", letterSpacing:"2px", marginBottom:20 }}>{s.n}</div>
                <h3 style={{ fontSize:"clamp(18px,2.2vw,26px)", fontWeight:700, letterSpacing:"-0.5px", marginBottom:14, lineHeight:1.1 }}>{s.t}</h3>
                <p style={{ fontSize:"clamp(12px,1.4vw,14px)", color:"var(--mid)", lineHeight:1.75 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding:"clamp(80px,14vh,180px) 5vw", textAlign:"center" }}>
        <div style={{ maxWidth:720, margin:"0 auto" }}>
          <div className="section-label reveal" style={{ marginBottom:24 }}>Ready?</div>
          <h2 className="big-text reveal" style={{ fontSize:"clamp(48px,9vw,128px)", marginBottom:36 }}>
            Let's<br/>
            <em style={{ color:"var(--red)" }}>connect</em>
          </h2>
          <p style={{ fontSize:"clamp(14px,1.7vw,18px)", color:"rgba(240,235,227,0.4)", lineHeight:1.8, marginBottom:52 }} className="reveal">
            Bring a brief or just an idea. We'll build something that fits perfectly.
          </p>
          <button className="reveal" style={{ background:"var(--fg)", color:"var(--bg)", border:"none", padding:"18px 52px", borderRadius:50, fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background="var(--red)"; e.currentTarget.style.color="white"; }}
            onMouseLeave={e => { e.currentTarget.style.background="var(--fg)"; e.currentTarget.style.color="var(--bg)"; }}>
            Start a conversation →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop:"1px solid rgba(240,235,227,0.07)", padding:"28px 5vw", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div style={{ fontSize:13, fontWeight:600, letterSpacing:"1px", color:"rgba(240,235,227,0.4)", textTransform:"uppercase" }}>Puzzle Studio</div>
        <div style={{ fontSize:11, color:"rgba(240,235,227,0.2)", letterSpacing:"0.5px" }}>Powered by Lenis · © 2026</div>
      </footer>
    </>
  );
}
