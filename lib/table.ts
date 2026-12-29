// How the foods lie on the home page's table, in reading order. Twelve columns.
// Phone, then wide screen: first column, columns, width of the picture in % of them, how far it slides under what is above (rem).
// Last: the tilt of its card, and how far up the table it lies (rem).
type Place = [col: number, span: number, width: number, slide: number];
export const table: { id: string; phone: Place; wide: Place; tilt: number; up: number }[] = [
  { id: "cassava-leaves", phone: [1, 6, 80, 0.5], wide: [1, 3, 124, 0], tilt: -0.6, up: 1.6 },
  { id: "green-bananas", phone: [7, 6, 100, 0.5], wide: [4, 4, 122, 1.6], tilt: 0.5, up: 0 },
  { id: "beans", phone: [1, 6, 104, 0.6], wide: [8, 5, 106, 0], tilt: -0.4, up: 2.6 },
  { id: "cassava-root", phone: [7, 6, 100, 0.6], wide: [1, 5, 102, 2.6], tilt: 0.5, up: 0 },
  { id: "goat", phone: [1, 6, 100, 0.2], wide: [6, 4, 114, 2.2], tilt: -0.5, up: 2.8 },
  { id: "palm-oil", phone: [7, 6, 100, 0.4], wide: [10, 3, 126, 4.4], tilt: 0.4, up: 0.6 },
  { id: "corn", phone: [1, 6, 114, 0.4], wide: [1, 4, 116, 1.6], tilt: -0.5, up: 3 },
  { id: "mandazi", phone: [7, 6, 104, 0.3], wide: [5, 3, 128, 3.4], tilt: 0.6, up: 0 },
  { id: "sambusa", phone: [1, 6, 112, 0.2], wide: [8, 5, 106, 1.8], tilt: -0.4, up: 1.4 },
  { id: "tea", phone: [7, 6, 100, 0.2], wide: [1, 3, 126, 3.4], tilt: 0.5, up: 2.6 },
  { id: "peanuts", phone: [1, 6, 108, 0.4], wide: [4, 5, 110, 1.6], tilt: -0.5, up: 2.4 },
  { id: "sweet-potatoes", phone: [7, 6, 104, 0.3], wide: [9, 4, 116, 3], tilt: 0.4, up: 0.4 },
  { id: "honey", phone: [1, 6, 108, 0.2], wide: [1, 5, 104, 2.4], tilt: -0.5, up: 2.8 },
  { id: "tomatoes", phone: [7, 6, 104, 0.3], wide: [6, 3, 138, 3.6], tilt: 0.5, up: 3.4 },
  { id: "cassava-flour", phone: [1, 6, 108, 0.4], wide: [9, 4, 112, 2], tilt: -0.4, up: 1.8 },
  { id: "amaranth", phone: [7, 6, 108, 0.1], wide: [1, 5, 112, 3.4], tilt: 0.3, up: 0 },
  { id: "rice", phone: [1, 6, 106, 0.4], wide: [6, 3, 128, 1.6], tilt: -0.5, up: 2.6 },
  { id: "intoryi", phone: [7, 6, 112, 0.2], wide: [9, 4, 118, 3], tilt: 0.5, up: 0.6 },
  { id: "corn-flour", phone: [1, 6, 110, 0.4], wide: [1, 4, 106, 0.8], tilt: -0.5, up: 2.2 },
  { id: "peas", phone: [7, 6, 106, 0.2], wide: [5, 3, 126, 4], tilt: 0.4, up: 0 },
  { id: "sorghum-flour", phone: [1, 7, 102, 0.2], wide: [8, 5, 94, 1.8], tilt: -0.5, up: 1.6 },
  { id: "black-soap", phone: [8, 5, 118, 0], wide: [2, 5, 100, 2.4], tilt: 0.4, up: 0 },
  { id: "millet-flour", phone: [3, 8, 96, 0.3], wide: [7, 5, 96, 2.4], tilt: -0.4, up: 0 },
];
