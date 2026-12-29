// Three hill lines. Each is the top edge of the block it sits on.
const LINES = [
  "M-20 78C240 10 560 -4 860 46S1300 112 1460 44",
  "M-20 40C200 104 520 116 800 62S1260 -8 1460 34",
  "M-20 88C160 60 360 6 640 10S1180 112 1460 82",
];

/** The cut-paper hill along the top of a block. `fill` is the block's own colour. */
export default function Edge({ fill, line = 0 }: { fill: string; line?: number }) {
  return (
    <svg className="edge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
      <path d={`${LINES[line % LINES.length]}V122H-20Z`} style={{ fill }} />
      <path className="piece" d={LINES[line % LINES.length]} fill="none" />
    </svg>
  );
}
