export const LEVEL_TWELVE = {
  groundY: 386,
  worldEnd: 5000,
  assets: {
    ground: 'uploads/IMG_8027.webp', brick: 'uploads/IMG_8984-2.webp',
    goomba: 'uploads/IMG_8990.gif', goombaDead: 'uploads/IMG_8989.webp',
    question: 'uploads/IMG_8983.webp', lava: 'uploads/IMG_8991.webp',
    bowser: 'uploads/IMG_6561.png', bridge: 'uploads/IMG_8948.png',
    pipe: 'uploads/IMG_8986.webp', koopa: 'uploads/IMG_8934.webp',
    axe: 'uploads/IMG_8992.webp', fireball: 'uploads/IMG_8985.gif',
    music: 'uploads/bowser.mp3'
  },
  pipes: [500, 1060, 1620, 2180],
  holes: [[820,160],[1480,176],[2160,160]],
  questionBlocks: [[300,'mushroom'],[364,'gun'],[720,'1up'],[1120,'coin'],[1184,'gun'],[1720,'coin'],[1784,'1up'],[2260,'gun']],
  brickBlocks: [268,332,396,688,752,1092,1156,1220,1692,1756,1820,2230,2294],
  goombas: [[600,500,690],[1300,1200,1420],[1980,1880,2110],[2520,2440,2660]],
  koopas: [[960,56],[1660,58],[2340,54]],
  bossBridge: {x:2400,y:386,w:2040,falling:false,fallVy:0},
  bossX: 3380,
  axeX: 4380,
  bossHitLimit: 40,
  bossDifficulty: 'world3'
};
