// One small object from each project's own demo, in that demo's colours. They share no style on purpose.
const heights = [5, 11, 20, 13, 25, 16, 7, 12, 22, 9, 5];

/** A torn-off ticket. */
export const TicketIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <g transform="rotate(-14 32 32)">
      <path fill="#111" d="M4 15h14a4 4 0 0 0 8 0h34a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H26a4 4 0 0 0-8 0H4a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3z" />
      <path stroke="#fff" strokeWidth="2" strokeDasharray="3 3.4" d="M22 22v21" />
      <path fill="none" stroke="#fff" strokeWidth="4.5" d="M33 32l7 7 13-14" />
    </g>
  </svg>
);

/** The open folder with flags on the page. */
export const ContractIcon = () => (
  <svg viewBox="0 0 64 70" aria-hidden="true">
    <path fill="#1c3a31" d="M0 4h20l5 6h27v60H0z" />
    <path fill="#fff" d="M6 16h40v48H6z" />
    <path fill="#a9b3af" d="M11 23h22v2.5H11zM11 30h28v2.5H11zM11 44h28v2.5H11zM11 51h17v2.5H11z" />
    <path fill="#ffcf33" d="M38 20h26l-5 6 5 6H38z" />
    <path fill="#d93f3f" d="M42 41h22l-5 6 5 6H42z" />
  </svg>
);

/** The sound of a call: the caller in green, then the receptionist. */
export const CallIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#f4a9b2" />
    {heights.map((h, i) => <path key={i} stroke={i < 5 ? '#07573b' : '#43101f'} strokeWidth="3" strokeLinecap="round" d={`M${9.5 + i * 4.5} ${32 - h / 1.4}V${32 + h / 1.4}`} />)}
  </svg>
);

/** A receipt just torn off, curling at the bottom. */
export const ReceiptIcon = () => (
  <svg viewBox="0 0 64 72" aria-hidden="true">
    <path fill="#ffd84d" d="M14 4l4.5-4 4.5 4 4.5-4 4.5 4 4.5-4 4.5 4 4.5-4 4.5 4v52c0 9-5 15-13 15H10c7 0 9-6 9-15z" transform="rotate(5 32 36)" />
    <path fill="#c79a00" d="M4 57h30c0 9 2 14 7 15H15C8 72 4 66 4 57z" transform="rotate(5 32 36)" />
    <g fill="none" stroke="#111" strokeWidth="2" transform="rotate(5 32 36)"><path d="M23 14h12M41 14h4M23 21h8M41 21h4M23 28h10M41 28h4" /><path strokeDasharray="2 2" d="M23 36h22" /><path strokeWidth="5" d="M23 45h8M36 45h9" /></g>
  </svg>
);

/** A shop front whose goods are its sales. */
export const ShopIcon = () => (
  <svg viewBox="0 0 64 60" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => <path key={i} fill={i % 2 ? '#f6d9d3' : '#d93a20'} d={`M${i * 12.8} 0h12.8v16a6.4 6.4 0 0 1-12.8 0z`} />)}
    <path fill="#111" d="M7 44h13v16H7zM25.5 34h13v26h-13zM44 28h13v32H44z" />
  </svg>
);

/** A video frame with an Albanian letter, marked the way the demo marks unsure words. */
export const SubtitleIcon = () => (
  <svg viewBox="0 0 64 44" aria-hidden="true">
    <path fill="#141a30" d="M0 0h64v44H0z" />
    <g fill="none" stroke="#fff" strokeWidth="4.5"><path d="M23 23.5h17.5a8.8 8.8 0 1 0-3 6.700" /></g>
    <path fill="#fff" d="M25 5h5v5h-5zM34 5h5v5h-5z" />
    <path fill="#ffb020" d="M18 37h28v3H18z" />
  </svg>
);

/** The marks of one buyer's tenders: tall ones went abroad. */
export const MarksIcon = () => (
  <svg viewBox="0 0 64 56" aria-hidden="true">
    {[1, 1, 0, 1, 1, 1, 0, 1].map((m, i) => <path key={i} fill={m ? '#cf1259' : '#14264b'} d={`M${i * 8.4} ${m ? 0 : 34}h5v${m ? 56 : 22}h-5z`} />)}
  </svg>
);

/** The back of a shipping container. */
export const ContainerIcon = () => (
  <svg viewBox="0 0 64 60" aria-hidden="true">
    <path fill="#a32c1e" d="M0 0h64v60H0z" /><path fill="#7d1f14" d="M5 6h25v48H5zM34 6h25v48H34z" />
    <path stroke="#c9503f" strokeWidth="3" d="M10 6v48M17.5 6v48M25 6v48M39 6v48M46.5 6v48M54 6v48" /><path stroke="#fff" strokeWidth="2.5" d="M28 3v54M36 3v54M23 32h5M36 32h5" />
  </svg>
);

/** A car at the barrier. */
export const BarrierIcon = () => (
  <svg viewBox="0 0 64 52" aria-hidden="true">
    <path fill="#17233a" d="M0 8h7v44H0z" /><path fill="#fff" stroke="#b01e2e" strokeWidth="1.5" d="M4 11h59v7H4z" /><path fill="#b01e2e" d="M12 11h9l-4 7H8zM30 11h9l-4 7h-9zM48 11h9l-4 7h-9z" />
    <path fill="#17233a" d="M14 45V35l8-3 7-9h18l7 9 9 3v10z" /><path fill="#f8f9f3" d="M27 32l4-5h6v5zM40 27h5l4 5h-9z" /><circle cx="25" cy="45" r="6" fill="#17233a" stroke="#fff" strokeWidth="2" /><circle cx="52" cy="45" r="6" fill="#17233a" stroke="#fff" strokeWidth="2" />
  </svg>
);

/** A house in winter, with the stove on. */
export const ChimneyIcon = () => (
  <svg viewBox="0 0 64 66" aria-hidden="true">
    <path fill="#b9924a" d="M46 24c-9-9 5-13 0-24 12 4 20 15 9 24z" /><path fill="#a65a41" d="M44 26h11v18H44zM0 46l30-25 30 25z" /><path fill="#dccaa6" d="M6 44h48v22H6z" /><path fill="#ffc04d" d="M15 50h10v9H15zM35 50h10v9H35z" />
  </svg>
);

/** A shelf price tag. */
export const TagIcon = () => (
  <svg viewBox="0 0 64 46" aria-hidden="true">
    <path fill="#ffd91a" d="M0 0h64v46H0z" /><path fill="none" stroke="#241f2b" strokeWidth="6" d="M10 8h6v25" /><path fill="none" stroke="#241f2b" strokeWidth="3.5" d="M25 9h9L28 20M39 9h6v10h-6z" />
    <path fill="#241f2b" d="M25 27h2v12h-2zM29 27h4v12h-4zM35 27h1.500v12H35zM39 27h3v12h-3zM44 27h1.500v12H44zM48 27h4v12h-4zM54 27h2v12h-2z" />
  </svg>
);

/** A copper wafer with the few chips that work. */
export const WaferIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#d28d5f" /><circle cx="32" cy="32" r="28" fill="#26150f" />
    {[[24, 12], [34, 12], [14, 22], [24, 22], [34, 22], [44, 22], [14, 32], [24, 32], [34, 32], [44, 32], [24, 42], [34, 42]].map(([x, y], i) => <path key={i} fill={[1, 3, 8].includes(i) ? '#5fd0b3' : '#8b6350'} d={`M${x - 2} ${y - 1}h8v8h-8z`} />)}
  </svg>
);

/** The step bracket, hottest where it bends. */
export const BracketIcon = () => (
  <svg viewBox="0 0 64 60" aria-hidden="true">
    <path fill="#2437b4" d="M0 43l14-7 17 8v9l-14 7-17-9z" /><path fill="#5466dc" d="M31 44l13-7v9l-13 7z" /><path fill="#ffb52e" d="M25 13l19 8v24l-19-8z" /><path fill="#e2402b" d="M25 13l19 8v6l-19-8z" />
    <path fill="#c5cbe6" d="M25 10l17-9 22 9-19 10z" /><path fill="#8f99cc" d="M25 10l20 10v5L25 15zM45 20l19-10v5L45 25z" />
  </svg>
);

/** The drawing sign for a resistor, between two gold pads. */
export const PadIcon = () => (
  <svg viewBox="0 0 64 40" aria-hidden="true">
    <path fill="none" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" d="M12 20h6l3.500-10 6 20 6-20 6 20 6-20 3.500 10h3" />
    <circle cx="8" cy="20" r="5.500" fill="#fff" stroke="#e0a52f" strokeWidth="5" /><circle cx="56" cy="20" r="5.500" fill="#fff" stroke="#e0a52f" strokeWidth="5" />
  </svg>
);

/** A battery seen as its stack of plates. */
export const PlatesIcon = () => (
  <svg viewBox="0 0 64 62" aria-hidden="true">
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} fill={i < 3 ? '#4fc3ab' : '#0f1c19'} d={`M2 ${12 + i * 7}h44l14-10v5L46 ${17 + i * 7}H2z`.replace('l14-10v5L', `L60 ${2 + i * 7}v5L`)} />)}
  </svg>
);

/** Atoms under a press. */
export const PressIcon = () => (
  <svg viewBox="0 0 64 66" aria-hidden="true">
    <path fill="#240c36" d="M25 0h14v14h19v7H6v-7h19zM2 60h60v6H2z" />
    {[[14, 51], [32, 51], [50, 51], [23, 36], [41, 36]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={i === 1 || i === 3 ? '#54445f' : '#b9a0de'} />)}
  </svg>
);

/** Smoke bending around a warm wedge. */
export const SmokeIcon = () => (
  <svg viewBox="0 0 64 48" aria-hidden="true">
    <path fill="#33311d" d="M0 0h64v48H0z" /><path fill="#ff9a2e" d="M18 24l18-12v24z" />
    <path fill="none" stroke="#f6f5ec" strokeWidth="2.500" strokeLinecap="round" d="M4 20c14 0 16-14 34-14 10 0 14 3 22 4M4 28c14 0 16 14 34 14 10 0 14-3 22-4M44 20c6 0 10 1 16 1M44 28c6 0 10-1 16-1" />
  </svg>
);

/** A printed photo of a glacier. */
export const PhotoIcon = () => (
  <svg viewBox="0 0 60 66" aria-hidden="true">
    <g transform="rotate(5 30 33)">
      <path fill="#fff" stroke="#c9ced6" d="M5 4h50v58H5z" />
      <path fill="#8ec5ea" d="M9 8h42v40H9z" />
      <path fill="#3f5f7d" d="M9 40l13-20 9 13 7-9 13 17v7H9z" />
      <path fill="#fff" d="M22 20l6 8.700-4-1-2 4-3-4-3 1zM38 24l5 6.500-4-1-3 2-1.500-3z" />
    </g>
  </svg>
);

/** A bank card with the payment that did not come. */
export const CardIcon = () => (
  <svg viewBox="0 0 66 50" aria-hidden="true">
    <rect width="60" height="40" y="3" rx="5" fill="#2b2f77" />
    <path fill="#12143f" d="M0 11h60v8H0z" />
    <path fill="#e8c46a" d="M7 26h10v8H7z" />
    <path stroke="#fff" strokeWidth="2.500" d="M22 32h16" />
    <circle cx="54" cy="38" r="11" fill="#e5484d" stroke="#fff" strokeWidth="2" />
    <path stroke="#fff" strokeWidth="3" strokeLinecap="round" d="M50 34l8 8M58 34l-8 8" />
  </svg>
);

/** A full shopping basket. */
export const BasketIcon = () => (
  <svg viewBox="0 0 64 60" aria-hidden="true">
    <circle cx="23" cy="17" r="9" fill="#d9432f" />
    <path fill="#e9b949" d="M31 6h11v20H31z" />
    <path fill="#5b8c3a" d="M44 11c7-3 10 2 8 15h-9z" />
    <path fill="#0f766e" d="M2 24h60v7h-3l-5 27H10L5 31H2z" />
    <path stroke="#fff" strokeWidth="3" strokeLinecap="round" d="M20 37l2 14M32 37v14M44 37l-2 14" />
  </svg>
);

/** A house and the electricity it uses over a day. */
export const HomeIcon = () => (
  <svg viewBox="0 0 64 60" aria-hidden="true">
    <path fill="#f2b705" d="M32 1l31 25h-7v33H8V26H1z" />
    <path fill="none" stroke="#3a2a00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M14 46c5 0 5-10 9-10s4 7 9 7 5-19 10-19 4 18 9 20" />
  </svg>
);
