// The painter's signs. Drawn once per page here, used by name with <Icon>.
const signs = {
  call: ["0 0 24 24", <path key="p" d="M6.9 1.9c.7-.4 1.5-.2 1.9.5l2.2 3.8c.4.7.2 1.5-.4 2L8.700 9.500c1 2.200 2.900 4.200 5.300 5.500l1.500-1.700c.5-.6 1.300-.7 2-.3l3.700 2.300c.7.4.9 1.200.5 1.900-1.100 2.200-2.900 4.500-5.600 4.700C9.500 22.400 1.900 14.200 2.300 7.400 2.500 4.800 4.600 3.100 6.900 1.900z" />],
  way: ["0 0 24 24", <path key="p" fillRule="evenodd" d="M12 1a8 8 0 0 0-8 8c0 5.800 8 14 8 14s8-8.200 8-14a8 8 0 0 0-8-8zm0 11.200A3.200 3.200 0 1 1 12 5.800a3.200 3.200 0 0 1 0 6.400z" />],
  clock: ["0 0 24 24", <path key="p" fillRule="evenodd" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 3a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm-1.400 2.500h2.800v5l3.400 2.900-1.800 2.100-4.400-3.700z" />],
  find: ["0 0 24 24", <path key="p" fillRule="evenodd" d="M10 1.500a8.500 8.500 0 1 0 5 15.400l5.200 5.200 2.400-2.400-5.300-5.200A8.500 8.500 0 0 0 10 1.500zm0 3.200a5.300 5.300 0 1 1 0 10.600 5.300 5.300 0 0 1 0-10.600z" />],
  back: ["0 0 24 24", <path key="p" d="M11.500 3 2 12l9.500 9v-6H22V9H11.500z" />],
  down: ["0 0 24 24", <path key="p" d="M12 18 2.500 8 5 5.500l7 7.200 7-7.200L21.500 8z" />],
  foods: ["0 0 24 24", <path key="p" d="M2 2h9v9H2zM13 2h9v9h-9zM2 13h9v9H2zM13 13h9v9h-9z" />],
  write: ["0 0 24 24", <path key="p" fillRule="evenodd" d="M1.500 4h21v16h-21zm3.300 2.500L12 12.200l7.200-5.700zM4 9v8.500h16V9l-8 6.300z" />],
  // two people talking: a dark bubble and a light one
  speak: ["0 0 32 28", <g key="p"><path d="M2 1h17a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8.500L5 20v-5H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z" /><path fill="#fff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M14 10h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2v4l-5-4h-8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" /><path d="M15.500 14h12v2h-12zM15.500 18h8v2h-8z" /></g>],
  open: ["0 0 48 48", <g key="p"><path fill="none" stroke="#d8400f" strokeWidth="4.600" strokeLinecap="round" d="M24 3.500v5M24 39.500v5M3.500 24h5M39.500 24h5M9.500 9.500l3.500 3.500M35 35l3.500 3.500M38.500 9.500 35 13M13 35l-3.500 3.500" /><circle cx="24" cy="24" r="11" fill="#d8400f" /></g>],
  shut: ["0 0 48 48", <path key="p" fill="#fff3c4" d="M29 3.500A21 21 0 1 0 44.500 31 17.500 17.500 0 0 1 29 3.500zM38.500 6l1.700 4.300 4.300 1.700-4.300 1.700-1.700 4.300-1.700-4.300-4.300-1.700 4.300-1.700zM32.500 19.500l1.100 2.900 2.900 1.100-2.900 1.100-1.100 2.900-1.100-2.900-2.900-1.100 2.900-1.100z" />],
} as const;

export function IconSheet() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      {Object.entries(signs).map(([name, [viewBox, shape]]) => <symbol key={name} id={`i-${name}`} viewBox={viewBox}>{shape}</symbol>)}
    </svg>
  );
}

export function Icon({ name, className }: { name: keyof typeof signs; className?: string }) {
  return <svg aria-hidden="true" className={className}><use href={`#i-${name}`} /></svg>;
}
