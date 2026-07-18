"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Activity, ArrowRight, Award, Bolt, Brain, Crosshair, Dumbbell, Focus, Shield, Swords, Target } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const traits = [
  { title:"DISCIPLINE", quote:"Show up when motivation doesn't.", detail:"Build elite habits, sharpen your mind, and turn consistent effort into an unfair advantage.", points:["Train with purpose","Master the fundamentals","Build lasting habits"], icon:Target, color:"52,105,190" },
  { title:"POWER", quote:"Strength without control is wasted.", detail:"Develop explosive striking power without sacrificing precision, balance, or control.", points:["Explosive strength","Knockout mechanics","Striking precision"], icon:Dumbbell, color:"214,26,31" },
  { title:"RESPECT", quote:"Honor the craft. Honor the opponent.", detail:"A fighter's character is revealed in how they train, compete, and lift the people around them.", points:["Train without ego","Protect your partners","Lead by example"], icon:Award, color:"212,175,55" },
  { title:"CONFIDENCE", quote:"Earn it one round at a time.", detail:"Real confidence is built under pressure through preparation, proof, and disciplined action.", points:["Stay calm under fire","Trust your training","Own the moment"], icon:Swords, color:"214,26,31" },
  { title:"SPEED", quote:"See first. Move first. Finish first.", detail:"Improve reactions, footwork, and combination speed so every movement arrives with intent.", points:["Faster reactions","Sharper footwork","Rapid combinations"], icon:Bolt, color:"116,196,255" },
  { title:"DEFENSE", quote:"Untouchable is a trained skill.", detail:"Learn distance, timing, blocks, slips, and counters that keep you composed under pressure.", points:["Read the attack","Control distance","Counter with purpose"], icon:Shield, color:"138,152,168" },
  { title:"TECHNIQUE", quote:"Precision beats chaos.", detail:"Refine the details that turn raw effort into efficient, repeatable, fight-ready movement.", points:["Clean mechanics","Efficient movement","Technical accuracy"], icon:Crosshair, color:"225,90,47" },
  { title:"FOCUS", quote:"One target. No distractions.", detail:"Train the mental clarity to read the moment, execute the plan, and finish every round strong.", points:["Calm the noise","Read the opening","Finish the task"], icon:Focus, color:"214,26,31" },
  { title:"ENDURANCE", quote:"The last round reveals everything.", detail:"Build the engine and resilience to keep your technique sharp when everyone else begins to fade.", points:["Fight-ready cardio","Sustained output","Mental resilience"], icon:Activity, color:"75,190,128" },
  { title:"LEADERSHIP", quote:"Set the pace. Raise the standard.", detail:"Become the teammate and competitor whose discipline makes everyone in the room better.", points:["Own your actions","Raise the standard","Build the team"], icon:Brain, color:"172,112,255" },
];

const wrap = (n:number) => (n + traits.length) % traits.length;

export function ChampionTraits() {
  const [active,setActive] = useState(3); const [paused,setPaused] = useState(false);
  const tiltX = useMotionValue(0); const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX,{stiffness:90,damping:20}); const smoothY = useSpring(tiltY,{stiffness:90,damping:20});
  const rotateX = useTransform(smoothY,[-1,1],[3,-3]); const rotateY = useTransform(smoothX,[-1,1],[-5,5]);
  useEffect(()=>{if(paused)return;const timer=window.setInterval(()=>setActive(v=>wrap(v+1)),3600);return()=>window.clearInterval(timer)},[paused]);
  const ordered = useMemo(()=>traits.map((trait,index)=>{let relative=index-active;if(relative>traits.length/2)relative-=traits.length;if(relative<-traits.length/2)relative+=traits.length;return{trait,index,relative}}),[active]);
  const current=traits[active]; const CurrentIcon=current.icon;
  const select=(index:number)=>{setActive(index);if(navigator.vibrate)navigator.vibrate(12)};
  return <section className="traits" id="traits" style={{"--trait-rgb":current.color} as React.CSSProperties} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();tiltX.set((e.clientX-r.left)/r.width*2-1);tiltY.set((e.clientY-r.top)/r.height*2-1)}}>
    <div className="trait-smoke"/><div className="trait-spotlight"/>
    <motion.header initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><p className="kicker">WHAT MAKES A CHAMPION</p><h2>BUILT FROM<br/><em>THE INSIDE OUT.</em></h2><p>Ten traits. One standard. Select a card or use your arrow keys to explore the Spartan mindset.</p></motion.header>
    <motion.div className="trait-stage" style={{rotateX,rotateY}} drag="x" dragConstraints={{left:0,right:0}} dragElastic={.12} onDragEnd={(_,info)=>{if(Math.abs(info.offset.x)>45)select(wrap(active+(info.offset.x<0?1:-1)))}} onKeyDown={e=>{if(e.key==="ArrowRight")select(wrap(active+1));if(e.key==="ArrowLeft")select(wrap(active-1))}} role="listbox" aria-label="Champion traits carousel" aria-activedescendant={`trait-${active}`} tabIndex={0}>
      {ordered.map(({trait,index,relative})=>{const Icon=trait.icon;const depth=Math.abs(relative);const visible=depth<=4;return <motion.button id={`trait-${index}`} role="option" aria-selected={index===active} aria-label={`${trait.title}: ${trait.quote}`} className={index===active?"trait-card active":"trait-card"} key={trait.title} onMouseEnter={()=>select(index)} onFocus={()=>select(index)} onClick={()=>select(index)} animate={{x:relative*176,y:depth*depth*18,z:-depth*105,rotateY:relative*-11,scale:index===active?1.16:Math.max(.68,1-depth*.1),opacity:visible?Math.max(.22,1-depth*.2):0}} transition={{type:"spring",stiffness:110,damping:18,mass:.8}} style={{zIndex:20-depth,pointerEvents:visible?"auto":"none"}}>
        <span className="trait-number">{String(index+1).padStart(2,"0")}</span><Icon/><h3>{trait.title}</h3><p>{trait.quote}</p><span className="trait-open">EXPLORE <ArrowRight/></span><i/>
      </motion.button>})}
    </motion.div>
    <motion.div className="trait-panel" key={current.title} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.32}}>
      <div className="trait-panel-icon"><CurrentIcon/></div><div><span>CHAMPION TRAIT {String(active+1).padStart(2,"0")}</span><h3>{current.title}</h3><p>{current.detail}</p></div><ul>{current.points.map(p=><li key={p}><i/>{p}</li>)}</ul><div className="trait-actions"><a className="btn btn-red" href="#contact">JOIN THIS PROGRAM <ArrowRight size={16}/></a><button onClick={()=>select(wrap(active+1))} aria-label="Show next trait">NEXT TRAIT <ArrowRight size={16}/></button></div>
    </motion.div>
    <div className="trait-dots" aria-label="Choose a trait">{traits.map((t,i)=><button key={t.title} className={i===active?"active":""} onClick={()=>select(i)} aria-label={`Show ${t.title}`}/>)}</div>
  </section>
}
