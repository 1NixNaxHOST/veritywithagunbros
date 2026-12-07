const towerBlocks=[];
for(const [x,top] of [[3440,378],[3536,346],[3632,314],[3728,282],[3824,250],[3920,218],[4016,186]]){
  for(let bx=x;bx<x+64;bx+=32)for(let y=top;y<410;y+=32)towerBlocks.push([bx,y,'wall']);
}
for(let x=4048;x<=4240;x+=32)towerBlocks.push([x,186,'wall']);

export const LEVEL_SEVEN={
  underground:{
    groundY:410,worldEnd:4800,assets:{ground:'uploads/IMG_7986.png',brick:'uploads/IMG_8963.webp',question:'uploads/IMG_8966.webp',goomba:'uploads/IMG_8964.gif',goombaDead:'uploads/IMG_8968.webp',koopa:'uploads/IMG_8967.webp',pipe:'uploads/IMG_7213.webp',platform:'uploads/IMG_8965.webp',music:'uploads/02._Underground_Theme.mp3'},
    holes:[[620,168],[1280,184],[2060,196],[2840,184],[3210,128]],
    platforms:[{x:620,y:318,w:112,h:16,minX:570,maxX:750,speed:76},{x:1280,y:292,w:112,h:16,minX:1230,maxX:1430,speed:82},{x:2060,y:320,w:112,h:16,minX:2010,maxX:2220,speed:78},{x:2840,y:286,w:112,h:16,minX:2780,maxX:3000,speed:84},{x:3210,y:308,w:112,h:16,minX:3160,maxX:3300,speed:74}],
    pipes:[360,900,1740,2600,3130],mudskippers:[900,1740,2600],
    goombas:[[520,450,590],[1130,1030,1210],[1900,1790,2020],[2500,2380,2680],[3090,3000,3180]],
    koopas:[[1050,58],[1640,54],[2300,58],[3010,55]],
    questionBlocks:[[300,'mushroom'],[364,'gun'],[1160,'coin'],[1224,'1up'],[1840,'gun'],[1904,'coin'],[2460,'coin'],[2524,'1up'],[2980,'gun'],[3044,'coin']],
    bricks:[[268,276],[332,276],[396,276],[780,276],[844,276],[1500,276],[1564,276],[2200,276],[2264,276],[2720,276],[2784,276],...towerBlocks],
    entryPipe:{x:4130,y:122,w:64,h:64,destination:'surface'}
  },
  surface:{
    groundY:410,worldEnd:2840,flagX:2600,assets:{ground:'uploads/IMG_8710.png',brick:'uploads/IMG_8711.webp',question:'uploads/IMG_8712.webp',goomba:'uploads/IMG_6562.gif',goombaDead:'uploads/IMG_6563.webp',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_7213.webp',music:'uploads/verity_overworld.mp3'},
    goombas:[[620,520,760],[1380,1280,1520],[2050,1940,2230]],koopas:[[980,54],[1810,58]],
    questionBlocks:[[360,'mushroom'],[424,'1up'],[1100,'coin'],[1164,'gun'],[1890,'coin']],bricks:[[328,276],[392,276],[456,276],[1068,276],[1132,276],[1858,276],[1922,276]]
  }
};
