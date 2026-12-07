const TILE = 32;
const STORAGE_KEY = 'verity-bros-level-maker-v1';
const COURSES_KEY = 'verity-bros-level-maker-courses-v1';
const shell = document.querySelector('.game-shell');
const editor = document.querySelector('#level-maker');
const viewport = document.querySelector('.maker-canvas-wrap');
const world = document.querySelector('#maker-world');
const status = document.querySelector('#maker-status');
const inspector = document.querySelector('#maker-inspector');
const inspectorIcon = document.querySelector('#maker-inspector-icon');
const inspectorLabel = document.querySelector('#maker-inspector-label');
const propertySelect = document.querySelector('#maker-property');
const goombaLookSelect = document.querySelector('#maker-goomba-look');
const goombaLookLabel = document.querySelector('#maker-goomba-look-label');
const bigEnemySizeSelect = document.querySelector('#maker-big-size');
const bigEnemySizeLabel = document.querySelector('#maker-big-size-label');
const pipeEnemyContainer = document.querySelector('#maker-pipe-enemies');
const spawnPipeSprites={red:'uploads/Untitled3728_20261205232201.png',blue:'uploads/Untitled3728_20261205232138.png',black:'uploads/Untitled3728_20261205232355.png'};
const spawnableEnemies=['goomba','koopa','spiny','snowman','blooper','mudskipper','angrySun','banzaiBill'];
const spawnEnemyLabels={goomba:'Goomba',koopa:'Koopa',spiny:'Spiny',snowman:'Snowman',blooper:'Blooper',mudskipper:'Mudskipper',angrySun:'Angry Sun',banzaiBill:'Banzai Bill'};
function pipeEnemyCount(mode){return mode==='red'?2:mode==='blue'?3:mode==='black'?5:0;}
const themes = {
  ground:{bg:'#39b8eb',ground:'uploads/IMG_8710.png',brick:'uploads/IMG_8711.webp',question:'uploads/IMG_8712.webp',goomba:'uploads/IMG_6562.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_7213.webp',sky:'uploads/IMG_7983.gif'},
  darkhouse:{bg:'#000000',ground:'uploads/Untitled3721_20261206003016.png',brick:'uploads/IMG_8963.webp',question:'uploads/IMG_8966.webp',goomba:'uploads/IMG_8964.gif',koopa:'uploads/IMG_8967.webp',pipe:'uploads/IMG_7213.webp',music:'uploads/04._Underground_BGM.mp3'},
  underground:{bg:'#09090d',ground:'uploads/IMG_7986.png',brick:'uploads/IMG_8963.webp',question:'uploads/IMG_8966.webp',goomba:'uploads/IMG_8964.gif',koopa:'uploads/IMG_8967.webp',pipe:'uploads/IMG_7213.webp'},
  forest:{bg:'#08230d',ground:'uploads/Untitled3719_20261205142959.png',brick:'uploads/IMG_8711.webp',question:'uploads/IMG_8712.webp',goomba:'uploads/IMG_6562.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_8977.webp',sky:'uploads/Untitled3720_20261205140557.png'},
  castle:{bg:'#160c0c',ground:'uploads/IMG_8027.webp',brick:'uploads/IMG_8984-2.webp',question:'uploads/IMG_8983.webp',goomba:'uploads/IMG_8990.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_8986.webp',bowser:'uploads/IMG_6561.png'},
  snow:{bg:'#a4dbee',ground:'uploads/Untitled3721_20261205164045.png',underground:'uploads/Untitled3721_20261205164028.png',brick:'uploads/IMG_8711.webp',question:'uploads/IMG_8712.webp',goomba:'uploads/IMG_6562.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/Untitled3722_20261205170225.png',snowman:'uploads/Untitled3718_20261205164342.png',sky:''},
  desert:{bg:'#f4c76d',ground:'uploads/IMG_9111.webp',brick:'uploads/IMG_8711.webp',question:'uploads/IMG_8712.webp',goomba:'uploads/IMG_6562.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_7213.webp',angrySun:'uploads/IMG_9110.webp',spiny:'uploads/IMG_9117.gif',sky:''},
  underwater:{bg:'#075d80',ground:'uploads/IMG_7987.png',brick:'uploads/IMG_8955.png',question:'uploads/IMG_9125.webp',goomba:'uploads/IMG_6562.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_9121.webp',blooper:'uploads/IMG_9124.webp',music:'uploads/72._SMB1_Underwater.mp3',sky:''},
  airship:{bg:'#7585f7',ground:'uploads/IMG_9113.webp',brick:'uploads/IMG_8711.webp',question:'uploads/IMG_8712.webp',goomba:'uploads/IMG_6562.gif',koopa:'uploads/IMG_8934.webp',pipe:'uploads/IMG_7213.webp',banzaiBill:'uploads/IMG_9109.png',sky:'uploads/Untitled3723_20261205191041.png',music:'uploads/27._SMB1_Airship.mp3'}
};
const state={columns:44,rows:8,theme:'ground',tool:'brick',objects:[],selected:null};
let currentCourseId=null;
const editMusic=new Audio('uploads/23._SMB1_Title_Screen-2.mp3');editMusic.loop=true;editMusic.preload='auto';editMusic.volume=.42;
const pickerMusic=new Audio('uploads/03._Coursebot.mp3');pickerMusic.loop=true;pickerMusic.preload='auto';pickerMusic.volume=.42;
function clamp(n,min,max){return Math.max(min,Math.min(max,n));}
function theme(){return themes[state.theme]||themes.ground;}
function normalizeSaved(saved){
  if(!saved||!Array.isArray(saved.objects))return;
  state.theme=Object.prototype.hasOwnProperty.call(themes,saved.theme)?saved.theme:'ground';
  const cols=Number(saved.columns),rows=Number(saved.rows);
  state.columns=Number.isFinite(cols)?Math.max(24,Math.floor(cols)):44;
  state.rows=Number.isFinite(rows)?Math.max(6,Math.floor(rows)):8;
  state.objects=[];
  for(const old of saved.objects){
    let type=old.type,pipeMode=old.pipeMode;
    const legacyGoombrat=type==='goombrat';if(legacyGoombrat)type='goomba';
    if(type==='secret'){type='pipe';pipeMode='secret';}
    if(type==='blocking'){type='pipe';pipeMode='blocking';}
    if(!['brick','goomba','koopa','pipe','question','coin','spring','hole','snowman','bowser','angrySun','spiny','blooper','banzaiBill','phanto'].includes(type))continue;
    const col=clamp(Number(old.col)||0,0,state.columns-1);
    const row=type==='hole'?state.rows:type==='pipe'?state.rows-1:clamp(Number(old.row)||0,0,state.rows-1);
    const item={col,row,type};
    if(type==='pipe'){item.pipeMode=['secret','mudskipper','red','blue','black'].includes(pipeMode)?pipeMode:'blocking';const count=pipeEnemyCount(item.pipeMode),chosen=[],looks=[];for(let i=0;i<count;i++){const saved=old.spawnEnemies?.[i];let enemy=saved==='goombrat'?'goomba':spawnableEnemies.includes(saved)?saved:i===0&&spawnableEnemies.includes(old.spawnEnemy)?old.spawnEnemy:spawnableEnemies[i%spawnableEnemies.length];if(chosen.includes(enemy))enemy=spawnableEnemies.find(candidate=>!chosen.includes(candidate))||'goomba';chosen.push(enemy);looks.push(old.spawnGoombaLooks?.[i]==='goombrat'||saved==='goombrat'||(i===0&&old.spawnEnemy==='goombrat')?'goombrat':'goomba');}item.spawnEnemies=chosen;item.spawnGoombaLooks=looks;}
    if(type==='goomba')item.goombaStyle=legacyGoombrat||old.goombaStyle==='goombrat'?'goombrat':'goomba';
    item.big=!!old.big;
    if(type==='brick')item.brickStyle=old.brickStyle==='ground'?'ground':'brick';
    if(type==='question')item.reward=['coin','gun','1up','mushroom','goomba','koopa','mudskipper'].includes(old.reward)?old.reward:'coin';
    if(type==='coin')item.coinValue=[10,30,50].includes(Number(old.coinValue))?Number(old.coinValue):1;
    if(type==='goomba'||type==='koopa'||type==='snowman'||type==='spiny')item.direction=old.direction==='right'?'right':'left';
    if(type==='bowser')item.difficulty=old.difficulty==='world4'?'world4':old.difficulty==='world3'?'world3':old.difficulty==='world2'?'world2':'world1';
    state.objects.push(item);
  }
}
try{normalizeSaved(JSON.parse(localStorage.getItem(STORAGE_KEY)||'null'));}catch{}
function image(src,alt=''){const img=document.createElement('img');img.src=src;img.alt=alt;img.draggable=false;return img;}
function setWorldTheme(){
  const t=theme(),groundTop=state.rows*TILE;
  world.style.backgroundColor=t.bg;
  world.style.backgroundImage=state.theme==='desert'?'linear-gradient(#f4c76d 0%,#f8dc9d 72%,#eab653 100%)':state.theme==='underwater'?'linear-gradient(#084b70 0%,#087d9a 65%,#25a5ad 100%)':t.sky?'url("'+t.sky+'")':'none';
  world.style.backgroundRepeat=t.sky?'repeat-x':'no-repeat';
  world.style.backgroundPosition='left top';
  world.style.backgroundSize=state.theme==='ground'?'512px '+groundTop+'px':state.theme==='forest'?'447px 447px':state.theme==='airship'?'508px 508px':'auto';
}
function renderWorld(){
  const groundTop=state.rows*TILE;
  const mapWidth=state.columns*TILE,mapHeight=(state.rows+1+(state.theme==='snow'?1:0))*TILE;
  world.style.width=mapWidth+'px';world.style.height=mapHeight+'px';
  const editorStyle=getComputedStyle(editor),edge=6,maxWidth=Math.max(1,editor.clientWidth-parseFloat(editorStyle.paddingLeft)-parseFloat(editorStyle.paddingRight)),availableHeight=Math.max(1,viewport.clientHeight);
  viewport.style.alignSelf='center';viewport.style.width=(Math.min(mapWidth,maxWidth-edge)+edge)+'px';viewport.style.maxWidth='100%';
  if(mapHeight<availableHeight){viewport.style.flex='0 0 '+(mapHeight+edge)+'px';viewport.style.minHeight=(mapHeight+edge)+'px';}else{viewport.style.flex='1 1 auto';viewport.style.minHeight='105px';}
  setWorldTheme();world.replaceChildren();
  const groundRow=document.createElement('div');groundRow.className='maker-ground-row';groundRow.style.top=groundTop+'px';groundRow.style.width=(state.columns*TILE)+'px';
  const holeCols=new Set(state.objects.filter(o=>o.type==='hole').map(o=>o.col));
  for(let col=0;col<state.columns;col++){
    if(holeCols.has(col)){const hole=document.createElement('div');hole.className='maker-hole'+(state.selected?.type==='hole'&&state.selected.col===col?' selected':'');hole.style.left=(col*TILE)+'px';groundRow.append(hole);continue;}
    const tile=document.createElement('div');tile.className='maker-ground-tile';tile.style.left=(col*TILE)+'px';tile.append(image(theme().ground,'Ground'));groundRow.append(tile);
  }
  world.append(groundRow);
  if(state.theme==='snow'){const underRow=document.createElement('div');underRow.className='maker-ground-row maker-under-row';underRow.style.top=(groundTop+TILE)+'px';underRow.style.width=(state.columns*TILE)+'px';for(let col=0;col<state.columns;col++){const tile=document.createElement('div');tile.className='maker-ground-tile';tile.style.left=(col*TILE)+'px';tile.append(image(theme().underground,'Snow underground'));underRow.append(tile);}world.append(underRow);}
  if(state.theme==='castle'){
    const band=document.createElement('div');band.className='maker-castle-band';band.style.top=(groundTop-50)+'px';band.style.width=(state.columns*TILE)+'px';world.append(band);
  }
  for(const item of state.objects){if(item.type==='hole')continue;const piece=document.createElement('div');piece.className='maker-piece'+(item===state.selected?' selected':'');piece.style.left=(item.col*TILE)+'px';piece.style.top=(item.type==='pipe'?groundTop-64:item.row*TILE)+'px';piece.dataset.type=item.type;
    let src=theme().brick,w=TILE,h=TILE;
    if(item.type==='brick')src=item.brickStyle==='ground'?theme().ground:theme().brick;
    else if(item.type==='question')src=theme().question;
    else if(item.type==='coin'){src=item.coinValue===10?'uploads/IMG_9184.png':item.coinValue===30?'uploads/IMG_9185.webp':item.coinValue===50?'uploads/IMG_9186.webp':'uploads/IMG_8926.webp';if(item.coinValue===1){w=24;h=24;piece.style.left=(item.col*TILE+4)+'px';piece.style.top=(item.row*TILE+4)+'px';}else{w=36;h=36;piece.style.left=(item.col*TILE-2)+'px';piece.style.top=(item.row*TILE-2)+'px';}}
    else if(item.type==='goomba'){src=item.goombaStyle==='goombrat'?'uploads/IMG_9178.gif':theme().goomba;w=28;h=28;piece.style.left=(item.col*TILE+2)+'px';piece.style.top=(item.row*TILE+2)+'px';}
    else if(item.type==='koopa'){src=theme().koopa;w=26;h=34;piece.style.left=(item.col*TILE+3)+'px';piece.style.top=(item.row*TILE-1)+'px';}
    else if(item.type==='pipe'){src=spawnPipeSprites[item.pipeMode]||theme().pipe;w=64;h=64;}
    else if(item.type==='spring')src='uploads/Untitled3719_20261205145427.png';
    else if(item.type==='snowman'){src=theme().snowman||'uploads/Untitled3718_20261205164342.png';w=32;h=56;piece.style.top=(item.row*TILE-24)+'px';if(item.direction==='right')piece.style.transform='scaleX(-1)';}
    else if(item.type==='bowser'){src=theme().bowser||'uploads/IMG_6561.png';w=56;h=58;piece.style.left=(item.col*TILE-12)+'px';piece.style.top=(groundTop-h)+'px';}
    else if(item.type==='angrySun'){src='uploads/IMG_9110.webp';w=36;h=36;}
    else if(item.type==='spiny'){src='uploads/IMG_9117.gif';w=28;h=28;piece.style.left=(item.col*TILE+2)+'px';piece.style.top=(item.row*TILE+2)+'px';if(item.direction==='right')piece.style.transform='scaleX(-1)';}
    else if(item.type==='blooper'){src='uploads/IMG_9124.webp';w=28;h=42;piece.style.left=(item.col*TILE+2)+'px';piece.style.top=(item.row*TILE-5)+'px';}
    else if(item.type==='banzaiBill'){src='uploads/IMG_9109.png';w=52;h=46;piece.style.left=(item.col*TILE-10)+'px';piece.style.top=(item.row*TILE-7)+'px';}
    else if(item.type==='phanto'){src='uploads/IMG_9188.webp';w=36;h=40;piece.style.left=(item.col*TILE-2)+'px';piece.style.top=(item.row*TILE-4)+'px';}
    if(item.big){w*=2;h*=2;piece.style.left=(item.col*TILE+TILE/2-w/2)+'px';piece.style.top=(item.row*TILE+(item.type==='blooper'?TILE/2-h/2:TILE-h))+'px';}
    piece.style.width=w+'px';piece.style.height=h+'px';piece.append(image(src,item.type));
    if(item.type==='pipe'&&item.pipeMode==='mudskipper'){const plant=image('uploads/Untitled3718_20261205135532.png','Mudskipper');plant.className='maker-plant';piece.append(plant);}
    world.append(piece);
  }
  const grid=document.createElement('div');grid.className='maker-grid-lines';world.append(grid);
  const start=document.createElement('span');start.className='maker-start-label';start.textContent='START';world.append(start);
  const player=document.createElement('div');player.className='maker-player';player.style.left='82px';player.style.top=(groundTop-38)+'px';player.append(image('uploads/Untitled3703_20261204183649.png','Verity'));world.append(player);
  const goal=document.createElement('div');goal.className='maker-goal';goal.style.left=(state.columns*TILE-44)+'px';goal.style.top=(groundTop-126)+'px';goal.append(image('uploads/IMG_8958.webp','Goal'));world.append(goal);
  const goalLabel=document.createElement('span');goalLabel.className='maker-goal-label';goalLabel.textContent='GOAL';goalLabel.style.left=(state.columns*TILE-8)+'px';goalLabel.style.top=(groundTop-132)+'px';world.append(goalLabel);
}
function objectAt(col,row){return state.objects.find(o=>o.type==='pipe'?col>=o.col&&col<o.col+2&&row>=state.rows-2:o.col===col&&o.row===row)||null;}
function cellFromEvent(event){const rect=world.getBoundingClientRect();const col=Math.floor((event.clientX-rect.left)/TILE),row=Math.floor((event.clientY-rect.top)/TILE);if(col<0||col>=state.columns||row<0||row>state.rows)return null;return {col,row};}
function propertyOptions(item){
  if(item.type==='pipe')return {label:'PIPE TYPE',value:item.pipeMode||'blocking',options:[['blocking','Blocking pipe'],['secret','Secret area'],['mudskipper','Mudskipper Piranhas'],['red','Red · 2 enemies'],['blue','Blue · 3 enemies'],['black','Black · 5 fast']]};
  if(item.type==='coin')return {label:'COIN VALUE',value:String(item.coinValue||1),options:[['1','Regular coin'],['10','10 coins'],['30','30 coins'],['50','50 coins']]};
  if(item.type==='question')return {label:'SPAWNS',value:item.reward||'coin',options:[['coin','Coin'],['gun','Gun'],['1up','1-Up'],['mushroom','Super Mushroom'],['goomba','Goomba'],['koopa','Koopa'],['mudskipper','Mudskipper Piranha']]};
  if(item.type==='goomba'||item.type==='koopa')return {label:'FACES',value:item.direction||'left',options:[['left','Left'],['right','Right']]};
  if(item.type==='spring')return {label:'SUPER SPRING',value:'high',options:[['high','High jump']]};
  if(item.type==='angrySun')return {label:'ANGRY SUN',value:'swoop',options:[['swoop','Flying swooper']]};
  if(item.type==='blooper')return {label:'BLOOPER',value:'swimmer',options:[['swimmer','Floating jumper']]};
  if(item.type==='banzaiBill')return {label:'BANZAI BILL',value:'left',options:[['left','Shoots left']]};
  if(item.type==='phanto')return {label:'PHANTO',value:'chase',options:[['chase','Chases · bounces · respawns']]};
  if(item.type==='snowman'||item.type==='spiny')return {label:item.type==='spiny'?'SPINY FACES':'FACES',value:item.direction||'left',options:[['left','Left'],['right','Right']]};
  if(item.type==='bowser')return {label:'BOWSER DIFFICULTY',value:item.difficulty||'world1',options:[['world1','World 1'],['world2','World 2'],['world3','World 3'],['world4','World 4']]};
  if(item.type==='brick')return {label:'BRICK LOOK',value:item.brickStyle||'brick',options:[['brick','Regular brick'],['ground','Ground block']]};
  return {label:'GROUND HOLE',value:'hole',options:[['hole','Open gap']]};
}
function updateInspector(){
  const item=state.selected;
  if(!item){inspector.classList.remove('has-object');inspectorIcon.removeAttribute('src');inspectorLabel.textContent='HOVER AN OBJECT';propertySelect.replaceChildren();propertySelect.disabled=true;goombaLookSelect.disabled=true;goombaLookLabel.hidden=true;bigEnemySizeSelect.disabled=true;bigEnemySizeLabel.hidden=true;pipeEnemyContainer.replaceChildren();return;}
  inspector.classList.add('has-object');
  const t=theme(),icons={brick:item.brickStyle==='ground'?t.ground:t.brick,question:t.question,coin:item.coinValue===10?'uploads/IMG_9184.png':item.coinValue===30?'uploads/IMG_9185.webp':item.coinValue===50?'uploads/IMG_9186.webp':'uploads/IMG_8926.webp',goomba:item.goombaStyle==='goombrat'?'uploads/IMG_9178.gif':t.goomba,koopa:t.koopa,pipe:t.pipe,spring:'uploads/Untitled3719_20261205145427.png',snowman:t.snowman||'uploads/Untitled3718_20261205164342.png',bowser:t.bowser||'uploads/IMG_6561.png',angrySun:'uploads/IMG_9110.webp',spiny:'uploads/IMG_9117.gif',blooper:'uploads/IMG_9124.webp',banzaiBill:'uploads/IMG_9109.png',phanto:'uploads/IMG_9188.webp',hole:t.ground};
  inspectorIcon.src=item.type==='pipe'?(spawnPipeSprites[item.pipeMode]||t.pipe):(icons[item.type]||t.brick);const info=propertyOptions(item);inspectorLabel.textContent=info.label;propertySelect.replaceChildren();
  for(const [value,label] of info.options){const option=document.createElement('option');option.value=value;option.textContent=label;propertySelect.append(option);}
  propertySelect.value=info.value;propertySelect.disabled=info.options.length<=1;
  pipeEnemyContainer.replaceChildren();
  goombaLookSelect.disabled=item.type!=='goomba';goombaLookLabel.hidden=item.type!=='goomba';if(item.type==='goomba')goombaLookSelect.value=item.goombaStyle==='goombrat'?'goombrat':'goomba';const canBeBig=['goomba','koopa','spiny','snowman','blooper'].includes(item.type);bigEnemySizeSelect.disabled=!canBeBig;bigEnemySizeLabel.hidden=!canBeBig;if(canBeBig)bigEnemySizeSelect.value=item.big?'big':'regular';
  const count=item.type==='pipe'?pipeEnemyCount(item.pipeMode):0;
  for(let i=0;i<count;i++){const label=document.createElement('label');label.className='maker-pipe-enemy-slot';label.textContent='ENEMY '+(i+1);const select=document.createElement('select');select.setAttribute('aria-label','Pipe enemy '+(i+1));const currentEnemy=item.spawnEnemies?.[i]||spawnableEnemies[i%spawnableEnemies.length];for(const enemy of spawnableEnemies){const option=document.createElement('option');option.value=enemy;option.textContent=spawnEnemyLabels[enemy];option.disabled=!!item.spawnEnemies?.includes(enemy)&&enemy!==currentEnemy;select.append(option);}select.value=currentEnemy;select.addEventListener('change',()=>{if(state.selected?.type!=='pipe')return;const currentCount=pipeEnemyCount(state.selected.pipeMode),chosen=Array.from({length:currentCount},(_,slot)=>state.selected.spawnEnemies?.[slot]||spawnableEnemies[slot%spawnableEnemies.length]);chosen[i]=select.value;const used=[];for(let slot=0;slot<chosen.length;slot++){if(used.includes(chosen[slot]))chosen[slot]=spawnableEnemies.find(enemy=>!used.includes(enemy))||'goomba';used.push(chosen[slot]);}state.selected.spawnEnemies=chosen;updateInspector();});label.append(select);if(currentEnemy==='goomba'){const look=document.createElement('select');look.className='maker-pipe-look';look.setAttribute('aria-label','Goomba look '+(i+1));for(const [value,name] of [['goomba','Goomba'],['goombrat','Goombrat']]){const option=document.createElement('option');option.value=value;option.textContent=name;look.append(option);}look.value=item.spawnGoombaLooks?.[i]==='goombrat'?'goombrat':'goomba';const lookName=document.createElement('span');lookName.textContent='LOOK';label.append(lookName);look.addEventListener('change',()=>{if(state.selected?.type!=='pipe')return;const countNow=pipeEnemyCount(state.selected.pipeMode);state.selected.spawnGoombaLooks=Array.from({length:countNow},(_,slot)=>state.selected.spawnGoombaLooks?.[slot]==='goombrat'?'goombrat':'goomba');state.selected.spawnGoombaLooks[i]=look.value;});label.append(look);}pipeEnemyContainer.append(label);}
}
function refreshSelected(){world.querySelectorAll('.maker-piece,.maker-hole').forEach(el=>el.classList.remove('selected'));if(state.selected){if(state.selected.type==='hole'){const el=world.querySelector('.maker-hole[data-col="'+state.selected.col+'"]');el?.classList.add('selected');}else{const el=world.querySelectorAll('.maker-piece')[state.objects.filter(o=>o.type!=='hole').indexOf(state.selected)];el?.classList.add('selected');}}}
function selectTheme(name){state.theme=name;document.querySelectorAll('.maker-themes [data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===name));updateInspector();renderWorld();}
function selectTool(name){state.tool=name;document.querySelectorAll('.maker-tools [data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===name));}
function levelData(){return {version:4,columns:state.columns,rows:state.rows,theme:state.theme,objects:state.objects.map(o=>({...o}))};}
function readCourses(){try{const list=JSON.parse(localStorage.getItem(COURSES_KEY)||'null');if(Array.isArray(list))return list;}catch{}try{const old=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');if(old&&Array.isArray(old.objects))return [{id:'course-1',title:'Course 1',...old}];}catch{}return [];}
function renderCourses(){const holder=document.querySelector('#saved-courses');holder.replaceChildren();const courses=readCourses();if(!courses.length){const empty=document.createElement('span');empty.className='no-courses';empty.textContent='NO SAVED COURSES YET';holder.append(empty);return;}for(const course of courses){const card=document.createElement('div');card.className='course-card';const open=document.createElement('button');open.type='button';open.className='course-open';open.innerHTML=(course.title||'Course')+'<small>'+String(course.theme||'ground').toUpperCase()+' · '+(course.columns||44)+' TILES</small>';open.addEventListener('click',()=>openCourse(course));const remove=document.createElement('button');remove.type='button';remove.className='course-delete';remove.textContent='×';remove.setAttribute('aria-label','Delete '+(course.title||'course'));remove.addEventListener('click',event=>{event.stopPropagation();deleteCourse(course.id);});card.append(open,remove);holder.append(card);}}
function saveLevel(){try{const data=levelData(),courses=readCourses();let course=courses.find(c=>c.id===currentCourseId);if(!course){currentCourseId='course-'+Date.now().toString(36);course={id:currentCourseId,title:'Course '+(courses.length+1)};courses.push(course);}Object.assign(course,data);localStorage.setItem(COURSES_KEY,JSON.stringify(courses));localStorage.setItem(STORAGE_KEY,JSON.stringify(data));status.textContent='SAVED';renderCourses();}catch{status.textContent='SAVE FAILED';}}
function deleteCourse(id){try{localStorage.setItem(COURSES_KEY,JSON.stringify(readCourses().filter(c=>c.id!==id)));if(currentCourseId===id)currentCourseId=null;renderCourses();status.textContent='COURSE DELETED';}catch{status.textContent='DELETE FAILED';}}
function placeObject(col,row){
  if(state.tool==='erase'){const old=objectAt(col,row);if(old){state.objects=state.objects.filter(o=>o!==old);if(state.selected===old)state.selected=null;}updateInspector();renderWorld();status.textContent='';return;}
  if(state.tool==='pipe'){row=state.rows-1;col=clamp(col,0,state.columns-2);}if(state.tool==='bowser')row=state.rows-1;if(state.tool==='hole')row=state.rows;if(row===state.rows&&state.tool!=='hole')return;
  const old=objectAt(col,row),big=state.tool.startsWith('big-'),item={col,row,type:big?state.tool.slice(4):state.tool,big};if(state.tool==='big-goombrat'){item.type='goomba';item.goombaStyle='goombrat';}
  if(item.type==='pipe'){item.pipeMode='blocking';item.spawnEnemies=[];item.spawnGoombaLooks=[];}if(item.type==='coin')item.coinValue=1;if(item.type==='goomba'&&!item.goombaStyle)item.goombaStyle='goomba';if(item.type==='bowser')item.difficulty='world1';if(item.type==='brick')item.brickStyle='brick';if(item.type==='question')item.reward='coin';if(item.type==='goomba'||item.type==='koopa'||item.type==='snowman'||item.type==='spiny')item.direction='left';
  state.objects=state.objects.filter(o=>o!==old&&!(item.type==='pipe'&&o.type==='pipe'&&Math.abs(o.col-col)<2)&&!(item.type==='bowser'&&o.type==='bowser'));state.objects.push(item);state.selected=item;updateInspector();renderWorld();refreshSelected();status.textContent='';
}
function openCourse(course){pickerMusic.pause();pickerMusic.currentTime=0;editMusic.play().catch(()=>{});currentCourseId=course.id;normalizeSaved(course);state.selected=null;updateInspector();editor.classList.add('editing');document.querySelectorAll('.maker-themes [data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===state.theme));selectTool('brick');renderWorld();viewport.scrollLeft=0;viewport.scrollTop=0;}
function createCourse(){pickerMusic.pause();pickerMusic.currentTime=0;editMusic.play().catch(()=>{});currentCourseId=null;state.columns=44;state.rows=8;state.theme='ground';state.objects=[];state.selected=null;updateInspector();editor.classList.add('editing');document.querySelectorAll('.maker-themes [data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===state.theme));selectTool('brick');renderWorld();viewport.scrollLeft=0;viewport.scrollTop=0;}
function showPicker(){editMusic.pause();editMusic.currentTime=0;editor.classList.remove('editing');renderCourses();pickerMusic.play().catch(()=>{});}
function editSavedCourse(id){shell.classList.add('level-maker-open');const course=readCourses().find(c=>c.id===id);if(course)openCourse(course);else showPicker();}
function openMaker(){shell.classList.add('level-maker-open');showPicker();status.textContent='';}
function closeMaker(){shell.classList.remove('level-maker-open');editMusic.pause();editMusic.currentTime=0;pickerMusic.pause();pickerMusic.currentTime=0;}
world.addEventListener('pointermove',event=>{const cell=cellFromEvent(event);if(!cell)return;const item=objectAt(cell.col,cell.row);if(item!==state.selected){state.selected=item;updateInspector();refreshSelected();}});
world.addEventListener('click',event=>{const cell=cellFromEvent(event);if(cell)placeObject(cell.col,cell.row);});
document.querySelector('#level-maker-button').addEventListener('click',openMaker);
document.querySelector('#maker-back').addEventListener('click',showPicker);
document.querySelector('#picker-back').addEventListener('click',closeMaker);
document.querySelector('#maker-new').addEventListener('click',createCourse);
document.querySelector('#maker-clear').addEventListener('click',()=>{state.objects=[];state.selected=null;updateInspector();renderWorld();status.textContent='LEVEL CLEARED';});
document.addEventListener('verity-open-level-maker',openMaker);
document.addEventListener('verity-edit-course',event=>editSavedCourse(event.detail?.courseId));
document.querySelectorAll('.maker-themes [data-theme]').forEach(b=>b.addEventListener('click',()=>selectTheme(b.dataset.theme)));
document.querySelectorAll('.maker-tools [data-tool]').forEach(b=>b.addEventListener('click',()=>selectTool(b.dataset.tool)));
document.querySelector('#maker-save').addEventListener('click',saveLevel);
document.querySelector('#maker-play').addEventListener('click',()=>{saveLevel();const level={...levelData(),courseId:currentCourseId};closeMaker();document.dispatchEvent(new CustomEvent('verity-play-custom-level',{detail:level}));});
document.querySelectorAll('.maker-size [data-size]').forEach(button=>button.addEventListener('click',()=>{
  const kind=button.dataset.size;
  if(kind==='width-plus')state.columns+=8;
  if(kind==='width-minus')state.columns=Math.max(24,state.columns-8);
  if(kind==='height-plus'){state.rows++;for(const o of state.objects){if(o.type==='pipe')o.row=state.rows-1;else if(o.type==='hole')o.row=state.rows;else o.row++;}}
  if(kind==='height-minus'&&state.rows>6){state.rows--;for(const o of state.objects){if(o.type==='pipe')o.row=state.rows-1;else if(o.type==='hole')o.row=state.rows;else o.row=Math.max(0,o.row-1);}}
  state.objects=state.objects.filter(o=>o.col<state.columns);status.textContent='';renderWorld();updateInspector();
}));
goombaLookSelect.addEventListener('change',()=>{if(state.selected?.type!=='goomba')return;state.selected.goombaStyle=goombaLookSelect.value;renderWorld();refreshSelected();updateInspector();status.textContent='';});
bigEnemySizeSelect.addEventListener('change',()=>{if(!state.selected||!['goomba','koopa','spiny','snowman','blooper'].includes(state.selected.type))return;state.selected.big=bigEnemySizeSelect.value==='big';renderWorld();refreshSelected();updateInspector();status.textContent='';});
propertySelect.addEventListener('change',()=>{const item=state.selected;if(!item)return;if(item.type==='pipe')item.pipeMode=propertySelect.value;else if(item.type==='brick')item.brickStyle=propertySelect.value;else if(item.type==='question')item.reward=propertySelect.value;else if(item.type==='coin')item.coinValue=Number(propertySelect.value);else if(item.type==='goomba'||item.type==='koopa'||item.type==='snowman'||item.type==='spiny')item.direction=propertySelect.value;else if(item.type==='bowser')item.difficulty=propertySelect.value;renderWorld();refreshSelected();updateInspector();status.textContent='';});

for(const button of document.querySelectorAll('.maker-tools [data-tool]'))button.classList.toggle('active',button.dataset.tool==='brick');
selectTool('brick');renderWorld();updateInspector();
