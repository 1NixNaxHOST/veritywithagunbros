export const LEVEL_THIRTEEN = {
  groundY: 410,
  worldEnd: 5200,
  flagX: 4840,
  assets: {
    forest: 'uploads/Untitled3720_20261205140557.png',
    ground: 'uploads/Untitled3719_20261205142959.png',
    brick: 'uploads/IMG_8711.webp',
    question: 'uploads/IMG_8712.webp',
    pipe: 'uploads/IMG_8977.webp',
    goomba: 'uploads/IMG_6562.gif',
    goombaDead: 'uploads/IMG_6563.webp',
    goombrat: 'uploads/IMG_9178.gif',
    goombratDead: 'uploads/IMG_9179.webp',
    koopa: 'uploads/IMG_8934.webp',
    music: 'uploads/forest.mp3'
  },
  pipes: [
    {x: 900, w: 64, h: 64, pipeMode: 'red', spawner: true, spawnEnemies: ['goomba', 'goomba'], spawnGoombaLooks: ['goombrat', 'goomba']},
    {x: 2580, w: 64, h: 64, pipeMode: 'blue', spawner: true, spawnEnemies: ['goomba', 'goomba', 'koopa'], spawnGoombaLooks: ['goombrat', 'goomba', 'goomba']}
  ],
  questionBlocks: [[340,'mushroom'],[404,'coin'],[1130,'gun'],[1194,'coin'],[1930,'1up'],[1994,'coin'],[3340,'mushroom'],[3404,'gun'],[4110,'coin']],
  brickBlocks: [308,372,436,1098,1162,1226,1898,1962,2026,3308,3372,3436,4078,4142,4206],
  goombas: [[620,540,700,true],[1510,1430,1590,true],[2180,2100,2260,true],[3220,3140,3300,true],[3920,3840,4000,true],[1190,1110,1270],[2850,2770,2930],[4380,4300,4460]],
  koopas: [[1780,52],[3650,55]]
};