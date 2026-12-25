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
