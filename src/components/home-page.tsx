"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Instagram, Menu, Phone, Play, Quote, Shield, Swords, Trophy, Users, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { TrainingChallenge } from "./training-challenge";
import { ChampionTraits } from "./champion-traits";

const programs = [
  { name: "Mixed Martial Arts", tag: "All Levels", image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1000&q=85" },
  { name: "Muay Thai", tag: "Striking", image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1000&q=85" },
  { name: "Boxing", tag: "Technique + Power", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=85" },
  { name: "Brazilian Jiu-Jitsu", tag: "Ground Game", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85" },
];

const schedule = [
  ["MON", "06:30", "BOXING", "18:00", "MMA"],
  ["TUE", "07:00", "BJJ", "19:00", "MUAY THAI"],
  ["WED", "06:30", "CONDITIONING", "18:00", "BOXING"],
  ["THU", "07:00", "WRESTLING", "19:00", "MMA"],
  ["FRI", "06:30", "MUAY THAI", "18:30", "OPEN MAT"],
];

const reveal = { initial: { opacity: 0, y: 35 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .65 } };

export function HomePage() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, .18], [0, 120]);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 40); window.addEventListener("scroll", fn); const timer = window.setTimeout(() => setLoading(false), 1150); return () => { window.removeEventListener("scroll", fn); window.clearTimeout(timer); }; }, []);

  return <main>
    <AnimatePresence>{loading && <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: .45 }}><motion.div className="loader-mark" animate={{ scale: [1,1.08,1] }} transition={{ repeat: Infinity, duration: .72 }}>S</motion.div><strong>SPARTAN</strong><span>ENTER THE ARENA</span><i/></motion.div>}</AnimatePresence>
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    <header className={scrolled ? "nav nav--solid" : "nav"}>
      <a className="brand" href="#top"><span className="brand-mark">S</span><span>SPARTAN<small>MMA ACADEMY</small></span></a>
      <nav className={menu ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
        {["Programs","Challenge","About","Schedule","Pricing"].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenu(false)}>{x}</a>)}
        <a className="nav-cta" href="#contact">BOOK A FREE TRIAL <ArrowRight size={16}/></a>
      </nav>
      <button className="menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <motion.div className="hero-bg" style={{ y: heroY }} />
      <div className="hero-grain" />
      <div className="hero-content">
        <motion.p className="eyebrow" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>DISCIPLINE <span/> POWER <span/> RESPECT</motion.p>
        <motion.h1 initial={{opacity:0, y:60}} animate={{opacity:1, y:0}} transition={{duration:.8}}><span>TRAIN LIKE</span>A CHAMPION</motion.h1>
        <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}>Elite combat training for those who refuse to settle. Build skill, strength, and the mindset to win—in the cage and beyond it.</motion.p>
        <motion.div className="hero-actions" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:.8}}>
          <a className="btn btn-red" href="#contact">START TRAINING <ArrowRight size={18}/></a>
          <a className="btn btn-ghost" href="#about"><Play size={17} fill="currentColor"/> OUR STORY</a>
        </motion.div>
      </div>
      <div className="scroll-cue"><ArrowDown size={18}/><span>SCROLL TO ENTER</span></div>
    </section>

    <section className="stats" aria-label="Academy statistics">
      {[["500+","ACTIVE STUDENTS"],["20+","PRO FIGHTERS"],["15","YEARS OF LEGACY"],["50+","CHAMPIONSHIP MEDALS"]].map(([n,l],i)=><motion.div {...reveal} transition={{duration:.5,delay:i*.08}} key={l}><strong>{n}</strong><span>{l}</span></motion.div>)}
    </section>

    <ChampionTraits />

    <TrainingChallenge />

    <section className="section programs" id="programs">
      <motion.div className="section-head" {...reveal}><div><p className="kicker">CHOOSE YOUR FIGHT</p><h2>FORGED FOR<br/><em>EVERY LEVEL</em></h2></div><p>Whether you&apos;re stepping onto the mat for the first time or preparing for your next fight, there&apos;s a path built for you.</p></motion.div>
      <div className="program-grid">{programs.map((p,i)=><motion.article className="program-card" key={p.name} {...reveal} transition={{duration:.6,delay:i*.08}}>
        <Image src={p.image} alt={`${p.name} training`} fill sizes="(max-width: 800px) 100vw, 25vw"/>
        <div className="program-overlay"><span>0{i+1} / {p.tag}</span><h3>{p.name}</h3><a href="#contact" aria-label={`Learn about ${p.name}`}><ArrowRight/></a></div>
      </motion.article>)}</div>
    </section>

    <section className="about" id="about">
      <div className="about-photo"><Image src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=1400&q=90" alt="Athlete training at Spartan MMA Academy" fill sizes="(max-width: 900px) 100vw, 50vw"/><span className="photo-stamp">EST.<br/>2010</span></div>
      <motion.div className="about-copy" {...reveal}><p className="kicker">MORE THAN A GYM</p><h2>WE BUILD<br/><em>WARRIORS.</em></h2><p>Spartan is where discipline becomes instinct. Our academy blends elite-level coaching, battle-tested methods, and an uncompromising team culture.</p><p>You won&apos;t just get fitter. You&apos;ll become harder to break.</p><div className="principles">{[[Shield,"PROVEN SYSTEM"],[Users,"REAL COMMUNITY"],[Trophy,"COMPETITION READY"]].map(([Icon,label])=><div key={String(label)}>{typeof Icon !== "string" && <Icon size={24}/>}<span>{String(label)}</span></div>)}</div><a className="text-link" href="#contact">DISCOVER OUR STORY <ArrowRight size={17}/></a></motion.div>
    </section>

    <section className="section why">
      <motion.div className="section-head" {...reveal}><div><p className="kicker">THE SPARTAN STANDARD</p><h2>NO SHORTCUTS.<br/><em>ONLY RESULTS.</em></h2></div></motion.div>
      <div className="why-grid">{[[Swords,"CHAMPION COACHING","Learn from active competitors and certified coaches who know what victory demands."],[Zap,"BUILT TO PERFORM","Professional equipment, full-size mats, bags, cage walls, and recovery zones."],[Shield,"STRONGER TOGETHER","A disciplined, ego-free culture where every athlete is pushed and protected."]].map(([Icon,title,text],i)=><motion.article {...reveal} transition={{delay:i*.12}} key={String(title)}>{typeof Icon !== "string" && <Icon/>}<span>0{i+1}</span><h3>{String(title)}</h3><p>{String(text)}</p></motion.article>)}</div>
    </section>

    <section className="schedule" id="schedule">
      <motion.div className="schedule-title" {...reveal}><p className="kicker">THIS WEEK</p><h2>SHOW UP.<br/><em>PUT IN WORK.</em></h2><p>Classes for every level. Your first session is on us.</p><a className="btn btn-red" href="#contact">BOOK A FREE TRIAL <ArrowRight size={17}/></a></motion.div>
      <div className="schedule-list">{schedule.map((r)=><div className="schedule-row" key={r[0]}><strong>{r[0]}</strong><span><Clock3 size={15}/>{r[1]} <b>{r[2]}</b></span><span><Clock3 size={15}/>{r[3]} <b>{r[4]}</b></span></div>)}</div>
    </section>

    <section className="testimonial">
      <Quote size={45}/><motion.blockquote {...reveal}>“SPARTAN DIDN&apos;T JUST CHANGE HOW I TRAIN. IT CHANGED HOW I SHOW UP IN LIFE.”</motion.blockquote><div className="person"><span>AK</span><p><strong>AHMED KHAN</strong><br/>Member since 2021</p></div>
    </section>

    <section className="section pricing" id="pricing">
      <motion.div className="center-head" {...reveal}><p className="kicker">MEMBERSHIP</p><h2>COMMIT TO <em>GREATNESS.</em></h2><p>Simple plans. No hidden fees. Cancel anytime.</p></motion.div>
      <div className="price-grid">{[
        ["STARTER","3 CLASSES / WEEK","PKR 8,500",["Any one discipline","Open gym access","Fitness assessment"]],
        ["FIGHTER","UNLIMITED TRAINING","PKR 12,500",["All disciplines","Open gym access","Nutrition guidance","Monthly assessment"]],
        ["ELITE","COMPETITION TEAM","PKR 18,000",["Everything in Fighter","1-on-1 coaching","Fight camp access","Recovery sessions"]]
      ].map((p,i)=><motion.article className={i===1?"price-card featured":"price-card"} {...reveal} transition={{delay:i*.1}} key={String(p[0])}>{i===1&&<span className="popular">MOST POPULAR</span>}<p>{String(p[1])}</p><h3>{String(p[0])}</h3><strong>{String(p[2])}<small>/ MONTH</small></strong><ul>{(p[3] as string[]).map(f=><li key={f}><Check size={16}/>{f}</li>)}</ul><a href="#contact" className={i===1?"btn btn-red":"btn btn-outline"}>CHOOSE PLAN <ArrowRight size={16}/></a></motion.article>)}</div>
    </section>

    <section className="section faq"><motion.div {...reveal}><p className="kicker">QUESTIONS, ANSWERED</p><h2>BEFORE YOU<br/><em>STEP IN.</em></h2></motion.div><div>{[
      ["Do I need previous experience?","Not at all. Most members start as complete beginners. Our coaches will meet you at your level and build your fundamentals safely."],
      ["What should I bring to my first class?","Comfortable training clothes, water, and a towel. We can provide loaner gloves for your trial session."],
      ["Is MMA training safe for beginners?","Yes. Technique, control, and respect come first. Sparring is optional and only introduced when you and your coach are ready."],
      ["Do you offer classes for kids and women?","Yes. We run age-specific kids programs and dedicated women's self-defense sessions in a supportive environment."]
    ].map((f,i)=><button className="faq-item" onClick={()=>setOpenFaq(openFaq===i?-1:i)} key={f[0]} aria-expanded={openFaq===i}><span>{f[0]}</span><ChevronDown className={openFaq===i?"rotate":""}/>{openFaq===i&&<motion.p initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}>{f[1]}</motion.p>}</button>)}</div></section>

    <section className="contact" id="contact"><div className="contact-bg"/><motion.div {...reveal}><p className="kicker">YOUR FIRST ROUND IS FREE</p><h2>READY TO FIND OUT<br/><em>WHAT YOU&apos;RE MADE OF?</em></h2><p>Book a free trial. Meet your coach, tour the academy, and experience a real training session.</p><form onSubmit={e=>e.preventDefault()}><label><span>YOUR NAME</span><input required placeholder="Enter your full name"/></label><label><span>PHONE NUMBER</span><input required type="tel" placeholder="03XX XXXXXXX"/></label><label><span>I&apos;M INTERESTED IN</span><select defaultValue=""><option value="" disabled>Select a program</option>{programs.map(p=><option key={p.name}>{p.name}</option>)}</select></label><button className="btn btn-red" type="submit">CLAIM MY FREE TRIAL <ArrowRight size={18}/></button></form><small>NO COMMITMENT. NO PRESSURE. JUST TRAINING.</small></motion.div></section>

    <footer><a className="brand" href="#top"><span className="brand-mark">S</span><span>SPARTAN<small>MMA ACADEMY</small></span></a><p>DISCIPLINE. POWER. RESPECT.<br/>WHERE CHAMPIONS ARE FORGED.</p><div><a href="tel:+923001234567"><Phone size={17}/> +92 300 123 4567</a><a href="#"><Instagram size={17}/> @SPARTANMMAACADEMY</a><a href="#schedule"><CalendarDays size={17}/> VIEW CLASS SCHEDULE</a></div><span className="copyright">© 2026 SPARTAN MMA ACADEMY. ALL RIGHTS RESERVED.</span></footer>
    <a className="mobile-cta" href="#contact">BOOK A FREE TRIAL <ArrowRight size={17}/></a>
  </main>;
}
