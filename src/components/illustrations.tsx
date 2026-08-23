import type { SVGProps } from "react";

/**
 * Placeholder "specimen" illustrations, ported from the gallery_2.html
 * mockup. This is Phase 1's actual art direction (a catalogued-specimen
 * look), not a stand-in apologized for — swapping a given item to real
 * photography later is a data change (see GalleryItem.illustration).
 */
export type IllustrationKey =
  | "tee"
  | "hoodie"
  | "tote"
  | "cushion"
  | "sign"
  | "key"
  | "patch"
  | "board"
  | "wall"
  | "gift";

type IllustrationProps = SVGProps<SVGSVGElement>;

function Tee(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 400" {...props}>
      <rect width="320" height="400" fill="var(--illu-bg, #ECEAE3)" />
      <path
        d="M110 96l-46 26 16 40 26-13v128h108V149l26 13 16-40-46-26c-8 16-24 24-40 24s-32-8-40-24z"
        fill="#fff"
        stroke="#33332D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="132" y="188" width="56" height="56" rx="6" fill="#2447D6" />
      <path d="M144 216h32M160 200v32" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Hoodie(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 360" {...props}>
      <rect width="320" height="360" fill="var(--illu-bg, #ECEAE3)" />
      <path
        d="M112 92c8 20 40 20 48 0 30 6 52 24 60 44l-24 28-16-10v122H92V154l-16 10-24-28c8-20 30-38 60-44z"
        fill="#fff"
        stroke="#33332D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M112 92c6 22 42 40 48 40s42-18 48-40"
        fill="none"
        stroke="#33332D"
        strokeWidth="3"
      />
      <rect x="118" y="220" width="84" height="46" rx="8" fill="none" stroke="#33332D" strokeWidth="3" />
      <path d="M150 132v34M170 132v34" stroke="#2447D6" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Tote(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 400" {...props}>
      <rect width="320" height="400" fill="var(--illu-bg, #ECEAE3)" />
      <rect x="86" y="130" width="148" height="188" rx="6" fill="#fff" stroke="#33332D" strokeWidth="3" />
      <path d="M120 130v-22a40 40 0 0 1 80 0v22" fill="none" stroke="#33332D" strokeWidth="3" />
      <circle cx="160" cy="212" r="30" fill="none" stroke="#2447D6" strokeWidth="4" />
      <path d="M160 196v32M144 212h32" stroke="#2447D6" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Cushion(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 320" {...props}>
      <rect width="320" height="320" fill="var(--illu-bg, #ECEAE3)" />
      <rect x="72" y="72" width="176" height="176" rx="26" fill="#fff" stroke="#33332D" strokeWidth="3" />
      <path
        d="M72 100c14 8 14 132 0 148M248 100c-14 8-14 132 0 148"
        fill="none"
        stroke="#33332D"
        strokeWidth="2"
      />
      <path d="M120 160h80M160 120v80" stroke="#2447D6" strokeWidth="6" strokeLinecap="round" />
      <circle cx="160" cy="160" r="46" fill="none" stroke="#2447D6" strokeWidth="3" strokeDasharray="6 8" />
    </svg>
  );
}

function Sign(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 230" {...props}>
      <rect width="320" height="230" fill="var(--illu-bg, #ECEAE3)" />
      <rect x="58" y="52" width="204" height="126" rx="12" fill="#EBDBC6" stroke="#8A5A2B" strokeWidth="3" />
      <circle cx="82" cy="76" r="6" fill="#fff" stroke="#8A5A2B" strokeWidth="2" />
      <circle cx="238" cy="76" r="6" fill="#fff" stroke="#8A5A2B" strokeWidth="2" />
      <path d="M96 108h128M96 130h128M96 152h84" stroke="#B24A22" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Key(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 320" {...props}>
      <rect width="320" height="320" fill="var(--illu-bg, #ECEAE3)" />
      <rect x="96" y="112" width="128" height="96" rx="16" fill="#DCE9F0" stroke="#33332D" strokeWidth="3" />
      <circle cx="120" cy="136" r="9" fill="none" stroke="#33332D" strokeWidth="3" />
      <circle cx="120" cy="98" r="18" fill="none" stroke="#8A8B81" strokeWidth="4" />
      <path d="M150 184c8-30 44-30 52 0" fill="none" stroke="#B24A22" strokeWidth="4" />
      <path d="M176 132l-14 40h28l-14-40z" fill="#B24A22" />
    </svg>
  );
}

function Patch(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 320" {...props}>
      <rect width="320" height="320" fill="var(--illu-bg, #ECEAE3)" />
      <path
        d="M160 74l70 24v52c0 46-34 76-70 96-36-20-70-50-70-96V98l70-24z"
        fill="#E7D3B8"
        stroke="#7A4A24"
        strokeWidth="3"
      />
      <path
        d="M160 88l58 20v44c0 38-28 63-58 80"
        fill="none"
        stroke="#7A4A24"
        strokeWidth="1.5"
        strokeDasharray="4 5"
      />
      <path d="M132 150h56M160 128v52" stroke="#B24A22" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Board(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 230" {...props}>
      <rect width="320" height="230" fill="var(--illu-bg, #ECEAE3)" />
      <path
        d="M74 78h172a14 14 0 0 1 14 14v46a14 14 0 0 1-14 14H74a30 30 0 0 1 0-74z"
        fill="#E9D6B8"
        stroke="#8A5A2B"
        strokeWidth="3"
      />
      <circle cx="92" cy="115" r="8" fill="none" stroke="#8A5A2B" strokeWidth="3" />
      <path d="M132 100h96M132 115h96M132 130h60" stroke="#B24A22" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M120 88v54M148 88v54" stroke="#c9ab7e" strokeWidth="1.5" />
    </svg>
  );
}

function Wall(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 400" {...props}>
      <rect width="320" height="400" fill="var(--illu-bg, #ECEAE3)" />
      <g fill="none" stroke="#8A5A2B" strokeWidth="3">
        <path d="M160 70l52 30v60l-52 30-52-30v-60z" fill="#E9D6B8" />
        <path d="M160 200l52 30v60l-52 30-52-30v-60z" fill="#EBDBC6" />
      </g>
      <path
        d="M160 70v60M108 100l52 30 52-30M160 200v60M108 230l52 30 52-30"
        stroke="#B24A22"
        strokeWidth="2.5"
        fill="none"
      />
    </svg>
  );
}

function Gift(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 320 320" {...props}>
      <rect width="320" height="320" fill="var(--illu-bg, #ECEAE3)" />
      <rect x="86" y="128" width="148" height="112" rx="8" fill="#E9D6B8" stroke="#8A5A2B" strokeWidth="3" />
      <rect x="78" y="104" width="164" height="34" rx="6" fill="#EBDBC6" stroke="#8A5A2B" strokeWidth="3" />
      <path d="M160 104v136" stroke="#B24A22" strokeWidth="5" />
      <path d="M120 168h80M120 190h56" stroke="#B24A22" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M160 104c-18-2-30-14-30-24 18-4 30 10 30 24zM160 104c18-2 30-14 30-24-18-4-30 10-30 24z"
        fill="#B24A22"
      />
    </svg>
  );
}

export const ILLUSTRATIONS: Record<IllustrationKey, (props: IllustrationProps) => React.JSX.Element> = {
  tee: Tee,
  hoodie: Hoodie,
  tote: Tote,
  cushion: Cushion,
  sign: Sign,
  key: Key,
  patch: Patch,
  board: Board,
  wall: Wall,
  gift: Gift,
};
