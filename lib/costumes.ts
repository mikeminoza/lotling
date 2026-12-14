/**
 * The mascot's 20 costumes, their moves and how each unlocks: a copy of OUTFITS in the app's
 * src/lib/game.ts (with the badge names spelled out). The art is in public/mascot: costume-<id>.svg
 * at rest, move-<id>.svg partway through its move.
 */
export interface CostumeInfo {
  id: string;
  label: string;
  move: string;
  unlock: string;
}

const level = (n: number) => `Unlocks at level ${n}`;
const badge = (name: string) => `Unlocks with the ${name} badge`;

export const COSTUMES: CostumeInfo[] = [
  { id: 'hoodie', label: 'Hoodie', move: 'Waves hello', unlock: 'Everyone starts here' },
  { id: 'astronaut', label: 'Astronaut', move: 'Jetpack liftoff', unlock: level(2) },
  { id: 'bunny', label: 'Bunny', move: 'Hop hop', unlock: level(2) },
  { id: 'chef', label: 'Chef', move: 'Pancake flip', unlock: level(3) },
  { id: 'detective', label: 'Detective', move: 'Inspects for clues', unlock: level(3) },
  { id: 'cowboy', label: 'Cowboy', move: 'Lasso spin', unlock: level(4) },
  { id: 'scientist', label: 'Scientist', move: 'Bubbling experiment', unlock: level(4) },
  { id: 'pirate', label: 'Pirate', move: 'Ahoy with the cutlass', unlock: level(5) },
  { id: 'ninja', label: 'Ninja', move: 'Shuriken throw', unlock: level(5) },
  { id: 'rockstar', label: 'Rockstar', move: 'Guitar solo', unlock: level(6) },
  { id: 'dino', label: 'Dino', move: 'Mighty roar', unlock: level(6) },
  { id: 'wizard', label: 'Wizard', move: 'Casts a spell', unlock: level(7) },
  { id: 'viking', label: 'Viking', move: 'Raises a mug', unlock: level(7) },
  { id: 'samurai', label: 'Samurai', move: 'Sword slash', unlock: level(8) },
  { id: 'knight', label: 'Knight', move: 'Sword and shield', unlock: level(8) },
  { id: 'hero', label: 'Superhero', move: 'Flies up', unlock: level(9) },
  { id: 'king', label: 'King', move: 'Royal decree', unlock: level(10) },
  { id: 'ghost', label: 'Ghost', move: 'Boo!', unlock: badge('Dear diary') },
  { id: 'angel', label: 'Angel', move: 'Flaps its wings', unlock: badge('Perfect week') },
  { id: 'banker', label: 'Banker', move: 'Makes it rain', unlock: badge('In the green') },
];

/** Ranks by level, with the glow the app puts behind the figure (tierFor in src/components/mascot.tsx). */
export const RANKS = [
  { level: 1, rank: 'Iron', title: 'Rookie', glow: '#7C93B0' },
  { level: 3, rank: 'Bronze', title: 'Trader', glow: '#E09A5C' },
  { level: 5, rank: 'Silver', title: 'Veteran', glow: '#C9D1DE' },
  { level: 7, rank: 'Gold', title: 'Master', glow: '#F5C84A' },
  { level: 9, rank: 'Diamond', title: 'Market Wizard', glow: '#6EE7F2' },
  { level: 10, rank: 'Legend', title: 'Legend', glow: '#C9A2FF' },
];
