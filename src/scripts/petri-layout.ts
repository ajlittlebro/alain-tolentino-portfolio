/** Drawing of the net, once for wide screens and once for phones. Tokens are placed relative to the centre of a place. */
import type { PLACES, TransitionId } from './petri-engine';

export type PlaceId = (typeof PLACES)[number];
type Anchor = 'start' | 'middle' | 'end';
type Text = [x: number, y: number, anchor?: Anchor];

interface Layout {
  width: number;
  height: number;
  places: Record<PlaceId, { x: number; y: number; w: number; h: number; label: Text }>;
  transitions: Record<TransitionId, { x: number; y: number; w: number; guard?: Text }>;
  /** An arc without text moves one plain token. Path in the direction of the arrow; `t` and `dir` say which transition moves tokens along it. */
  arcs: { t: TransitionId; dir: 'in' | 'out'; d: string; text: string; at: Text }[];
}

export const BAR = 46;

export const wide: Layout = {
  width: 1120,
  height: 490,
  places: {
    slots: { x: 285, y: 80, w: 80, h: 80, label: [285, 30] },
    queue: { x: 285, y: 240, w: 160, h: 84, label: [285, 188] },
    free: { x: 690, y: 80, w: 100, h: 80, label: [690, 30] },
    printing: { x: 690, y: 240, w: 176, h: 84, label: [690, 188] },
    paper: { x: 890, y: 410, w: 80, h: 80, label: [890, 472] },
    done: { x: 1066, y: 240, w: 88, h: 88, label: [1066, 306] },
  },
  transitions: {
    submit: { x: 75, y: 240, w: 122 },
    start: { x: 480, y: 240, w: 110, guard: [480, 284] },
    page: { x: 690, y: 410, w: 132, guard: [690, 455] },
    finish: { x: 900, y: 240, w: 116 },
    refill: { x: 1046, y: 410, w: 134, guard: [1046, 455] },
  },
  arcs: [
    { t: 'submit', dir: 'in', d: 'M245 80H75V217', text: '', at: [160, 70] },
    { t: 'start', dir: 'out', d: 'M462 217V80H325', text: '', at: [394, 70] },
    { t: 'submit', dir: 'out', d: 'M136 230H206', text: 'q + j', at: [170, 220] },
    { t: 'submit', dir: 'in', d: 'M206 252H136', text: 'q', at: [170, 272] },
    { t: 'start', dir: 'in', d: 'M364 230H425', text: 'q', at: [394, 220] },
    { t: 'start', dir: 'out', d: 'M425 252H364', text: 'q − j', at: [394, 272] },
    { t: 'start', dir: 'in', d: 'M640 80H498V217', text: 'p', at: [570, 70] },
    { t: 'start', dir: 'out', d: 'M535 240H602', text: 'p, j, n', at: [567, 230] },
    { t: 'finish', dir: 'out', d: 'M900 217V80H740', text: 'p', at: [820, 70] },
    { t: 'finish', dir: 'in', d: 'M778 240H842', text: 'p, j, 0', at: [809, 230] },
    { t: 'finish', dir: 'out', d: 'M958 240H1022', text: 'j', at: [989, 230] },
    { t: 'page', dir: 'in', d: 'M678 282V387', text: 'p, j, k', at: [668, 340, 'end'] },
    { t: 'page', dir: 'out', d: 'M702 387V282', text: 'p, j, k − 1', at: [712, 340, 'start'] },
    { t: 'page', dir: 'in', d: 'M851 400H756', text: 's', at: [803, 390] },
    { t: 'page', dir: 'out', d: 'M756 420H851', text: 's − 1', at: [803, 440] },
    { t: 'refill', dir: 'in', d: 'M929 400H979', text: 's', at: [953, 390] },
    { t: 'refill', dir: 'out', d: 'M979 420H929', text: '10', at: [953, 440] },
  ],
};

export const tall: Layout = {
  width: 360,
  height: 748,
  places: {
    slots: { x: 44, y: 150, w: 68, h: 68, label: [56, 100, 'start'] },
    queue: { x: 190, y: 150, w: 156, h: 76, label: [272, 155, 'start'] },
    free: { x: 316, y: 362, w: 78, h: 60, label: [356, 242, 'end'] },
    printing: { x: 185, y: 362, w: 170, h: 80, label: [94, 346, 'end'] },
    paper: { x: 95, y: 600, w: 72, h: 72, label: [138, 605, 'start'] },
    done: { x: 250, y: 600, w: 76, h: 76, label: [250, 656] },
  },
  transitions: {
    submit: { x: 190, y: 40, w: 116 },
    start: { x: 190, y: 250, w: 104, guard: [178, 294, 'end'] },
    page: { x: 95, y: 486, w: 122, guard: [101, 456, 'end'] },
    finish: { x: 250, y: 486, w: 104 },
    refill: { x: 95, y: 714, w: 134, guard: [172, 719, 'start'] },
  },
  arcs: [
    { t: 'submit', dir: 'in', d: 'M44 116V40H132', text: '', at: [88, 31] },
    { t: 'start', dir: 'out', d: 'M138 250H44V184', text: '', at: [90, 241] },
    { t: 'submit', dir: 'out', d: 'M200 63V112', text: 'q + j', at: [208, 94, 'start'] },
    { t: 'submit', dir: 'in', d: 'M180 112V63', text: 'q', at: [172, 94, 'end'] },
    { t: 'start', dir: 'in', d: 'M200 188V227', text: 'q', at: [208, 212, 'start'] },
    { t: 'start', dir: 'out', d: 'M180 227V188', text: 'q − j', at: [172, 212, 'end'] },
    { t: 'start', dir: 'in', d: 'M316 332V250H242', text: 'p', at: [324, 294, 'start'] },
    { t: 'start', dir: 'out', d: 'M190 273V322', text: 'p, j, n', at: [198, 302, 'start'] },
    { t: 'finish', dir: 'out', d: 'M302 486H316V392', text: 'p', at: [324, 440, 'start'] },
    { t: 'finish', dir: 'in', d: 'M238 401V463', text: 'p, j, 0', at: [246, 437, 'start'] },
    { t: 'finish', dir: 'out', d: 'M250 509V562', text: 'j', at: [258, 541, 'start'] },
    { t: 'page', dir: 'in', d: 'M109 388V463', text: 'p, j, k', at: [101, 434, 'end'] },
    { t: 'page', dir: 'out', d: 'M129 463V400', text: 'p, j, k − 1', at: [137, 437, 'start'] },
    { t: 'page', dir: 'in', d: 'M85 566V509', text: 's', at: [77, 541, 'end'] },
    { t: 'page', dir: 'out', d: 'M105 509V566', text: 's − 1', at: [113, 541, 'start'] },
    { t: 'refill', dir: 'in', d: 'M85 634V691', text: 's', at: [77, 666, 'end'] },
    { t: 'refill', dir: 'out', d: 'M105 691V634', text: '10', at: [113, 666, 'start'] },
  ],
};
