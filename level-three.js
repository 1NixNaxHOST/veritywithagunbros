export const LEVEL_THREE = {
  groundY: 410,
  worldEnd: 5200,
  flagX: 4820,
  assets: {
    ground: 'uploads/IMG_8710.png', brick: 'uploads/IMG_8711.webp',
    goomba: 'uploads/IMG_6562.gif', goombaDead: 'uploads/IMG_6563.webp',
    question: 'uploads/IMG_8712.webp', koopa: 'uploads/IMG_8934.webp', bridge: 'uploads/bridge-clean.png',
    music: 'uploads/verity_overworld.mp3'
  },
  pipes: [72, 980, 2080, 3260, 4380],
  holes: [[720,160],[1510,180],[2480,200],[3570,180],[4400,160]],
  bridges: [
    {x:720,y:410,w:160,h:16,standTime:0,falling:false,fallVy:0},
    {x:1510,y:410,w:180,h:16,standTime:0,falling:false,fallVy:0},
    {x:2480,y:410,w:200,h:16,standTime:0,falling:false,fallVy:0},
    {x:3570,y:410,w:180,h:16,standTime:0,falling:false,fallVy:0},
    {x:4400,y:410,w:160,h:16,standTime:0,falling:false,fallVy:0}
  ],
  questionBlocks: [[300,'mushroom'],[364,'gun'],[620,'1up'],[1200,'coin'],[1264,'coin'],[1980,'coin'],[2044,'gun'],[2860,'coin'],[2924,'1up'],[3900,'coin'],[3964,'coin']],
  brickBlocks: [268,332,396,588,1168,1232,1296,1948,2012,2076,2828,2892,2956,3868,3932,3996],
  walls: [...[8,40].flatMap(x=>[250,282,314,346,378].map(y=>[x,y])),...[1180,2480,3340,4200].flatMap(x=>[250,282,314,346,378].map(y=>[x,y]))],
  koopas: [[510,52],[1110,56],[1760,52],[2280,58],[3070,55],[3820,58],[4650,55]]
};
