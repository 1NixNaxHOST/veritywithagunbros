export const LEVEL_FIFTEEN = {
  groundY: 410,
  worldEnd: 5200,
  flagX: 4840,
  assets: {
    ground: 'uploads/Untitled3721_20261206003016.png',
    brick: 'uploads/IMG_8963.webp',
    question: 'uploads/IMG_8966.webp',
    music: 'uploads/04._Underground_BGM.mp3',
    phanto: 'uploads/IMG_9188.webp'
  },
  pipes: [
    { x: 620, w: 64, h: 64, pipeMode: 'red' },
    { x: 1570, w: 64, h: 64, pipeMode: 'blue' },
    { x: 2910, w: 64, h: 64, pipeMode: 'black' },
    { x: 4130, w: 64, h: 64, pipeMode: 'red' }
  ],
  holes: [[1210, 128], [2460, 160], [3630, 144]],
  springs: [930, 2180, 3370],
  questionBlocks: [[340, 'coin'], [404, 'gun'], [1020, '1up'], [1830, 'coin'], [2750, 'gun'], [3890, 'coin'], [4490, '1up']],
  brickBlocks: [308, 372, 436, 988, 1052, 1116, 1798, 1862, 1926, 2718, 2782, 2846, 3858, 3922, 3986, 4458, 4522, 4586]
};
