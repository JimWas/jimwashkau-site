import type { DroidId } from './DroidProfiles';
import { currentIdlePerformance, isIdleBehavior, type ChaseKind, type DreamKind } from './BB8IdleBehaviors';
import './BB8IdleBehaviorScenes.css';

function lensOf(resident: DroidId) {
  return resident === 'bb9e' ? { x: 464, y: 235 } : { x: 476, y: 235 };
}

function SleepyFace({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} className="bb8-idle-eyelids" aria-hidden="true">
    <circle r="16" fill="#5e6e66"/>
    <path d="M-13 1q13 8 26 0" fill="none" stroke="#24312e" strokeWidth="2.5" strokeLinecap="round"/>
  </g>;
}

function Sunglasses({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} aria-label="Tiny sunglasses">
    <rect x="-30" y="-11" width="24" height="16" rx="5" fill="#243038" stroke="#e7d7b4" strokeWidth="2"/>
    <rect x="6" y="-11" width="24" height="16" rx="5" fill="#243038" stroke="#e7d7b4" strokeWidth="2"/>
    <path d="M-6 -3h12M-30 -3h-12M30 -3h12" stroke="#e7d7b4" strokeWidth="3" fill="none"/>
    <path d="M-24 -7h10M12 -7h10" stroke="#9fd4dc" strokeWidth="2" opacity=".75"/>
  </g>;
}

function Scarf({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y + 32})`} aria-label="A little scarf">
    <g className="bb8-idle-scarf">
      <path d="M-40 0h80v16h-80z" fill="#d9897a"/>
      <path d="M-40 7h80" stroke="#f6d7cb" strokeWidth="2"/>
      <path d="M16 16v30q-10 8-16 0V22" fill="#c56d62"/>
      <path d="M6 16v24" stroke="#f6d7cb" strokeWidth="2"/>
    </g>
  </g>;
}

function SantaHat({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y - 44})`} aria-label="A Santa hat">
    <g className="bb8-idle-santa">
      <path d="M-22 12Q-4 -16 8 -24q10 8 8 14-8 6 6 10z" fill="#c45b55"/>
      <ellipse cy="12" rx="30" ry="8" fill="#f6f1e6"/>
      <circle cx="10" cy="-22" r="7" fill="#f7f4ee"/>
    </g>
  </g>;
}

function PumpkinCap({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y - 52})`} aria-label="A little pumpkin cap">
    <ellipse cy="10" rx="28" ry="16" fill="#e0923e"/>
    <path d="M0 10V-6M-12 8q12-16 24 0M-18 12q18-18 36 0" stroke="#c56e22" strokeWidth="2" fill="none"/>
    <path d="M-2 -6q6-14 12-6" stroke="#6e8f62" strokeWidth="3" fill="none"/>
  </g>;
}

function PartyHat({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y - 40})`} aria-label="A party hat">
    <path d="M0 -24 18 12h-36z" fill="#8fb8a4" stroke="#f4ead4" strokeWidth="2"/>
    <path d="M-12 2h24M-8 -8h16" stroke="#f0d78c" strokeWidth="3"/>
    <circle cy="-24" r="4.5" fill="#e7c36a"/>
    <ellipse cy="12" rx="20" ry="5" fill="#f7f1e4"/>
  </g>;
}

export function IdleHeadProps({ id, resident = 'bb8' }: { id?: string; resident?: DroidId }) {
  if (!isIdleBehavior(id)) return null;
  const show = currentIdlePerformance();
  const lens = lensOf(resident);
  const holiday = show.holiday ?? 'santa';
  const weather = show.weather ?? 'rain';
  return <g className="bb8-idle-head" key={`${id}-${weather}-${holiday}`}>
    {id === 'idle-sleepy' && <SleepyFace x={lens.x} y={lens.y}/>}
    {id === 'idle-weather' && weather === 'sun' && <Sunglasses x={lens.x} y={lens.y}/>}
    {id === 'idle-weather' && weather === 'cold' && <Scarf x={lens.x} y={lens.y}/>}
    {id === 'idle-holiday' && holiday === 'santa' && <SantaHat x={lens.x} y={lens.y}/>}
    {id === 'idle-holiday' && holiday === 'pumpkin' && <PumpkinCap x={lens.x} y={lens.y}/>}
    {id === 'idle-holiday' && holiday === 'party' && <PartyHat x={lens.x} y={lens.y}/>}
  </g>;
}

function Umbrella() {
  return <g aria-label="A little umbrella">
    <g className="bb8-idle-umbrella">
      <path d="M348 268q48-62 108 0" fill="#7ea8b8" stroke="#567f90" strokeWidth="3"/>
      <path d="M356 266q22-28 46-2 24-30 50 2" fill="#9ec3cf"/>
      <path d="M402 268v62" stroke="#c4b496" strokeWidth="4"/>
      <path d="M402 328q14 12 0 18" fill="none" stroke="#c4b496" strokeWidth="4"/>
    </g>
    {[364, 386, 408, 430, 448].map((x, index) => <path key={index} className="bb8-idle-raindrop" d={`M${x} 214l-4 16`} stroke="#d7efeb" strokeWidth="2" style={{ animationDelay: `${index * 0.28}s` }}/>)}
  </g>;
}

function Snowflakes() {
  return <g className="bb8-idle-snow" aria-label="A few snowflakes" fill="#f4f7f4" fontFamily="system-ui" fontSize="16">
    {[[360, 180], [430, 150], [520, 168], [390, 230]].map(([x, y], index) => <text key={index} x={x} y={y} style={{ animationDelay: `${index * 0.6}s` }}>❄</text>)}
  </g>;
}

function SunSparkles() {
  return <g className="bb8-idle-spark" aria-hidden="true" fill="#f0d48a">
    <path d="M560 150l3 8 8 2-8 3-3 8-3-8-8-3 8-2z"/>
    <path d="M400 140l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
  </g>;
}

function DanceNotes() {
  return <g className="bb8-idle-notes" fill="#e9c98e" fontFamily="serif" fontSize="32" aria-hidden="true">
    <text x="350" y="300">♪</text>
    <text x="575" y="250">♫</text>
    <text x="610" y="330">♪</text>
  </g>;
}

function SneezeScene() {
  return <g aria-label="A dust bunny and a mighty sneeze">
    <g className="bb8-idle-dust">
      <ellipse cx="300" cy="248" rx="24" ry="15" fill="#efe6cf"/>
      <circle cx="284" cy="242" r="9" fill="#f7f2e4"/>
      <circle cx="314" cy="240" r="8" fill="#e6dcc6"/>
      <circle cx="300" cy="232" r="7" fill="#f8f4e8"/>
      <circle cx="292" cy="250" r="2.4" fill="#5f7268"/>
      <circle cx="308" cy="250" r="2.4" fill="#5f7268"/>
      <path d="M296 256h8" stroke="#5f7268" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
    <text className="bb8-idle-achoo" x="545" y="168" fill="#f3e2b8" fontFamily="system-ui" fontSize="22" fontWeight="650">achoo!</text>
  </g>;
}

function Butterfly() {
  return <g transform="translate(640 240)">
    <g className="bb8-idle-butterfly" aria-label="A butterfly">
      <ellipse className="bb8-idle-wing-left" cx="-12" cy="-2" rx="14" ry="9" fill="#f0c3d0"/>
      <ellipse className="bb8-idle-wing-right" cx="12" cy="-2" rx="14" ry="9" fill="#f3d2a8"/>
      <ellipse cx="-9" cy="8" rx="9" ry="6" fill="#e7b7c8"/>
      <ellipse cx="9" cy="8" rx="9" ry="6" fill="#efc9a0"/>
      <path d="M0 -8v20" stroke="#6d7a62" strokeWidth="2"/>
      <path d="M0 -8q-8 -10 -2 0M0 -8q8 -10 2 0" stroke="#6d7a62" strokeWidth="1.4" fill="none"/>
    </g>
  </g>;
}

function BouncingBall() {
  return <g transform="translate(640 360)">
    <g className="bb8-idle-ball" aria-label="A bouncing ball">
      <ellipse cy="26" rx="12" ry="3.5" fill="#1c2824" opacity=".12"/>
      <circle r="15" fill="#e7a07a" stroke="#f6e2c8" strokeWidth="2"/>
      <path d="M-6 -5q8 -10 12 1" stroke="#fff6ea" strokeWidth="2" fill="none"/>
    </g>
  </g>;
}

function ChaseScene({ kind }: { kind: ChaseKind }) {
  return kind === 'ball' ? <BouncingBall/> : <Butterfly/>;
}

function JackOLantern() {
  return <g transform="translate(620 392)" aria-label="A jack-o’-lantern"><g className="bb8-idle-lantern">
    <ellipse cy="30" rx="36" ry="10" fill="#1c2824" opacity=".1"/>
    <ellipse cy="4" rx="30" ry="26" fill="#e08938"/>
    <path d="M0 4V-8M-14 2q14-18 28 0M-20 10q20-20 40 0" stroke="#c56d22" fill="none" strokeWidth="2"/>
    <path d="M-2 -20q8-16 10-4" stroke="#6d8f5c" strokeWidth="3" fill="none"/>
    <path d="M-14 -4  -6 4  -14 8M14 -4 6 4 14 8M-8 12q8 8 16 0" fill="#5c3a28"/>
    <ellipse className="bb8-idle-glow" cy="8" rx="16" ry="10" fill="#f2c56a"/>
  </g></g>;
}

function Confetti() {
  return <g className="bb8-idle-confetti" aria-hidden="true">
    {[[348, 250, '#e7b3a4'], [392, 300, '#f0d78c'], [590, 280, '#8fb8a4'], [620, 330, '#d7c4ee'], [360, 330, '#f0d78c']].map(([x, y, fill], index) => <rect key={index} x={x} y={y} width="8" height="12" rx="1" fill={fill as string} transform={`rotate(${index * 18} ${Number(x) + 4} ${Number(y) + 6})`} style={{ animationDelay: `${index * 0.2}s` }}/>)}
  </g>;
}

function TinyPresent() {
  return <g transform="translate(600 400)" aria-label="A tiny present">
    <rect x="-16" y="-10" width="32" height="26" rx="3" fill="#c45b55"/>
    <path d="M0 -10v26M-16 2h32" stroke="#f0d78c" strokeWidth="3"/>
    <path d="M-6 -10q6-12 6 0M6 -10q-6-12-6 0" fill="none" stroke="#f0d78c" strokeWidth="2"/>
  </g>;
}

function DreamPicture({ dream }: { dream: DreamKind }) {
  if (dream === 'rey') return <g aria-label="A doodle of Rey">
    <circle cx="338" cy="158" r="13" fill="#e7c3a4"/>
    <circle cx="324" cy="150" r="5.5" fill="#8d6a45"/>
    <circle cx="352" cy="150" r="5.5" fill="#8d6a45"/>
    <path d="M326 146q12-16 24 0" fill="#8d6a45"/>
    <circle cx="333" cy="158" r="1.5" fill="#3d4f48"/>
    <circle cx="343" cy="158" r="1.5" fill="#3d4f48"/>
    <path d="M334 164q4 3 8 0" fill="none" stroke="#a87262" strokeWidth="1.3"/>
    <path d="M328 172h20l-2 16h-16z" fill="#d9c6a6"/>
  </g>;
  if (dream === 'oil') return <g aria-label="An oil can">
    <path d="M316 168h30l5 16h-40z" fill="#c5ced0" stroke="#7f9498" strokeWidth="2"/>
    <path d="M322 168v-8h14l8-14h14" fill="none" stroke="#7f9498" strokeWidth="3"/>
    <circle cx="358" cy="144" r="3" fill="#7f9498"/>
    <path d="M324 176h18" stroke="#eef5f6" strokeWidth="2"/>
    <ellipse cx="332" cy="190" rx="6" ry="2.5" fill="#d6c48a" opacity=".8"/>
  </g>;
  if (dream === 'heart') return <path aria-label="A little heart" d="M338 184q-24-18-14-28 10-8 14 8 4-16 14-8 10 10-14 28" fill="#e3a08c"/>
  return <g aria-label="Stars" fill="#e4c57a" fontFamily="serif" fontSize="22">
    <text x="312" y="164">★</text><text x="338" y="150">✦</text><text x="356" y="176">★</text>
  </g>;
}

function ThoughtBubble({ dream }: { dream: DreamKind }) {
  return <g className="bb8-idle-bubble" aria-label="A daydream">
    <ellipse cx="340" cy="164" rx="64" ry="46" fill="#f7f1e2" stroke="#e2d3b4" strokeWidth="3"/>
    <circle cx="396" cy="208" r="10" fill="#f7f1e2" stroke="#e2d3b4" strokeWidth="3"/>
    <circle cx="418" cy="230" r="6" fill="#f7f1e2" stroke="#e2d3b4" strokeWidth="2"/>
    <DreamPicture dream={dream}/>
  </g>;
}

function SelfCare() {
  return <g aria-label="Polishing, then a little puddle">
    <g className="bb8-idle-cloth">
      <path d="M424 328q30-14 48 6 12 22-8 30-36 10-48-6-10-16 8-30" fill="#efc0b2" stroke="#c48b7c" strokeWidth="2.5"/>
      <path d="M438 338q20 8 30 0" stroke="#fff8f4" strokeWidth="2" fill="none"/>
    </g>
    <g className="bb8-idle-puddle">
      <ellipse cx="575" cy="452" rx="50" ry="15" fill="#b7cfcb"/>
      <ellipse cx="568" cy="450" rx="34" ry="9" fill="#e4f1ee"/>
      <g className="bb8-idle-reflection" transform="translate(572 446)">
        <circle r="8" fill="#f6f3ea" stroke="#c5cdc8"/>
        <circle cy="-10" r="5" fill="#f8f5ee"/>
        <circle cy="-10" r="1.8" fill="#243033"/>
        <path d="M-7 1h14" stroke="#e09a55" strokeWidth="1.6"/>
      </g>
    </g>
  </g>;
}

function SleepyBits() {
  return <g aria-label="A yawn, tiny z beeps, and a stretch">
    <g className="bb8-idle-yawn">
      <ellipse cx="530" cy="188" rx="12" ry="9" fill="#f7f1e2" stroke="#e4d3b6" strokeWidth="2"/>
      <text x="548" y="192" fill="#ead9b4" fontFamily="system-ui" fontSize="13">ahh</text>
    </g>
    <g className="bb8-idle-zzz" fill="#f8f3e4" stroke="#3d4c46" strokeWidth="0.8" paintOrder="stroke" fontFamily="system-ui" fontWeight="700">
      <text x="536" y="188" fontSize="16">z</text>
      <text x="554" y="164" fontSize="20">z</text>
      <text x="570" y="138" fontSize="24">z</text>
    </g>
    <g className="bb8-idle-stretch" stroke="#e6d3ae" strokeWidth="3" fill="none" strokeLinecap="round">
      <path d="M384 328q-24-6-18 16"/>
      <path d="M572 328q24-6 18 16"/>
    </g>
  </g>;
}

export function IdleBehaviorProps({ id }: { id: string }) {
  if (!isIdleBehavior(id)) return null;
  const show = currentIdlePerformance();
  const weather = show.weather ?? 'rain';
  const holiday = show.holiday ?? 'santa';
  return <g className="bb8-idle-props" key={`${id}-${show.chase}-${show.trip}-${show.dream}-${weather}-${holiday}`}>
    {id === 'idle-sleepy' && <SleepyBits/>}
    {id === 'idle-weather' && weather === 'rain' && <Umbrella/>}
    {id === 'idle-weather' && weather === 'cold' && <Snowflakes/>}
    {id === 'idle-weather' && weather === 'sun' && <SunSparkles/>}
    {id === 'idle-dance' && <DanceNotes/>}
    {id === 'idle-sneeze' && <SneezeScene/>}
    {id === 'idle-chase' && <ChaseScene kind={show.chase}/>}
    {id === 'idle-holiday' && holiday === 'pumpkin' && <JackOLantern/>}
    {id === 'idle-holiday' && holiday === 'party' && <Confetti/>}
    {id === 'idle-holiday' && holiday === 'santa' && <TinyPresent/>}
    {id === 'idle-daydream' && <ThoughtBubble dream={show.dream}/>}
    {id === 'idle-self-care' && <SelfCare/>}
  </g>;
}
