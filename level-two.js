export const LEVEL_TWO = {
  groundY: 410,
  worldEnd: 4620,
  flagX: 4310,
  assets: {
    ground: 'uploads/IMG_7986.png',
    brick: 'uploads/IMG_8963.webp',
    goomba: 'uploads/IMG_8964.gif',
    goombaDead: 'uploads/IMG_8968.webp',
    question: 'uploads/IMG_8966.webp',
    platform: 'uploads/IMG_8965.webp',
    koopa: 'uploads/IMG_8967.webp',
    music: 'uploads/02._Underground_Theme.mp3'
  },
  questionBlocks: [[500,'mushroom'],[564,'gun'],[628,'coin'],[692,'1up'],[1360,'coin'],[1424,'gun'],[1488,'coin'],[2280,'coin'],[2344,'gun'],[2408,'coin'],[3230,'coin'],[3294,'gun'],[3358,'coin'],[3940,'coin'],[4004,'coin']],
  brickBlocks: [468,532,596,1328,1392,1456,2248,2312,2376,3198,3262,3326,3908,3972],
  lowBricks: [1080,1112,1144,1760,1792,1824,2700,2732,2764,3600,3632,3664],
  holes: [[900,180],[1810,190],[2720,190],[3620,190]],
  platforms: [
    {x:900,y:328,w:96,h:16,minX:850,maxX:1025,speed:72},
    {x:1810,y:300,w:96,h:16,minX:1760,maxX:1945,speed:78},
    {x:2720,y:330,w:96,h:16,minX:2675,maxX:2850,speed:74},
    {x:3620,y:300,w:96,h:16,minX:3570,maxX:3750,speed:80}
  ],
  goombas: [[620,520,720],[1530,1380,1630],[2440,2300,2540],[3440,3300,3560],[4140,4050,4240]],
  koopas: [[1040,55],[2050,55],[3000,55],[3890,55]]
};