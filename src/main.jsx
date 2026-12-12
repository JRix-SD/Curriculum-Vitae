import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Braces, Check, ChevronDown, Command, Github, Globe2, Calculator, Hand, Layers3, Linkedin, Mail, Moon, Mouse, MoveRight, Sun, Terminal, Wifi } from 'lucide-react';
import './styles.css';
import './projector.css';
import './projector-overrides.css';
import './projector-finish.css';
import './portfolio-refinements.css';
import './portfolio-polish.css';
import './visual-refinement.css';
import './nebula-depth.css';
import './skills-holo.css';
import './topbar-nav.css';
import './project-overlay.css';
import './responsive-layout.css';
import './immersive-ui.css';

const panels = ['Home', 'About me', 'Skills', 'Projects', 'Education', 'Contact'];
const rise = { initial: { opacity: 0, y: 13 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 } };

function ThemeToggle({ theme, onToggle }) {
  return <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><span className="theme-icon">{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</span><span>{theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}</span><span className="toggle-track"><i /></span></button>;
}

function Intro({ onNavigate }) { return <div className="intro-layout">
  <div className="intro-copy"><div className="eyebrow"><span className="live-dot" /> WELCOME TO MY PORTFOLIO / OZAMIZ CITY <span className="eyebrow-line" /></div>
    <h1>Jhon Rix P.<br /><span>Begontes</span><br /><span className="serif-accent">Software Developer.</span></h1>
    <p className="lede">Hello, and welcome. I’m an Information Technology student at the University of Northwestern Mindanao. This is where I share my background, strengths, and learning journey in tech.</p>
    <div className="intro-actions"><a className="pill-button" href="#about" onClick={e => { e.preventDefault(); onNavigate(1); }}>Get to know me <ArrowRight size={16} /></a><a className="pill-button welcome-secondary" href="#contact" onClick={e => { e.preventDefault(); onNavigate(5); }}>Say hello <Mail size={15} /></a></div>
  </div>
  <div className="portrait-stage" aria-label="Portrait of Jhon Rix P. Begontes"><div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" /><div className="portrait-glow" /><div className="portrait-frame"><div className="portrait-top"><span>PROFILE / 001</span><span>2025</span></div><div className="portrait-art"><img className="portrait-photo" src={import.meta.env.BASE_URL + 'images/jhon-rix-begontes.png'} alt="Jhon Rix P. Begontes" /></div><div className="portrait-caption"><span>SENIOR HIGH SCHOOL GRADUATE</span><span className="portrait-mark">JB<span>.</span></span></div></div><div className="float-note note-a"><span className="note-icon"><Braces size={13} /></span> BSIT <strong>2025–2029</strong></div><div className="float-note note-b"><span className="note-status" /> Class of <strong>2025</strong></div></div>
  <div className="intro-bottom"><span className="tiny-index">01 — 06</span><span className="bottom-rule" /><span>SCROLL OR USE ARROW KEYS TO EXPLORE</span><ChevronDown size={14} className="hint-chevron" /></div>
</div> }
function About() { return <div className="section-content about-content"><div className="section-heading"><div><div className="eyebrow">ABOUT JHON <span className="eyebrow-line" /></div><h2>My story.<br /><span className="serif-accent">So far.</span></h2></div><div className="heading-index" data-ghost="02">02<span>/06</span></div></div><div className="about-grid"><div className="about-main"><p className="lede">I&#39;m Jhon Rix, a 23-year-old IT graduate from Ozamiz City who genuinely enjoys figuring out how things work — and building things that actually work for people.</p><p>I&#39;m the kind of person who gets pulled into a problem and doesn&#39;t let go until it makes sense. Whether it&#39;s a tricky bug, a system I haven&#39;t touched before, or a concept from a seminar that sparks a new idea — I like digging in. I&#39;ve attended workshops on cybersecurity, AI, and software development, not because I had to, but because I find this space genuinely exciting.</p><p>As a developer, I care about writing code that&#39;s clear, purposeful, and built to last. My time as a Junior Software Developer at Simple Softech Solutions showed me what it means to work in a real team, ship real software, and take ownership of your work. That experience changed how I think about building things.</p><div className="quote-block"><span>&#34;</span><p>I&#39;m not just learning to code — I&#39;m learning to solve problems worth solving.</p><small>JHON RIX P. BEGONTES &mdash; BSIT, UNIV. OF NORTHWESTERN MINDANAO</small></div></div><aside className="about-aside"><div className="profile-card"><div className="profile-monogram profile-photo-monogram"><img src={import.meta.env.BASE_URL + 'images/jhon-rix-begontes.png'} alt="Jhon Rix P. Begontes" /><i aria-hidden="true">&#10003;</i></div><div className="profile-name">Jhon Rix P. Begontes</div><div className="profile-role">Developer &middot; Student &middot; Problem Solver</div><div className="profile-divider" /><div className="profile-detail"><span>BASED IN</span><b>Ozamiz City, Philippines</b></div><div className="profile-detail"><span>STUDYING</span><b>BS Information Technology</b></div><div className="profile-detail"><span>EXPERIENCE</span><b>Junior Software Developer</b></div><div className="profile-detail"><span>INTERESTS</span><b>AI, Cybersecurity, Web Dev</b></div><div className="profile-detail"><span>APPROACH</span><b>Collaborative &amp; Detail-oriented</b></div></div></aside></div></div> }
const chipMeta = {
  // Languages
  'Java':       { logo: 'java',       use: 'Backend & Android apps' },
  'JavaScript': { logo: 'js',         use: 'Web interactivity & APIs' },
  'Python':     { logo: 'python',     use: 'Scripting, AI & data' },
  'HTML':       { logo: 'html',       use: 'Web page structure' },
  'CSS':        { logo: 'css',        use: 'Styling & layouts' },
  // Frameworks
  'React':        { logo: 'react',    use: 'UI component libraries' },
  'Node.js':      { logo: 'node',     use: 'Server-side JavaScript' },
  'Tailwind CSS': { logo: 'tailwind', use: 'Utility-first styling' },
  'Git':          { logo: 'git',      use: 'Version control & collab' },
  // Soft skills — no hologram flip
  'Team player':      { logo: null, use: null },
  'Communicator':     { logo: null, use: null },
  'Reliable':         { logo: null, use: null },
  'Analytical':       { logo: null, use: null },
  'Adaptable':        { logo: null, use: null },
  'Detail-oriented':  { logo: null, use: null },
};

const stackGroups = [
  { title: 'Languages', code: 'PROGRAMMING PROFICIENCY', icon: <Braces size={16} />, items: ['Java', 'JavaScript', 'Python', 'HTML', 'CSS'] },
  { title: 'Frameworks & Tools', code: 'TECH STACK', icon: <Layers3 size={16} />, items: ['React', 'Node.js', 'Tailwind CSS', 'Git'] },
  { title: 'Collaboration', code: 'WORKING WITH OTHERS', icon: <Command size={16} />, items: ['Team player', 'Communicator', 'Reliable'] },
  { title: 'Problem Solving', code: 'THINKING & ADAPTABILITY', icon: <Terminal size={16} />, items: ['Analytical', 'Adaptable', 'Detail-oriented'] },
];
const TechLogos = {
  java: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.063.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832 0 6.836-2.274-2.051-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.189-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639"/></svg>,
  js: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>,
  python: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05L0 11.97l.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05 1.07.13zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.26-.31.23-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01.21.03zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09-.33.22z"/></svg>,
  html: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>,
  css: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/></svg>,
  react: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.292zM5.317 5.grave c1.triple 0 2.555.812 4.105 2.29-.69.72-1.373 1.54-2.034 2.446-1.102.118-2.147.293-3.109.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.578-.127zm4.188 8.47c.35.07.713.12 1.093.17.38.045.772.085 1.158.1.185-.383.395-.773.605-1.17.207-.386.432-.794.657-1.19-.23-.395-.455-.802-.662-1.19-.21-.396-.42-.786-.605-1.17-.383.015-.77.055-1.15.098-.383.048-.75.1-1.1.17l-.01.012-.012.01c-.11.335-.218.68-.313 1.023-.094.342-.184.69-.262 1.04.08.352.17.705.264 1.05.096.342.202.683.312 1.018l.01.012zm4.117 2.892c-.95.11-1.89.168-2.806.168-.912 0-1.852-.056-2.8-.165-.54.726-1.052 1.432-1.504 2.118-.455.69-.855 1.344-1.187 1.953 1.59 1.48 3.085 2.292 4.1 2.292.228 0 .41-.04.56-.127.665-.38.955-1.834.73-3.704-.054-.457-.14-.944-.248-1.436-.23-.413-.46-.842-.695-1.278-.23-.433-.467-.868-.704-1.302l-.01-.01zM12 8.08c.35.337.72.717 1.09 1.14.37.42.74.874 1.1 1.35-.36-.018-.73-.026-1.1-.026-.37 0-.74.008-1.1.027.36-.477.73-.932 1.1-1.352.37-.422.74-.8 1.09-1.138zm4.4 6.63c-.54.726-1.053 1.432-1.504 2.118-.455.69-.855 1.344-1.188 1.953-1.59 1.48-3.085 2.292-4.1 2.292l-.012-.002c.148-.086.33-.13.558-.13 1.015 0 2.51-.81 4.1-2.29-.452-.608-.964-1.315-1.504-2.04-.54-.726-1.053-1.43-1.504-2.117.952-.11 1.89-.168 2.802-.168.91 0 1.852.056 2.798.165.452.73.967 1.436 1.506 2.162z"/></svg>,
  node: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.998.001c-.321 0-.641.084-.922.247L1.334 5.68C.769 6.01.428 6.616.428 7.27v10.457c0 .655.342 1.26.906 1.59l9.74 5.432c.281.163.6.247.922.247.323 0 .643-.084.924-.247l9.74-5.432c.564-.33.906-.936.906-1.59V7.27c0-.655-.342-1.26-.906-1.59L12.922.248C12.64.085 12.32.001 11.998.001zm-.003 1.5c.11 0 .22.03.316.085l9.74 5.432c.19.112.306.317.306.537v10.457a.615.615 0 0 1-.306.537l-9.74 5.432a.63.63 0 0 1-.316.085.63.63 0 0 1-.316-.085L2.939 18.55a.615.615 0 0 1-.306-.537V7.555c0-.22.116-.425.306-.537l9.74-5.432a.63.63 0 0 1 .316-.085zM12 6.5c-3.033 0-4.5 1.3-4.5 3.1 0 2.1 1.6 2.65 4.2 2.9 2.4.25 2.6.6 2.6 1.1 0 .85-1.2 1.4-3 1.4-2.65 0-3.2-.65-3.4-1.95a.5.5 0 0 0-.49-.45H6.9a.5.5 0 0 0-.5.55C6.65 15.6 7.9 17 12 17c3.3 0 5.1-1.3 5.1-3.3 0-2.05-1.4-2.65-4.3-3-2.65-.3-2.5-.8-2.5-1.3 0-.65.5-1.4 2.7-1.4 2 0 2.75.65 3 1.9a.5.5 0 0 0 .5.4h.5a.5.5 0 0 0 .5-.55C17.15 7.65 16 6.5 12 6.5z"/></svg>,
  tailwind: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>,
  git: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/></svg>,
};
function Stack() { return <div className="section-content"><div className="section-heading"><div><div className="eyebrow">SKILLS <span className="eyebrow-line" /></div><h2>How I work.<br /><span className="serif-accent">And what I use.</span></h2></div><div className="heading-index" data-ghost="03">03<span>/06</span></div></div><div className="stack-intro"><span className="config-icon"><AudioLines size={15} /></span><p>Proficient in Java, JavaScript, Python, HTML and CSS — with hands-on experience in React, Node.js, Tailwind CSS and Git.</p><span className="mono-note">PROFILE <b>INFORMATION TECHNOLOGY</b></span></div><div className="stack-grid">{stackGroups.map((g, i) => <motion.div className="stack-card" key={g.title} {...rise} transition={{ delay: .08 * i, duration: .35 }}><div className="stack-card-head"><span className="stack-card-icon">{g.icon}</span><span className="mono-label">{g.code}</span></div><h3>{g.title}</h3><div className="stack-items">{g.items.map(item => { const meta = chipMeta[item]; return meta && meta.logo ? (<span className="holo-chip" key={item}><span className="holo-chip-front"><i />{item}</span><span className="holo-chip-back"><span className="holo-chip-logo">{TechLogos[meta.logo]}</span><span className="holo-chip-use">{meta.use}</span></span></span>) : (<span className="tech-chip" key={item}><i />{item}</span>); })}</div></motion.div>)}</div><div className="stack-footer"><span>TECHNICAL &amp; PERSONAL SKILLS</span><div className="signal-bars"><i /><i /><i /><i /><i /></div></div></div> }

const projectData = [
  { id: 'calculator', title: 'Calculator', description: 'A clean, functional calculator built with React — supports chained operations and keyboard-style input.', tags: ['JavaScript', 'React', 'CSS'] },
  { id: 'rock-paper-scissors', title: 'Rock Paper Scissors', description: 'Interactive game against the computer with score tracking and round results.', tags: ['JavaScript', 'React', 'Game Logic'] },
];

/* ── Calculator ─────────────────────────────────────────── */
const CALC_HISTORY_KEY = 'calc-history';
function loadCalcHistory() {
  try { return JSON.parse(localStorage.getItem(CALC_HISTORY_KEY)) || []; } catch { return []; }
}
function saveCalcHistory(entries) {
  try { localStorage.setItem(CALC_HISTORY_KEY, JSON.stringify(entries.slice(-20))); } catch {}
}

function applyOp(a, op, b) {
  if (op === '+') return a + b;
  if (op === '−') return a - b;
  if (op === '×') return a * b;
  if (op === '÷') return b === 0 ? Infinity : a / b;
  return b;
}
function formatResult(result) {
  if (!isFinite(result)) return 'ERR';
  if (Number.isInteger(result)) return String(result);
  const s = parseFloat(result.toFixed(10)).toString();
  return s.length > 12 ? parseFloat(result.toPrecision(8)).toString() : s;
}

function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [justEvaled, setJustEvaled] = useState(false);
  // Store last op + operand so repeated = replays the same operation
  const lastOp = useRef(null); // { op, b }
  const [history, setHistory] = useState(loadCalcHistory);
  const [historyOpen, setHistoryOpen] = useState(true);
  const historyRef = useRef(null);

  const pushHistory = entry => {
    setHistory(prev => {
      const next = [...prev, entry].slice(-20);
      saveCalcHistory(next);
      return next;
    });
  };

  const handleDigit = d => {
    if (justEvaled) { setDisplay(String(d)); setExpression(''); setJustEvaled(false); lastOp.current = null; return; }
    setDisplay(prev => prev === '0' ? String(d) : prev.length >= 12 ? prev : prev + d);
  };
  const handleDecimal = () => {
    if (justEvaled) { setDisplay('0.'); setExpression(''); setJustEvaled(false); lastOp.current = null; return; }
    if (!display.includes('.')) setDisplay(prev => prev + '.');
  };
  const handleOp = op => {
    // If we just evaluated, start a new expression from that result
    const operand = justEvaled ? display : display;
    setExpression(operand + ' ' + op);
    setJustEvaled(false);
    lastOp.current = null;
    setDisplay('0');
  };
  const handleEval = () => {
    if (justEvaled && lastOp.current) {
      // Repeated = : replay last op with same b
      const { op, b, label } = lastOp.current;
      const a = parseFloat(display);
      const result = applyOp(a, op, b);
      const formatted = formatResult(result);
      const entry = `${display} ${op} ${b} = ${formatted}`;
      pushHistory(entry);
      setExpression(entry);
      setDisplay(formatted);
      return;
    }
    if (!expression) return;
    const parts = expression.trim().split(' ');
    if (parts.length < 2) return;
    const a = parseFloat(parts[0]);
    const op = parts[1];
    const b = parseFloat(display);
    if (isNaN(a) || isNaN(b)) { setDisplay('ERR'); setExpression(''); return; }
    const result = applyOp(a, op, b);
    const formatted = formatResult(result);
    const entry = `${a} ${op} ${b} = ${formatted}`;
    pushHistory(entry);
    setExpression(entry);
    setDisplay(formatted);
    lastOp.current = { op, b };
    setJustEvaled(true);
  };
  const handleClear = () => { setDisplay('0'); setExpression(''); setJustEvaled(false); lastOp.current = null; };
  const handleBackspace = () => {
    if (justEvaled) { handleClear(); return; }
    setDisplay(prev => prev.length <= 1 ? '0' : prev.slice(0, -1));
  };
  const handleToggleSign = () => {
    if (display === '0' || display === 'ERR') return;
    setDisplay(prev => prev.startsWith('-') ? prev.slice(1) : '-' + prev);
  };
  const handlePercent = () => {
    const n = parseFloat(display);
    if (isNaN(n)) return;
    setDisplay(String(parseFloat((n / 100).toPrecision(10))));
  };
  const clearHistory = () => { setHistory([]); saveCalcHistory([]); };

  // Always scroll history to bottom when a new entry lands
  useEffect(() => {
    if (historyRef.current) historyRef.current.scrollTop = historyRef.current.scrollHeight;
  }, [history]);

  const rows = [
    [{ l: 'AC', cls: 'clear', fn: handleClear }, { l: '+/−', cls: 'op', fn: handleToggleSign }, { l: '%', cls: 'op', fn: handlePercent }, { l: '÷', cls: 'op', fn: () => handleOp('÷') }],
    [{ l: '7', fn: () => handleDigit('7') }, { l: '8', fn: () => handleDigit('8') }, { l: '9', fn: () => handleDigit('9') }, { l: '×', cls: 'op', fn: () => handleOp('×') }],
    [{ l: '4', fn: () => handleDigit('4') }, { l: '5', fn: () => handleDigit('5') }, { l: '6', fn: () => handleDigit('6') }, { l: '−', cls: 'op', fn: () => handleOp('−') }],
    [{ l: '1', fn: () => handleDigit('1') }, { l: '2', fn: () => handleDigit('2') }, { l: '3', fn: () => handleDigit('3') }, { l: '+', cls: 'op', fn: () => handleOp('+') }],
    [{ l: '⌫', cls: 'op', fn: handleBackspace }, { l: '0', fn: () => handleDigit('0') }, { l: '.', fn: handleDecimal }, { l: '=', cls: 'eq', fn: handleEval }],
  ];

  return <div className={`calc-app${historyOpen ? '' : ' is-history-collapsed'}`}>
    <div className="calc-main">
      <div className="calc-display">
        <div className="calc-expression">{expression || '\u00A0'}</div>
        <div className="calc-value">{display}</div>
      </div>
      <div className="calc-buttons">
        {rows.flat().map(({ l, cls = '', fn }) => <button key={l} className={`calc-btn ${cls}`} onClick={fn}>{l}</button>)}
      </div>
    </div>
    {historyOpen
      ? <div className="calc-side">
          <div className="calc-side-header">
            <div className="calc-side-header-left">
              <button className="calc-side-toggle" onClick={() => setHistoryOpen(false)} title="Collapse history">◀</button>
              <span>History</span>
            </div>
            {history.length > 0 && <button className="calc-hist-clear" onClick={clearHistory}>Clear</button>}
          </div>
          <div className="calc-history" ref={historyRef}>
            {history.length === 0
              ? <div className="calc-hist-empty">No history yet</div>
              : history.map((e, i) => <div key={i} className="calc-hist-entry">{e}</div>)}
          </div>
        </div>
      : <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <button className="calc-side-collapsed-btn" onClick={() => setHistoryOpen(true)} title="Expand history">▶ History</button>
        </div>
    }
  </div>;
}

/* ── Rock Paper Scissors ─────────────────────────────────── */
const RPS_OPTIONS = ['✊', '✋', '✌️'];
const RPS_NAMES   = ['Rock', 'Paper', 'Scissors'];
function rpsResult(player, cpu) {
  if (player === cpu) return 'tie';
  if ((player === 0 && cpu === 2) || (player === 1 && cpu === 0) || (player === 2 && cpu === 1)) return 'win';
  return 'lose';
}
function RockPaperScissorsApp() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [cpuChoice, setCpuChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ win: 0, lose: 0, tie: 0 });
  const [animating, setAnimating] = useState(false);

  const play = idx => {
    if (animating) return;
    setAnimating(true);
    setPlayerChoice(idx);
    setCpuChoice(null);
    setResult(null);
    setTimeout(() => {
      const cpu = Math.floor(Math.random() * 3);
      const res = rpsResult(idx, cpu);
      setCpuChoice(cpu);
      setResult(res);
      setScore(s => ({ ...s, [res]: s[res] + 1 }));
      setAnimating(false);
    }, 480);
  };
  const reset = () => { setPlayerChoice(null); setCpuChoice(null); setResult(null); setScore({ win: 0, lose: 0, tie: 0 }); };

  const resultLabel = result === 'win' ? '— You win! —' : result === 'lose' ? '— CPU wins —' : result === 'tie' ? '— Draw —' : 'Choose your move';

  return <div className="rps-app">
    <div className="rps-scoreboard">
      <div className="rps-score-cell"><div className="rps-score-label">You</div><div className="rps-score-num win">{score.win}</div></div>
      <div className="rps-score-cell"><div className="rps-score-label">Draw</div><div className="rps-score-num tie">{score.tie}</div></div>
      <div className="rps-score-cell"><div className="rps-score-label">CPU</div><div className="rps-score-num lose">{score.lose}</div></div>
    </div>
    <div className="rps-arena">
      <div className="rps-side">
        <div className="rps-side-label">You</div>
        <div className="rps-choice-display">{playerChoice !== null ? RPS_OPTIONS[playerChoice] : '—'}</div>
        {playerChoice !== null && <div style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', letterSpacing: '.1em', color: 'var(--muted)', textTransform: 'uppercase' }}>{RPS_NAMES[playerChoice]}</div>}
      </div>
      <div className="rps-vs">VS</div>
      <div className="rps-side">
        <div className="rps-side-label">CPU</div>
        <div className="rps-choice-display">{animating ? '❓' : cpuChoice !== null ? RPS_OPTIONS[cpuChoice] : '—'}</div>
        {!animating && cpuChoice !== null && <div style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', letterSpacing: '.1em', color: 'var(--muted)', textTransform: 'uppercase' }}>{RPS_NAMES[cpuChoice]}</div>}
      </div>
    </div>
    <div className={`rps-result-msg ${result || ''}`}>{resultLabel}</div>
    <div className="rps-choices">
      {RPS_OPTIONS.map((emoji, i) => <button key={i} className={`rps-choice-btn${playerChoice === i ? ' selected' : ''}`} onClick={() => play(i)} aria-label={RPS_NAMES[i]} title={RPS_NAMES[i]}>{emoji}</button>)}
    </div>
    <button className="rps-reset-btn" onClick={reset}>Reset Score</button>
  </div>;
}

/* ── Project Overlay ─────────────────────────────────────── */
const PROJECT_COMPONENTS = { calculator: CalculatorApp, 'rock-paper-scissors': RockPaperScissorsApp };
function ProjectOverlay({ id, onClose }) {
  const proj = projectData.find(p => p.id === id);
  const [closing, setClosing] = useState(false);
  const Content = PROJECT_COMPONENTS[id];

  const close = () => {
    setClosing(true);
    setTimeout(onClose, 190);
  };

  // Stop wheel / key events on the overlay from bubbling to the section carousel
  const stopProp = e => e.stopPropagation();

  return <>
    <div className={`proj-backdrop${closing ? ' is-closing' : ''}`} onClick={close} />
    <div
      className={`proj-overlay${closing ? ' is-closing' : ''}${id === 'calculator' ? ' calc-overlay' : ''}`}
      onWheel={stopProp}
      onKeyDown={stopProp}
      onClick={stopProp}
      role="dialog"
      aria-modal="true"
      aria-label={proj?.title}
    >
      <div className="proj-scanline" aria-hidden="true" />
      <div className="proj-header">
        <span className="proj-header-led" />
        <span className="proj-header-title">INTERACTIVE DEMO <strong>/ {proj?.title.toUpperCase()}</strong></span>
        <button className="proj-close-btn" onClick={close} aria-label="Close project overlay">✕</button>
      </div>
      <div className="proj-body">
        {Content ? <Content /> : <p style={{ color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: '.75rem' }}>No content found.</p>}
      </div>
      <div className="proj-footer">
        <span><span className="proj-footer-dot" />{proj?.tags?.join(' · ')}</span>
        <span>JB. PERSONAL PORTFOLIO</span>
      </div>
    </div>
  </>;
}

/* ── Projects section card ───────────────────────────────── */
function Projects({ onOpenProject }) { return <div className="section-content projects-content"><div className="section-heading"><div><div className="eyebrow">PROJECTS <span className="eyebrow-line" /></div><h2>Work to share.<br /><span className="serif-accent">Interactive demos.</span></h2></div><div className="heading-index" data-ghost="04">04<span>/06</span></div></div><div className="projects-list">{projectData.map(proj => <div key={proj.id} className="project-row" onClick={() => onOpenProject(proj.id)} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && onOpenProject(proj.id)}><div className="project-thumb"><span className="project-mark">{proj.id === 'calculator' ? <Calculator size={32} strokeWidth={1.5} /> : <Hand size={32} strokeWidth={1.5} />}</span></div><div className="project-info"><span className="project-kind">INTERACTIVE DEMO</span><h3>{proj.title}</h3><p>{proj.description}</p><div className="project-bottom"><div className="project-tags">{proj.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-link" aria-label={`Open ${proj.title}`}><ArrowUpRight size={14} /></div></div></div></div>)}</div><div className="projects-note"><span className="live-dot" /> INTERACTIVE PROJECTS <span>CLICK TO LAUNCH</span></div></div> }

const milestones = [
  { year: '2025 — 2029', type: 'TERTIARY', title: 'Bachelor of Science in Information Technology', place: 'University of Northwestern Mindanao · Tangub City', text: 'Information Technology program, 2025–2029.' },
  { year: '2023 — 2025', type: 'SENIOR HIGH', title: 'Senior High School', place: 'Ozamiz City School of Arts and Trades', text: 'Completed senior high school in 2025.' },
  { year: '2019 — 2023', type: 'JUNIOR HIGH', title: 'Junior High School', place: 'Ozamiz City School of Arts and Trades', text: 'Attended junior high school in Ozamiz City.' },
  { year: '2013 — 2019', type: 'ELEMENTARY', title: 'Elementary School', place: 'Maningcol Central School', text: 'Completed elementary education in 2019.' },
];
function Experience() { return <div className="section-content"><div className="section-heading"><div><div className="eyebrow">EDUCATION TIMELINE <span className="eyebrow-line" /></div><h2>One step<br /><span className="serif-accent">at a time.</span></h2></div><div className="heading-index" data-ghost="05">05<span>/06</span></div></div><div className="timeline">{milestones.map((m, i) => <motion.article className="timeline-item" key={m.year} {...rise} transition={{ delay: .09 * i, duration: .35 }}><div className="timeline-meta"><span className="timeline-dot" /><span className="mono-label">{m.year}</span><span className="timeline-type">{m.type}</span></div><div className="timeline-body"><h3>{m.title}</h3><div className="timeline-place">{m.place}</div><p>{m.text}</p></div><div className="timeline-number">0{i + 1}</div></motion.article>)}</div><div className="learning-card"><span className="learning-spark">✳</span><div><span className="mono-label">IT TRAINING / NOV 2026</span><p>Attended “TechStart: Building Essential Skills for Future IT Professionals” at the University of Northwestern Mindanao.</p></div><span className="learning-live"><i /> TRAINING</span></div></div> }

function Contact() { return <div className="contact-content"><div className="contact-orb orb-a" /><div className="contact-orb orb-b" /><div className="eyebrow"><span className="live-dot" /> OZAMIZ CITY, PHILIPPINES <span className="eyebrow-line" /></div><div className="heading-index">06<span>/06</span></div><h2>Let’s talk<br /><span className="serif-accent">about what’s next.</span></h2><p className="lede">For professional inquiries, reach me by email or phone.</p><a className="contact-email" href="mailto:jhonrix.begontes@nmsc.edu.ph">jhonrix.begontes@nmsc.edu.ph <ArrowUpRight size={18} /></a><a className="contact-email" href="tel:+639817057167">+63 981 705 7167 <ArrowUpRight size={18} /></a><div className="social-links"><a className="github-social-link" href="https://github.com/JRix-SD" target="_blank" rel="noopener noreferrer" aria-label="Visit Jhon Rix Begontes on GitHub"><Github size={14} /><span>GitHub · JRix-SD</span><ArrowUpRight size={12} /></a></div><div className="contact-bottom"><span>JHON RIX P. BEGONTES</span><span>PERSONAL PORTFOLIO</span></div></div> }

const contents = [Intro, About, Stack, Projects, Experience, Contact];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [materializing, setMaterializing] = useState(false);
  const [reading, setReading] = useState(false);
  const [openProjects, setOpenProjects] = useState(new Set());
  const readingTimer = useRef(null);
  const environmentRef = useRef(null);
  const topbarRef = useRef(null);
  const navRef = useRef(null);
  const navButtonRefs = useRef([]);
  const sectionRefs = useRef([]);
  const [navAngles, setNavAngles] = useState([]);
  const [shuttingIndex, setShuttingIndex] = useState(null);
  const cardRefs = useRef([]);
  const tiltFrame = useRef(null);
  const tiltTarget = useRef(null);
  const lock = useRef(false);
  const unlockTimer = useRef(null);
  const materializeTimer = useRef(null);
  const touchStart = useRef(null);
  const wheelGesture = useRef(false);
  const wheelGestureTimer = useRef(null);
  const wheelDirection = useRef(0);
  const wheelAccumulated = useRef(0);
  const wheelNavigated = useRef(false);
  const wheelStartedAtBoundary = useRef(false);
  const setPanelTilt = e => {
    if (e.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const panel = e.currentTarget;
    const rect = panel.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - .5) * 2));
    const y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - .5) * 2));
    tiltTarget.current = { panel, x, y };
    if (tiltFrame.current !== null) return;
    tiltFrame.current = requestAnimationFrame(() => {
      const target = tiltTarget.current;
      if (target) {
        target.panel.style.setProperty('--panel-tilt-y', `${(target.x * 4).toFixed(2)}deg`);
        target.panel.style.setProperty('--specular-x', `${((target.x + 1) * 50).toFixed(1)}%`);
        target.panel.style.setProperty('--specular-y', `${((target.y + 1) * 50).toFixed(1)}%`);
      }
      tiltFrame.current = null;
    });
  };
  const resetPanelTilt = e => {
    if (tiltFrame.current !== null) cancelAnimationFrame(tiltFrame.current);
    tiltFrame.current = null;
    tiltTarget.current = null;
    const panel = e.currentTarget;
    panel.style.setProperty('--panel-tilt-y', '0deg');
    panel.style.setProperty('--specular-x', '50%');
    panel.style.setProperty('--specular-y', '34%');
  };
  useEffect(() => () => {
    if (tiltFrame.current !== null) cancelAnimationFrame(tiltFrame.current);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme); }, [theme]);
  useEffect(() => {
    const measureMobileProjection = () => {
      if (!window.matchMedia('(max-width: 620px)').matches) return;
      const environment = environmentRef.current;
      const header = topbarRef.current;
      const panel = navRef.current;
      if (!panel || !panel.offsetWidth || !panel.offsetHeight) return;
      const section = sectionRefs.current[active];
      if (!environment || !header || !section) return;
      const environmentRect = environment.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      const navRect = panel.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const px = (value, origin) => `${value - origin}px`;
      environment.style.setProperty('--nav-ray-origin-x', px(headerRect.right, environmentRect.left));
      environment.style.setProperty('--nav-ray-origin-y', px(headerRect.bottom, environmentRect.top));
      for (let index = 0; index < 5; index++) {
        const navTargetA = index < 2
          ? { x: navRect.left + navRect.width * (index / 2), y: navRect.top }
          : { x: navRect.right, y: navRect.top + navRect.height * ((index - 2) / 3) };
        const navTargetB = index < 2
          ? { x: navRect.left + navRect.width * ((index + 1) / 2), y: navRect.top }
          : { x: navRect.right, y: navRect.top + navRect.height * ((index - 1) / 3) };
        const navPrefix = `--nav-ray-${index + 1}`;
        environment.style.setProperty(`${navPrefix}-a-x`, px(navTargetA.x, environmentRect.left));
        environment.style.setProperty(`${navPrefix}-a-y`, px(navTargetA.y, environmentRect.top));
        environment.style.setProperty(`${navPrefix}-b-x`, px(navTargetB.x, environmentRect.left));
        environment.style.setProperty(`${navPrefix}-b-y`, px(navTargetB.y, environmentRect.top));

        const sectionStart = index < 2 ? index / 2 : (index - 2) / 3;
        const sectionEnd = index < 2 ? (index + 1) / 2 : (index - 1) / 3;
        const sectionTarget = fraction => index < 2
          ? { x: sectionRect.left + sectionRect.width * fraction, y: sectionRect.bottom }
          : { x: sectionRect.left, y: sectionRect.bottom - sectionRect.height * fraction };
        const sectionTargetA = sectionTarget(sectionStart);
        const sectionTargetB = sectionTarget(sectionEnd);
        const sectionPrefix = `--section-ray-${index + 1}`;
        environment.style.setProperty(`${sectionPrefix}-a-x`, px(sectionTargetA.x, environmentRect.left));
        environment.style.setProperty(`${sectionPrefix}-a-y`, px(sectionTargetA.y, environmentRect.top));
        environment.style.setProperty(`${sectionPrefix}-b-x`, px(sectionTargetB.x, environmentRect.left));
        environment.style.setProperty(`${sectionPrefix}-b-y`, px(sectionTargetB.y, environmentRect.top));
      }
    };
    measureMobileProjection();
    const projectionObserver = new ResizeObserver(measureMobileProjection);
    if (environmentRef.current) projectionObserver.observe(environmentRef.current);
    if (topbarRef.current) projectionObserver.observe(topbarRef.current);
    if (navRef.current) projectionObserver.observe(navRef.current);
    if (sectionRefs.current[active]) projectionObserver.observe(sectionRefs.current[active]);
    window.addEventListener('resize', measureMobileProjection);
    return () => { projectionObserver.disconnect(); window.removeEventListener('resize', measureMobileProjection); };
  }, [active]);
  useEffect(() => {
    const measureNavGeometry = () => {
      const panel = navRef.current;
      if (!panel || !panel.offsetWidth || !panel.offsetHeight) return;
      const panelWidth = panel.offsetWidth;
      const panelHeight = panel.offsetHeight;
      const topSlope = 0.03 * panelHeight / panelWidth;
      const bottomSlope = -topSlope;
      const slopeAt = boundary => topSlope + (bottomSlope - topSlope) * boundary / panels.length;
      const nextAngles = panels.map((_, index) => {
        const button = navButtonRefs.current[index];
        if (!button || !button.offsetHeight) return { topLeft: 0, topRight: 20, bottomRight: 80, bottomLeft: 100, marginBottom: 0 };
        const scale = button.offsetWidth / button.offsetHeight * 100;
        const topDelta = slopeAt(index) * scale;
        const bottomDelta = slopeAt(index + 1) * scale;
        const topLeft = Math.max(0, -topDelta);
        const bottomLeft = 100 - Math.max(0, bottomDelta);
        const sharedSlope = slopeAt(index + 1);
        const marginBottom = index < panels.length - 1 ? 8 * (Math.sqrt(1 + sharedSlope * sharedSlope) - 1) : 0;
        // Skew angle (deg) so inner content runs parallel to the button's top edge
        const midSlope = slopeAt(index + 0.5);
        const skewDeg = Number((Math.atan(midSlope) * 180 / Math.PI).toFixed(3));
        return {
          topLeft: Number(topLeft.toFixed(2)),
          topRight: Number((topLeft + topDelta).toFixed(2)),
          bottomRight: Number((bottomLeft + bottomDelta).toFixed(2)),
          bottomLeft: Number(bottomLeft.toFixed(2)),
          marginBottom: Number(marginBottom.toFixed(3)),
          skewDeg,
        };
      });
      setNavAngles(nextAngles);
    };
    measureNavGeometry();
    const observer = new ResizeObserver(measureNavGeometry);
    if (navRef.current) observer.observe(navRef.current);
    navButtonRefs.current.forEach(button => button && observer.observe(button));
    window.addEventListener('resize', measureNavGeometry);
    return () => { observer.disconnect(); window.removeEventListener('resize', measureNavGeometry); };
  }, []);
  useEffect(() => () => { clearTimeout(unlockTimer.current); clearTimeout(materializeTimer.current); clearTimeout(wheelGestureTimer.current); clearTimeout(readingTimer.current); }, []);

  const navigate = useCallback((next) => {
    if (lock.current || next === active || next < 0 || next >= panels.length) return;
    lock.current = true; setTransitioning(true); setMaterializing(false); setReading(false); clearTimeout(materializeTimer.current); setShuttingIndex(active);
    window.setTimeout(() => setShuttingIndex(null), 150);
    window.setTimeout(() => {
      setActive(next);
      if (cardRefs.current[next]) cardRefs.current[next].scrollTop = 0;
      window.setTimeout(() => { setTransitioning(false); setMaterializing(true); }, 180);
    }, 220);
    unlockTimer.current = window.setTimeout(() => {
      lock.current = false;
      if (!wheelGesture.current) wheelNavigated.current = false;
    }, 1450);
    materializeTimer.current = window.setTimeout(() => setMaterializing(false), 1450);
  }, [active]);

  useEffect(() => {
    const HARD_WHEEL_DELTA = 300;
    const HARD_GESTURE_DELTA = 420;
    const GESTURE_IDLE_MS = 500;
    const finishWheelGesture = () => {
      wheelGesture.current = false;
      wheelDirection.current = 0;
      wheelAccumulated.current = 0;
      wheelStartedAtBoundary.current = false;
      if (!lock.current) wheelNavigated.current = false;
    };
    const keepWheelGestureLocked = () => {
      wheelGesture.current = true;
      clearTimeout(wheelGestureTimer.current);
      wheelGestureTimer.current = window.setTimeout(finishWheelGesture, GESTURE_IDLE_MS);
    };
    const onKey = e => {
      if (openProjects.size > 0) return; // overlays capture keys
      const keyDirections = {
        ArrowDown: 1, PageDown: 1,
        ArrowUp: -1, PageUp: -1,
        ArrowRight: 1, ArrowLeft: -1,
      };
      const direction = keyDirections[e.key];
      if (!direction || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      e.preventDefault();
      navigate(active + direction);
    };
    const onWheel = e => {
      if (openProjects.size > 0) return; // overlays capture wheel
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const deltaX = e.deltaX * scale;
      const deltaY = e.deltaY * scale;
      const delta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
      if (!delta) return;
      const direction = Math.sign(delta);
      const startsGesture = !wheelGesture.current;
      const directionChanged = !startsGesture && direction !== wheelDirection.current;
      if (startsGesture) {
        wheelDirection.current = direction;
        wheelAccumulated.current = 0;
        wheelNavigated.current = false;
      } else if (directionChanged) {
        if (wheelNavigated.current) { e.preventDefault(); keepWheelGestureLocked(); return; }
        wheelDirection.current = direction;
        wheelAccumulated.current = 0;
      }
      keepWheelGestureLocked();

      // Suppress momentum and all new wheel input while the section is materializing.
      if (lock.current) {
        wheelNavigated.current = true;
        e.preventDefault();
        return;
      }
      if (wheelNavigated.current) { e.preventDefault(); return; }

      const vertical = Math.abs(deltaY) >= Math.abs(deltaX);
      if (!vertical) return;

      const card = cardRefs.current[active];
      const overflowY = card ? getComputedStyle(card).overflowY : 'hidden';
      const cardCanScroll = card && card.scrollHeight > card.clientHeight && ['auto', 'scroll'].includes(overflowY);
      const atTop = !cardCanScroll || card.scrollTop <= 0;
      const atBottom = !cardCanScroll || card.scrollTop + card.clientHeight >= card.scrollHeight - 2;
      const canScrollFurther = cardCanScroll && (direction < 0 ? !atTop : !atBottom);
      if (startsGesture || directionChanged) wheelStartedAtBoundary.current = direction < 0 ? atTop : atBottom;

      // A gesture that starts in the content must finish before section navigation is allowed.
      if (canScrollFurther) {
        wheelAccumulated.current = 0;
        return;
      }

      // Only hard input that begins at the matching content boundary can change sections.
      e.preventDefault();
      if (!wheelStartedAtBoundary.current) { wheelAccumulated.current = 0; return; }
      wheelAccumulated.current += Math.abs(deltaY);
      if (Math.abs(deltaY) >= HARD_WHEEL_DELTA || wheelAccumulated.current >= HARD_GESTURE_DELTA) {
        wheelNavigated.current = true;
        navigate(active + wheelDirection.current);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      clearTimeout(wheelGestureTimer.current);
    };
  }, [active, navigate, openProjects]);

  const openProject = id => setOpenProjects(s => { const n = new Set(s); n.add(id); return n; });
  const closeProject = id => setOpenProjects(s => { const n = new Set(s); n.delete(id); return n; });
  const handleTouchStart = e => {
    const touch = e.touches[0];
    const target = e.target instanceof Element ? e.target : null;
    const card = target?.closest('.holo-content');
    const overflowY = card ? getComputedStyle(card).overflowY : 'hidden';
    const canScroll = card && card.scrollHeight > card.clientHeight && ['auto', 'scroll'].includes(overflowY);
    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      card,
      section: active,
      atTop: !canScroll || card.scrollTop <= 2,
      atBottom: !canScroll || card.scrollTop + card.clientHeight >= card.scrollHeight - 2,
    };
  };
  const handleTouchEnd = e => {
    const gesture = touchStart.current;
    touchStart.current = null;
    if (!gesture || !gesture.card || gesture.section !== active || lock.current || openProjects.size > 0) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - gesture.x;
    const dy = touch.clientY - gesture.y;
    if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.12) {
      const movingDown = dy < 0;
      const startedAtBoundary = movingDown ? gesture.atBottom : gesture.atTop;
      if (startedAtBoundary) navigate(active + (movingDown ? 1 : -1));
    }
  };

  return <main ref={environmentRef} className={`environment ${transitioning ? 'is-transitioning' : ''} ${materializing ? 'is-lit' : ''} ${reading ? 'is-reading' : ''}`} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
    <div className="aurora-a" aria-hidden="true" /><div className="aurora-b" aria-hidden="true" /><div className="aurora-c" aria-hidden="true" /><div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="atmosphere-bloom" aria-hidden="true" /><div className="env-grid" /><div className="particle particle-a" /><div className="particle particle-b" /><div className="particle particle-c" />{Array.from({ length: 26 }, (_, i) => <i aria-hidden="true" key={i} className="dust-particle" style={{ left: `${(i * 37 + 13) % 100}%`, top: `${(i * 53 + 9) % 96}%`, animationDelay: `${-(i % 11)}s`, animationDuration: `${10 + (i % 8)}s` }} />)}<div className="connector connector-a" /><div className="connector connector-b" /><div className="projector-rays" aria-hidden="true"><i /><i /><i /><i /><i /></div><div className="atmosphere-grain" aria-hidden="true" />
    <header ref={topbarRef} className="topbar"><a className="wordmark" href="#" onClick={e => { e.preventDefault(); navigate(0); }} aria-label="Jhon Rix P. Begontes home"><span className="brand-glyph">j<span>.</span></span><span className="brand-name">JHON RIX P. BEGONTES <i>PERSONAL PORTFOLIO</i></span></a><ThemeToggle theme={theme} onToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} /></header>
    <section className="stage" aria-label="Portfolio displays" aria-roledescription="carousel"><div className="horizon-line" /><div className="display-track" style={{ transform: `translate3d(-${active * ((window.innerWidth <= 620 ? window.innerWidth * .9 : window.innerWidth <= 900 ? window.innerWidth * .88 : Math.min(window.innerWidth * .84, 1020)) + (window.innerWidth <= 620 ? 17 : window.innerWidth <= 900 ? 25 : 36))}px, 0, 0)` }}>
      {contents.map((Content, i) => <article key={panels[i]} ref={el => sectionRefs.current[i] = el} onPointerMove={setPanelTilt} onPointerLeave={resetPanelTilt} className={`hologram ${i === active ? 'is-active' : 'is-inactive'} ${shuttingIndex === i ? 'is-shutting' : ''} ${materializing && i === active ? 'is-materializing' : ''}`} aria-hidden={i !== active} inert={i !== active} aria-label={`${panels[i]} display`}><div className="holo-border" /><div className="holo-corner corner-tl" /><div className="holo-corner corner-tr" /><div className="holo-corner corner-bl" /><div className="holo-corner corner-br" /><div className="holo-header"><div className="holo-title"><span className="holo-led" /> HOLOGRAPHIC INTERFACE <span className="holo-divider">/</span> <span>{String(i + 1).padStart(2, '0')} {panels[i].toUpperCase()}</span></div><div className="holo-status"><Wifi size={12} /><span>CONNECTED</span><span className="holo-status-dot" /></div></div><div className="holo-content" ref={el => cardRefs.current[i] = el} onScroll={() => { setReading(true); clearTimeout(readingTimer.current); readingTimer.current = window.setTimeout(() => setReading(false), 520); }}><div className="panel-inner"><Content onNavigate={navigate} onOpenProject={openProject} /></div></div><div className="holo-footer"><span>JB<span className="footer-mark">.</span> <i>JHON RIX P. BEGONTES</i></span><span className="footer-center"><i /> PROJECTION ACTIVE</span></div><div className="scanline" /></article>)}
    </div></section>
    <div className="side-annotation"><span>DESIGNING WITH INTENTION</span><i /><span>BUILDING FOR PEOPLE</span></div>
    <div className="nav-projector-rays" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    <footer className="bottom-nav" ref={navRef}>
      <div className="nav-count"><span className="count-current">{String(active + 1).padStart(2, '0')}</span><span className="count-slash">/</span><span>06</span></div>
      <div className="nav-indicators" role="tablist" aria-label="Portfolio sections">
        {panels.map((name, i) => <button key={name} ref={el => navButtonRefs.current[i] = el} style={{ clipPath: `polygon(0 ${navAngles[i]?.topLeft ?? 0}%, 100% ${navAngles[i]?.topRight ?? 20}%, 100% ${navAngles[i]?.bottomRight ?? 80}%, 0 ${navAngles[i]?.bottomLeft ?? 100}%)`, marginBottom: navAngles[i]?.marginBottom ?? 0, '--btn-skew': `${navAngles[i]?.skewDeg ?? 0}deg` }} role="tab" aria-selected={active === i} aria-label={`Go to ${name}`} title={name} onClick={() => navigate(i)} className={active === i ? 'selected' : ''}><span className="nav-label">{name}</span><i /></button>)}
      </div>
      <div className="nav-controls"><button onClick={() => navigate(active - 1)} disabled={active === 0} aria-label="Previous section"><ArrowLeft size={15} /></button><button onClick={() => navigate(active + 1)} disabled={active === 5} aria-label="Next section"><ArrowRight size={15} /></button></div>
    </footer>
    {[...openProjects].map(id => <ProjectOverlay key={id} id={id} onClose={() => closeProject(id)} />)}
  </main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);




