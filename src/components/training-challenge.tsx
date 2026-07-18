"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, RotateCcw, Trophy, Volume2, VolumeX } from "lucide-react";
import { useCallback, useRef, useState } from "react";

function impactSound(enabled: boolean) {
  if (!enabled) return;
  const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
  osc.type = "triangle"; osc.frequency.setValueAtTime(105, ctx.currentTime); osc.frequency.exponentialRampToValueAtTime(48, ctx.currentTime + .11);
  gain.gain.setValueAtTime(.18, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .13);
  osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + .14); osc.onended = () => void ctx.close();
}

export function TrainingChallenge() {
  const [punches, setPunches] = useState(0); const [side, setSide] = useState<"LEFT" | "RIGHT">("LEFT");
  const [sound, setSound] = useState(false); const [impact, setImpact] = useState(0); const lastPunch = useRef(0);
  const dragX = useMotionValue(0); const bagRotate = useTransform(dragX, [-160, 0, 160], [-12, 0, 12]);
  const smoothRotate = useSpring(bagRotate, { stiffness: 120, damping: 9, mass: 1.6 });
  const punch = useCallback(() => {
    const now = Date.now(); if (now - lastPunch.current < 160) return; lastPunch.current = now;
    const nextSide = side === "LEFT" ? "RIGHT" : "LEFT"; setPunches(value => value + 1); setSide(nextSide); setImpact(value => value + 1);
    dragX.set(side === "LEFT" ? 76 : -76); window.setTimeout(() => dragX.set(0), 55); impactSound(sound); if (navigator.vibrate) navigator.vibrate(22);
  }, [dragX, side, sound]);
  const milestone = punches >= 50 ? "CHAMPIONSHIP UNLOCKED" : punches >= 25 ? "UNSTOPPABLE" : punches >= 10 ? "COMBO x10" : punches >= 5 ? "KEEP GOING" : "BUILD YOUR COMBO";
  return <section className={punches >= 50 ? "challenge champion" : "challenge"} id="challenge">
    <div className="challenge-copy"><p className="kicker">INTERACTIVE TRAINING CHALLENGE</p><h2>PUNCH YOUR WAY<br/><em>TO THE TOP.</em></h2><p>Tap, click, or drag the bag. Land 50 punches to prove you&apos;re ready—and unlock the championship belt.</p><div className="challenge-instructions"><span>01</span> AIM FOR THE CENTER <i/><span>02</span> BUILD YOUR COMBO</div><a className="text-link" href="#contact">READY FOR THE REAL THING? <ArrowRight size={17}/></a></div>
    <motion.div className="bag-arena" animate={impact ? { x: [0, side === "LEFT" ? 4 : -4, 0] } : {}} transition={{ duration: .12 }}>
      <div className="arena-light"/><div className="bag-rope"><span/></div>
      <motion.button className="heavy-bag" aria-label="Punch the heavy bag" onClick={punch} drag="x" dragConstraints={{ left: -150, right: 150 }} dragElastic={.12} onDragEnd={punch} style={{ x: dragX, rotate: smoothRotate, transformOrigin: "50% -28px" }} whileTap={{ scaleX: .95, scaleY: 1.02 }}>
        <span className="bag-cap"/><span className="bag-logo">S<small>SPARTAN</small></span><span className="hit-zone">HIT</span>
        <AnimatePresence>{impact > 0 && <motion.i key={impact} className="impact-ring" initial={{ scale: .3, opacity: 1 }} animate={{ scale: 2.4, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: .45 }}/>}</AnimatePresence>
      </motion.button>
      <AnimatePresence mode="popLayout"><motion.div key={punches} className="combo" initial={{ scale: 1.7, opacity: 0, rotate: -5 }} animate={{ scale: 1, opacity: 1, rotate: 0 }}><strong>{String(punches).padStart(2,"0")}</strong><span>PUNCHES</span><b>{milestone}</b></motion.div></AnimatePresence>
      <motion.div className={side === "LEFT" ? "glove glove-left active" : "glove glove-left"} animate={side === "LEFT" && impact ? { x: [0, 110, 0], rotate: [8, -12, 8] } : {}} transition={{ duration: .24 }}>L</motion.div>
      <motion.div className={side === "RIGHT" ? "glove glove-right active" : "glove glove-right"} animate={side === "RIGHT" && impact ? { x: [0, -110, 0], rotate: [-8, 12, -8] } : {}} transition={{ duration: .24 }}>R</motion.div>
      {punches >= 50 && <motion.div className="belt" initial={{ y: 60, opacity: 0, scale: .7 }} animate={{ y: 0, opacity: 1, scale: 1 }}><Trophy/><strong>YOU ARE READY</strong><span>SPARTAN CHAMPION</span></motion.div>}
      <div className="challenge-controls"><button onClick={() => setSound(!sound)} aria-label={sound ? "Mute impact sound" : "Enable impact sound"}>{sound ? <Volume2/> : <VolumeX/>}<span>{sound ? "SOUND ON" : "SOUND OFF"}</span></button><button onClick={() => { setPunches(0); setImpact(0); }} aria-label="Reset punch counter"><RotateCcw/><span>RESET</span></button></div>
    </motion.div>
  </section>;
}
