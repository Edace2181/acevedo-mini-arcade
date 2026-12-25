const canvasFB = document.getElementById('flappyCanvas');
const ctxFB = canvasFB.getContext('2d');
const W=400,H=600,birdX=75,birdSize=36.4,pipeWidth=62,gap=175;
let birdY, velocity, pipes, score, over, started, frame, worms;
function newPipe(x){return {x,top:75+Math.random()*240,passed:false,worm:false};}
function resetFlappy(){birdY=260;velocity=0;pipes=[newPipe(440)];score=0;worms=0;over=false;started=false;frame=0;}
function flap(){if(over){resetFlappy();}started=true;velocity=-6.5;}
function updateFlappy(){
 if(!started||over)return;
 frame++;velocity=Math.min(8,velocity+0.35);birdY+=velocity;
 if(frame%105===0)pipes.push(newPipe(W+10));
 for(const pipe of pipes){
  pipe.x-=2.7;
  if(!pipe.worm && birdX+birdSize>pipe.x+20 && birdX<pipe.x+42 && birdY+birdSize>pipe.top+gap/2-9 && birdY<pipe.top+gap/2+9){pipe.worm=true;worms++;}
  if(!pipe.passed && pipe.x+pipeWidth<birdX){pipe.passed=true;score++;}
  if(birdX+birdSize>pipe.x && birdX<pipe.x+pipeWidth && (birdY<pipe.top || birdY+birdSize>pipe.top+gap))over=true;
 }
 pipes=pipes.filter(p=>p.x+pipeWidth>0);
 if(birdY<0||birdY+birdSize>H)over=true;
}
function drawFlappy(){
 ctxFB.fillStyle='#4ec0ca';ctxFB.fillRect(0,0,W,H);
 ctxFB.fillStyle='#238a36';for(const p of pipes){ctxFB.fillRect(p.x,0,pipeWidth,p.top);ctxFB.fillRect(p.x,p.top+gap,pipeWidth,H-p.top-gap);}
 for(const p of pipes){if(!p.worm){const x=p.x+31,y=p.top+gap/2;ctxFB.fillStyle='#713d24';ctxFB.fillRect(x-12,y-5,24,10);ctxFB.fillStyle='#ef9d68';for(let i=0;i<4;i++)ctxFB.fillRect(x-10+i*5,y-4+(i%2)*2,5,7);ctxFB.fillStyle='#fff4cd';ctxFB.fillRect(x+7,y-7,5,6);ctxFB.fillStyle='#35201d';ctxFB.fillRect(x+10,y-6,2,2);}}
 ctxFB.save();ctxFB.translate(birdX+birdSize/2,birdY+birdSize/2);ctxFB.rotate(Math.max(-0.45,Math.min(1,velocity*0.09)));ctxFB.scale(birdSize/28,birdSize/28);
 const pixels=['....oooooo....','...oyyyyyyo...','..oyyyyywwwo..','.oyyyyyywkwo..','oyyyyyyywwwobb','oyyyyyyyyyobbb','oyyyaaaaaaoobb','oyyaaaaayyo...','.oyaaaaayyo...','..oyyyyyo.....','...ooooo......'];
 const pal={o:'#55341e',y:'#ffda42',w:'#fff9e8',k:'#171b25',b:'#f18b27',a:'#e9a52d'};
 pixels.forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c]){ctxFB.fillStyle=pal[c];ctxFB.fillRect(i*2-14,j*2-11,2,2);}}));
 ctxFB.fillStyle='#fff0a0';ctxFB.fillRect(-10,Math.floor(frame/5)%2?0:4,10,4);ctxFB.fillStyle='#c98525';ctxFB.fillRect(-8,Math.floor(frame/5)%2?4:8,6,2);ctxFB.restore();
 ctxFB.font='bold 24px Arial';ctxFB.fillStyle='#fff';ctxFB.textAlign='center';ctxFB.fillText('Score: '+score,W/2,42);ctxFB.font='16px Arial';ctxFB.fillText('Worms: '+worms,W/2,65);
 if(!started||over){ctxFB.fillStyle='#0009';ctxFB.fillRect(25,225,350,130);ctxFB.fillStyle='white';ctxFB.font='bold 22px Arial';ctxFB.fillText(over?'Game Over!':'Ready to Fly?',W/2,270);ctxFB.font='16px Arial';ctxFB.fillText(over?'Tap or press Space to restart':'Tap or press Space to flap',W/2,308);}
}
function loop(){updateFlappy();drawFlappy();requestAnimationFrame(loop);}
document.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)flap();}});
canvasFB.addEventListener('pointerdown',flap);
resetFlappy();loop();
