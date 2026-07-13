
const canvas=document.getElementById("gameCanvas");
const ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score");
const lengthEl=document.getElementById("length");
const statusEl=document.getElementById("status");
const finalScoreEl=document.getElementById("finalScore");
const gameOverModal=document.getElementById("gameOverModal");

const GRID=20;
const CELLS=30;
canvas.width=GRID*CELLS;
canvas.height=GRID*CELLS;

let snake,dir,nextDir,fruit,poison,score,loop;

function randPos(){
 let p;
 do{
  p={x:Math.floor(Math.random()*CELLS),y:Math.floor(Math.random()*CELLS)};
 }while(snake && snake.some(s=>s.x===p.x&&s.y===p.y));
 return p;
}

function start(){
 snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];
 dir={x:1,y:0};
 nextDir={x:1,y:0};
 score=0;
 fruit=randPos();
 poison=randPos();
 statusEl.textContent="Playing";
 gameOverModal.classList.add("hidden");
 clearInterval(loop);
 loop=setInterval(update,120);
 draw();
 updateInfo();
}

function update(){
 dir=nextDir;
 const head={x:snake[0].x+dir.x,y:snake[0].y+dir.y};

 if(head.x<0||head.x>=CELLS||head.y<0||head.y>=CELLS) return over();

 if(snake.some(s=>s.x===head.x&&s.y===head.y)) return over();

 snake.unshift(head);

 let grow=false;

 if(head.x===fruit.x&&head.y===fruit.y){
  score+=10;
  fruit=randPos();
  grow=true;
 }

 if(head.x===poison.x&&head.y===poison.y){
  snake.pop();
  snake.pop();
  poison=randPos();
  if(snake.length===0) return over();
 }

 if(!grow) snake.pop();

 draw();
 updateInfo();
}

function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);

 ctx.fillStyle="#ff7a00";
 ctx.beginPath();
 ctx.arc(fruit.x*GRID+10,fruit.y*GRID+10,7,0,Math.PI*2);
 ctx.fill();

 ctx.fillStyle="#a855f7";
 ctx.beginPath();
 ctx.arc(poison.x*GRID+10,poison.y*GRID+10,7,0,Math.PI*2);
 ctx.fill();

 snake.forEach((s,i)=>{
  ctx.fillStyle=i===0?"#22c55e":"#4ade80";
  ctx.fillRect(s.x*GRID+1,s.y*GRID+1,18,18);
 });
}

function updateInfo(){
 scoreEl.textContent=score;
 lengthEl.textContent=snake.length;
}

function over(){
 clearInterval(loop);
 statusEl.textContent="Game Over";
 finalScoreEl.textContent=score;
 gameOverModal.classList.remove("hidden");
}

document.addEventListener("keydown",e=>{
 if(e.key==="ArrowUp"&&dir.y!==1)nextDir={x:0,y:-1};
 if(e.key==="ArrowDown"&&dir.y!==-1)nextDir={x:0,y:1};
 if(e.key==="ArrowLeft"&&dir.x!==1)nextDir={x:-1,y:0};
 if(e.key==="ArrowRight"&&dir.x!==-1)nextDir={x:1,y:0};
});

document.getElementById("restartBtn").onclick=start;
document.getElementById("modalRestartBtn").onclick=start;

start();
