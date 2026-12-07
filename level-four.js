export const LEVEL_FOUR = {
  groundY: 386,
  worldEnd: 5200,
  flagX: 5160,
  assets: {
    ground: 'uploads/IMG_8027.webp',
    brick: 'uploads/IMG_8984-2.webp',
    goomba: 'uploads/IMG_8990.gif',
    goombaDead: 'uploads/IMG_8989.webp',
    question: 'uploads/IMG_8983.webp',
    lava: 'uploads/IMG_8991.webp',
    bowser: 'uploads/IMG_6561.png',
    bridge: 'uploads/IMG_8948.png',
    pipe: 'uploads/IMG_8986.webp',
    axe: 'uploads/IMG_8992.webp',
    fireball: 'uploads/IMG_8985.gif',
    music: 'uploads/bowser.mp3'
  },
  pipes: [620, 1270, 1910, 2530, 3010],
  questionBlocks: [[300,'mushroom'],[364,'gun'],[620,'1up'],[1050,'coin'],[1114,'gun'],[1730,'coin'],[1794,'coin'],[2320,'gun'],[2384,'1up'],[2810,'coin'],[2874,'gun']],
  brickBlocks: [268,332,396,1018,1082,1146,1698,1762,1826,2288,2352,2416,2768,2832,2896],
  goombas: [[820,760,900],[1510,1440,1590],[2160,2070,2230],[2720,2640,2790],[3150,3060,3230]],
  bossBridge: {x:3260,y:386,w:1780,h:16,falling:false,fallVy:0},
  bossX: 4200,
  axeX: 5000
};
