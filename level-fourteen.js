export const LEVEL_FOURTEEN = {
  groundY: 410,
  worldEnd: 5400,
  flagX: 5040,
  assets: {
    ground: 'uploads/IMG_7986.png',
    brick: 'uploads/IMG_8963.webp',
    question: 'uploads/IMG_8966.webp',
    pipe: 'uploads/IMG_7213.webp',
    goomba: 'uploads/IMG_8964.gif',
    goombaDead: 'uploads/IMG_8968.webp',
    goombrat: 'uploads/IMG_9178.gif',
    goombratDead: 'uploads/IMG_9179.webp',
    koopa: 'uploads/IMG_8967.webp',
    music: 'uploads/02._Underground_Theme.mp3'
  },
  pipes: [
    {x: 760, w: 64, h: 64, pipeMode: 'red', spawner: true, spawnEnemies: ['goomba','goomba'], spawnGoombaLooks: ['goombrat','goomba']},
    {x: 2760, w: 64, h: 64, pipeMode: 'blue', spawner: true, spawnEnemies: ['goomba','goomba','koopa'], spawnGoombaLooks: ['goombrat','goomba','goomba']}
  ],
  holes: [[1180,128],[2040,160],[3540,128],[4460,160]],
  questionBlocks: [[340,'gun'],[404,'coin'],[1040,'mushroom'],[1104,'coin'],[1820,'1up'],[1884,'gun'],[3260,'coin'],[3324,'mushroom'],[4140,'gun'],[4204,'coin']],
  brickBlocks: [308,372,436,1008,1072,1136,1788,1852,1916,3228,3292,3356,4108,4172,4236],
  goombas: [[580,500,660,true],[1460,1380,1540],[2320,2240,2400,true],[3130,3050,3210],[3930,3850,4010,true],[4700,4620,4780]],
  koopas: [[1640,54],[2980,56],[4370,52]],
  spinies: [[940,860,1020],[2500,2420,2580],[3820,3740,3900],[4920,4840,5000]],
  banzaiBills: [[2180,315],[3430,275],[4630,320]]
};