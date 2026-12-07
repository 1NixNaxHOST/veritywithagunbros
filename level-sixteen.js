export const LEVEL_SIXTEEN = {
  groundY: 386,
  worldEnd: 9000,
  flagX: Infinity,
  assets: {
    ground: 'uploads/IMG_8027.webp', brick: 'uploads/IMG_8984-2.webp',
    goomba: 'uploads/IMG_8990.gif', goombaDead: 'uploads/IMG_8989.webp',
    question: 'uploads/IMG_8983.webp', lava: 'uploads/IMG_8991.webp',
    bowser: 'uploads/IMG_6561.png', bridge: 'uploads/IMG_8948.png',
    pipe: 'uploads/IMG_8986.webp', koopa: 'uploads/IMG_8934.webp',
    axe: 'uploads/IMG_8992.webp', fireball: 'uploads/IMG_8985.gif',
    music: 'uploads/bowser.mp3'
  },
  pipes: [
    {x: 470, w: 64, h: 64, pipeMode: 'red', spawner: true, spawnCount: 2, spawnInterval: .7, spawnEnemies: ['goomba','koopa']},
    {x: 2180, w: 64, h: 64, pipeMode: 'blue', spawner: true, spawnCount: 2, spawnInterval: .8, spawnEnemies: ['snowman','spiny','blooper']},
    {x: 3890, w: 64, h: 64, pipeMode: 'black', spawner: true, spawnCount: 1, spawnInterval: 1.1, spawnEnemies: ['mudskipper','angrySun','banzaiBill','goomba','koopa']},
    {x: 5740, w: 64, h: 64, pipeMode: 'blocking'},
    {x: 2268, w: 64, h: 64, pipeMode: 'blocking'}
  ],
  holes: [[920,176],[1900,184],[2930,192],[4000,176],[5130,192],[6180,160]],
  movingPlatforms: [
    {x:930,y:300,w:96,h:16,minX:880,maxX:1090,speed:96},
    {x:1910,y:278,w:112,h:16,minX:1860,maxX:2090,speed:112},
    {x:2940,y:302,w:96,h:16,minX:2880,maxX:3120,speed:108},
    {x:4010,y:275,w:112,h:16,minX:3960,maxX:4180,speed:118},
    {x:5140,y:300,w:96,h:16,minX:5080,maxX:5320,speed:120},
    {x:6190,y:270,w:112,h:16,minX:6140,maxX:6340,speed:126}
  ],
  bridges: [
    {x:2930,y:386,w:192,h:16,standTime:0,falling:false,fallVy:0},
    {x:5130,y:386,w:192,h:16,standTime:0,falling:false,fallVy:0}
  ],
  springs: [780,1810,2820,3900,5010,6060],
  questionBlocks: [[300,'gun'],[364,'mushroom'],[700,'1up'],[1420,'coin'],[2080,'gun'],[2740,'mushroom'],[3590,'1up'],[4670,'gun'],[5520,'coin'],[6330,'1up']],
  brickBlocks: [268,332,396,668,732,1400,1464,1528,2050,2114,2178,2710,2774,2838,3560,3624,3688,4640,4704,4768,5490,5554,5618,6300,6364,6428],
  goombas: [[650,590,710],[4300,4220,4380],[6400,6320,6480]],
  goombrats: [[2800,2720,2880]],
  koopas: [[1200,58],[5100,62]],
  spinies: [[3300,3220,3380]],
  snowmen: [[1750,1670,1830,1]],
  bloopers: [[5400,190]],
  angrySuns: [[4900,155]],
  banzaiBills: [[4400,260]],
  mudskippers: [2300],
  phantos: [[5900,-24]],
  bossBridge: {x:6600,y:386,w:2180,falling:false,fallVy:0},
  bossX: 7740,
  axeX: 8640,
  bossHitLimit: 48,
  bossDifficulty: 'world3'
};
