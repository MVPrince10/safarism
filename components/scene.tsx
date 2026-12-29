import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import Edge from "./edge";
import Menu from "./menu";

/* The logo's landscape, redrawn. Colours and the sun's place come from the store's clock (globals.css). */

function Acacia({ line = false }: { line?: boolean }) {
  return (
    <svg className={line ? "tree tree-under" : "tree"} viewBox="0 0 600 480" aria-hidden>
      <g className={line ? "tree-line" : undefined} style={{ fill: "var(--front)" }}>
        <path d="M34 210C12 204 14 178 40 172C44 150 78 136 104 144C110 116 150 102 178 111C190 83 238 73 264 88C286 65 336 65 356 90C386 77 426 90 438 114C468 107 500 122 506 147C538 145 570 165 562 188C584 201 568 224 544 221C506 214 486 233 452 228C428 246 392 226 366 238C340 250 318 230 292 240C262 250 236 230 206 238C178 246 158 228 128 236C96 242 82 214 34 210Z" />
        <path d="M250 482C274 440 276 396 262 356C236 322 180 288 108 224L126 216C194 262 244 288 280 322C282 294 272 262 246 228L266 224C290 256 302 286 305 318C318 288 322 260 318 226L338 226C344 268 340 300 328 332C366 294 418 262 474 214L492 222C440 284 374 324 342 362C334 400 344 442 372 482Z" />
        <path d="M168 262C160 250 150 240 138 230L156 228C170 240 180 256 188 274Z" />
      </g>
    </svg>
  );
}

const STARS_A = "M90 70h.1M260 150h.1M470 60h.1M640 190h.1M830 90h.1M1010 40h.1M1220 170h.1M1390 80h.1M170 290h.1M560 330h.1";
const STARS_B = "M40 190h.1M190 40h.1M360 230h.1M560 110h.1M730 30h.1M920 210h.1M1130 100h.1M1310 30h.1M1340 270h.1M400 380h.1M760 300h.1";

function Sun() {
  return (
    <div className="sun" aria-hidden>
      <svg className="moon" viewBox="0 0 100 100" width="100%" height="100%">
        <path d="M62 4A47 47 0 1 0 96 66A38 38 0 0 1 62 4Z" fill="var(--sun)" />
      </svg>
    </div>
  );
}

function Birds() {
  return (
    <svg className="birds" viewBox="0 0 150 100">
      <path d="M2 62C16 54 26 60 32 70C38 62 50 60 62 64C50 66 42 74 40 84C32 88 26 84 27 78C24 68 14 62 2 62ZM76 40C92 34 102 38 107 48C116 34 128 28 146 26C132 34 122 46 118 60C108 66 102 62 103 56C100 46 92 40 76 40ZM22 8C32 6 38 10 42 17C48 10 56 8 66 9C56 13 50 20 47 28C41 31 37 28 38 24C36 16 30 11 22 8Z" />
    </svg>
  );
}

function SkyArt({ home }: { home: boolean }) {
  return (
    <div className="scene-art" aria-hidden>
      <svg className="stars" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMin slice" fill="none" stroke="#fbf6ea" strokeLinecap="round">
        <path className="t" d={STARS_A} strokeWidth="7" />
        <path className="t" d={STARS_B} strokeWidth="4.5" />
      </svg>
      {!home && <><Sun /><Birds /></>}
    </div>
  );
}

function Hills({ squash = false }: { squash?: boolean }) {
  return (
    <svg className="hills" aria-hidden viewBox="0 0 1440 420" preserveAspectRatio={squash ? "none" : "xMidYMin slice"}>
      <path className="piece" style={{ fill: "var(--ridge-far)" }} d="M480 260L980 66Q1014 52 1048 66L1460 220V430H480Z" />
      <path className="piece" style={{ fill: "var(--ridge)" }} d="M-20 180L420 58Q452 48 484 62L1060 300V430H-20Z" />
      <path className="piece" style={{ fill: "var(--hill)" }} d="M-20 300C260 216 520 240 780 330V430H-20Z" />
      <path className="piece" style={{ fill: "var(--hill)" }} d="M420 430C640 290 1020 180 1460 214V430Z" />
    </svg>
  );
}

function Mark() {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="flex items-center gap-2.5">
      <Image src="/brand/mark.png" alt="" width={74} height={46} sizes="74px" priority className="logo" />
      <span className="font-display leading-none">
        <span className="block text-[1.45rem]">Safari</span>
        <span className="mt-0.5 block text-[0.67rem]">Supermarket</span>
      </span>
    </Link>
  );
}

/**
 * The top of every page: sky, sun, ridges, hills.
 * `home` fills the screen and stands the acacia on the front hill, where
 * `front` holds the open line and the buttons. Other pages get a short strip
 * that ends in a hill the colour of the page.
 */
export default function Scene({ children, front, kind = "page", ground = "var(--color-cream)" }: { children: ReactNode; front?: ReactNode; kind?: "home" | "page"; ground?: string }) {
  const home = kind === "home";
  return (
    <div className={`scene scene-${kind}`}>
      <SkyArt home={home} />
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-4 sm:px-8 sm:pt-6">
        {home ? <p className="max-w-[13rem] text-lg leading-tight font-semibold sm:max-w-none">African and international groceries</p> : <Mark />}
        <nav aria-label="Main" className="hidden items-center gap-8 text-lg font-semibold lg:flex">
          <Link href="/products" className="underline-offset-8 hover:underline">Find a food</Link>
          <a href="#visit" className="underline-offset-8 hover:underline">Hours</a>
          <Link href="/contact" className="underline-offset-8 hover:underline">Contact</Link>
          <a href={site.phoneHref} className="tabular-nums underline-offset-8 hover:underline">{site.phone}</a>
        </nav>
        <Menu art={<><Sun /><Hills squash /></>} />
      </header>
      <div className="mx-auto w-full relative z-10 max-w-7xl flex-1 px-5 sm:px-8">{children}</div>
      {home ? (
        <div className="front">
          <Sun />
          <Birds />
          <Hills />
          <Acacia line />
          <Edge fill="var(--front)" />
          <Acacia />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-28">{front}</div>
        </div>
      ) : (
        <div className="page-ground"><Hills squash /><Edge fill={ground} line={1} /></div>
      )}
    </div>
  );
}
