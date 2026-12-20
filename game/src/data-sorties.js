// SQUALLRUNNER content tables: 9 sorties x 3 objectives = 27, 3 aircraft,
// 18 refits (6 bays x 3 tiers), 24 feats, 4 squall fronts, 8 sea-breeze lifts.
export const DISPATCHER = { name: 'MARA VOSS', call: 'TIDEWATCH', lines: {
  start: 'Tidewatch: squall line is moving. Your call at every front, runner.',
  gate: 'Tidewatch: clean gate. Combo is money — do not throw it away.',
  miss: 'Tidewatch: gate missed. Combo gone. Fly the next one angry.',
  front: 'Tidewatch: FRONT AHEAD. Push through or divert — decide NOW.',
  push: 'Tidewatch: through the teeth of it. Hull is screaming, clock is yours.',
  divert: 'Tidewatch: diverting wide. Fuel burns, combo dies, hull lives.',
  lift: 'Tidewatch: sea-breeze lift under you. Throttle back, save the fuel.',
  final: 'Tidewatch: final approach. Four whites, then two and two. Land it.',
  land: 'Tidewatch: wheels down. Ledger time.',
  lowfuel: 'Tidewatch: fuel is a rumor now. Land or swim.',
}};

export const AIRCRAFT = [
  { id:'kestrel', name:'KESTREL K-2', role:'Balanced courier', speed:132, hull:100, fuel:150, agility:1.0, color:'#f4f7f5', accent:'#e4572e' },
  { id:'albatross', name:'ALBATROSS A-9', role:'Long-leg tanker', speed:118, hull:130, fuel:210, agility:0.82, color:'#fdf3d8', accent:'#1d7874' },
  { id:'dart', name:'DART D-1', role:'Glass sprinter', speed:158, hull:72, fuel:110, agility:1.28, color:'#e8f4ff', accent:'#7c3aed' },
];

export const SORTIES = [
  { name:'Dawn Ferry', place:'Port Sable → Gull Rock', gates:6, time:150, fronts:1, wind:0.4, sky:'dawn',
    objectives:['Thread 6 harbour gates','Keep combo x3 or better','Land with 40 L spare'] },
  { name:'Clinic Run', place:'Gull Rock → St. Brine', gates:7, time:155, fronts:1, wind:0.6, sky:'morning',
    objectives:['Deliver serum through 7 gates','Push through one front','Hull above 70% at landing'] },
  { name:'Lighthouse Mail', place:'St. Brine → Far Lantern', gates:7, time:150, fronts:2, wind:0.8, sky:'golden',
    objectives:['7 gates along the light chain','Ride 2 sea-breeze lifts','Beat 2:10 on the clock'] },
  { name:'Squall Ledger', place:'Far Lantern → Port Sable', gates:8, time:160, fronts:2, wind:1.0, sky:'golden',
    objectives:['8 gates, combo never below x2','One push, one divert','Score 9,000 or more'] },
  { name:'Regatta Cover', place:'Port Sable → Nine Buoys', gates:8, time:150, fronts:2, wind:1.1, sky:'noon',
    objectives:['8 gates over the race fleet','Clean gate streak of 5','Land on the first approach'] },
  { name:'Night Post', place:'Nine Buoys → Cinder Cay', gates:8, time:165, fronts:2, wind:1.2, sky:'dusk',
    objectives:['8 lit gates in the dark','Fuel under 25 L burned per gate','Hull above 55%'] },
  { name:'The Long Diversion', place:'Cinder Cay → Westmark', gates:9, time:180, fronts:3, wind:1.3, sky:'morning',
    objectives:['9 gates across the strait','Divert twice, push once','Combo x5 at any point'] },
  { name:'Harbourmaster', place:'Westmark → Port Sable', gates:9, time:170, fronts:3, wind:1.5, sky:'golden',
    objectives:['9 gates, zero misses','Push through every front','Score 14,000 or more'] },
  { name:'Squallrunner', place:'The whole coast, one tank', gates:10, time:190, fronts:4, wind:1.7, sky:'dawn',
    objectives:['10 gates, one tank of fuel','Combo x6 held to landing','Grade S on the ledger'] },
];

export const REFITS = [
  { bay:'Hull', name:'Riveted Skin', cost:400, effect:'+15 hull' },
  { bay:'Hull', name:'Storm Plating', cost:900, effect:'+30 hull, push damage -30%' },
  { bay:'Hull', name:'Titanium Keel', cost:1800, effect:'+50 hull, push damage -55%' },
  { bay:'Tank', name:'Ferry Bladder', cost:350, effect:'+30 L fuel' },
  { bay:'Tank', name:'Wing Tanks', cost:850, effect:'+60 L, divert burn -20%' },
  { bay:'Tank', name:'Droptank Rig', cost:1700, effect:'+100 L, divert burn -40%' },
  { bay:'Engine', name:'Tuned Carburettor', cost:450, effect:'+6 kt cruise' },
  { bay:'Engine', name:'Turbocharger', cost:1000, effect:'+12 kt, climb +20%' },
  { bay:'Engine', name:'Racing Prop', cost:1900, effect:'+20 kt, combo window +1 s' },
  { bay:'Wings', name:'Vortex Strakes', cost:400, effect:'Agility +10%' },
  { bay:'Wings', name:'Long Tips', cost:950, effect:'Lift columns +50% stronger' },
  { bay:'Wings', name:'Gull Dihedral', cost:1750, effect:'Agility +25%, turbulence -40%' },
  { bay:'Radio', name:'Clear Channel', cost:300, effect:'Front warning 4 s earlier' },
  { bay:'Radio', name:'Mara on Speed-Dial', cost:800, effect:'Decision window +3 s' },
  { bay:'Radio', name:'Weather Radar', cost:1600, effect:'Shows exact push damage before you choose' },
  { bay:'Cargo', name:'Padded Racks', cost:350, effect:'Gate score +10%' },
  { bay:'Cargo', name:'Express Stamps', cost:900, effect:'Combo multiplier +0.5 per step' },
  { bay:'Cargo', name:'Golden Manifest', cost:2000, effect:'All score +25%' },
];

export const FEATS = [
  'First Gate','Combo x3','Combo x5','Combo x8','Clean Sweep','Through the Teeth',
  'Wide and Alive','Two Whites Two Reds','Greased Landing','Fuel Fumes','Hull at 10%',
  'Lift Rider','Dawn Patrol','Night Post','Ledger S','Ledger A','Nine Sorties',
  'All Three Aircraft','Full Refit Bay','No Misses','Push Every Front','Divert Every Front',
  'Under the Clock','Squallrunner',
];

export const FRONTS = ['SQUALL FRONT','RAIN WALL','GUST LINE','HAIL VEIL'];
export const LIFTS = 8;
export const gradeFor = (score) => score >= 15000 ? 'S' : score >= 11500 ? 'A' : score >= 8500 ? 'B' : score >= 5500 ? 'C' : 'D';
