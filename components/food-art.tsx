import type { ReactNode } from "react";
import type { ArtName } from "@/lib/foods";

/*
  The food drawings: cut paper, like the logo. Flat pieces, no gradients, and a
  thick cream line wherever one piece meets the next. Every drawing is a
  240 x 240 square. `Cut` is a piece with the cream edge; its children are
  shading, tucked under that edge.
*/
const C = {
  cream: "#fbf6ea", ink: "#1f3a18", forest: "#2f4a1f", olive: "#5d7a24", leaf: "#7f9c33", lime: "#a9bd4c",
  rust: "#8b4a1c", bark: "#5f3013", sun: "#f2a93b", amber: "#fdbe57", orange: "#dd7426", red: "#a92f17", plum: "#7c2f3a", tan: "#d9a05a", sand: "#efcf94",
};

function Cut({ d, fill, w = 6, children }: { d: string; fill: string; w?: number; children?: ReactNode }) {
  return (
    <>
      <path d={d} fill={fill} />
      {children}
      <path d={d} fill="none" stroke={C.cream} strokeWidth={w} strokeLinejoin="round" />
    </>
  );
}
function Ink({ d, c = C.ink, w = 3 }: { d: string; c?: string; w?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

/* Cassava leaf: seven long fingers on a red stalk. */
const LOBE = "M0 0C-5 -22 -17 -46 -16 -66C-15 -86 -5 -98 0 -108C5 -98 15 -86 16 -66C17 -46 5 -22 0 0Z";
const LOBE_LIT = "M0 0C5 -22 17 -46 16 -66C15 -86 5 -98 0 -108Z";
const LOBES: [number, number][] = [[-128, 0.55], [128, 0.55], [-88, 0.78], [88, 0.78], [-44, 0.94], [44, 0.94], [0, 1]];
function CassavaLeaf({ t, dark, lit }: { t: string; dark: string; lit: string }) {
  return (
    <g transform={t}>
      <Ink d="M0 0C4 26 0 52 -14 78" c={C.cream} w={15} />
      <Ink d="M0 0C4 26 0 52 -14 78" c={C.red} w={6} />
      {LOBES.map(([a, s]) => (
        <g key={a} transform={`rotate(${a}) scale(${s})`}>
          <Cut d={LOBE} fill={dark} w={6 / s} />
          <path d={LOBE_LIT} fill={lit} />
          <Ink d="M0 -6V-92" c={C.cream} w={2} />
        </g>
      ))}
      <circle r="5" fill={C.red} />
    </g>
  );
}

const leaves = (
  <>
    <CassavaLeaf t="translate(168 150) rotate(34) scale(.74)" dark={C.olive} lit={C.leaf} />
    <CassavaLeaf t="translate(98 128) rotate(-10) scale(1.02)" dark={C.ink} lit={C.forest} />
  </>
);

/* A hand of green bananas, curving out from one stump. */
const FINGER = "M-13 0C-30 62 2 132 72 152L84 147L82 133C38 118 14 66 13 0Z";
const bananas = (
  <>
    {[-56, -39, -22, -5, 12, 28].map((a) => (
      <g key={a} transform={`translate(76 40) rotate(${a}) scale(1.02)`}>
        <Cut d={FINGER} fill={C.olive}>
          <path d="M0 0C-4 56 24 116 82 141L82 133C38 118 14 66 13 0Z" fill={C.leaf} />
          <path d="M71 152L73 129L82 133L84 147Z" fill={C.ink} />
        </Cut>
      </g>
    ))}
    <Cut d="M50 50C50 34 56 24 64 14L88 8C98 14 106 24 110 36C98 56 70 64 50 50Z" fill={C.forest} />
    <path d="M64 14L88 8L95 17L59 24Z" fill={C.sand} />
  </>
);

/* Cassava root: long, straight and barky, one cut through to thick white flesh. */
const BARK = "M34 28C44 18 60 20 68 32L178 178C188 194 206 206 224 226C200 220 178 214 160 200L30 62C20 50 24 36 34 28Z";
const root = (
  <>
    <g transform="translate(16 -4)">
      <Cut d={BARK} fill={C.bark}>
        <path d="M30 62C60 80 120 150 224 226C200 220 178 214 160 200Z" fill={C.ink} opacity=".35" />
      </Cut>
      <Ink d="M62 62L76 52M84 92L92 86M98 104L114 92M122 134L132 126M140 152L156 140M78 78L82 75M172 184L182 177" c={C.tan} w={4} />
      <Cut d="M22 24L42 6L62 22L40 44Z" fill={C.tan} />
    </g>
    <g transform="translate(-4 14)">
      <Cut d="M20 118C28 96 54 88 74 98L150 150C172 166 196 178 214 204C186 202 160 200 138 190L40 160C22 152 14 136 20 118Z" fill={C.rust}>
        <path d="M40 160C80 160 140 180 214 204C186 202 160 200 138 190Z" fill={C.bark} />
      </Cut>
      <Ink d="M98 126L88 140M118 138L112 150M136 152L124 168M156 166L150 176M108 158L104 164M172 180L166 188" c={C.bark} w={5} />
      <g transform="rotate(-24 48 130)">
        <ellipse cx="48" cy="130" rx="34" ry="40" fill={C.bark} stroke={C.cream} strokeWidth="6" />
        <ellipse cx="48" cy="130" rx="29.5" ry="35.5" fill="#d98f86" />
        <ellipse cx="48" cy="130" rx="25" ry="31" fill="#fffdf6" />
        <circle cx="48" cy="130" r="3.5" fill={C.tan} />
        <Ink d="M48 118V112M48 142V148M37 130H32M59 130H64" c={C.sand} w={3} />
      </g>
    </g>
  </>
);

/* An open sack of cassava flour, rolled at the top, with a scoop in it. */
const sack = (
  <>
    <Cut d="M150 70L186 8C191 1 203 7 200 16L176 80Z" fill={C.rust} />
    <Cut d="M50 88C70 72 84 50 104 44C116 40 124 48 134 54C154 60 172 74 190 88Z" fill="#fffdf6">
      <path d="M104 44C116 40 124 48 134 54C154 60 172 74 190 88H120C132 74 122 56 104 44Z" fill={C.sand} />
    </Cut>
    <Cut d="M46 100C30 134 22 176 28 210C30 222 38 228 50 228H190C202 228 210 222 212 210C218 176 210 134 194 100Z" fill={C.tan}>
      <path d="M194 100C210 134 218 176 212 210C210 222 202 228 190 228H158C174 190 174 136 162 100Z" fill={C.rust} opacity=".32" />
    </Cut>
    <Cut d="M40 80C76 92 164 92 200 80C212 86 212 106 200 112C164 124 76 124 40 112C28 106 28 86 40 80Z" fill={C.sand} />
    <Ink d="M58 98C62 101 65 104 66 108M92 103C95 106 97 109 97 112M130 104C133 107 134 110 134 113M168 101C170 104 171 107 171 110" c={C.tan} w={4} />
    <Ink d="M70 130C62 156 60 180 64 204M112 134C110 156 110 176 112 194" c={C.sand} w={5} />
  </>
);

/* A bowl of red beans. */
const BEAN = "M-17 2C-20 -9 -10 -15 0 -14C11 -15 20 -9 17 2C15 12 6 13 3 8C1 5 -1 5 -3 8C-6 13 -15 12 -17 2Z";
const BEANS: [number, number, number, string][] = [
  [92, 58, -20, C.red], [124, 48, 12, C.plum], [152, 62, 30, C.red], [70, 80, 24, C.plum], [106, 76, 8, C.red], [138, 82, -24, C.plum], [172, 82, -8, C.red],
  [50, 100, -16, C.red], [84, 100, -8, C.plum], [118, 102, 18, C.red], [154, 104, 8, C.red], [188, 102, 26, C.plum],
];
const beans = (
  <>
    {BEANS.map(([x, y, a, f]) => (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(1.22)`}>
        <Cut d={BEAN} fill={f} w={4} />
        <Ink d="M-3 1H3" c={C.cream} w={4} />
      </g>
    ))}
    <Cut d="M20 112H220C220 166 184 204 148 212L150 226H90L92 212C56 204 20 166 20 112Z" fill={C.orange}><path d="M220 112C220 166 184 204 148 212L150 226H126C160 196 178 156 180 112Z" fill={C.rust} /></Cut>
    <path d="M27 126H213L210 140H30Z" fill={C.cream} />
    <g transform="translate(34 214) rotate(-24) scale(1.1)"><Cut d={BEAN} fill={C.red} w={4} /><Ink d="M-3 1H3" c={C.cream} w={4} /></g>
    <g transform="translate(206 214) rotate(16) scale(1.1)"><Cut d={BEAN} fill={C.plum} w={4} /><Ink d="M-3 1H3" c={C.cream} w={4} /></g>
  </>
);

/* Red palm oil, with the palm fruit it is pressed from. */
function PalmFruit({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Cut d="M0 -25C13 -20 19 -4 15 10C11 23 -11 23 -15 10C-19 -4 -13 -20 0 -25Z" fill={C.orange} w={5}>
        <path d="M0 -25C9 -21 15 -13 16.5 -4C6 2 -6 2 -16.5 -4C-15 -13 -9 -21 0 -25Z" fill={C.red} />
        <path d="M0 -25C6 -22 10 -17 13 -12C5 -8 -5 -8 -13 -12C-10 -17 -6 -22 0 -25Z" fill={C.plum} />
      </Cut>
      <Ink d="M8 6C8 10 7 13 4 15" c={C.sand} w={3} />
    </g>
  );
}
const oil = (
  <>
    <Cut d="M80 12H124V40H80Z" fill={C.forest} />
    <Ink d="M91 20V32M102 20V32M113 20V32" c={C.leaf} w={3} />
    <Cut d="M80 42H124C124 66 158 72 158 104V206C158 220 150 228 138 228H66C54 228 46 220 46 206V104C46 72 80 66 80 42Z" fill={C.sand}>
      <path d="M46 96C76 88 100 104 124 98C136 95 146 93 158 96V206C158 220 150 228 138 228H66C54 228 46 220 46 206Z" fill={C.red} />
      <path d="M118 99C132 96 146 93 158 96V206C158 220 150 228 138 228H112C122 190 124 140 118 99Z" fill={C.orange} />
    </Cut>
    <Ink d="M66 118V178M66 192V196" c={C.cream} w={6} />
    <PalmFruit x={186} y={136} a={-8} />
    <PalmFruit x={168} y={168} a={-26} />
    <PalmFruit x={208} y={168} a={22} />
    <PalmFruit x={150} y={206} a={-40} />
    <PalmFruit x={226} y={204} a={38} />
    <PalmFruit x={188} y={204} a={2} />
  </>
);

/* Sambusa: folded triangles, one bitten open. */
const sambusa = (
  <>
    <Cut d="M116 14C122 8 130 9 134 16L212 124C217 132 213 140 204 141L58 146C48 146 43 138 48 130Z" fill={C.orange}><path d="M125 14C129 11 132 12 134 16L212 124C217 132 213 140 204 141L150 143Z" fill={C.sun} /></Cut>
    <Ink d="M125 16L150 141" c={C.cream} w={4} />
    <Ink d="M96 92L98 93M84 122L87 122M112 116L114 118M160 78L161 80M176 118L179 119M112 62L113 64" c={C.rust} w={6} />
    <Cut d="M30 118C36 110 46 111 51 118L166 212C172 220 168 229 158 229H26C17 229 12 223 13 214Z" fill={C.sun}><path d="M30 118C36 110 46 111 51 118L72 135L26 229C17 229 12 223 13 214Z" fill={C.orange} /></Cut>
    <Ink d="M71 137L28 227" c={C.cream} w={4} />
    <Ink d="M92 176L94 178M76 206L79 206M112 204L114 206" c={C.rust} w={6} />
    <Cut d="M112 168C124 172 120 184 130 186C142 188 136 202 148 204C156 206 154 220 162 230H214C224 230 228 222 223 214L190 164C172 144 128 146 112 168Z" fill={C.bark}><path d="M190 164L223 214C228 222 224 230 214 230H190C196 206 188 178 164 154C174 154 184 158 190 164Z" fill={C.sun} /></Cut>
    <Ink d="M138 170L141 171M158 170L161 172M152 188L155 189M172 186L174 189M168 208L171 209M176 222L178 222" c={C.leaf} w={7} />
    <Ink d="M150 176L151 177M166 198L168 199M160 220L162 220" c={C.orange} w={7} />
  </>
);

/* Mandazi: puffed triangles of fried dough with a pale seam, one torn open. */
const PUFF = "M-10 -44C-2 -52 10 -51 17 -42C32 -26 46 -8 55 10C62 26 54 38 38 39C14 43 -14 43 -38 39C-55 38 -62 25 -54 10C-44 -10 -28 -28 -10 -44Z";
function Puff({ t }: { t: string }) {
  return (
    <g transform={t}>
      <Cut d={PUFF} fill={C.sand}>
        <path d="M-10 -44C-2 -52 10 -51 17 -42C32 -26 46 -8 55 10C50 21 42 25 34 25C12 29 -12 29 -34 25C-44 24 -52 20 -54 10C-44 -10 -28 -28 -10 -44Z" fill={C.tan} />
        <path d="M-6 -44C2 -50 10 -48 15 -41C28 -26 38 -12 45 2C48 12 40 17 30 17C10 20 -8 20 -28 17C-40 16 -46 10 -42 1C-34 -14 -20 -32 -6 -44Z" fill={C.rust} opacity=".4" />
      </Cut>
    </g>
  );
}
const mandazi = (
  <>
    <Cut d="M8 184H232C226 210 190 226 120 226C50 226 14 210 8 184Z" fill={C.forest}>
      <path d="M232 184C226 210 190 226 120 226C160 216 180 204 186 184Z" fill={C.ink} />
    </Cut>
    <Puff t="translate(122 62) rotate(8) scale(1.05)" />
    <Puff t="translate(66 142) rotate(-7) scale(1.05)" />
    <g transform="translate(174 144) rotate(6) scale(1.05)">
      <Cut d={PUFF} fill={C.tan} />
      <Cut d="M-34 -14C-24 -10 -22 -20 -12 -16C-2 -12 2 -22 12 -16C20 -12 28 -18 34 -12C46 0 58 14 55 27C52 38 44 39 38 39C14 43 -14 43 -38 39C-52 38 -60 28 -55 12C-50 0 -42 -10 -34 -14Z" fill={C.sand} w={4} />
      <g fill={C.tan}>
        <ellipse cx="-30" cy="8" rx="9" ry="6" /><ellipse cx="-6" cy="4" rx="7" ry="9" /><ellipse cx="20" cy="4" rx="10" ry="6" /><ellipse cx="38" cy="18" rx="6" ry="7" />
        <ellipse cx="6" cy="24" rx="11" ry="6" /><ellipse cx="-20" cy="26" rx="8" ry="5" /><ellipse cx="-42" cy="24" rx="4" ry="5" /><circle cx="26" cy="29" r="4" />
      </g>
    </g>
  </>
);

/* Milky tea in an enamel mug, with a sprig of tea. */
const tea = (
  <>
    <Cut d="M84 66C70 50 96 42 84 24C80 18 84 10 92 14C114 28 92 44 102 66Z" fill={C.sand} w={5} />
    <Cut d="M124 66C110 46 138 38 126 14C123 8 128 2 135 6C158 24 132 42 142 66Z" fill={C.sand} w={5} />
    <path d="M176 104C216 96 232 116 226 142C221 166 200 180 172 178" fill="none" stroke={C.cream} strokeWidth="27" />
    <path d="M176 104C216 96 232 116 226 142C221 166 200 180 172 178" fill="none" stroke={C.forest} strokeWidth="15" />
    <Cut d="M40 86H184L176 208C175 218 168 224 158 224H66C56 224 49 218 48 208Z" fill={C.forest}><path d="M184 86L176 208C175 218 168 224 158 224H132C146 180 150 130 148 86Z" fill={C.ink} /></Cut>
    <ellipse cx="112" cy="86" rx="73" ry="18" fill={C.sun} stroke={C.cream} strokeWidth="6" />
    <ellipse cx="112" cy="88" rx="60" ry="11" fill={C.tan} />
    <path d="M66 82C84 76 118 75 140 79C120 80 96 84 82 95C74 93 64 90 66 82Z" fill={C.sand} />
    <g transform="translate(94 160) scale(.95)">
      <path d="M0 40C-4 20 -4 10 0 -4" stroke={C.cream} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M0 -2C-14 -16 -12 -34 0 -46C12 -34 14 -16 0 -2Z" fill={C.leaf} />
      <path d="M-4 16C-26 16 -36 2 -38 -14C-20 -14 -6 -2 -4 16Z" fill={C.lime} />
      <path d="M-1 22C20 22 31 8 34 -8C16 -8 2 4 -1 22Z" fill={C.lime} />
    </g>
  </>
);

/* Corn on the cob, husk pulled back. */
const corn = (
  <g transform="rotate(24 120 120)">
    <Cut d="M120 6C152 20 160 74 156 122C154 160 144 190 120 200C96 190 86 160 84 122C80 74 88 20 120 6Z" fill={C.sun} />
    {[-24, -8, 8, 24].map((x, i) =>
      Array.from({ length: 11 }, (_, r) => {
        const y = 28 + r * 13 + (i % 2) * 4;
        const pinch = y < 60 ? 0.62 + (y - 28) / 84 : 1;
        return <rect key={`${x}-${r}`} x={120 + x * pinch - 6.5 * pinch} y={y} width={13 * pinch} height="10.5" rx="4.5" fill={(i * 3 + r * 5) % 7 === 0 ? C.sand : x > 10 ? C.orange : C.amber} />;
      }),
    )}
    <Cut d="M116 226C70 214 48 168 46 92C76 112 104 150 120 200Z" fill={C.leaf} />
    <Cut d="M124 226C170 214 194 172 198 104C166 118 134 152 118 200Z" fill={C.olive} />
    <Cut d="M120 232C92 206 88 176 98 136C124 156 144 190 134 230Z" fill={C.forest} />
    <Ink d="M62 122C80 150 98 184 112 212M184 130C164 152 144 182 132 212M104 158C116 180 120 200 122 220" c={C.lime} w={3} />
    <Cut d="M112 222H136L133 240H115Z" fill={C.sand} />
  </g>
);

/* Peanuts in the shell, one split open. */
const SHELL = "M-78 2C-80 -26 -54 -40 -30 -30C-16 -24 -4 -20 10 -26C34 -38 70 -34 78 -4C84 26 54 44 26 32C10 26 -4 24 -20 32C-48 44 -76 30 -78 2Z";
const peanuts = (
  <>
    <g transform="translate(150 62) rotate(-24)">
      <Cut d={SHELL} fill={C.tan}><path d="M-78 2C-60 16 60 20 78 -4C84 26 54 44 26 32C10 26 -4 24 -20 32C-48 44 -76 30 -78 2Z" fill={C.rust} opacity=".4" /></Cut>
      <Ink d="M-60 -10L-54 -6M-42 -18L-36 -12M-46 6L-40 10M-24 -8L-18 -4M-26 12L-20 15M0 -8L5 -3M0 10L5 13M22 -16L28 -10M20 4L26 9M42 -20L48 -14M42 2L48 7M60 -10L65 -5M34 20L39 22" c={C.bark} w={5} />
    </g>
    <g transform="translate(108 164) rotate(12)">
      <g transform="scale(1.2)"><Cut d={SHELL} fill={C.tan} w={5} /></g>
      <path d="M-82 2C-84 -20 -62 -32 -36 -24C-18 -18 -4 -14 14 -20C40 -32 74 -28 82 -4C86 20 58 36 30 26C12 20 -6 18 -24 26C-54 36 -80 24 -82 2Z" fill={C.sand} />
      <Cut d="M-68 2C-70 -16 -50 -26 -32 -20C-14 -14 -10 8 -22 18C-38 30 -66 20 -68 2Z" fill={C.red} w={4} />
      <Cut d="M12 0C8 -18 28 -28 46 -22C66 -18 76 0 66 14C54 28 18 22 12 0Z" fill={C.red} w={4} />
      <Ink d="M-56 -2C-54 -8 -48 -12 -42 -12M26 -6C30 -12 36 -15 42 -14" c={C.orange} w={5} />
    </g>
    <g transform="translate(206 196) rotate(-30)">
      <Cut d="M-24 0C-24 -15 -10 -20 2 -18C18 -16 26 -8 26 2C26 14 14 19 0 18C-14 17 -24 12 -24 0Z" fill={C.sand} w={5} />
      <Ink d="M-15 0C-4 4 8 4 18 0" c={C.tan} w={3} />
    </g>
  </>
);

/* Sweet potatoes, one cut across. */
const sweetpotato = (
  <>
    <Cut d="M16 110C24 70 66 44 112 42C152 40 186 24 218 22C228 22 230 30 224 38C206 68 190 100 154 116C112 134 66 142 38 136C22 132 14 124 16 110Z" fill={C.plum}><path d="M224 38C206 68 190 100 154 116C112 134 66 142 38 136C96 126 160 92 224 38Z" fill={C.red} /></Cut>
    <Ink d="M58 80C62 78 66 77 70 77M96 62L108 61M72 104L84 103M122 82L132 80M150 60L156 58" c={C.sand} w={4} />
    <Cut d="M12 196C10 188 20 184 32 180C62 160 92 146 128 146C168 146 196 160 200 186C200 212 160 226 118 226C78 226 50 214 30 206C20 204 14 202 12 196Z" fill={C.red}><path d="M30 206C50 214 78 226 118 226C140 226 162 222 178 214C130 214 70 212 30 206Z" fill={C.plum} /></Cut>
    <Ink d="M56 184L66 182M88 166L98 165M92 200L102 200M122 176L128 176" c={C.sand} w={4} />
    <g transform="rotate(-8 184 186)">
      <ellipse cx="184" cy="186" rx="34" ry="41" fill={C.red} stroke={C.cream} strokeWidth="6" />
      <ellipse cx="184" cy="186" rx="27" ry="34" fill={C.sun} />
      <ellipse cx="184" cy="186" rx="18" ry="24" fill="none" stroke={C.orange} strokeWidth="3" strokeDasharray="5 7" />
    </g>
  </>
);

const art: Record<ArtName, ReactNode> = { leaves, bananas, root, sack, beans, oil, sambusa, mandazi, tea, corn, peanuts, sweetpotato };

/** Decorative: the food's name is always in the text beside it. */
export default function FoodArt({ name, className }: { name: ArtName; className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden focusable="false" overflow="visible">
      {art[name]}
    </svg>
  );
}
