const shell=document.querySelector('.game-shell');
const menu=document.querySelector('#server-menu');
const browser=document.querySelector('#server-browser');
const lobby=document.querySelector('#server-lobby');
const list=document.querySelector('#server-list');
const status=document.querySelector('#server-status');
const lobbyPlayers=document.querySelector('#server-players');
const lobbyTitle=document.querySelector('#server-lobby-title');
const startButton=document.querySelector('#server-start');
const lobbyControls=document.querySelector('#multiplayer-lobby-controls');
const lobbyControlTitle=document.querySelector('#multiplayer-lobby-title');
const lobbyStartButton=document.querySelector('#multiplayer-lobby-start');
const reviveList=document.querySelector('#multiplayer-revive-list');
const lobbyBackButton=document.querySelector('#multiplayer-lobby-back');
const chatLog=document.querySelector('#multiplayer-chat-log');
const chatForm=document.querySelector('#multiplayer-chat-form');
const chatInput=document.querySelector('#multiplayer-chat-input');
let room=null,playerId=null,matchId=null,hostId=null,serverName='';
function setStatus(text){status.textContent=text||'';}
function clearChat(){chatLog.replaceChildren();}
let reviveSignature='';
function renderReviveButtons(players=[]){const fallen=playerId===hostId?players.filter(p=>p.gameOver):[],signature=(playerId===hostId?'host:':'guest:')+fallen.map(p=>p.id+':'+(p.username||'PLAYER')).join('|');if(signature===reviveSignature)return;reviveSignature=signature;reviveList.replaceChildren();for(const player of fallen){const button=document.createElement('button');button.type='button';button.textContent='REVIVE '+(player.username||'PLAYER');button.setAttribute('aria-label','Revive '+(player.username||'player'));button.addEventListener('click',()=>room?.send({type:'revive',serverId:matchId,targetId:player.id}));reviveList.append(button);}}
function updateLobbyControls(players=[]){const count=players.length||1;lobbyControlTitle.textContent=(serverName||'SERVER LOBBY')+' · '+count+' PLAYER'+(count===1?'':'S');lobbyStartButton.disabled=playerId!==hostId;renderReviveButtons(players);}
function appendChat(username,text,system=false){const line=document.createElement('div');line.className='multiplayer-chat-line'+(system?' multiplayer-chat-system':'');if(system){line.textContent=text;}else{const avatarUrl=profile(username);if(avatarUrl){const avatar=document.createElement('img');avatar.className='multiplayer-chat-avatar';avatar.src=avatarUrl;avatar.alt='';line.append(avatar);}const who=document.createElement('strong');who.textContent='@'+(username||'Player')+':';const body=document.createElement('span');body.textContent=text;line.append(who,body);}chatLog.append(line);while(chatLog.children.length>60)chatLog.firstElementChild.remove();chatLog.scrollTop=chatLog.scrollHeight;}
function showBrowser(){browser.hidden=false;lobby.hidden=true;matchId=null;hostId=null;}
function profile(username){if(!username||username.startsWith('Guest '))return null;return 'https://images.websim.com/avatar/'+encodeURIComponent(username);}
function renderServers(servers){
  list.replaceChildren();
  if(!servers.length){const empty=document.createElement('div');empty.className='server-list-empty';empty.textContent='NO OPEN SERVERS — CREATE ONE TO PLAY';list.append(empty);return;}
  for(const server of servers){const card=document.createElement('div');card.className='server-card';const info=document.createElement('div');info.className='server-card-info';const avatar=profile(server.host);if(avatar){const img=document.createElement('img');img.src=avatar;img.alt='';info.append(img);}const text=document.createElement('span');text.textContent=server.name;const small=document.createElement('small');small.textContent=(server.started?'IN GAME':'WAITING')+' · '+server.count+'/'+server.maxPlayers+' · '+(server.host?'@'+server.host:'HOST');text.append(small);info.append(text);const join=document.createElement('button');join.type='button';join.textContent=server.started?'PLAYING':server.count>=server.maxPlayers?'FULL':'JOIN';join.disabled=server.started||server.count>=server.maxPlayers;join.addEventListener('click',()=>{document.dispatchEvent(new Event('verity-multiplayer-lobby-prime'));setStatus('JOINING…');room?.send({type:'join',serverId:server.id});});card.append(info,join);list.append(card);}
}
function renderLobby(players){
  lobbyPlayers.replaceChildren();
  for(const player of players||[]){const item=document.createElement('div');item.className='server-player';const avatar=profile(player.username);if(avatar){const img=document.createElement('img');img.src=avatar;img.alt='';item.append(img);}const name=document.createElement('span');name.textContent=(player.username||'Guest')+(player.id===hostId?' · HOST':'');item.append(name);lobbyPlayers.append(item);}
  startButton.hidden=playerId!==hostId;
}
async function connect(){
  if(room)return room;
  setStatus('CONNECTING…');
  if(!window.WebsimSocket)throw new Error('Multiplayer is unavailable in this preview. Try the published game.');
  room=await WebsimSocket.joinRoom();
  room.onmessage=(event)=>{let msg;try{msg=JSON.parse(event.data);}catch{return;}
    if(msg.type==='welcome'){playerId=msg.playerId;}
    else if(msg.type==='server-list'){renderServers(msg.servers||[]);}
    else if(msg.type==='created'||msg.type==='joined'){
      playerId=msg.playerId;matchId=msg.serverId;hostId=msg.hostId;serverName=msg.name||'Server';
      shell.classList.remove('server-menu-open');shell.classList.add('multiplayer-chat-open');lobbyStartButton.hidden=false;lobbyBackButton.textContent='BACK';clearChat();appendChat('', 'Lobby ready — move, jump, and chat.', true);
      browser.hidden=true;lobby.hidden=true;setStatus('');updateLobbyControls(msg.players||[]);document.dispatchEvent(new CustomEvent('verity-multiplayer-lobby-enter',{detail:{serverId:matchId,playerId,username:msg.username||'Player',spawnX:msg.spawnX||92,name:serverName,hostId,players:msg.players||[]}}));
    }
    else if(msg.type==='players'&&msg.serverId===matchId){hostId=msg.hostId;lobbyTitle.textContent=msg.name||serverName;updateLobbyControls(msg.players||[]);setStatus('');document.dispatchEvent(new CustomEvent('verity-multiplayer-lobby-players',{detail:msg.players||[]}));}
    else if(msg.type==='start'&&msg.serverId===matchId){
      const self=(msg.players||[]).find(p=>p.id===playerId)||{};shell.classList.remove('server-menu-open','multiplayer-chat-open');lobbyStartButton.hidden=true;lobbyBackButton.textContent='LEAVE SERVER';lobbyControlTitle.textContent=(msg.name||serverName)+' · IN GAME';
      document.dispatchEvent(new CustomEvent('verity-multiplayer-start',{detail:{serverId:matchId,playerId,username:self.username||'Player',spawnX:self.x||92,players:msg.players||[],name:msg.name||serverName}}));
    }
    else if(msg.type==='snapshot'&&msg.serverId===matchId){renderReviveButtons(msg.players||[]);document.dispatchEvent(new CustomEvent('verity-multiplayer-snapshot',{detail:msg.players||[]}));}
    else if(msg.type==='revived'&&msg.serverId===matchId){document.dispatchEvent(new CustomEvent('verity-multiplayer-revived',{detail:{playerId:msg.playerId,x:msg.x}}));}
    else if(msg.type==='chat'&&msg.serverId===matchId){appendChat(msg.username,msg.text||'');}
    else if(msg.type==='win-progress'&&msg.serverId===matchId){document.dispatchEvent(new CustomEvent('verity-multiplayer-win-progress',{detail:msg}));}
    else if(msg.type==='level-ready'&&msg.serverId===matchId){document.dispatchEvent(new CustomEvent('verity-multiplayer-level-ready',{detail:msg}));}
    else if(msg.type==='error'){setStatus(msg.message||'Could not join server.');}
  };
  room.onreconnect=()=>{const wasLobby=shell.classList.contains('multiplayer-lobby-active');matchId=null;showBrowser();shell.classList.remove('multiplayer-chat-open','multiplayer-lobby-active');if(wasLobby)shell.classList.add('server-menu-open');setStatus('Connection restored. Refreshing servers…');document.dispatchEvent(new Event('verity-multiplayer-offline'));room?.send({type:'list'});};
  room.onclose=(event)=>{const wasLobby=shell.classList.contains('multiplayer-lobby-active');room=null;matchId=null;hostId=null;showBrowser();shell.classList.remove('multiplayer-chat-open','multiplayer-lobby-active');if(wasLobby)shell.classList.add('server-menu-open');setStatus(event.reason||'Disconnected from multiplayer.');document.dispatchEvent(new Event('verity-multiplayer-offline'));};
  room.send({type:'list'});setStatus('');return room;
}
async function openMenu(){shell.classList.add('server-menu-open');showBrowser();list.replaceChildren();setStatus('');try{await connect();}catch(error){setStatus(error?.message||'Multiplayer could not connect.');}}
async function closeMenu(){shell.classList.remove('server-menu-open','multiplayer-chat-open');if(room){try{room.leave();}catch{}room=null;}matchId=null;hostId=null;}
document.querySelector('#start-button').addEventListener('click',openMenu);
document.querySelector('#server-menu-back').addEventListener('click',closeMenu);
document.querySelector('#singleplayer-button').addEventListener('click',()=>{closeMenu();document.dispatchEvent(new Event('verity-singleplayer-start'));});
document.querySelector('#server-create').addEventListener('click',async()=>{document.dispatchEvent(new Event('verity-multiplayer-lobby-prime'));try{await connect();setStatus('CREATING…');room.send({type:'create'});}catch(error){setStatus(error?.message||'Could not create server.');}});
document.querySelector('#multiplayer-lobby-back').addEventListener('click',()=>{room?.send({type:'leave'});shell.classList.remove('multiplayer-chat-open','multiplayer-lobby-active');shell.classList.add('server-menu-open');lobbyStartButton.hidden=false;lobbyBackButton.textContent='BACK';clearChat();showBrowser();setStatus('');document.dispatchEvent(new Event('verity-multiplayer-lobby-exit'));room?.send({type:'list'});});
chatForm.addEventListener('submit',event=>{event.preventDefault();const text=chatInput.value.trim().slice(0,200);if(!text||!room||!matchId)return;room.send({type:'chat',text});chatInput.value='';chatInput.focus();});
lobbyStartButton.addEventListener('click',()=>{if(!room||playerId!==hostId)return;setStatus('STARTING…');room.send({type:'start',serverId:matchId});});
document.addEventListener('verity-multiplayer-state',event=>{if(room&&matchId)room.send({...event.detail,type:'state',serverId:matchId});});
document.addEventListener('verity-multiplayer-game-over',()=>{if(room&&matchId)room.send({type:'game-over',serverId:matchId});});
document.addEventListener('verity-multiplayer-level-win',event=>{if(room&&matchId)room.send({type:'level-win',serverId:matchId,level:event.detail?.level});});
