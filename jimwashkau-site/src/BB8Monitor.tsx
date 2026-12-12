import { chooseCustomSound, generateStudioSound, readSavedSounds, type StudioNote } from './DroidSoundStudio';
import { pickDroidSound, makeDroidSound, chatterGap, activitySound, type DroidSoundKind } from './DroidSoundLibrary';
import CheerMode from './BB8CheerMode';
import { SolarWindowBody } from './BB8SolarWindow';
import { solarWindowBodies, type SolarWindowId } from './BB8SolarSystem';
import { SurpriseScene } from './BB8Surprises';
import WorldPanel, { MemoryShelf } from './BB8WorldPanel';
import { BuddyRitualScene } from './BB8WorldActivities';
import { useNurseryWorld } from './useNurseryWorld';
import type { NurseryWorld } from './BB8NurseryWorld';
import { BuddyGreetingSignal } from './BB8CompanionMoments';
import { useDroidPlaydates } from './BB8Playdates';
import { handshakeFor, greetingFor, ritualFor, otherDroid, playdateActivities, surpriseUnavailableReason, type HandshakePartner } from './BB8PlaydateRules';
import { DroidPlaydateScene, DroidPlaydateControls, HandshakeSignal } from './BB8PlaydateScene';
import { DroidAvatar } from './DroidAvatar';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, BatteryCharging, BatteryFull, Camera, Check, ChevronDown, Heart, Maximize2, Minimize2, Moon, Music2, Pencil, Radio, Sparkles, Sun, Tv, Volume2, VolumeX } from 'lucide-react';
import './BB8Monitor.css';
import BB8Terminal from './BB8Terminal';
const DroidConversationModal = lazy(() => import('./DroidConversationModal'));
function TalkButton({ resident }: { resident: DroidId }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className="bb8-sound-workshop-link" onClick={() => setOpen(true)}>🎙 Talk with {resident === 'bb9e' ? 'BB-9E' : 'BB-8'}</button>
    {open && <Suspense fallback={null}><DroidConversationModal resident={resident} onClose={() => setOpen(false)} /></Suspense>}
  </>;
}
import { useWallPhotos } from './BB8WallPhotos';
import CustomAlbum from './BB8CustomAlbum';
import BuddyVisits, { NurseryBuddies } from './BB8Buddies';
import { useBuddyVisits } from './BB8BuddyVisits';
import { statusMoments } from './BB8StatusMoments';
import { ActivityProps } from './BB8Activities';
import { littleActivities, pickLittleActivity, type LittleActivity } from './BB8LittleActivities';
import { describeIdleMoment, holidayForDate, idleDuration, idleInitialDelay, idleSceneClass, idleSoundCues, idleTiming, isIdleBehavior, loadIdleWeather, nextIdleGap, pickIdleBehavior, previewIdleRequest, previewPerformanceOverrides, rollIdlePerformance, type WeatherSnapshot } from './BB8IdleBehaviors';
import { WindowIdleScenery } from './BB8IdleBehaviorScenes';
import { RoomEditorBar, RoomEditorOverlay, RoomItem } from './BB8RoomEditor';
import { useRoomEditor } from './useRoomEditor';
import { committedRoomLayout, cribNeedsFollowMode, followCribOrigin, isRoomEditMode, placementFor, plushItemId, roomItemCatalog, roomItemTransform, roomPaint, surpriseStaysWithCrib, type RoomItemId, type RoomLayout } from './bb8RoomLayout';
import './BB8RoomEditor.css';

import { advanceBattery, readBattery, saveBattery } from './BB8Battery';
import StuffedAnimals, { PlushAnimal, readPlushShelf, refreshPlushShelf, type PlushFriend } from './BB8StuffedAnimals';

import { BB9EDefs } from './BB9EModel';
import { droidProfiles, readResident, type DroidId } from './DroidProfiles';

const SoundWorkshop = lazy(() => import('./DroidSoundWorkshop'));

type Activity = 'sleeping' | 'idle' | 'busy' | 'up';
type Mood = Activity | 'dreaming' | 'wiggling' | 'hello';
const activityChoices: { value: Activity; label: string }[] = [{ value: 'sleeping', label: 'Asleep' }, { value: 'idle', label: 'Idle' }, { value: 'busy', label: 'Busy' }, { value: 'up', label: 'Up' }];
const activityDurations: Record<Activity, [number, number]> = { sleeping: [90, 180], idle: [40, 90], busy: [45, 90], up: [45, 90] };
const sleepyMoments = ['dream-projecting', 'tiny-dreams', 'waking', 'playdate-nap'];
const eventMoments = ['goodbye', 'welcome', 'surprise-welcome-home'];
type CareEvent = { time: number; text: string };
const helloPhrases = [
  'I missed your face!',
  'You’re my favorite person in the galaxy.',
  'Can we go on a tiny adventure?',
  'One more cuddle before recharge?',
  'I saved you a spot under my blanket.',
  'Did you bring any spare hugs?',
  'My happy circuits are all lit up!',
  'I dreamed we were counting stars together.',
  'Just five more minutes of playtime?',
  'You make my little world go round.',
  'I’m small, but my hugs are galaxy-sized!',
  'All systems say: I love you!',
];
const helloBeeps = ['Beep-boop!', 'Bwee-deep!', 'Boop-bip-bip!', 'Brrip-weep!', 'Bee-bee-boop!'];
const moodText: Record<Mood, { title: string; detail: string; log: string }> = {
  sleeping: { title: 'Sound asleep', detail: 'Recharging for his next little adventure.', log: 'Settled into a cozy recharge nap.' },
  dreaming: { title: 'Dreaming of adventures', detail: 'A few happy beeps from a galaxy far, far away.', log: 'A little dream beep. Still cozy.' },
  wiggling: { title: 'A little wiggle', detail: 'Just finding the comfiest spot in the galaxy.', log: 'Rolled a little, then got comfortable.' },
  idle: { title: 'Quietly daydreaming', detail: 'Just watching the stars and taking it all in.', log: 'A peaceful little pause. Watching the nursery.' },
  busy: { title: 'Busy little droid', detail: 'Investigating his blanket. Very important droid business.', log: 'A little roll, a curious look. Busy exploring his bed.' },
  up: { title: 'Up and ready', detail: 'Wide awake, sitting tall, and ready for a little love.', log: 'BB-8 is up! Ready to greet the galaxy.' },
  hello: { title: 'Hello, little one!', detail: 'That happy beep was just for you.', log: 'You said hello. BB-8 beeped back!' },
};
const clock = (date: number) => new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

type PageTheme = 'system' | 'light' | 'dark';
function readPageTheme(): PageTheme {
  try { const saved = localStorage.getItem('bb8-page-theme'); return saved === 'dark' || saved === 'light' ? saved : 'system'; }
  catch { return 'system'; }
}

function readMilestones(storageKey = 'bb8-milestones'): CareEvent[] {
  try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved.filter((entry): entry is CareEvent => typeof entry?.time === 'number' && Number.isFinite(entry.time) && typeof entry?.text === 'string').slice(0, 6) : [];
  } catch { return []; }
}
function readLog(storageKey = 'bb8-care-log'): CareEvent[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved.filter((entry): entry is CareEvent => typeof entry?.time === 'number' && Number.isFinite(entry.time) && typeof entry?.text === 'string').slice(0, 12) : [];
  } catch { return []; }
}

export function Nursery({ windowBody = 'moon', mood, activity, night, sceneRef, friends, wallPhoto, cribPhoto, pastime, visiting, leaving = [], resident = 'bb8', playmate = false, handshakePartner, world = {nickname:'',projectStage:0,keepsakes:[]}, layout = committedRoomLayout, editing = false, selectedId = null, snap = false, onItemPointerDown, onResizePointerDown, registerItem, panel = false, panelZoom = 1 }: { windowBody?: SolarWindowId; world?: NurseryWorld; playmate?: boolean; handshakePartner?: HandshakePartner | null; resident?: DroidId; leaving?: string[]; visiting: string[]; pastime: LittleActivity | null; mood: Mood; activity: Activity; night: boolean; sceneRef: React.RefObject<SVGSVGElement | null>; friends: PlushFriend[]; wallPhoto?: string; cribPhoto?: string; layout?: RoomLayout; editing?: boolean; selectedId?: RoomItemId | null; snap?: boolean; onItemPointerDown?: (id: RoomItemId, event: React.PointerEvent<SVGGElement>) => void; onResizePointerDown?: (id: RoomItemId, event: React.PointerEvent<SVGRectElement>) => void; registerItem?: (id: RoomItemId, node: SVGGElement | null) => void; panel?: boolean; panelZoom?: number }) {
  const droidName = droidProfiles[resident].name;
  const learning = playmate || (pastime !== null && 'lesson' in pastime);
  // The camera visit belongs in front of the entire nursery, including the quilt and crib.
  const droid = playmate ? <DroidPlaydateScene resident={resident} moment={pastime?.id} world={world} visiting={visiting}/> : (
      <g transform={activity === 'sleeping' ? 'translate(0 27) rotate(-35 478 340)' : activity === 'idle' ? 'translate(0 9)' : undefined}>
      <g className={`bb8-droid bb8-${mood} bb8-routine-${activity} ${pastime ? `bb8-doing-${pastime.id}` : ''} ${visiting.length ? 'bb8-welcome-buddies' : ''}`}>
        <DroidAvatar resident={resident} activity={activity} pastime={pastime} mood={mood}/>
        {pastime && <ActivityProps activity={pastime} resident={resident} world={world}/>}
        {pastime?.id === 'secret-handshake' && handshakePartner && <HandshakeSignal resident={resident} partner={handshakePartner}/>}
        {pastime?.id === 'buddy-greeting' && handshakePartner && <BuddyGreetingSignal resident={resident} partner={handshakePartner}/>}
      </g>
      </g>
  );
  const room = layout;
  const placed = { layout: room, editing, onPointerDown: onItemPointerDown, register: registerItem };
  const followCrib = roomItemTransform(placementFor(room, 'crib'), roomItemCatalog.crib.anchor);
  const plushParts = [0, 1, 2].flatMap(index => {
    const id = plushItemId(index);
    const friend = friends[index];
    if (!id || (!friend && !editing)) return [];
    return [{
      z: placementFor(room, id).z,
      key: id,
      node: <RoomItem id={id} {...placed}>{friend && <g transform={`translate(${[765, 245, 670][index]} ${[414, 414, 430][index]}) rotate(${[8, -8, 5][index]})`}><PlushAnimal friend={friend}/>{(pastime?.id === 'tucking' || pastime?.id === 'comfort') && <g className="bb8-toy-quilt"><path d="M-33-14q33-12 66 0v35q-33 7-66 0z" fill="#a0bca9" stroke="#d5dfc7" strokeWidth="2"/><path d="M-24 0h48m-36-5v10m24-10v10" stroke="#dce6d0" strokeWidth="2"/></g>}</g>}</RoomItem>,
    }];
  });
  useEffect(() => {
    const svg = sceneRef.current;
    if (!svg) return;
    const crib = placementFor(room, 'crib');
    const shifted = cribNeedsFollowMode(room);
    const nodes = svg.querySelectorAll('.bb8-droid, .bb8-droid *, .bb8-playmate, .bb8-playmate *');
    nodes.forEach(node => {
      if (!(node instanceof SVGElement)) return;
      node.style.transformOrigin = '';
      if (!shifted) return;
      const match = /^(-?[\d.]+)px (-?[\d.]+)px/.exec(getComputedStyle(node).transformOrigin);
      if (!match) return;
      const next = followCribOrigin(Number(match[1]), Number(match[2]), crib);
      node.style.transformOrigin = `${next.x}px ${next.y}px`;
    });
  }, [room, sceneRef, pastime, activity, mood, playmate, visiting.length, friends.length]);
  const cribParts = [
    { z: 51, key: 'mattress', node: <>
      <path d="M136 386q343-72 688 0l-35 183H169z" fill="#a4967e"/>
      <ellipse cx="480" cy="393" rx="349" ry="107" fill="#d1c7ae"/>
      <ellipse cx="480" cy="394" rx="319" ry="87" fill="url(#bb8-bed)"/>
      <ellipse cx="480" cy="394" rx="319" ry="87" fill="url(#bb8-fabric)"/>
      <ellipse cx="468" cy="413" rx="133" ry="26" fill="#79827c" opacity=".28"/>
      {pastime?.id !== 'camera' && !learning && droid}
    </> },
    ...plushParts,
    { z: 55, key: 'learning', node: learning ? droid : null },
    { z: 56, key: 'quilt', node: <>
      <path d="M177 448q120-44 216-3t236 0q89-36 152 3l-15 70q-297 35-573 0z" fill="#7c9891"/>
      <path d="M195 467q109-30 214 1t207-1q92-29 150-4" stroke="#a7bbb0" strokeWidth="3" fill="none"/>
      <path d="M152 455q321 106 656 0l-7 29q-320 107-642 0z" fill="#c2b59a"/>
      <path d="M182 488v72m74-51v60m75-47v52m75-46v51m75-48v50m75-54v52m75-60v57m75-72v65m71-89v75" stroke="#b6a88d" strokeWidth="9" strokeLinecap="round"/>
      <path d="M157 564q322 76 642 0" stroke="#d2c3a7" strokeWidth="15" fill="none" strokeLinecap="round"/>
    </> },
    ...(cribPhoto ? [{
      z: placementFor(room, 'crib-portrait').z,
      key: 'crib-portrait',
      node: <RoomItem id="crib-portrait" {...placed}><g aria-label={`${droidName}'s crib portrait`}>
        <path d="M472 534v19m16-19v19" stroke="#d8a574" strokeWidth="5" strokeLinecap="round"/>
        <rect x="422" y="546" width="116" height="78" rx="5" fill="#c9bda2" stroke="#a99d87" strokeWidth="5"/>
        <image href={cribPhoto} x="430" y="554" width="100" height="62" preserveAspectRatio="xMidYMid meet"/>
      </g></RoomItem>,
    }] : []),
  ].filter(part => part.node != null);
  const layers = [
    { z: 0, key: 'shell', node: <>
      <rect width="960" height="650" fill="url(#bb8-wall)"/>
      <path d="M0 451h960M73 0v451M887 0v451" stroke="#c1bba5" strokeOpacity=".14" strokeWidth="3"/>
      <path d="M0 454h960v196H0z" fill="#50574f"/>
      <path d="M0 525h960M0 598h960M200 454l-90 196m650-196 90 196" stroke="#b0b4a6" strokeOpacity=".1"/>
    </> },
    { z: placementFor(room, 'porthole').z, key: 'porthole', node: <RoomItem id="porthole" {...placed}>
      <rect x="592" y="58" width="270" height="238" rx="108" fill="#242e32" stroke="#91958b" strokeWidth="14"/>
      <rect x="607" y="73" width="240" height="208" rx="98" fill="url(#bb8-sky)"/>
      {[ [641,131], [687,97], [783,116], [822,167], [679,216], [771,245], [712,165], [808,215], [658,179] ].map(([x,y],i) => <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1} fill="#e6e9d6" opacity=".7"/>)}
      <SolarWindowBody key={windowBody} body={windowBody}/>
      {(pastime?.id === 'ambient-cozy' || pastime?.id === 'rain' || pastime?.id === 'playdate-quiet' || pastime?.id === 'with-you-rain') && <g clipPath="url(#bb8-rain-window)" aria-label="Gentle pretend rain on the porthole"><rect x="607" y="73" width="240" height="208" fill="#8badb4" opacity=".15"/>{Array.from({length:16},(_,i)=><path key={i} className="bb8-window-droplet" d={`M${620+(i*37)%215} ${80+(i*29)%160}l-4 17`} stroke="#c4e0de" strokeWidth={i%3===0?3:2} opacity=".65" style={{animationDelay:`-${i*.7}s`,animationDuration:`${2+i%4}s`}}/>)}</g>}
      <WindowIdleScenery id={pastime?.id}/>
      {pastime && <SurpriseScene windowBody={windowBody} id={pastime.id} shared={playmate} nickname={world.nickname} visiting={visiting} layer="window"/>}
    </RoomItem> },
    { z: placementFor(room, 'picture').z, key: 'picture', node: <RoomItem id="picture" {...placed}>
      <g transform="rotate(-5 177 157)">
        <path d="M90 100h173v114H90z" fill="#c9bda2" stroke="#a99d87" strokeWidth="8"/>
        {wallPhoto ? <image href={wallPhoto} x="97" y="107" width="159" height="100" preserveAspectRatio="xMidYMid meet"/> : <><path d="m130 183 32-46 23 28 25-33 30 51z" fill="#807e6c"/><circle cx="135" cy="128" r="12" fill="#e7a16b"/></>}
      </g>
    </RoomItem> },
    { z: placementFor(room, 'shelf').z, key: 'shelf', node: <RoomItem id="shelf" {...placed}><MemoryShelf world={world}/></RoomItem> },
    { z: roomPaint.surpriseBack, key: 'surprise-back', node: pastime ? <SurpriseScene windowBody={windowBody} id={pastime.id} shared={playmate} nickname={world.nickname} visiting={visiting} layer="back"/> : null },
    { z: roomPaint.ambientGlow, key: 'ambient-glow', node: <ellipse cx="443" cy="281" rx="420" ry="295" fill="url(#bb8-glow)" pointerEvents="none"/> },
    { z: placementFor(room, 'mobile').z, key: 'mobile', node: <RoomItem id="mobile" {...placed}>
      <g className="bb8-mobile"><path d="M429 0v58m-91 34q91-69 182 0M340 90v68m88-100v79m90-47v88" stroke="#c6bba4" strokeWidth="2" fill="none"/>
        <circle cx="340" cy="174" r="17" fill="#c19064"/><ellipse cx="340" cy="174" rx="29" ry="8" stroke="#e8d2ac" strokeWidth="3" fill="none" transform="rotate(-18 340 174)"/>
        <path d="m428 135 5 12 13 1-10 9 3 13-11-7-12 7 3-13-10-9 14-1z" fill="#e0c78d"/>
        <path d="M510 178a20 20 0 1 0 22 29 19 19 0 0 1-22-29" fill="#ccd3c0"/>
      </g>
    </RoomItem> },
    { z: placementFor(room, 'crib').z, key: 'crib', node: <RoomItem id="crib" {...placed}>
      <g filter="url(#bb8-shadow)">
        {[...cribParts].sort((a, b) => a.z - b.z).map(part => <g key={part.key}>{part.node}</g>)}
      </g>
      <g className={`bb8-zzz ${activity !== 'sleeping' ? 'is-awake' : ''}`} fill="#ece5ce" fontFamily="system-ui" fontWeight="600"><text x="567" y="228" fontSize="18">z</text><text x="588" y="199" fontSize="25">z</text><text x="615" y="163" fontSize="33">z</text></g>
    </RoomItem> },
    { z: placementFor(room, 'lamp').z, key: 'lamp', node: <RoomItem id="lamp" {...placed}>
      <path d="M80 295v80m-28 0h56M52 295q28-58 56 0z" fill="#e4c391" stroke="#c6ad83" strokeWidth="3"/>
      <circle cx="80" cy="298" r="65" fill="url(#bb8-glow)"/>
    </RoomItem> },
    { z: roomPaint.company, key: 'company', node: <>
      {pastime?.id === 'buddy-ritual' && handshakePartner && visiting.includes(handshakePartner) && <BuddyRitualScene partner={handshakePartner} layer="back"/>}
      <NurseryBuddies moment={pastime?.id} visiting={visiting} droidName={droidName} sleeping={activity === 'sleeping'}/>
      {leaving.length > 0 && <g className="bb8-buddies-departing"><NurseryBuddies visiting={leaving} droidName={droidName} sleeping={false}/></g>}
      {pastime?.id === 'sharing' && <g aria-label="Sharing with his Mars buddies">
        {visiting.includes('oppy') && <g className="bb8-shared-cup"><rect x="790" y="524" width="32" height="40" rx="8" fill="#91b9a7" stroke="#d3dcc0" strokeWidth="3"/><path d="M788 530q-14-4-12 12t14 7m34-19q14-4 12 12t-14 7M803 524v-9h8v9" fill="none" stroke="#d3dcc0" strokeWidth="4"/></g>}
        {visiting.includes('percy') && <path className="bb8-percy-quilt" d="M70 548q70-20 137 0v44q-67-15-137 0z" fill="#9fb9a8" stroke="#d5dfc5" strokeWidth="3"/>}
        {visiting.includes('ginny') && <text x="765" y="293" fill="#e4bb9b" fontSize="30" className="bb8-play-float">♡</text>}
      </g>}
      {pastime?.id === 'buddy-ritual' && handshakePartner && visiting.includes(handshakePartner) && <BuddyRitualScene partner={handshakePartner}/>}
    </> },
    { z: roomPaint.camera, key: 'camera', node: pastime?.id === 'camera' ? <g transform={followCrib}>{droid}</g> : null },
    { z: roomPaint.surpriseFront, key: 'surprise-front', node: pastime ? (surpriseStaysWithCrib(pastime.id) ? <g transform={followCrib}><SurpriseScene windowBody={windowBody} id={pastime.id} shared={playmate} nickname={world.nickname} visiting={visiting} layer="front"/></g> : <SurpriseScene windowBody={windowBody} id={pastime.id} shared={playmate} nickname={world.nickname} visiting={visiting} layer="front"/>) : null },
    { z: 200, key: 'shades', node: <>
      {(pastime?.id === 'bedtime-ritual' || activity === 'sleeping') && <rect width="960" height="650" fill="#101c29" className={pastime?.id === 'bedtime-ritual' ? 'bb8-bedtime-shade' : 'bb8-sleep-shade'} pointerEvents="none"/>}
      <rect width="960" height="650" fill="#162e29" opacity={night ? '.28' : '0'} pointerEvents="none"/>
    </> },
  ].filter(layer => layer.node != null);
  return <svg ref={sceneRef} className={`bb8-scene ${night ? 'is-night' : ''} ${editing ? 'is-editing' : ''} ${idleSceneClass(pastime?.id)} ${pastime?.id === 'playdate-talent' ? 'bb8-talent-show' : ''} ${pastime ? `bb8-moment-${pastime.id}` : ''} ${pastime?.id === 'secret-handshake' && handshakePartner ? `bb8-handshake-${handshakePartner}` : pastime?.id === 'buddy-greeting' && handshakePartner ? `bb8-greeting-${handshakePartner}` : ''}`} viewBox={panel ? streamViewBox(panelZoom) : '0 0 960 650'} preserveAspectRatio={panel ? 'xMidYMid meet' : undefined} role={editing ? 'group' : 'img'} aria-label={`${playmate ? 'BB-8 and BB-9E playing together; ' : ''}${droidName} ${mood === 'hello' ? 'waving hello' : pastime ? pastime.label.toLowerCase() : mood} in a softly lit spaceship nursery with ${friends.map(friend => `a stuffed ${friend.species}`).join(', ') || 'his cozy blanket'}${visiting.length ? `, visited by ${visiting.join(', ')}` : ''}`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      {(resident === 'bb9e' || playmate) && <BB9EDefs/>}
      <linearGradient id="bb8-wall" x2="0" y2="1"><stop stopColor="#363f43"/><stop offset="1" stopColor="#72706a"/></linearGradient>
      <linearGradient id="bb8-bed" x2="0" y2="1"><stop stopColor="#ebe5d5"/><stop offset="1" stopColor="#b8b5a9"/></linearGradient>
      <radialGradient id="bb8-ball" cx=".34" cy=".24" r=".75"><stop stopColor="#fffcf0"/><stop offset=".65" stopColor="#e1e1d6"/><stop offset="1" stopColor="#969f9c"/></radialGradient>
      <radialGradient id="bb8-glow"><stop stopColor="#ffd5a0" stopOpacity=".24"/><stop offset="1" stopColor="#ffd5a0" stopOpacity="0"/></radialGradient>
      <linearGradient id="bb8-sky" x2="0" y2="1"><stop stopColor="#111f2c"/><stop offset="1" stopColor="#394650"/></linearGradient>
      <pattern id="bb8-fabric" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M19 14v10m-5-5h10" stroke="#697e7b" strokeOpacity=".17" strokeWidth="1.5"/></pattern>
      <filter id="bb8-shadow"><feDropShadow dx="0" dy="14" stdDeviation="12" floodOpacity=".2"/></filter>
      <clipPath id="bb8-rain-window"><rect x="607" y="73" width="240" height="208" rx="98"/></clipPath>
    </defs>
    {[...layers].sort((a, b) => a.z - b.z).map(layer => <g key={layer.key}>{layer.node}</g>)}
    {editing && <RoomEditorOverlay layout={room} selectedId={selectedId} snap={snap} onResizePointerDown={onResizePointerDown ?? (() => undefined)}/>}
  </svg>;
}


function streamViewBox(zoom: number) {
  const close = Math.min(1, Math.max(0, zoom));
  const frame = { x: 360 * close, y: 120 * close, w: 960 + (240 - 960) * close, h: 650 + (360 - 650) * close };
  return `${frame.x} ${frame.y} ${frame.w} ${frame.h}`;
}

function readStreamZoom(search: string) {
  const fromUrl = Number(new URLSearchParams(search).get('zoom'));
  if (Number.isFinite(fromUrl)) return Math.min(100, Math.max(0, fromUrl));
  try {
    const saved = Number(localStorage.getItem('bb8-stream-zoom'));
    if (Number.isFinite(saved)) return Math.min(100, Math.max(0, saved));
  } catch { /* The slider still works for this visit. */ }
  return 100;
}

function isStreamPanel(search: string, pathname: string) {
  const path = pathname.replace(/\/+$/, '');
  if (path === '/bbb') return true;
  return new URLSearchParams(search).get('panel') === '1';
}

export default function BB8Monitor() {
  const [resident, setResident] = useState<DroidId>(() => readResident(window.location.search, window.location.pathname));
  const [theatre, setTheatre] = useState(false);
  const [panel, setPanel] = useState(() => isStreamPanel(window.location.search, window.location.pathname));
  const streamScroll = useRef(0);
  useEffect(() => {
    const sync = () => setPanel(isStreamPanel(window.location.search, window.location.pathname));
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  function setStreamPanel(enabled: boolean) {
    const url = new URL(window.location.href);
    if (enabled) {
      streamScroll.current = window.scrollY;
      url.searchParams.set('panel', '1');
    } else {
      url.searchParams.delete('panel');
      if (url.pathname.replace(/\/+$/, '') === '/bbb') url.pathname = resident === 'bb9e' ? '/bb9' : '/bb8';
    }
    window.history.pushState(null, '', url);
    setPanel(enabled);
    if (!enabled) requestAnimationFrame(() => window.scrollTo(0, streamScroll.current));
  }
  function selectResident(next: DroidId) {
    setResident(next);
    if (next !== 'bb8') return;
    const url = new URL(window.location.href);
    url.pathname = '/bb8';
    url.searchParams.delete('droid');
    url.searchParams.delete('preview');
    window.history.replaceState(null, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  if (new URLSearchParams(window.location.search).has('sound-workshop')) return <Suspense fallback={<p>Opening your little sound workshop…</p>}><SoundWorkshop resident={resident}/></Suspense>;
  // Remounting closes the previous nursery's audio and timers before opening the other.
  return <DroidMonitor key={resident} resident={resident} onResidentChange={selectResident} theatre={theatre} onTheatreChange={setTheatre} panel={panel} onStreamPanel={setStreamPanel}/>;
}

function DroidMonitor({ resident, onResidentChange, theatre, onTheatreChange: setTheatre, panel, onStreamPanel }: { resident: DroidId; onResidentChange: (id: DroidId) => void; theatre: boolean; onTheatreChange: (enabled: boolean) => void; panel: boolean; onStreamPanel: (enabled: boolean) => void }) {
  const profile = droidProfiles[resident];
  const droidName = profile.name;
  const nurseryPortraits = profile.portraits;
  const {world, worldRef, complete: completeWorld, saveNickname} = useNurseryWorld();
  const [roomEditing, setRoomEditing] = useState(() => isRoomEditMode(window.location.search));
  const [controlsOpen, setControlsOpen] = useState(() => window.matchMedia('(min-width: 641px)').matches);
  const roomEditor = useRoomEditor(roomEditing);
  function toggleRoomEditor() {
    const next = !roomEditing;
    if (next) roomEditor.prepareDraft();
    setRoomEditing(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set('edit', '1');
    else url.searchParams.delete('edit');
    window.history.replaceState(null, '', url);
  }
  const [streamZoom, setStreamZoom] = useState(() => readStreamZoom(window.location.search));
  function changeStreamZoom(value: number) {
    const next = Math.min(100, Math.max(0, value));
    setStreamZoom(next);
    try { localStorage.setItem('bb8-stream-zoom', String(next)); } catch { /* The picture still zooms for this visit. */ }
    const url = new URL(window.location.href);
    url.searchParams.set('zoom', String(next));
    window.history.replaceState(null, '', url);
  }
  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onStreamPanel(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panel, onStreamPanel]);
  const projectStepThisVisit = useRef(false);

  const [now, setNow] = useState(Date.now);
  const [portraitIndex, setPortraitIndex] = useState(0);
  const lastWindowLogged = useRef<SolarWindowId | null>(null);
  const [windowChoice, setWindowChoice] = useState<SolarWindowId | 'auto'>('auto');
  const [windowIndex, setWindowIndex] = useState(() => Math.floor(Math.random() * solarWindowBodies.length));
  const windowBody = windowChoice === 'auto' ? solarWindowBodies[windowIndex].id : windowChoice;
  const windowBodyRef = useRef(windowBody);
  useEffect(() => { windowBodyRef.current = windowBody; }, [windowBody]);
  useEffect(() => {
    if (windowChoice !== 'auto') return;
    const timer = window.setInterval(() => setWindowIndex(index => (index + 1) % solarWindowBodies.length), 90000);
    return () => clearInterval(timer);
  }, [windowChoice]);
  const customAlbum = useWallPhotos({storageKey: `${resident}-private-wall-photos`, droidName});
  useEffect(() => {
    const timer = window.setInterval(() => setPortraitIndex(previous => (previous + 1 + Math.floor(Math.random() * (nurseryPortraits.length - 1))) % nurseryPortraits.length), 60000);
    return () => clearInterval(timer);
  }, []);
  const [pageTheme, setPageTheme] = useState<PageTheme>(readPageTheme);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const darkPage = pageTheme === 'dark' || (pageTheme === 'system' && systemDark);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemDark(preference.matches);
    update(); preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  function togglePageTheme() {
    const next = darkPage ? 'light' : 'dark';
    setPageTheme(next);
    try { localStorage.setItem('bb8-page-theme', next); } catch { /* The theme still works for this visit. */ }
  }
  const [night, setNight] = useState(false);
  const [plushShelf, setPlushShelf] = useState(() => readPlushShelf(`${resident}-plush-shelf`));
  const [sound, setSound] = useState(false);
  const [lullaby, setLullaby] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const audioStartedRef = useRef(false);
  const [volume, setVolume] = useState(100);
  const [battery, setBattery] = useState(() => readBattery(`${resident}-battery`));
  const batteryRef = useRef(battery);
  const [activity, setActivity] = useState<Activity>(battery.activity);
  const activityRef = useRef<Activity>(battery.activity);
  const [routineReset, setRoutineReset] = useState(0);
  const [pastime, setPastime] = useState<LittleActivity | null>(null);
  const pastimeRef = useRef<LittleActivity | null>(null);
  pastimeRef.current = pastime;
  const lastPastime = useRef<LittleActivity | null>(null);
  const manualPastime = useRef(false);
  const wasFullyCharged = useRef(battery.level >= 100);
  const buddiesPresent = useRef(false);
  const marsVisitors = useRef<HandshakePartner[]>([]);
  const droidPresentRef = useRef(false);
  const weatherRef = useRef<WeatherSnapshot | null>(null);
  const nextIdleAt = useRef(Date.now() + idleInitialDelay());
  const lastIdleMomentAt = useRef(Date.now());
  const idlePreviewId = useRef(previewIdleRequest(new URLSearchParams(window.location.search)));
  const lastIdleId = useRef<string | null>(null);
  const [handshakePartner, setHandshakePartner] = useState<HandshakePartner | null>(null);
  const [babyMood, setBabyMood] = useState<Mood | null>(null);
  const [helloUntil, setHelloUntil] = useState(0);
  const [helloPhrase, setHelloPhrase] = useState('That happy beep was just for you.');
  const lastHello = useRef(-1);
  const lastVoice = useRef<DroidSoundKind | null>(null);
  const lastCustomVoice = useRef<string | null>(null);
  const [log, setLog] = useState<CareEvent[]>(() => readLog(`${resident}-care-log`));
  const playdate = useDroidPlaydates(activity === 'sleeping', resident, text => setLog(entries => [{time: Date.now(), text}, ...entries].slice(0,12)), pastime?.id === 'playdate-nap', false);
  useEffect(() => { droidPresentRef.current = playdate.present; }, [playdate.present]);
  const [milestones, setMilestones] = useState<CareEvent[]>(() => readMilestones(`${resident}-milestones`));
  const milestonesRef = useRef(milestones);
  const [leaving, setLeaving] = useState<string[]>([]);
  const previousVisitors = useRef<string[]>([]);
  const [message, setMessage] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const sceneRef = useRef<SVGSVGElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const musicVoices = useRef(new Set<{ oscillator: OscillatorNode; gain: GainNode }>());
  const babyVoices = useRef(new Set<{ oscillator: OscillatorNode; gain: GainNode }>());
  const previousMood = useRef<Mood | null>(null);
  const [statusIndex, setStatusIndex] = useState(0);
  const mood: Mood = now < helloUntil ? 'hello' : babyMood || activity;
  const pose: Activity = mood === 'hello' ? 'up' : activity;
  const visiblePastime = (activity !== 'sleeping' || (pastime && sleepyMoments.includes(pastime.id))) && mood !== 'hello' ? pastime : null;
  const socialStatus = visiblePastime?.id === 'secret-handshake' && handshakePartner ? {title: handshakeFor(resident, handshakePartner).name, detail: handshakeFor(resident, handshakePartner).detail} : visiblePastime?.id === 'buddy-greeting' && handshakePartner ? greetingFor(resident, handshakePartner) : visiblePastime?.id === 'buddy-ritual' && handshakePartner ? ritualFor(handshakePartner) : null;
  const idleCopy = visiblePastime && isIdleBehavior(visiblePastime.id) ? describeIdleMoment(visiblePastime.id) : null;
  const status = visiblePastime ? { ...visiblePastime, ...socialStatus, ...idleCopy } : mood === 'hello' ? { ...moodText.hello, detail: helloPhrase } : {
    ...moodText[mood], ...(statusIndex > 0 ? statusMoments[mood][statusIndex - 1] : {}),
  };
  useEffect(() => {
    if (mood === 'hello' || visiblePastime) return;
    let timer: number;
    const rotate = () => {
      // Every mood has eight extra moments; choose a different one each time.
      setStatusIndex(previous => (previous + 1 + Math.floor(Math.random() * 8)) % 9);
      timer = window.setTimeout(rotate, 25000 + Math.random() * 25000);
    };
    rotate();
    return () => clearTimeout(timer);
  }, [mood, visiblePastime]);

  useEffect(() => { try { localStorage.setItem(`${resident}-plush-shelf`, JSON.stringify(plushShelf)); } catch { /* The cuddle crew still works without storage. */ } }, [plushShelf]);
  function toggleFriend(friend: PlushFriend) {
    const selected = plushShelf.selected.some(item => item.id === friend.id);
    if (!selected && plushShelf.selected.length >= 3) return;
    setPlushShelf(shelf => ({ ...shelf, selected: selected ? shelf.selected.filter(item => item.id !== friend.id) : [...shelf.selected, friend] }));
    addLog(selected ? `${friend.name} the ${friend.species} is resting on the toy shelf.` : `${friend.name} the ${friend.species} joined ${droidName} for cuddles.`);
  }
  function refreshFriends() {
    const refreshed = refreshPlushShelf(plushShelf);
    if (refreshed === plushShelf) return;
    setPlushShelf(refreshed);
    setMessage('A new little cuddle crew is ready to meet you.');
  }

  useEffect(() => {
    const next = { ...advanceBattery(batteryRef.current, now), activity };
    batteryRef.current = next;
    setBattery(next);
    saveBattery(next, `${resident}-battery`);
    if (next.level >= 100 && !wasFullyCharged.current && activity === 'sleeping') {
      const celebration = littleActivities.find(item => item.id === 'charged')!;
      lastPastime.current = celebration;
      setBabyMood(null); setHelloUntil(0); setActivity('up'); setPastime(celebration);
      manualPastime.current = true; setRoutineReset(value => value + 1);
      setLog(entries => [{ time: Date.now(), text: celebration.detail }, ...entries].slice(0, 12));
    }
    wasFullyCharged.current = next.level >= 100;
    if (next.level <= 15 && activity !== 'sleeping') {
      setBabyMood(null);
      setHelloUntil(0);
      setPastime(null);
      setActivity('sleeping');
      setMessage(`Low battery. ${droidName} is settling down for a recharge nap.`);
    }
  }, [now, activity]);

  useEffect(() => {
    activityRef.current = activity;
    const [minimum, maximum] = activityDurations[activity];
    let timer = 0;
    const changeRoutine = () => {
      // Let an idle scene finish. Changing activity here would clear its completion timer.
      if (isIdleBehavior(pastimeRef.current?.id)) {
        timer = window.setTimeout(changeRoutine, 1000);
        return;
      }
      if (activity === 'sleeping' && batteryRef.current.level < 35) {
        setRoutineReset(value => value + 1);
        return;
      }
      const weighted: Activity[] = ['sleeping', 'sleeping', 'sleeping', 'idle', 'idle', 'busy', 'up', 'up'];
      const next = weighted.filter(value => value !== activity);
      setBabyMood(null);
      setPastime(null);
      const nextRoutine = next[Math.floor(Math.random() * next.length)];
      if (nextRoutine === 'sleeping' && batteryRef.current.level > 20 && Math.random() < .35) {
        const story = littleActivities.find(item => item.id === 'negotiating')!;
        lastPastime.current = story; manualPastime.current = true;
        setActivity('busy'); setPastime(story); setRoutineReset(value => value + 1);
        setLog(entries => [{time: Date.now(), text: story.detail}, ...entries].slice(0, 12));
      } else setActivity(nextRoutine);
    };
    timer = window.setTimeout(changeRoutine, (minimum + Math.random() * (maximum - minimum)) * 1000);
    return () => clearTimeout(timer);
  }, [activity, routineReset]);
  function describeMoment(next: LittleActivity, requestedPartner?: HandshakePartner) {
    if (isIdleBehavior(next.id)) return describeIdleMoment(next.id)?.detail ?? next.detail;
    if (next.id === 'surprise-planet-postcard') { const destination = solarWindowBodies.find(body => body.id === windowBodyRef.current)!; return `A crayon postcard of ${destination.name}, just for you. ${destination.fact} Every wobbly line is drawn with love.`; }
    if (next.id === 'surprise-constellation' && worldRef.current.nickname) return `${next.detail} A constellation for ${worldRef.current.nickname} ♡`;
    if (next.id === 'playdate-project') return ['Starting their cardboard hull. A little project to come back to.','Adding two little windows to their saved cardboard hull.','Making a wonderfully crooked flag for their spaceship.','Admiring their finished cardboard spaceship, made together.'][worldRef.current.projectStage];
    if ((next.id.startsWith('gift-') || next.id.startsWith('with-you-')) && worldRef.current.nickname) return `${next.detail} A little moment for ${worldRef.current.nickname} ♡`;
    if (!['secret-handshake','buddy-greeting','buddy-ritual'].includes(next.id)) return next.id.startsWith('playdate-') ? `${next.detail} BB-8 tries eagerly · BB-9E looks thoughtfully · both help.` : next.detail;
    const partner = requestedPartner || (next.id === 'secret-handshake' && droidPresentRef.current ? otherDroid(resident) : marsVisitors.current[Math.floor(Math.random() * marsVisitors.current.length)]);
    if (!partner) return next.detail;
    setHandshakePartner(partner);
    return next.id === 'buddy-ritual' ? ritualFor(partner).detail : next.id === 'buddy-greeting' ? greetingFor(resident, partner).detail : handshakeFor(resident, partner).detail;
  }
  // Completed moments can earn milestones; sleep and visitors constrain the choices.
  useEffect(() => {
    let timer = 0;
    let cancelled = false;
    const duration = (next: LittleActivity) => idleDuration(next.id) ?? (next.id === 'ambient-cozy' ? 45000 : ['ambient-observatory','playdate-watch-swap'].includes(next.id) ? 36000 : next.id.startsWith('ambient-') ? 32000 : next.id.startsWith('with-you-') ? 18000 : ['bedtime-ritual','playdate-talent','surprise-parade','surprise-window-visitor','surprise-bubble-heart','surprise-ship-launch','surprise-moon-bloom','surprise-precious-repair','surprise-night-garden'].includes(next.id) ? 30000 : ['playdate-nap','playdate-quiet'].includes(next.id) ? 60000 : ['goodbye','welcome'].includes(next.id) ? 9000 : next.id === 'waking' ? 14000 : next.id === 'camera' ? 18000 : ['dozing','negotiating','surprise-sleepy-thanks'].includes(next.id) ? 30000 : activity === 'sleeping' ? 14000 : 25000 + Math.random() * 10000);
    const finish = (next: LittleActivity) => {
      const memory = completeWorld(next.id, !projectStepThisVisit.current && droidPresentRef.current);
      if (memory.projectAdvanced) projectStepThisVisit.current = true;
      if (memory.note) setLog(entries => [{time:Date.now(),text:memory.note!},...entries].slice(0,12));
      if (next.id === 'violin' || next.id === 'blocks') {
        const text = next.id === 'violin' ? 'First little milestone: finished his very first three-note violin tune. Encore!' : 'First little milestone: completed his tallest star-block tower. One proud little architect!';
        if (!milestonesRef.current.some(entry => entry.text === text)) {
          const entry = {time: Date.now(), text};
          const records = [...milestonesRef.current, entry];
          milestonesRef.current = records; setMilestones(records);
          setLog(entries => [entry, ...entries].slice(0,12));
        }
      }
      setPastime(null);
      if (next.id === 'bedtime-ritual') {
        if (droidPresentRef.current) run(littleActivities.find(item=>item.id==='playdate-nap')!);
        else { setBabyMood(null); setHelloUntil(0); setActivity('sleeping'); setRoutineReset(value=>value+1); }
        return;
      }
      if (memory.projectAdvanced && memory.world.projectStage === 3) { run(littleActivities.find(item=>item.id==='tiny-celebration')!); return; }
      if (next.id === 'playdate-nap') { setRoutineReset(value => value + 1); return; }
      if (['violin','blocks','music-lesson','coding-rover','playdate-building','playdate-encouragement'].includes(next.id) && Math.random() < .45) {
        run(littleActivities.find(item => item.id === 'tiny-celebration')!); return;
      }
      if (next.id === 'surprise-sleepy-thanks' && droidPresentRef.current) { run(littleActivities.find(item => item.id === 'playdate-nap')!); return; }
      if (['dozing','negotiating','surprise-sleepy-thanks','ambient-cozy'].includes(next.id)) {
        setBabyMood(null); setHelloUntil(0); setActivity('sleeping'); setRoutineReset(value => value + 1); return;
      }
      if (next.id === 'waking') {
        setBabyMood(null);
        if (batteryRef.current.level >= 35 && Math.random() < .5) setActivity('idle');
        setRoutineReset(value => value + 1); return;
      }
      if (['dancing','lightsaber','soldiering','oops','camera'].includes(next.id) && Math.random() < .5) {
        run(littleActivities.find(item => item.id === 'comfort')!); return;
      }
      timer = window.setTimeout(begin, activity === 'sleeping' ? 35000 + Math.random() * 30000 : 15000 + Math.random() * 30000);
    };
    const run = (next: LittleActivity) => {
      lastPastime.current = next; setPastime(next);
      if (next.id === 'playdate-nap') { manualPastime.current = true; setBabyMood(null); setHelloUntil(0); setActivity('sleeping'); setRoutineReset(value => value + 1); }
      const detail = describeMoment(next);
      setLog(entries => [{ time: Date.now(), text: detail }, ...entries].slice(0,12));
      timer = window.setTimeout(() => finish(next), duration(next));
    };
    const begin = () => {
      const now = new Date();
      const idleId = pickIdleBehavior({
        now: now.getTime(),
        nextIdleAt: nextIdleAt.current,
        hour: now.getHours(),
        month: now.getMonth() + 1,
        day: now.getDate(),
        weather: weatherRef.current?.mood ?? null,
        sleeping: activity === 'sleeping',
        playdate: droidPresentRef.current,
        danceMode: false,
        lastIdleId: lastIdleId.current,
        lastPastimeId: lastPastime.current?.id ?? null,
        msSinceIdle: Date.now() - lastIdleMomentAt.current,
      }, Math.random);
      const picked = idleId ? littleActivities.find(item => item.id === idleId) : undefined;
      if (idleId && picked) {
        rollIdlePerformance(idleId, Math.random, { weather: weatherRef.current?.mood ?? null, holiday: holidayForDate(now.getMonth() + 1, now.getDate()), place: weatherRef.current?.label });
        lastIdleId.current = idleId;
        lastIdleMomentAt.current = Date.now();
        nextIdleAt.current = Date.now() + (idleDuration(idleId) ?? 0) + nextIdleGap(Math.random);
        run(picked);
        return;
      }
      run(pickLittleActivity(lastPastime.current, Math.random, {sleeping: activity === 'sleeping', fullyCharged: batteryRef.current.level >= 100, hasBuddies: buddiesPresent.current, hasDroidFriend: droidPresentRef.current, hasKeepsakes: worldRef.current.keepsakes.length > 0, hasGarden: worldRef.current.gardenTended === true, projectFinished: worldRef.current.projectStage === 3}));
    };
    const armOrdinary = () => {
      if (manualPastime.current && lastPastime.current) {
        const selected = lastPastime.current;
        manualPastime.current = false;
        timer = window.setTimeout(() => finish(selected), duration(selected));
      } else timer = window.setTimeout(begin, 8000 + Math.random() * 20000);
    };
    // A preview is armed here, before the ordinary timer, so that timer cannot replace it.
    const boot = async () => {
      const idleId = idlePreviewId.current;
      if (!idleId) { armOrdinary(); return; }
      const params = new URLSearchParams(window.location.search);
      const overrides = previewPerformanceOverrides(params);
      if (idleId === 'idle-weather' && !overrides.weather && !weatherRef.current) {
        const snapshot = await loadIdleWeather();
        if (cancelled) return;
        if (snapshot) weatherRef.current = snapshot;
      }
      if (cancelled) return;
      const picked = littleActivities.find(item => item.id === idleId);
      idlePreviewId.current = null;
      if (!picked) { armOrdinary(); return; }
      const holiday = overrides.holiday ?? holidayForDate(new Date().getMonth() + 1, new Date().getDate());
      rollIdlePerformance(idleId, Math.random, {
        ...overrides,
        ...(overrides.weather || !weatherRef.current?.mood ? {} : { weather: weatherRef.current.mood }),
        ...(holiday ? { holiday } : {}),
        place: weatherRef.current?.label,
      });
      lastPastime.current = picked;
      lastIdleId.current = idleId;
      lastIdleMomentAt.current = Date.now();
      nextIdleAt.current = Date.now() + (idleDuration(idleId) ?? 0) + nextIdleGap(Math.random);
      setPastime(picked);
      setLog(entries => [{ time: Date.now(), text: describeMoment(picked) }, ...entries].slice(0, 12));
      feedRef.current?.scrollIntoView({ block: 'center' });
      if (activityRef.current === 'sleeping') {
        manualPastime.current = true;
        setBabyMood(null);
        setHelloUntil(0);
        setActivity('up');
        setRoutineReset(value => value + 1);
        return;
      }
      timer = window.setTimeout(() => finish(picked), duration(picked));
    };
    void boot();
    return () => { cancelled = true; clearTimeout(timer); };
  }, [activity, routineReset]);

  function choosePastime(next: LittleActivity, partner?: HandshakePartner) {
    if (droidPresentRef.current && !playdateActivities.includes(next.id)) return;
    if (next.id.startsWith('playdate-') && !droidPresentRef.current) return;
    if (next.id === 'secret-handshake' && !droidPresentRef.current && !marsVisitors.current.length) return;
    if (surpriseUnavailableReason(next.id, {hasDroidFriend:droidPresentRef.current,hasBuddies:buddiesPresent.current,hasGarden:worldRef.current.gardenTended === true,projectFinished:worldRef.current.projectStage === 3})) return;
    if (next.id === 'memory-shelf' && !worldRef.current.keepsakes.length) return;
    if ((next.id === 'sharing' || next.id === 'buddy-greeting' || next.id === 'buddy-ritual') && !buddiesPresent.current) return;
    if (next.id === 'charged' && batteryRef.current.level < 100) return;
    chooseActivity(sleepyMoments.includes(next.id) ? 'sleeping' : 'busy');
    lastPastime.current = next;
    manualPastime.current = true;
    setPastime(next);
    addLog(describeMoment(next, partner));
  }

  function chooseActivity(next: Activity) {
    manualPastime.current = false;
    setPastime(null);
    setBabyMood(null);
    setHelloUntil(0);
    setActivity(next);
    setRoutineReset(value => value + 1);
  }

  useEffect(() => {
    if (lastWindowLogged.current === windowBody) return;
    lastWindowLogged.current = windowBody;
    const destination = solarWindowBodies.find(body => body.id === windowBody)!;
    setLog(entries => [{time: Date.now(), text: `Outside the window: ${destination.name}. ${destination.fact}`}, ...entries].slice(0,12));
  }, [windowBody]);

  const addLog = (text: string) => setLog(entries => [{ time: Date.now(), text }, ...entries].slice(0, 12));
  const buddyVisits = useBuddyVisits(activity === 'sleeping', addLog, `${resident}-buddy-preferences`, false);
  const { visiting } = buddyVisits;
  useEffect(() => {
    buddiesPresent.current = visiting.length > 0;
    marsVisitors.current = visiting;
    const arrived = visiting.filter(id => !previousVisitors.current.includes(id));
    const departed = previousVisitors.current.filter(id => !visiting.includes(id as typeof visiting[number]));
    previousVisitors.current = [...visiting];
    setLeaving(departed);
    if (activityRef.current === 'sleeping' || batteryRef.current.level <= 15) return;
    if (arrived.length && !droidPresentRef.current) {
      const greetingId = Math.random() < .5 ? 'buddy-greeting' : 'secret-handshake';
      choosePastime(littleActivities.find(item => item.id === greetingId)!, arrived[0]);
    }
    else if (departed.length) choosePastime(littleActivities.find(item => item.id === 'goodbye')!);
  }, [visiting]);
  const previousPlaydate = useRef(false);
  useEffect(() => {
    if (previousPlaydate.current === playdate.present) return;
    previousPlaydate.current = playdate.present;
    if (playdate.present) { projectStepThisVisit.current = false; choosePastime(littleActivities.find(item => item.id === 'secret-handshake')!); }
    else { setPastime(null); setHandshakePartner(null); manualPastime.current = false; setRoutineReset(value => value + 1); }
  }, [playdate.present]);
  useEffect(() => {
    if (!leaving.length) return;
    const timer = window.setTimeout(() => setLeaving([]), 9000);
    return () => clearTimeout(timer);
  }, [leaving]);
  useEffect(() => {
    let awayAt: number | null = document.hidden ? Date.now() : null;
    const onVisibility = () => {
      if (document.hidden) { awayAt = Date.now(); return; }
      const missedYou = awayAt !== null && Date.now() - awayAt >= 60000;
      awayAt = null;
      if (missedYou && activityRef.current !== 'sleeping' && batteryRef.current.level > 15) {
        const welcomeId = droidPresentRef.current || Math.random() < .5 ? 'surprise-welcome-home' : 'welcome';
        choosePastime(littleActivities.find(item => item.id === welcomeId)!);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);
  useEffect(() => { try { localStorage.setItem(`${resident}-milestones`, JSON.stringify(milestones)); } catch { /* Memories remain available for this visit. */ } }, [milestones]);
  useEffect(() => {
    const title = document.title;
    document.title = `${droidName} Nursery · Little Droid Monitor`;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    const onFullscreen = () => setFullscreen(document.fullscreenElement === feedRef.current);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => { document.title = title; clearInterval(timer); document.removeEventListener('fullscreenchange', onFullscreen); };
  }, []);
  useEffect(() => {
    if (mood !== previousMood.current) {
      previousMood.current = mood;
      if (mood !== 'hello') setLog(entries => [{ time: Date.now(), text: moodText[mood].log.replaceAll('BB-8', droidName) }, ...entries].slice(0, 12));
    }
  }, [mood]);
  useEffect(() => { try { localStorage.setItem(`${resident}-care-log`, JSON.stringify(log)); } catch { /* Monitoring still works with storage disabled. */ } }, [log]);
  useEffect(() => { if (!message) return; const timer = setTimeout(() => setMessage(''), 5000); return () => clearTimeout(timer); }, [message]);
  useEffect(() => () => { void audioRef.current?.close(); }, []);

  function tone(frequency: number, delay = 0, duration = .18, soft = false, bend = 1.3, waveform: OscillatorType = 'sine', level = .055, channel: 'music' | 'baby' | 'hello' = 'hello') {
    const context = audioRef.current;
    if (!context || context.state !== 'running') return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, context.currentTime + delay);
    if (!soft) oscillator.frequency.exponentialRampToValueAtTime(frequency * bend, context.currentTime + delay + duration);
    gain.gain.setValueAtTime(0, context.currentTime + delay);
    gain.gain.linearRampToValueAtTime(level, context.currentTime + delay + Math.min(soft ? .65 : .025, duration * .3));
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + delay + duration);
    gain.gain.linearRampToValueAtTime(0, context.currentTime + delay + duration + .025);
    oscillator.connect(gain); gain.connect(masterRef.current || context.destination);
    const voices = channel === 'music' ? musicVoices.current : channel === 'baby' ? babyVoices.current : null;
    const voice = { oscillator, gain };
    voices?.add(voice);
    oscillator.onended = () => { voices?.delete(voice); oscillator.disconnect(); gain.disconnect(); };
    oscillator.start(context.currentTime + delay); oscillator.stop(context.currentTime + delay + duration + .03);
  }
  function playVoiceNotes(notes: StudioNote[]) {
    notes.forEach(note => tone(note.frequency, note.delay, note.duration, false, note.bend, note.waveform, note.level, 'baby'));
  }
  function playDroidVoice(kind: DroidSoundKind) {
    const phrase = makeDroidSound(kind, resident);
    lastVoice.current = kind;
    lastCustomVoice.current = null;
    playVoiceNotes(phrase.notes);
    return phrase;
  }
  async function enableAudio(automatic = false) {
    try {
      if (!audioRef.current || audioRef.current.state === 'closed') {
        audioRef.current = new AudioContext();
        masterRef.current = audioRef.current.createGain();
        masterRef.current.gain.value = volume / 100;
        masterRef.current.connect(audioRef.current.destination);
      }
      const context = audioRef.current;
      await context.resume();
      if (audioRef.current !== context) return false;
      if (context.state !== 'running') throw new Error('Audio unavailable');
      if (!audioStartedRef.current) { audioStartedRef.current = true; setAudioStarted(true); setSound(true); setLullaby(true); }
      return true;
    } catch { if (!automatic) setMessage(`Audio is unavailable in this browser. You can still watch ${droidName}.`); return false; }
  }
  useEffect(() => {
    if (audioStarted) return;
    // Try autoplay; browsers that require a gesture can resume on the first interaction.
    const start = () => { void enableAudio(true); };
    const timer = window.setTimeout(start, 0);
    document.addEventListener('pointerdown', start);
    document.addEventListener('keydown', start);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerdown', start);
      document.removeEventListener('keydown', start);
    };
  }, [audioStarted]);
  useEffect(() => {
    const context = audioRef.current;
    if (context && masterRef.current) masterRef.current.gain.setTargetAtTime(volume / 100, context.currentTime, .1);
  }, [volume]);

  function hush(voices: Set<{ oscillator: OscillatorNode; gain: GainNode }>) {
    const context = audioRef.current;
    if (!context || context.state === 'closed') return;
    for (const { oscillator, gain } of voices) {
      gain.gain.cancelScheduledValues(context.currentTime);
      gain.gain.setTargetAtTime(.0001, context.currentTime, .05);
      oscillator.stop(context.currentTime + .25);
    }
  }

  useEffect(() => {
    if (!lullaby || !audioStarted) return;
    // Pentatonic notes stay harmonious; a slow random walk avoids a fixed loop.
    const scale = [196, 220, 261.63, 293.66, 329.63, 392, 440, 523.25];
    let position = 2 + Math.floor(Math.random() * 3);
    let harmonyIn = 4 + Math.floor(Math.random() * 5);
    let timer: number;
    let cancelled = false;
    const play = () => {
      if (cancelled) return;
      if (audioRef.current?.state === 'running') {
        position = Math.max(0, Math.min(scale.length - 1, position + (Math.random() < .5 ? -1 : 1)));
        const duration = 3.5 + Math.random() * 2.5;
        tone(scale[position], 0, duration, true, 1, 'sine', .035 + Math.random() * .015, 'music');
        if (--harmonyIn <= 0) {
          tone(scale[Math.max(0, position - 2)] / 2, .3, duration + 1, true, 1, 'sine', .018, 'music');
          harmonyIn = 4 + Math.floor(Math.random() * 5);
        }
      }
      timer = window.setTimeout(play, 2300 + Math.random() * 2500);
    };
    play();
    const voices = musicVoices.current;
    return () => { cancelled = true; clearTimeout(timer); hush(voices); };
  }, [lullaby, audioStarted]);

  useEffect(() => {
    if (!sound || !audioStarted) return;
    let timer: number;
    let settleTimer: number;
    let chatterLeft = 0;
    let cancelled = false;
    const murmur = () => {
      if (cancelled) return;
      let phraseLength = 0;
      if (audioRef.current?.state === 'running') {
        const custom = chooseCustomSound(readSavedSounds(), lastCustomVoice.current, activityRef.current);
        const phrase = custom ? generateStudioSound(custom.settings, custom.seed, resident) : playDroidVoice(pickDroidSound(lastVoice.current, activityRef.current));
        if (custom) { lastCustomVoice.current = custom.id; playVoiceNotes(phrase.notes); }
        phraseLength = phrase.duration;
        const delay = phrase.duration;
        setBabyMood(phrase.mood);
        clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => setBabyMood(null), (delay + 3) * 1000);
        // Sometimes a brief chatty spell; sometimes a long, peaceful pause.
        if (activityRef.current !== 'sleeping' && chatterLeft === 0 && Math.random() < .3) chatterLeft = 1 + Math.floor(Math.random() * 3);
      }
      const gap = Math.max(chatterGap(activityRef.current, chatterLeft > 0), (phraseLength + .75) * 1000);
      if (chatterLeft > 0) chatterLeft--;
      timer = window.setTimeout(murmur, gap);
    };
    timer = window.setTimeout(murmur, 5000 + Math.random() * 7000);
    const voices = babyVoices.current;
    return () => { cancelled = true; clearTimeout(timer); clearTimeout(settleTimer); hush(voices); };
  }, [sound, audioStarted]);

  useEffect(() => {
    if (!sound || !audioStarted || activity === 'sleeping' || (pastime?.id !== 'singing' && pastime?.id !== 'violin' && pastime?.id !== 'dancing' && pastime?.id !== 'conducting' && pastime?.id !== 'words' && pastime?.id !== 'music-lesson' && pastime?.id !== 'with-you-tune' && pastime?.id !== 'playdate-talent' && pastime?.id !== 'surprise-duet' && pastime?.id !== 'surprise-backwards-concert')) return;
    // Model C–E–G, leave a listening pause, then let the little droid copy it.
    const isLesson = ['music-lesson','with-you-tune'].includes(pastime.id);
    const cues: number[] = [];
    const melody = isLesson ? [261.63, 329.63, 392] : [261.63, 329.63, 392, 329.63, 293.66, 261.63];
    const play = () => {
      if (isLesson) cues.push(window.setTimeout(() => melody.forEach((note,index) => tone(note,index*.42,.35,true,1,'sine',.025,'baby')),5000));
      if (pastime.id === 'surprise-duet' || pastime.id === 'surprise-backwards-concert') {
        melody.forEach((note,index) => tone(note * .75, (pastime.id === 'surprise-backwards-concert' ? 0 : 3) + index * .42, .3, true, 1, 'triangle', .018, 'baby'));
        marsVisitors.current.forEach((_,index) => tone(180 + index * 40, 6 + index * .5, .12, false, .7, 'triangle', .012, 'baby'));
      }
      melody.forEach((note, index) => tone(note, (pastime.id === 'surprise-backwards-concert' ? 3 : 0) + index * .42, .35, true, 1, ['violin','playdate-talent'].includes(pastime.id) ? 'triangle' : 'sine', .025, 'baby'));
    };
    play();
    const timer = window.setInterval(play, isLesson ? 15000 : 11000);
    return () => { clearInterval(timer); cues.forEach(clearTimeout); };
  }, [pastime, activity, sound, audioStarted]);

  useEffect(() => {
    if (!sound || !audioStarted || activity === 'sleeping' || pastime?.id !== 'sound-detective') return;
    const cues: number[] = [];
    const demonstrate = () => {
      [660, 1320, 1980].forEach((note, index) => tone(note, 0, .6, false, 1, 'sine', .012 / (index + 1), 'baby'));
      cues.push(window.setTimeout(() => [0, .18, .36].forEach((offset, index) => tone(900 + index * 170, offset, .08, false, .6, 'triangle', .008, 'baby')), 5000));
      cues.push(window.setTimeout(() => [0, .5].forEach(offset => tone(95, offset, .22, false, .4, 'triangle', .018, 'baby')), 10000));
    };
    demonstrate();
    const timer = window.setInterval(demonstrate, 15000);
    return () => { clearInterval(timer); cues.forEach(clearTimeout); };
  }, [pastime, activity, sound, audioStarted]);

  useEffect(() => {
    if (!sound || !audioStarted || activity === 'sleeping' || pastime?.id !== 'secret-handshake' || !handshakePartner) return;
    const profile = handshakeFor(resident, handshakePartner);
    const play = () => profile.notes.forEach((note, index) => tone(note, [0, .25, 1.25, 1.6][index], .2, true, index < 2 ? 1.2 : .9, 'sine', .023, 'baby'));
    play(); const timer = window.setInterval(play, 8000);
    return () => clearInterval(timer);
  }, [pastime, activity, sound, audioStarted, handshakePartner, resident]);

  useEffect(() => {
    if (!sound || !audioStarted || activity === 'sleeping' || pastime?.id !== 'buddy-greeting' || !handshakePartner) return;
    greetingFor(resident, handshakePartner).notes.forEach((note, index) => tone(note, index * .4, .22, true, 1.1, 'sine', .02, 'baby'));
  }, [pastime, activity, sound, audioStarted, handshakePartner, resident]);

  useEffect(() => {
    if (!sound || !audioStarted || pastime?.id !== 'bedtime-ritual') return;
    const timer = window.setTimeout(()=> { tone(440,0,.35,true,.8,'sine',.015,'baby');tone(330,.5,.4,true,.8,'sine',.012,'baby'); },20000);
    return ()=>clearTimeout(timer);
  },[pastime,sound,audioStarted]);

  useEffect(() => {
    if (!sound || !audioStarted || !pastime || !isIdleBehavior(pastime.id)) return;
    if (pastime.id === 'idle-dance') hush(babyVoices.current);
    const timers = idleSoundCues(pastime.id).map(note => window.setTimeout(() => tone(note.frequency, 0, note.duration, false, note.bend ?? 1.15, note.waveform ?? 'sine', note.level ?? 0.015, 'baby'), note.delay * 1000));
    return () => timers.forEach(timer => clearTimeout(timer));
  }, [pastime, sound, audioStarted]);

  useEffect(() => {
    let cancelled = false;
    let generation = 0;
    const load = () => {
      const request = ++generation;
      void loadIdleWeather().then(snapshot => {
        if (cancelled || request !== generation || !snapshot) return;
        weatherRef.current = snapshot;
      });
    };
    load();
    const timer = window.setInterval(load, idleTiming.weatherRefreshMs);
    return () => { cancelled = true; clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!sound || !audioStarted || !pastime) return;
    const kind = activitySound(pastime.id);
    if (!kind || (activity === 'sleeping' && !['tiny-dreams','surprise-sleepy-thanks'].includes(pastime.id))) return;
    const delay = pastime.id === 'ambient-marble-run' ? 28000 : pastime.id === 'ambient-baking' ? 26000 : pastime.id === 'ambient-domino-chain' ? 15000 : 0;
    const timer = window.setTimeout(() => { playDroidVoice(kind); }, delay);
    return () => clearTimeout(timer);
  }, [pastime, activity, sound, audioStarted]);

  function cheerForYou(phrase: string) {
    setHelloPhrase(phrase);
    setHelloUntil(Date.now() + 6000);
    setBabyMood(null);
    hush(babyVoices.current);
    tone(640, 0, .12, false, 1.25, 'sine', .035);
    tone(820, .15, .14, false, 1.15, 'sine', .03);
    addLog(`${droidName} cheers you on: “${phrase}”`);
  }

  async function sayHello() {
    const hasAudio = await enableAudio();
    // Pick from the other phrases so consecutive hellos always get a new reply.
    let phraseIndex = Math.floor(Math.random() * (helloPhrases.length - (lastHello.current < 0 ? 0 : 1)));
    if (lastHello.current >= 0 && phraseIndex >= lastHello.current) phraseIndex++;
    lastHello.current = phraseIndex;
    const phrase = helloPhrases[phraseIndex];
    const beep = helloBeeps[Math.floor(Math.random() * helloBeeps.length)];
    if (hasAudio) {
      hush(babyVoices.current);
      const greetings: DroidSoundKind[] = ['hello','happy-giggle','baby-babble','shy-peep','playful-whistle','proud-chirp'];
      const choices = greetings.filter(kind => kind !== lastVoice.current);
      playDroidVoice(choices[Math.floor(Math.random() * choices.length)]);
    }
    setHelloPhrase(`${beep} “${phrase}”`);
    setHelloUntil(Date.now() + 7000); setNow(Date.now());
    addLog(`${droidName} says: “${phrase}”`);
    setMessage(`${beep} ${phrase}${hasAudio ? '' : ' (Audio unavailable in this browser.)'}`);
  }
  async function toggleLullaby() {
    if (!lullaby && !await enableAudio()) return;
    setLullaby(!lullaby);
    addLog(lullaby ? 'You paused the lullaby.' : 'You started an ever-changing, soft lullaby.');
  }
  async function toggleSound() {
    if (!sound && !await enableAudio()) return;
    setSound(!sound);
    if (sound) setBabyMood(null);
    setMessage(sound ? `${droidName}’s little noises paused. The lullaby has its own control.` : `${droidName}’s little noises are on. Some chatter, some peaceful pauses.`);
  }
  useEffect(() => {
    if (!theatre) return;
    feedRef.current?.scrollIntoView({ block: 'start' });
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.fullscreenElement && !fullscreen) setTheatre(false);
    };
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [theatre, fullscreen]);

  async function toggleFullscreen() {
    if (!theatre && !fullscreen) {
      setTheatre(true);
      return;
    }
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (feedRef.current?.requestFullscreen) await feedRef.current.requestFullscreen();
      else setMessage('Fullscreen is unavailable in this browser.');
    } catch { setMessage('Fullscreen is unavailable in this browser.'); }
  }
  async function saveSnapshot() {
    if (!sceneRef.current) return;
    const svg = sceneRef.current.cloneNode(true) as SVGSVGElement;
    svg.querySelectorAll('[data-room-editor],[data-room-hit]').forEach(node => node.remove());
    svg.classList.remove('is-editing');
    svg.setAttribute('role', 'img');
    svg.setAttribute('width', '960'); svg.setAttribute('height', '650');
    if (night) svg.setAttribute('style', 'filter: grayscale(1) sepia(1) hue-rotate(65deg)');
    try {
      // Embed the displayed photo so the downloaded scene remains self-contained.
      await Promise.all(Array.from(svg.querySelectorAll('image')).map(async image => {
        const href = image.getAttribute('href');
        if (!href || href.startsWith('data:')) return;
        const response = await fetch(href);
        if (!response.ok) throw new Error('Photo unavailable');
        const blob = await response.blob();
        const data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Photo could not be saved'));
          reader.readAsDataURL(blob);
        });
        image.setAttribute('href', data);
      }));
    } catch { setMessage('The wall photo could not load. Please try your snapshot again.'); return; }
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${resident}-nursery-${new Date().toISOString().slice(0, 10)}.svg`; anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    addLog('You saved a nursery snapshot.'); setMessage('A little memory saved to your downloads.');
  }

  return <div className={`bb8-page bb8-resident-${resident}${darkPage ? ' is-dark' : ''}${panel ? ' is-panel' : ''}`}>
    <header className="bb8-header"><a href="/" className="bb8-home"><ArrowLeft size={16}/> JimWashkau.com</a><a className="bb8-wordmark" href="/bb8"><span className="bb8-logo"><Radio size={19}/></span> little droid<span className="bb8-wordmark-dot">.</span></a><div className="bb8-header-actions"><span className="bb8-header-note"><span className="bb8-status-dot"/> A little peace of mind</span><button className="bb8-theme-toggle" onClick={togglePageTheme} aria-label="Dark mode" aria-pressed={darkPage} title={darkPage ? 'Use light page theme' : 'Use dark page theme'}>{darkPage ? <Sun size={17}/> : <Moon size={17}/>}<span>Dark mode</span></button></div></header>
    <main className="bb8-main">
      <section className="bb8-intro"><div><p className="bb8-eyebrow">THE GALAXY’S COZIEST CORNER</p><h1>Little droid. <em>Big dreams.</em></h1><p>A tiny adventurer deserves a good night’s recharge.<br className="bb8-desktop-break"/> Keep a loving eye on {droidName}, any time of day.</p></div><div className="bb8-availability"><span><Moon size={20}/></span><div><strong>24 / 7 nursery</strong><small>Always a little closer</small></div></div></section>
      <section className="bb8-resident-picker" aria-label="Choose your little droid"><div className="bb8-resident-buttons">{(['bb8','bb9e'] as const).map(id => <button key={id} onClick={() => onResidentChange(id)} aria-pressed={resident === id}><span className={`bb8-resident-dot ${id}`}/>{droidProfiles[id].name}</button>)}</div><p>{resident === 'bb9e' ? 'Small droid. Kind heart. He means well, he belongs here, and he is very loved.' : 'A little orange droid with a galaxy-sized heart. Always loved.'}</p></section>
      <div className={`bb8-layout ${theatre ? 'is-theatre' : ''}`}>
        <section className="bb8-monitor" aria-label={`${droidName} nursery monitor`}>
          <div className="bb8-monitor-heading"><div><span className="bb8-status-dot"/><h2>{droidName}’s nursery</h2></div><span>CAM 01 <span className="bb8-heading-divider">/</span> SIMULATED FEED</span></div>
          {roomEditor.editing && !fullscreen && <RoomEditorBar selectedId={roomEditor.selectedId} layout={roomEditor.layout} snap={roomEditor.snap} status={roomEditor.status} exportText={roomEditor.exportText} dirty={roomEditor.dirty} draftKept={roomEditor.draftKept} onBringForward={roomEditor.onBringForward} onSendBackward={roomEditor.onSendBackward} onFlip={roomEditor.onFlip} onResetItem={roomEditor.onResetItem} onToggleSnap={roomEditor.onToggleSnap} onResetRoom={roomEditor.onResetRoom} onExport={() => void roomEditor.onExport()} onDone={toggleRoomEditor}/>}
          <div ref={feedRef} className={`bb8-feed ${fullscreen ? 'is-fullscreen' : ''}`}>
            <Nursery windowBody={windowBody} world={world} playmate={playdate.present} handshakePartner={handshakePartner} resident={resident} visiting={visiting} leaving={leaving} pastime={visiblePastime} mood={mood} activity={pose} night={night} sceneRef={sceneRef} friends={plushShelf.selected} wallPhoto={customAlbum.photo || nurseryPortraits[portraitIndex]} cribPhoto={customAlbum.cribPhoto || nurseryPortraits[(portraitIndex + 1) % nurseryPortraits.length]} layout={roomEditor.layout} editing={roomEditor.editing && !panel} selectedId={roomEditor.selectedId} snap={roomEditor.snap} onItemPointerDown={roomEditor.beginMove} onResizePointerDown={roomEditor.beginResize} registerItem={roomEditor.registerItem} panel={panel} panelZoom={streamZoom / 100}/>
            {roomEditor.editing && fullscreen && <RoomEditorBar selectedId={roomEditor.selectedId} layout={roomEditor.layout} snap={roomEditor.snap} status={roomEditor.status} exportText={roomEditor.exportText} dirty={roomEditor.dirty} draftKept={roomEditor.draftKept} onBringForward={roomEditor.onBringForward} onSendBackward={roomEditor.onSendBackward} onFlip={roomEditor.onFlip} onResetItem={roomEditor.onResetItem} onToggleSnap={roomEditor.onToggleSnap} onResetRoom={roomEditor.onResetRoom} onExport={() => void roomEditor.onExport()} onDone={toggleRoomEditor}/>}
            <div className="bb8-feed-top"><span className="bb8-feed-badge"><span className="bb8-status-dot"/> {night ? 'NIGHT VISION' : playdate.present ? 'DROID PLAYDATE' : visiting.length ? 'BUDDY VISIT' : 'NURSERY VIEW'}</span><time dateTime={new Date(now).toISOString()}>{new Date(now).toLocaleTimeString([], { hour12: false })} <small>LOCAL</small></time></div>
            <div className="bb8-feed-bottom"><span><Moon size={15}/> {status.title}</span><div className="bb8-view-buttons">{theatre && !fullscreen && <button onClick={() => setTheatre(false)} aria-label="Exit theatre mode" title="Exit theatre mode"><Minimize2 size={18}/></button>}<button onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit fullscreen' : theatre ? 'Open fullscreen' : 'Open theatre mode'} title={fullscreen ? 'Exit fullscreen' : theatre ? 'Fullscreen' : 'Theatre mode'}>{fullscreen ? <Minimize2 size={18}/> : <Maximize2 size={18}/>}</button></div></div>
            <span className="bb8-camera-corner bb8-corner-left"/><span className="bb8-camera-corner bb8-corner-right"/>
            {panel && <button type="button" className="bb8-panel-exit" onClick={() => onStreamPanel(false)}>Exit stream</button>}
            {panel && <label className="bb8-panel-zoom">Room<input type="range" min="0" max="100" value={streamZoom} aria-label="Stream zoom" onChange={event => changeStreamZoom(Number(event.target.value))}/>BB-8</label>}
          </div>
          <div className={`bb8-controls-drawer ${controlsOpen ? 'is-open' : ''}`}><button type="button" className="bb8-controls-toggle" aria-expanded={controlsOpen} onClick={() => setControlsOpen(open => !open)}><span>Nursery controls</span><ChevronDown size={16}/></button><div className="bb8-controls"><button className={sound ? 'is-active' : ''} onClick={toggleSound} aria-pressed={sound}>{sound ? <Volume2 size={19}/> : <VolumeX size={19}/>}<span>Sound <small>{sound ? 'on' : 'off'}</small></span></button><button className={night ? 'is-active' : ''} onClick={() => setNight(!night)} aria-pressed={night}>{night ? <Sun size={19}/> : <Moon size={19}/>}<span>Night vision</span></button><button onClick={saveSnapshot}><Camera size={19}/><span>Snapshot</span></button><button className={roomEditing ? 'is-active' : ''} onClick={toggleRoomEditor} aria-pressed={roomEditing} aria-label={roomEditing ? 'Done editing the room' : 'Edit room'} title={roomEditing ? 'Close the room editor' : 'Arrange the nursery. A draft stays in this browser until you export it.'}>{roomEditing ? <Check size={19}/> : <Pencil size={19}/>}<span>{roomEditing ? 'Done' : 'Edit room'}</span></button><button type="button" className={panel ? 'is-active' : ''} onClick={() => onStreamPanel(!panel)} aria-pressed={panel} aria-label={panel ? 'Exit streaming mode' : 'Streaming mode'} title="Fill this window with the droid for a stream side panel. Hover the picture, or press Escape, to leave."><Tv size={19}/><span>Stream</span></button><div className="bb8-controls-note"><span className="bb8-status-dot"/> {lullaby ? 'Lullaby playing' : 'All cozy here'}</div></div>
          <label className="bb8-volume">Nursery volume <input type="range" min="0" max="100" value={volume} onChange={event => setVolume(Number(event.target.value))}/><span>{volume}%</span></label>
          <a className="bb8-sound-workshop-link" href={`${resident === 'bb9e' ? '/bb9' : '/bb8'}?sound-workshop=1`}>✦ Make your own droid sounds</a>{' '}
          <TalkButton resident={resident} /></div>
        </section>
        <aside className="bb8-sidebar">
          <section className="bb8-status-card"><div className="bb8-card-label"><span>LITTLE ONE’S STATUS</span><Heart size={16}/></div><div className="bb8-sleep-icon"><Moon size={29}/><span>✦</span></div><h2>{status.title}</h2><p>{status.detail}</p><div className="bb8-status-pills"><span><Check size={13}/> Safe & snug</span>{resident === 'bb9e' && <span><Heart size={13}/> Means well · Very loved</span>}<span><BatteryFull size={15}/> {activity === 'sleeping' && playdate.present ? 'Recharging together' : visiblePastime ? 'Learning & playing' : activity === 'sleeping' ? 'Recharging' : activity === 'idle' ? 'Daydreaming' : activity === 'busy' ? 'Exploring' : 'Ready to play'}</span></div><div className="bb8-reading-row"><div><span>Room temperature</span><strong>22<small>°C</small></strong></div><div><span>Battery</span><strong>{Math.round(battery.level)}<small>%</small>{activity === 'sleeping' && <BatteryCharging className="bb8-charging-icon" size={20} role="img" aria-label="Battery charging"/>}</strong></div></div><small className="bb8-pretend-label">Simulated battery · charges asleep, drains awake</small></section>
          <section className="bb8-care-card"><p className="bb8-eyebrow">A LITTLE LOVE GOES A LONG WAY</p><h2>Be there, from anywhere.</h2><button className="bb8-hello-button" onClick={sayHello}><Heart size={18}/> Say hello to {droidName} <span>↗</span></button><button className={`bb8-lullaby-button ${lullaby ? 'is-active' : ''}`} onClick={toggleLullaby} aria-pressed={lullaby}><Music2 size={18}/><span>{lullaby ? 'Pause the lullaby' : audioStarted ? 'Resume the lullaby' : 'Start nursery audio'}</span><span className="bb8-music-bars" aria-hidden="true"><i/><i/><i/></span></button><p>{audioStarted ? 'An evolving lullaby, with little noises in his own time.' : 'Audio starts automatically. If your browser pauses it, tap anywhere to begin.'}</p></section>
        </aside>
      <div className="bb8-after-nursery">
      <BB8Terminal droidName={droidName} event={log[0]} status={status.title} lullaby={lullaby} night={night} onHello={sayHello} onLullaby={toggleLullaby} onNight={() => setNight(!night)}/>
      <section className="bb8-journal"><div className="bb8-journal-heading"><div><p className="bb8-eyebrow">THE LITTLE MOMENTS</p><h2>Nursery notes</h2></div><span>Saved on this device</span></div><div className="bb8-log" aria-label="Recent nursery activity">{log.slice(0, 4).map((entry, i) => <article key={`${entry.time}-${i}`}><span className="bb8-log-icon">{entry.text.includes('lullaby') ? <Music2 size={16}/> : entry.text.includes('snapshot') ? <Camera size={16}/> : <Moon size={16}/>}</span><div><p>{entry.text}</p><time dateTime={new Date(entry.time).toISOString()}>{new Date(entry.time).toLocaleDateString([], { month: 'short', day: 'numeric' })} · {clock(entry.time)}</time></div></article>)}</div>{milestones.length > 0 && <div className="bb8-milestones"><h3>Little firsts ✦</h3><p>His little achievements, remembered on this device.</p>{milestones.map(entry => <p key={entry.text}><span>★</span> {entry.text} <time dateTime={new Date(entry.time).toISOString()}>{new Date(entry.time).toLocaleDateString([], {month:'short', day:'numeric'})}</time></p>)}</div>}</section>
      </div>
      </div>
          <CheerMode name={droidName} paused={activity === 'sleeping'} volume={volume} onStart={() => { if (batteryRef.current.level > 15) chooseActivity('up'); }} onEncourage={cheerForYou}/>
          <div className="bb8-play-controls"><label htmlFor="bb8-play-choice">Little adventures</label><select id="bb8-play-choice" value={visiblePastime?.id || ''} onChange={event => { const next = littleActivities.find(item => item.id === event.target.value); if (next) choosePastime(next); else chooseActivity(activity); }}><option value="">Let him surprise you</option>{littleActivities.filter(item => !item.id.startsWith('idle-') && (!playdate.present || playdateActivities.includes(item.id))).map(item => <option key={item.id} value={item.id} disabled={Boolean(surpriseUnavailableReason(item.id,{hasDroidFriend:playdate.present,hasBuddies:visiting.length>0,hasGarden:world.gardenTended === true,projectFinished:world.projectStage === 3})) || (item.id === 'memory-shelf' && !world.keepsakes.length) || (item.id.startsWith('playdate-') && !playdate.present) || (item.id === 'secret-handshake' && !playdate.present && !visiting.length) || eventMoments.includes(item.id) || (item.id === 'charged' && battery.level < 100) || ((item.id === 'sharing' || item.id === 'buddy-greeting' || item.id === 'buddy-ritual') && visiting.length === 0)}>{item.label}{surpriseUnavailableReason(item.id,{hasDroidFriend:playdate.present,hasBuddies:visiting.length>0,hasGarden:world.gardenTended === true,projectFinished:world.projectStage === 3}) ? ` (${surpriseUnavailableReason(item.id,{hasDroidFriend:playdate.present,hasBuddies:visiting.length>0,hasGarden:world.gardenTended === true,projectFinished:world.projectStage === 3})})` : ''}{item.id.startsWith('playdate-') && !playdate.present ? ' (invite the other droid)' : ''}{eventMoments.includes(item.id) ? ' (automatic)' : ''}{(item.id === 'sharing' || item.id === 'buddy-greeting' || item.id === 'buddy-ritual') && !visiting.length ? ' (invite a buddy)' : ''}{item.id === 'charged' && battery.level < 100 ? ' (at 100%)' : ''}</option>)}</select><small>{'He picks his own adventures between naps.'}</small></div>
          <div className="bb8-play-controls"><label htmlFor="bb8-window-choice">Window view</label><select id="bb8-window-choice" value={windowChoice} onChange={event => setWindowChoice(event.target.value as SolarWindowId | 'auto')}><option value="auto">Explore the solar system</option>{solarWindowBodies.map(body => <option key={body.id} value={body.id}>{body.name}</option>)}</select><small>{solarWindowBodies.find(body => body.id === windowBody)!.name} outside · {windowChoice === 'auto' ? 'a new view every 90 seconds' : 'your chosen little view'}</small></div>
          <div className="bb8-routine-controls" role="group" aria-label={`${droidName} activity`}><span>Little droid routine</span><div>{activityChoices.map(choice => <button key={choice.value} aria-pressed={activity === choice.value} onClick={() => chooseActivity(choice.value)}>{choice.label}</button>)}</div><small>{'Changes on his own, too.'}</small></div>
          <p className="bb8-feed-caption"><Sparkles size={14}/> A fan-made animated nursery. Activity and readings are pretend. Weather outfits use a rough network location, or Chicago when that lookup cannot run.</p>
      {/* Google Photos stays hidden; this album uses only locally chosen images. */}
      <CustomAlbum album={customAlbum} droidName={droidName}/>
      <fieldset className="dad-paused-nursery-controls" aria-label="Nursery adventures">
      <WorldPanel world={world} sleeping={activity === 'sleeping'} hasFriend={playdate.present} onNickname={saveNickname} onMoment={id => { const next = littleActivities.find(item=>item.id===id); if(next) choosePastime(next); }}/>
      <DroidPlaydateControls resident={resident} present={playdate.present} automatic={playdate.automatic} surprise={playdate.surprise} sleeping={activity === 'sleeping'} onInvite={playdate.toggleInvitation} onAutomatic={playdate.toggleAutomatic} onMoment={id => { const next = littleActivities.find(item => item.id === id); if (next) choosePastime(next); }}/>
      <BuddyVisits onRitual={partner=>choosePastime(littleActivities.find(item=>item.id==='buddy-ritual')!,partner)} onGreet={playdate.present ? undefined : partner => choosePastime(littleActivities.find(item => item.id === 'buddy-greeting')!, partner)} onHandshake={playdate.present ? undefined : partner => choosePastime(littleActivities.find(item => item.id === 'secret-handshake')!, partner)} droidName={droidName} visiting={visiting} sleeping={activity === 'sleeping'} automatic={buddyVisits.automatic} surprise={!!buddyVisits.automaticVisitor} onAutomatic={buddyVisits.toggleAutomatic} onChange={buddyVisits.changeVisitors}/>
      <StuffedAnimals shelf={plushShelf} now={now} onToggle={toggleFriend} onRefresh={refreshFriends}/>
      </fieldset>
      <div className="bb8-bottom-note"><span>Made for the love of a little droid.</span><a href={profile.link} target="_blank" rel="noreferrer">Meet {droidName} <ArrowUpRight size={14}/></a></div>
    </main>
    <footer className="bb8-footer"><span>Independent fan experience · BB-8, BB-9E and Star Wars belong to Lucasfilm.</span><span>Available whenever you visit. Animation and audio run while this page is open.</span></footer>
    <div className={`bb8-toast ${message ? 'is-visible' : ''}`} role="status" aria-live="polite">{message}</div>
  </div>;
}
