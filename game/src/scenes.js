// The Lighthouse Keeper's Last Night — the three scenes.
//
// Each scene is a painted SVG backdrop plus the hotspots that live on it.
// Hotspot positions are percentages of the stage. A hotspot's `kind` says
// how the rules answer it: take it, talk to them, walk through it, or look
// at it. `accepts` names the inventory item that solves it, and what
// happens when the right one is used.

export const SCENES = {
  cottage: {
    id: 'cottage',
    name: "The keeper's cottage",
    art: `
<svg viewBox="0 0 1280 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a3a26"/><stop offset="1" stop-color="#3a2416"/>
    </linearGradient>
    <linearGradient id="storm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2a4a"/><stop offset="1" stop-color="#0d1626"/>
    </linearGradient>
    <radialGradient id="fireglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffb347" stop-opacity="0.9"/>
      <stop offset="0.6" stop-color="#ff7b2f" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#ff7b2f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lampglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="560" fill="url(#wall)"/>
  <rect y="470" width="1280" height="90" fill="#2c1a0e"/>
  <rect y="470" width="1280" height="6" fill="#1d1007"/>
  <ellipse cx="640" cy="510" rx="330" ry="26" fill="#6b3f22" opacity="0.8"/>
  <ellipse cx="640" cy="512" rx="230" ry="16" fill="#8a5a30" opacity="0.6"/>
  <g>
    <rect x="90" y="90" width="240" height="200" rx="10" fill="#241608"/>
    <rect x="104" y="104" width="212" height="172" rx="6" fill="url(#storm)"/>
    <circle cx="272" cy="150" r="26" fill="#f4ead2"/>
    <circle cx="262" cy="144" r="22" fill="#fbf6e6"/>
    <path d="M120 260 L150 200 L180 250 L210 190 L240 245 L270 200 L300 255" stroke="#7fa3c8" stroke-width="3" fill="none" opacity="0.7"/>
    <path d="M120 250 L300 250" stroke="#0d1626" stroke-width="4"/>
    <path d="M210 104 L210 276 M104 190 L316 190" stroke="#241608" stroke-width="8"/>
  </g>
  <g>
    <rect x="960" y="180" width="220" height="290" fill="#4a4a52"/>
    <rect x="975" y="195" width="190" height="260" fill="#2e2e33"/>
    <ellipse cx="1070" cy="330" rx="150" ry="150" fill="url(#fireglow)"/>
    <path d="M1030 420 q10 -70 40 -95 q30 25 40 95 q-15 20 -40 20 q-25 0 -40 -20z" fill="#ff9a2f"/>
    <path d="M1050 420 q5 -45 20 -60 q15 15 20 60 q-10 12 -20 12 q-10 0 -20 -12z" fill="#ffd23f"/>
    <rect x="950" y="165" width="240" height="18" fill="#6b4a2a"/>
  </g>
  <g>
    <rect x="380" y="330" width="260" height="140" fill="#4a2c14"/>
    <rect x="370" y="318" width="280" height="16" rx="6" fill="#6b4222"/>
    <rect x="410" y="360" width="200" height="70" rx="6" fill="#5d3a1c"/>
    <circle cx="510" cy="395" r="9" fill="#d8b25e"/>
    <path d="M470 300 q-8 -28 6 -34 q10 -4 14 6 q6 14 -4 28z" fill="#3f5a3a"/>
    <ellipse cx="478" cy="330" rx="16" ry="6" fill="#2c4426"/>
  </g>
  <g>
    <rect x="700" y="120" width="180" height="350" rx="8" fill="#4a2c14"/>
    <rect x="716" y="140" width="148" height="110" rx="4" fill="#5d3a1c"/>
    <rect x="716" y="266" width="148" height="110" rx="4" fill="#5d3a1c"/>
    <rect x="716" y="392" width="148" height="60" rx="4" fill="#5d3a1c"/>
    <circle cx="790" cy="195" r="7" fill="#d8b25e"/>
    <circle cx="790" cy="321" r="7" fill="#d8b25e"/>
    <circle cx="790" cy="422" r="7" fill="#d8b25e"/>
  </g>
  <g>
    <rect x="1180" y="80" width="90" height="390" rx="6" fill="#3d2412"/>
    <circle cx="1196" cy="280" r="7" fill="#d8b25e"/>
  </g>
  <g>
    <circle cx="360" cy="150" r="8" fill="#8a6a3a"/>
    <path d="M360 158 q-14 22 2 34 q10 8 18 -2 q6 -14 -4 -26z" fill="#d8b25e"/>
    <circle cx="368" cy="188" r="5" fill="#b08d3e"/>
  </g>
  <g id="wren">
    <path d="M180 470 q-14 -120 6 -190 q12 -40 34 -40 q22 0 34 40 q20 70 6 190z" fill="#1f4d4a"/>
    <path d="M214 240 q-16 -26 6 -34 q22 -8 28 18 q-6 22 -34 16z" fill="#14332f"/>
    <circle cx="222" cy="232" r="9" fill="#e8c39a"/>
    <ellipse cx="262" cy="380" rx="34" ry="34" fill="url(#lampglow)"/>
    <rect x="252" y="362" width="20" height="34" rx="4" fill="#2c2c30"/>
    <rect x="256" y="368" width="12" height="22" fill="#ffd23f"/>
    <path d="M246 396 l6 10 l6 -10z" fill="#8a6a3a"/>
  </g>
  <g id="mara">
    <path d="M1000 470 q-8 -90 18 -140 q14 -28 42 -28 q28 0 42 28 q26 50 18 140z" fill="#7a2e22"/>
    <circle cx="1102" cy="288" r="16" fill="#d9b48f"/>
    <path d="M1086 276 q16 -18 32 0 q-4 -16 -16 -16 q-12 0 -16 16z" fill="#cfc8bd"/>
    <path d="M1060 330 q42 -26 84 0 l-8 26 q-34 -18 -68 0z" fill="#e8dcc8"/>
  </g>
</svg>`,
    hotspots: [
      {
        id: 'oil-can', kind: 'take', x: 38, y: 58, label: 'Oil can',
        gives: 'oil',
        took: 'An oil can, half full. The lamp will need this — and so will that drawer, by the look of it.',
        nextHint: 'The drawer sticks. Try the oil can on it.',
      },
      {
        id: 'drawer', kind: 'take', x: 62, y: 62, label: 'Stuck drawer',
        needs: 'drawerOiled',
        blocked: 'Stuck fast. The wood has swollen with the damp — it will not budge.',
        hint: 'Something slick might free it. The oil can, maybe.',
        gives: 'matches',
        took: 'Inside: a dry box of matches. Now the lamp can be lit — once its wick has oil.',
        nextHint: "The lamp's wick is dry. Oil first, then a match.",
        accepts: {
          oil: {
            set: 'drawerOiled',
            said: 'A drop of oil on the runners — the drawer sighs open.',
            nextHint: 'Something inside. Take a look.',
          },
        },
      },
      {
        id: 'key-hook', kind: 'take', x: 28, y: 30, label: 'Brass key',
        gives: 'key',
        took: 'The brass key, warm from the fire. It fits the cottage door — and the lamp room, Mara says.',
        nextHint: 'The door is locked. The brass key should open it.',
      },
      {
        id: 'door', kind: 'door', x: 94, y: 52, label: 'Cottage door',
        needs: 'doorUnlocked',
        blocked: 'Locked. Mara keeps it bolted against the storm.',
        hint: 'The brass key hangs by the fire.',
        to: 'cliff',
        arriveHint: 'The cliff path. The lighthouse stands ahead, its lamp dark.',
        accepts: {
          key: {
            set: 'doorUnlocked',
            goto: 'cliff',
            said: 'The key turns. Cold air rushes in — the storm, and the dark lighthouse.',
            nextHint: 'Follow the path to the lighthouse.',
          },
        },
      },
      { id: 'mara', kind: 'talk', x: 84, y: 62, label: 'Mara, the keeper' },
    ],
  },

  cliff: {
    id: 'cliff',
    name: 'The cliff path',
    art: `
<svg viewBox="0 0 1280 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1626"/><stop offset="0.6" stop-color="#16263f"/><stop offset="1" stop-color="#0a1424"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#12303a"/><stop offset="1" stop-color="#081820"/>
    </linearGradient>
    <linearGradient id="tower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e8e2d4"/><stop offset="0.5" stop-color="#f4efe2"/><stop offset="1" stop-color="#c9c0ac"/>
    </linearGradient>
    <radialGradient id="lampglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd23f" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#ffd23f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="560" fill="url(#night)"/>
  <circle cx="1080" cy="90" r="34" fill="#f4ead2"/>
  <circle cx="1068" cy="82" r="28" fill="#fbf6e6"/>
  <ellipse cx="300" cy="80" rx="180" ry="34" fill="#0a1424" opacity="0.9"/>
  <ellipse cx="700" cy="50" rx="220" ry="30" fill="#0a1424" opacity="0.8"/>
  <rect y="330" width="1280" height="230" fill="url(#sea)"/>
  <path d="M0 360 q80 -14 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0" stroke="#3d7a8a" stroke-width="4" fill="none" opacity="0.7"/>
  <path d="M0 430 q100 -12 200 0 t200 0 t200 0 t200 0 t200 0 t200 0" stroke="#2a5a68" stroke-width="4" fill="none" opacity="0.6"/>
  <path d="M0 500 q120 -10 240 0 t240 0 t240 0 t240 0 t240 0" stroke="#1e4653" stroke-width="4" fill="none" opacity="0.5"/>
  <g>
    <path d="M180 330 l30 -40 l14 40 q-22 8 -44 0z" fill="#0a1424"/>
    <rect x="196" y="262" width="6" height="34" fill="#0a1424"/>
    <rect x="210" y="272" width="6" height="26" fill="#0a1424"/>
    <circle cx="200" cy="300" r="3" fill="#ffd23f"/>
  </g>
  <path d="M0 560 L0 480 L260 430 L520 470 L760 440 L1280 470 L1280 560z" fill="#131c26"/>
  <path d="M120 560 q60 -60 160 -80 q140 -30 260 10 q120 40 240 0 l60 70z" fill="#2c2a20" opacity="0.9"/>
  <path d="M760 470 q60 -30 120 -26 q90 6 160 30 l40 86 H760z" fill="#1c1a14"/>
  <g>
    <path d="M830 470 L850 180 L930 180 L950 470z" fill="url(#tower)"/>
    <rect x="845" y="240" width="90" height="34" fill="#a33327"/>
    <rect x="852" y="360" width="76" height="34" fill="#a33327"/>
    <rect x="838" y="150" width="104" height="34" fill="#2e2e33"/>
    <rect x="848" y="158" width="84" height="20" fill="#0d1626"/>
    <rect x="832" y="140" width="116" height="12" fill="#1c1c20"/>
    <rect x="872" y="60" width="36" height="82" fill="#3a3a40"/>
    <rect x="880" y="68" width="20" height="66" fill="#0d1626"/>
    <circle cx="890" cy="52" r="10" fill="#c9c0ac"/>
    <rect x="872" y="470" width="36" height="60" fill="#3d2412"/>
  </g>
  <g>
    <path d="M60 520 q40 -60 120 -70 q100 -12 190 20 l30 50z" fill="#3d2c1c"/>
    <rect x="90" y="470" width="34" height="26" fill="#ffd23f" opacity="0.85"/>
  </g>
  <path d="M120 300 l14 -44 M180 290 l10 -40 M240 300 l14 -44 M300 290 l10 -40 M360 300 l14 -44 M420 290 l10 -40 M480 300 l14 -44 M540 290 l10 -40 M600 300 l14 -44 M660 290 l10 -40 M720 300 l14 -44 M780 290 l10 -40 M840 300 l14 -44 M900 290 l10 -40 M960 300 l14 -44 M1020 290 l10 -40 M1080 300 l14 -44 M1140 290 l10 -40 M1200 300 l14 -44" stroke="#7fa3c8" stroke-width="2" opacity="0.45"/>
  <g id="wren">
    <path d="M300 520 q-12 -100 5 -160 q10 -34 28 -34 q18 0 28 34 q17 60 5 160z" fill="#1f4d4a"/>
    <circle cx="333" cy="316" r="8" fill="#e8c39a"/>
    <ellipse cx="372" cy="420" rx="28" ry="28" fill="#ffe9a8" opacity="0.5"/>
    <rect x="363" y="404" width="18" height="30" rx="4" fill="#2c2c30"/>
    <rect x="367" y="410" width="10" height="18" fill="#ffd23f"/>
  </g>
</svg>`,
    hotspots: [
      {
        id: 'ship', kind: 'look', x: 16, y: 52, label: 'The ship Gull',
        look: 'The Gull, fighting the storm — her own lamps are out. She steers by our light, and there is none.',
        hint: 'The lamp room is at the top of the tower.',
        flag: 'lookedShip',
      },
      {
        id: 'tower-door', kind: 'door', x: 70, y: 86, label: 'Lighthouse door',
        to: 'lamp',
        arriveHint: 'The lamp room. The great lamp waits, cold and dry.',
      },
      {
        id: 'tower-lamp', kind: 'look', x: 70, y: 14, label: 'The dark lamp room',
        look: 'The lamp room, dark at the top of the tower. No light has shone from it tonight.',
        hint: 'Climb the tower.',
        flag: 'lookedLamp',
      },
      {
        id: 'cottage-back', kind: 'door', x: 10, y: 84, label: 'Back to the cottage',
        to: 'cottage',
        arriveHint: 'Back in the warm cottage.',
      },
    ],
  },

  lamp: {
    id: 'lamp',
    name: 'The lamp room',
    art: `
<svg viewBox="0 0 1280 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a2a30"/><stop offset="1" stop-color="#141418"/>
    </linearGradient>
    <linearGradient id="storm2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2a4a"/><stop offset="1" stop-color="#0d1626"/>
    </linearGradient>
    <radialGradient id="lamplit" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff3c4" stop-opacity="0.95"/>
      <stop offset="0.5" stop-color="#ffd23f" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#ffd23f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lampglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd23f" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#ffd23f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="560" fill="url(#room)"/>
  <path d="M0 0 L1280 0 L1280 560 L0 560 Q0 200 0 0z" fill="none"/>
  <g>
    <rect x="70" y="90" width="180" height="220" rx="8" fill="#101018"/>
    <rect x="84" y="104" width="152" height="192" rx="4" fill="url(#storm2)"/>
    <circle cx="200" cy="150" r="18" fill="#f4ead2"/>
    <path d="M90 280 L230 280 M160 104 L160 296" stroke="#101018" stroke-width="6"/>
  </g>
  <g>
    <rect x="1030" y="90" width="180" height="220" rx="8" fill="#101018"/>
    <rect x="1044" y="104" width="152" height="192" rx="4" fill="url(#storm2)"/>
    <path d="M1050 260 q40 -20 80 0 t80 0" stroke="#3d7a8a" stroke-width="3" fill="none" opacity="0.8"/>
    <path d="M1050 280 q40 -16 80 0 t80 0" stroke="#2a5a68" stroke-width="3" fill="none" opacity="0.7"/>
    <path d="M1038 280 L1198 280 M1118 104 L1118 296" stroke="#101018" stroke-width="6"/>
  </g>
  <rect y="470" width="1280" height="90" fill="#1c1a16"/>
  <path d="M1080 560 L1180 470 L1280 470 L1280 560z" fill="#2c2822"/>
  <path d="M1100 540 L1200 470 M1140 550 L1220 480" stroke="#3a342a" stroke-width="4"/>
  <g class="beam" opacity="0">
    <path d="M640 300 L1180 120 L1280 200 L640 340z" fill="#ffe9a8" opacity="0.35"/>
    <path d="M640 300 L100 180 L40 240 L640 340z" fill="#ffe9a8" opacity="0.22"/>
  </g>
  <g>
    <ellipse cx="640" cy="520" rx="220" ry="18" fill="#0c0c0e"/>
    <rect x="590" y="440" width="100" height="80" fill="#6b5a2e"/>
    <rect x="570" y="420" width="140" height="24" rx="6" fill="#8a7338"/>
    <rect x="600" y="300" width="80" height="120" rx="10" fill="#3a3a40"/>
    <rect x="612" y="316" width="56" height="88" rx="6" fill="#1c2836"/>
    <g class="flame" opacity="0">
      <ellipse cx="640" cy="360" rx="90" ry="90" fill="url(#lamplit)"/>
      <path d="M640 396 q-16 -40 0 -70 q16 30 0 70z" fill="#ffd23f"/>
      <path d="M640 392 q-8 -22 0 -38 q8 16 0 38z" fill="#fff3c4"/>
    </g>
    <rect x="604" y="280" width="72" height="22" rx="6" fill="#8a7338"/>
    <circle cx="640" cy="268" r="8" fill="#d8b25e"/>
  </g>
  <g id="wren">
    <path d="M220 520 q-12 -100 5 -160 q10 -34 28 -34 q18 0 28 34 q17 60 5 160z" fill="#1f4d4a"/>
    <circle cx="253" cy="316" r="8" fill="#e8c39a"/>
    <ellipse cx="292" cy="420" rx="28" ry="28" fill="#ffe9a8" opacity="0.5"/>
    <rect x="283" y="404" width="18" height="30" rx="4" fill="#2c2c30"/>
    <rect x="287" y="410" width="10" height="18" fill="#ffd23f"/>
  </g>
</svg>`,
    hotspots: [
      {
        id: 'great-lamp', kind: 'look', x: 50, y: 62, label: 'The great lamp',
        look: 'The great lamp. The wick is dry as bone — oil first, then a flame.',
        hint: 'The wick needs oil before a flame.',
        accepts: {
          oil: {
            set: 'lampOiled',
            count: false,
            said: 'Oil soaks into the wick, dark and ready.',
            nextHint: 'Now strike a match.',
          },
          matches: {
            needs: 'lampOiled',
            blocked: 'The wick is dry — a match would flare and die. Oil it first.',
            hint: 'The wick needs oil before a flame.',
            win: true,
          },
        },
      },
      {
        id: 'lamp-window', kind: 'look', x: 14, y: 32, label: 'The storm window',
        look: 'Through the glass: the Gull, a black shape on a black sea. She is closer than she was.',
        hint: 'Light the lamp.',
      },
      {
        id: 'stairs', kind: 'door', x: 92, y: 86, label: 'Stairs down',
        to: 'cliff',
        arriveHint: 'Back down the cliff path.',
      },
    ],
  },
};
