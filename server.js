const servers = new Map();
const members = new Map();
const connections = new Map();
let nextServerId = 0;
const topicFor = (id) => 'match:' + id;
const publicPlayers = (server) => [...server.players.values()].map((p) => ({ id:p.id, username:p.username, x:Math.round(p.x), y:Math.round(p.y), facing:p.facing, gameOver:!!p.gameOver }));
function serverList(){return [...servers.values()].map((s)=>({id:s.id,name:s.name,count:s.players.size,maxPlayers:s.maxPlayers,started:s.started,host:s.players.get(s.hostId)?.username||'Player'}));}
function broadcastList(room){room.broadcast({type:'server-list',servers:serverList()});}
function sendLobby(server,room){room.publish(topicFor(server.id),{type:'players',serverId:server.id,name:server.name,hostId:server.hostId,started:server.started,players:publicPlayers(server)});}
function updateWinGate(server,room){if(!server.started||!server.players.size)return;if(server.winners.size>=server.players.size){const completedLevel=server.level;server.level++;server.winners.clear();room.publish(topicFor(server.id),{type:'level-ready',serverId:server.id,completedLevel,nextLevel:server.level});}else room.publish(topicFor(server.id),{type:'win-progress',serverId:server.id,level:server.level,count:server.winners.size,total:server.players.size,waiting:server.players.size-server.winners.size});}
function leaveMatch(conn,room){
  const id=members.get(conn.id);if(!id)return;
  const server=servers.get(id);members.delete(conn.id);conn.unsubscribe(topicFor(id));
  if(!server)return;
  server.players.delete(conn.id);server.winners?.delete(conn.id);
  if(!server.players.size){servers.delete(id);}else{
    if(server.hostId===conn.id)server.hostId=server.players.keys().next().value;
    updateWinGate(server,room);sendLobby(server,room);
  }
  broadcastList(room);
}
function sendError(conn,message){conn.send({type:'error',message});}
export const room={
  tickMs:100,
  async onConnect(conn,room){
    connections.set(conn.id,conn);
    conn.send({type:'welcome',playerId:conn.id,username:conn.username||('Guest '+conn.id.slice(0,4))});
    conn.send({type:'server-list',servers:serverList()});
  },
  async onMessage(conn,message,room){
    let input;try{input=typeof message==='string'?JSON.parse(message):message;}catch{return;}
    if(!input||typeof input.type!=='string')return;
    if(input.type==='list'){conn.send({type:'server-list',servers:serverList()});return;}
    if(input.type==='create'){
      leaveMatch(conn,room);
      const id='s'+(++nextServerId).toString(36)+Date.now().toString(36).slice(-6);
      const username=conn.username||('Guest '+conn.id.slice(0,4));
      const name=room.censor(String(input.name||username+"'s server")).trim().slice(0,40)||'New server';
      const server={id,name,hostId:conn.id,started:false,level:1,winners:new Set(),maxPlayers:8,players:new Map()};
      server.players.set(conn.id,{id:conn.id,username,x:92,y:410,spawnX:92,facing:1,angle:0,gameOver:false});servers.set(id,server);members.set(conn.id,id);conn.subscribe(topicFor(id));
      conn.send({type:'created',serverId:id,playerId:conn.id,username,spawnX:92,name,hostId:conn.id,players:publicPlayers(server)});sendLobby(server,room);broadcastList(room);return;
    }
    if(input.type==='join'){
      leaveMatch(conn,room);
      const server=servers.get(String(input.serverId||''));
      if(!server){sendError(conn,'That server is no longer available.');conn.send({type:'server-list',servers:serverList()});return;}
      if(server.started){sendError(conn,'That game has already started.');return;}
      if(server.players.size>=server.maxPlayers){sendError(conn,'That server is full.');return;}
      const username=conn.username||('Guest '+conn.id.slice(0,4));
      const spawnX=92+server.players.size*40;
      server.players.set(conn.id,{id:conn.id,username,x:spawnX,y:410,spawnX,facing:1,angle:0,gameOver:false});members.set(conn.id,server.id);conn.subscribe(topicFor(server.id));
      conn.send({type:'joined',serverId:server.id,playerId:conn.id,username,spawnX,name:server.name,hostId:server.hostId,players:publicPlayers(server)});sendLobby(server,room);broadcastList(room);return;
    }
    if(input.type==='start'){
      const server=servers.get(members.get(conn.id));if(!server||server.hostId!==conn.id||server.started)return;
      let spawnIndex=0;for(const player of server.players.values()){player.spawnX=92+spawnIndex++*38;player.x=player.spawnX;player.y=410;player.facing=1;player.angle=0;player.gameOver=false;}server.level=1;server.winners.clear();server.started=true;room.publish(topicFor(server.id),{type:'start',serverId:server.id,name:server.name,players:publicPlayers(server)});broadcastList(room);return;
    }
    if(input.type==='game-over'){const server=servers.get(members.get(conn.id));if(!server||!server.started)return;const player=server.players.get(conn.id);if(player)player.gameOver=true;return;}
    if(input.type==='revive'){const server=servers.get(members.get(conn.id));if(!server||!server.started||server.hostId!==conn.id)return;const target=server.players.get(String(input.targetId||''));if(!target||!target.gameOver)return;target.gameOver=false;target.x=target.spawnX??92;target.y=410;room.publish(topicFor(server.id),{type:'revived',serverId:server.id,playerId:target.id,x:target.x});return;}
    if(input.type==='level-win'){const server=servers.get(members.get(conn.id));if(!server||!server.started||Number(input.level)!==server.level)return;if(!server.players.has(conn.id))return;server.winners.add(conn.id);updateWinGate(server,room);return;}
    if(input.type==='chat'){
      const server=servers.get(members.get(conn.id));if(!server)return;
      const player=server.players.get(conn.id);if(!player)return;
      const now=Date.now();if(player.lastChatAt&&now-player.lastChatAt<250)return;player.lastChatAt=now;
      const text=room.censor(String(input.text||'')).slice(0,200).trim();if(!text)return;
      room.publish(topicFor(server.id),{type:'chat',serverId:server.id,username:player.username,text});return;
    }
    if(input.type==='leave'){leaveMatch(conn,room);conn.send({type:'server-list',servers:serverList()});return;}
    if(input.type==='state'){
      const server=servers.get(members.get(conn.id));if(!server)return;
      const player=server.players.get(conn.id);if(!player)return;
      const x=Number(input.x),y=Number(input.y),angle=Number(input.angle),facing=Number(input.facing);
      if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(angle)||x<0||x>50000||y< -5000||y>12000)return;
      player.x=x;player.y=y;player.angle=Math.max(-8,Math.min(8,angle));player.facing=facing<0?-1:1;player.onGround=!!input.onGround;
    }
  },
  async onTick(room){
    for(const server of servers.values())room.publish(topicFor(server.id),{type:'snapshot',serverId:server.id,players:publicPlayers(server)});
  },
  async onClose(conn,room){connections.delete(conn.id);leaveMatch(conn,room);}
};
export default {async fetch(){return new Response('Not found',{status:404});}};
