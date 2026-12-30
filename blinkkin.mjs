/*! blinkkin v0.6.1 | MIT License | https://akshittiwari.cv */
// Ink, paper and an adjustable spot color. Each mark has its own drawing and choreography.
const K='#10100f',W='#fffdf4',Y='#ffcf51',R='#fa6543',O='#ff8b3b'
const regions=['Identity','Actions','Feedback']
const states=['Idle','Loading','Success','Error','Empty','Offline','Searching','Uploading','Locked','Lost','Maintenance','New message']
const cards=[
 ['Pivot','Portfolio logo','#d1fc48','Turns one notch, then looks back.'],
 ['Ribbon','Studio signature','#ff623d','A folded strip winds up and snaps into place.'],
 ['Tandem','Team avatar','#ff98cc','Two glances meet in the middle.'],
 ['Echo','Audio profile','#f6f0df','A set of arches pulses from the inside out.'],
 ['Facet','Project cover','#ffbf44','A cut gem catches the light.'],
 ['Ping','Availability','#7cebb0','A beacon sends a soft double pulse.'],
 ['Aside','Contact link','#ff9bcb','A chat bubble leans in to listen.'],
 ['Relay','Send message','#fc7545','A paper dart draws a short trail.'],
 ['Keep','Bookmark','#ffce4d','A ribbon tucks into its sleeve.'],
 ['Cheer','Appreciation','#ff596a','Two beats and a wink.'],
 ['Tempo','Loading','#e2fc74','A broken orbit tracks the wait.'],
 ['Scout','Search','#ffb245','A lens checks both sides.'],
 ['Bravo','Confirmation','#8ce8b3','A check lands and sparks fly.'],
 ['Drift','Offline','#f4b8d4','Two halves reach for a connection.'],
 ['Detour','404 page','#fc7142','A turn sign checks the way back.']
].map(([name,use,color,story],i)=>({name,use,color,story,r:Math.floor(i/5)}))
const p=(c,d)=>`<path fill="${c}" d="${d}"/>`
const l=(c,w,d)=>`<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"/>`
const e=(c,x,y,rx,ry=rx,angle=0)=>`<ellipse fill="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${x} ${y})"/>`
const r=(c,x,y,w,h,a=4)=>`<rect fill="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}"/>`
const g=(place,art)=>`<g transform="${place}">${art}</g>`
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rot=(angle,art,x=60,y=60)=>g(`rotate(${angle} ${x} ${y})`,art)
const wheel=(n,art,x=60,y=60)=>rep(n,i=>rot(i*360/n,art,x,y))
const spark=(x,y,c,s)=>g(`translate(${x} ${y}) scale(${s})`,p(c,'M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12'))
function mixColor(a,b,u){
 return '#'+rep(3,i=>{const val=c=>parseInt(c.slice(1+2*i,3+2*i),16);return Math.round(val(a)*(1-u)+val(b)*u).toString(16).padStart(2,'0')})
}
function eyeTone(id,color){
 if(id===3)return W
 if([6,11,14].includes(id))return K
 const brightness=[.299,.587,.114].reduce((v,k,i)=>v+k*parseInt(color.slice(1+2*i,3+2*i),16),0)
 return brightness<94?W:K
}
function svg(id,t=0,still=false,badge=true,spot=cards[id].color,shape="Native",eyeColor=""){
 const {name}=cards[id],c=spot,shade=mixColor(c,K,.28),low=mixColor(c,K,.55),light=mixColor(c,W,.41)
 
 const time=3.15+((id*37+11)%47)*.052
 function motion(art,type,values,dur,times='',ease='.38 0 .22 1'){
   if(still)return art
   const count=values.split(';').length
   const spline=ease?' calcMode="spline" keySplines="'+Array(count-1).fill(ease).join(';')+'"':''
   const keys=times?' keyTimes="'+times+'"':''
   return `<g>${art}<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${Number(dur.toFixed(3))}s"${keys}${spline} repeatCount="indefinite"/></g>`
 }
 const shift=(art,values,dur,times)=>motion(art,'translate',values,dur,times)
 const turn=(art,values,dur,x=60,y=60,times,linear=false)=>motion(art,'rotate',values.map(a=>a+' '+x+' '+y).join(';'),dur,times,linear?'':'.4 0 .2 1')
 const pulse=(art,x,y,values,dur,times)=>g('translate('+x+' '+y+')',motion(g('translate('+(-x)+' '+(-y)+')',art),'scale',values,dur,times))
 const glitter=(x,y,s,seconds)=>pulse(spark(x,y,c,s),x,y,'1;.34;1.09;1',seconds)
 // Eyes are positioned in the drawing's own coordinate system. Idle glances and cursor offsets use separate groups.
 function face(x,y,gap,rx,ry,angle=0,mode='ink',look=1){
   let gaze=['0 0;0 0;1 -.3;1 -.3;0 0;0 0','0 0;0 0;-1 1;-1 1;0 0;0 0','0 0;0 0;1 1;1 1;0 0;0 0'][id%3]
   if(t===6||(!t&&id===11))gaze='-1 0;-1 0;1 0;1 0;-1 0;-1 0'
   const eyes=[-1,1].map(q=>{
      const h=ry*(mode==='odd'&&q===1?.74:1),w=rx
      const track=['paper','odd','gaze','peek','pop'].includes(mode)
      const pupilColor=eyeColor||(track||id>=170&&id<190?K:eyeTone(id,c))
      let lens=track?e('#ffffff',0,0,w,h):''
      const pupil=mode==='pixel'?r(pupilColor,-w,-h,w*2,h*2,1.4):e(pupilColor,0,0,track?w*.64:w,track?h*.69:h)+(mode==='pop'||mode==='focus'?e(W,-w*.19,-h*.27,w*.16):'')
      if(!t&&mode==='focus')gaze='0 0;0 0;-1 -1;-1 -1;0 0;0 0'
      if(!t&&mode==='peek')gaze='1 0;1 0;-1 0;-1 0;1 0;1 0'
      if(!t&&mode==='pop')gaze='0 0;0 0;0 -1.4;0 -1.4;0 0;0 0'
      const range=track?Math.min(1,w*.13,h*.105):1
      const drift=shift('<g data-pupil="'+range.toFixed(3)+'">'+pupil+'</g>',gaze,time*.86,'0;.29;.34;.62;.69;1')
      lens+=g('translate('+(look*range)+' 0)',drift)
      if(!t&&mode==='smile')lens=l(pupilColor,3.9,'M-5 2Q0-7 5 2')
      if(!t&&mode==='drowsy')lens=l(pupilColor,3.7,'M-5 0Q0 5 5 0')
      if(!t&&mode==='wink'&&q===1)lens=l(pupilColor,3.5,'M5 -3L-3 0L5 3')
      if(!t&&mode==='sly')lens+=l(pupilColor,2.8,q<0?'M-6 -10L6 -6':'M-6 -7L6 -12')
      if(!t&&id===12)lens=l(pupilColor,2.65,'M-3 1Q0-6 3 1')
      if(!t&&id===13)lens=l(pupilColor,2.6,'M-3 0H3')
      if(!t&&id===2&&q===1&&angle===13)lens=l(pupilColor,2.8,'M-3 1Q0-5 3 1')
      if(!t&&id===9)lens+=e(W,-1,-4,1.25,1.7)
      if(!t&&id===4)lens=motion(spark(0,0,pupilColor,.72),'scale','1;.7;1.1;1',2.1)
      if(t===2)lens=l(pupilColor,Math.max(2.4,w*.58),`M-${w} 1Q0 ${-h} ${w} 1`)
      if(t===3)lens=l(pupilColor,2.9,`M${-q*4} -4L${q*2} 0L${-q*4} 4`)
      if(t===4||t===5||t===8)lens=l(pupilColor,2.6,'M-4 0Q0 3 4 0')
      if(t===11)lens=e(pupilColor,0,0,w*.82,h*1.1)
      if(t===1)lens=shift(e(pupilColor,0,0,w,Math.min(h,w)),'0 0;0 '+(-h*.48)+';0 0;0 0;0 0',1.15,q<0?'0;.2;.44;.75;1':'0;.42;.68;.85;1')
      if(t===5)lens=l(pupilColor,3,'M-4 0H4')
      if(t===7)lens=shift(l(pupilColor,2.7,'M-4 1L0-3L4 1'),'0 2;0 -2;0 2',1.1)
      if(t===8)lens=r(pupilColor,-3.8,-4,7.6,8,1)
      if(t===9)lens=g('translate('+(q*1.8)+' '+(-q*2)+')',e(pupilColor,0,0,w*.86,h*.7))
      if(t===10)lens=turn(l(pupilColor,2.8,'M-4 0H4M0-4V4'),[0,90],2.1,0,0)
      const wink=(id===9||id===1||id===6||mode==='pop'||mode==='odd')&&q===1
      if(t!==4&&t!==5&&t!==8){
        const beat=.15+(id*17%31)*.011+(q>0?.004:0)
        const dbl=id%5===2||mode==='gaze'
        const keys=[0,beat,beat+.023,beat+(wink?.079:.03),beat+(wink?.119:.064)]
        if(dbl)keys.push(beat+.142,beat+.155,beat+.187)
        keys.push(1)
        lens=motion(lens,'scale','1 1;1 1;1 .045;1 .045;1 1;'+(dbl?'1 1;1 .07;1 1;':'')+'1 1',time,keys.map(n=>+n.toFixed(3)).join(';'))
      }
      return g(`translate(${gap*q} ${mode==='odd'?q*1.1:0})`,lens)
   }).join('')
   return g(`translate(${x} ${y}) rotate(${angle})`,`<g data-face="${angle}">${eyes}</g>`)
 }
 let art=''
 if(id>=firstScene)art=landscapeArt(id,shape,c,face,shift,turn)
 else if(id>=firstKey)art=keyArt(id,shape,c,shade,low,light,face,shift,t)
 else if(id>=firstPrism)art=drawPrism(id,shape,c,turn,t)
 else if(id>=15)art=drawMark(id,shape,c,shade,low,light,face,shift,turn,pulse,t,still)
 else if(shape!=='Native')art=profileArt(shape,id,c,K,face,turn,shift,pulse,glitter,t)
 else switch(id){
 case 0:{
   // Six broad interlocking vanes, each creased on the trailing edge.
   const vanes=wheel(6,p(c,'M47 56L43 13Q42 6 48 5L68 2Q75 1 75 9L73 43L61 62Z')+p(shade,'M75 8L73 43L62 48Z'))
   const pin=wheel(6,p(low,'M47 56L43 13Q42 6 48 5L68 2Q75 1 75 9L73 43L61 62Z'))
   const form=g('translate(1 3)',pin)+vanes+e(c,60,60,27.4)
   art=turn(form,[-13,-13,-19,50,47,47],5.6,60,60,'0;.53;.61;.79;.88;1')+face(61,59,9,5.25,11,-12,'ink',-1)
   break
 }
 case 1:{
   const fold=p(low,'M14 47L69 24L108 71L52 96Z')+p(shade,'M14 47L75 26L53 92Z')
   const top=p(c,'M8 43L29 15Q32 11 37 11H110L85 44Q82 48 77 48H12Q5 48 8 43')
   const foot=p(c,'M110 77L88 105Q86 108 80 108H7L31 75Q34 71 38 71H108Q115 71 110 77')
   art=rot(-8,fold+shift(top+face(60,30,7,4.2,9,8,'ink',1),'0 0;0 0;5 -3;-1 0;0 0',3.8)+shift(foot,'0 0;0 0;-5 3;1 0;0 0',3.8))
   break
 }
 case 2:{
   const left=p(c,'M20 25C40 4 75 14 76 45C76 64 60 99 35 99C-4 99-6 52 20 25Z')
   art=shift(rot(-12,left+face(38,54,6,3.8,9,-2,'ink',2),38,56),'0 0;2 -4;0 0;0 0',3.3)+shift(p(shade,'M49 89C60 75 65 42 72 28C86 26 103 42 95 67Q87 89 67 101Z')+p(light,'M73 35C92 15 122 35 117 64C114 89 97 109 72 106C42 103 47 64 73 35Z')+face(85,68,6,3.8,8,13,'ink',-2),'0 0;0 0;-2 -5;0 0',3.3)
   break
 }
 case 3:{
   art=rep(3,i=>{
    const pad=9+i*14
    return shift(l([c,shade,c][i],9,`M${pad} 93V60 A${60-pad} ${60-pad} 0 0 1 ${120-pad} 60V93`),'0 0;0 -7;0 0;0 0;0 0',2.1,'0;'+(.16+i*.14)+';'+(.36+i*.14)+';.89;1')
   })+e(K,60,80,17.5,23)+face(60,80,7,4.7,14,0,'reverse',0)
   art=rot(-7,art)
   break
 }
 case 4:{
   const gem=p(shade,'M6 44L31 14H89L115 44L60 109Z')+p(c,'M6 44L42 44L60 109Z')+p(low,'M115 44L79 44L60 109Z')+p(light,'M31 14L41 44L60 14L79 44H115L89 14Z')+p(c,'M41 44L60 14L79 44L60 109Z')
   art=turn(gem+face(60,52,7,4,7,0,'ink',0),[0,0,5,-3,0],4.6)+glitter(100,20,1.1,2.1)+glitter(18,83,.61,1.62)
   break
 }

 case 5:{
   const signal=side=>rep(2,i=>pulse(l(i?shade:c,6.4,side===1?(i?'M104 30Q122 60 104 90':'M93 41Q104 60 93 79'):(i?'M16 30Q-2 60 16 90':'M27 41Q16 60 27 79')),60,60,'1;.9;1;1;1',2.6,i?'0;.35;.51;.85;1':'0;.16;.34;.85;1'))
   art=signal(-1)+signal(1)+pulse(e(c,60,60,28)+face(60,60,7,4,9,0,'ink',0),60,60,'1;1.1;1;1.06;1;1',2.6,'0;.11;.22;.33;.43;1')
   break
 }
 case 6:{
   const tail=p(shade,'M82 75L66 107Q63 113 58 108L35 80Z')
   const speech=p(c,'M7 48C7 3 110-6 113 47C115 80 84 83 78 85L54 108L55 87C30 86 7 75 7 48')
   art=turn(tail+speech+face(59,50,12,11.6,13,-6,'odd',-1),[0,-7,0,0,0],3.7,58,90)
   break
 }
 case 7:{
   const dart=p(c,'M7 43L115 9L80 115L54 71Z')+p(low,'M54 71L115 9L35 101Z')+p(shade,'M35 101L46 66L115 9Z')
   art=shift(dart+face(77,70,6,3.45,7,-23,'ink',0),'0 0;0 0;-5 4;4 -4;0 0',3.1)+shift(l(c,4,'M10 84L24 70M21 109L28 102'),'0 0;0 0;4 -4;-3 3;0 0',3.1)
   break
 }
 case 8:{
   const page=r(shade,14,23,82,83,11)+r(c,14,32,82,77,10)+l(low,4,'M28 85H58M28 94H46')
   const ribbon=p(light,'M55 13Q55 8 60 8H100Q105 8 105 13V83L80 67L55 83Z')+face(80,35,6.5,4,8,0,'ink',-1)
   art=rot(6,page+shift(ribbon,'0 0;0 0;0 14;0 -2;0 0',3.5))
   break
 }
 case 9:{
   const heart=p(shade,'M60 112C-45 50 32-6 60 35C94-7 161 54 60 112')+p(c,'M60 105C-47 42 31-14 60 28C96-17 161 46 60 105')
   art=pulse(heart+face(61,55,9,5.2,10,0,'ink',0),60,58,'1;1.075;1;1.055;1;1',2,'0;.11;.21;.32;.44;1')
   break
 }
 case 10:{
   const dial=rep(12,i=>rot(i*30,r(mixColor(c,K,i*.069),54,5,12,23,6)))
   art=turn(dial,[0,360],1.75,60,60,undefined,true)+e(c,60,60,23)+face(60,60,6.9,4.2,9,7,'ink',0)
   break
 }
 case 11:{
   const lens=l(c,13,'M77 76L104 103')+e(shade,52,53,44)+e(c,52,49,44)+e(low,52,49,32)+face(51,50,12,11.8,15,0,'paper',-1.5)
   art=shift(lens,'-3 0;-3 0;5 -3;5 -3;-3 0',3,'0;.27;.44;.78;1')
   break
 }
 case 12:{
   const check=p(shade,'M6 66L26 44L51 66L92 14L114 35L52 111Z')+p(c,'M6 60L26 38L51 60L92 8L114 29L52 105Z')
   art=turn(check+face(53,77,6,3.45,6.5,-7,'ink',0),[0,0,-6,4,0],3.1,49,93)+glitter(34,19,.91,2)+glitter(97,78,1.2,1.6)
   break
 }
 case 13:{
   const plug=p(c,'M6 30H47V90H6V77H1V43H6Z')+r(shade,44,40,14,8,3)+r(shade,44,71,14,8,3)
   const other=p(c,'M72 30H90C125 31 125 90 90 90H72Z')+face(91,62,6,3.7,7,-4,'ink',-1)
   art=rot(-22,shift(plug,'0 0;6 0;-1 0;0 0;0 0',3.5)+shift(other,'0 0;-6 0;1 0;0 0;0 0',3.5)+l(c,4,'M60 12V22M60 98V108'))
   break
 }
 case 14:{
   const bend=p(c,'M9 99V75Q9 32 51 32H69V6L117 46L69 87V61H54Q41 61 41 75V99Z')+p(shade,'M9 99H41V109H9Z')
   art=turn(bend+face(84,46,6.5,6.2,8.2,0,'odd',-1),[0,0,9,-3,0],3.7,25,93)
   break
 }
 }
 if(shape==='Native'){
 if(t===2||t===11)art=shift(art,'0 0;0 1;0 -4;0 0;0 0',2.5,'0;.15;.27;.46;1')
 if(t===3)art=shift(art,'0 0;-3 0;3 0;-1 0;0 0;0 0',2.9,'0;.04;.08;.12;.17;1')
 if(t===5||t===9)art=turn(art,[-4,4,-4],4.5)
 if(t===7)art=shift(art,'0 3;0 -4;0 3',1.8)
 }
 const view=shape==="Native"?"-6 -6 132 132":"0 0 120 120"
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="132" height="132" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${name} · ${states[t]}">${art}${badge?cue(t,still):''}</svg>`
}


// Every entry has an illustration, suggested placement and an expression.
// The first fifteen indices stay stable for saved project designs.
const spotColors=['#ff6443','#d6fb52','#ffa7cc','#ffbe3d','#81e7ab','#f5eacf','#ff5972','#ff9456','#e1c99a','#d5addc','#bbcf65','#fb846f','#f9df83','#ccac92','#b1e3c1']
function edition(label,entries){
 const r=regions.push(label)-1
 for(const [name,use,n,expression] of entries){
   cards.push({name,use,r,color:spotColors[n],expression,story:label+' · '+use})
 }
}
edition('Type',[
 ['Query','Help center',3,'odd'],['Bang','Alert',0,'peek'],['Join','Collaboration',2,'wink'],['Count','Topics',4,'focus'],['Mention','Social handle',1,'pop'],
 ['Pause','Reading break',9,'drowsy'],['Split','Discount',6,'smile'],['Note','Footnotes',5,'gaze'],['Quote','Testimonial',7,'wink'],['Stack','Code snippet',1,'pixel'],
 ['Ratio','Aspect ratio',11,'odd'],['Equal','Comparison',4,'narrow'],['Insert','Add item',3,'wide'],['Dash','Remove item',2,'sly'],['More','More options',12,'pop']
])
edition('Studio',[
 ['Nib','Illustrator',7,'focus'],['Roller','Theme switcher',2,'odd'],['Vector','Design files',1,'narrow'],['Swatch','Palette tool',4,'pop'],['Crop','Image editor',3,'pixel'],
 ['Frame','Photo gallery',5,'wink'],['Measure','Dimensions',3,'gaze'],['Chisel','Typography',0,'peek'],['Pinch','Color picker',9,'wide'],['Flash','Camera',6,'odd'],
 ['Curve','Pen tool',1,'gaze'],['Mist','Street art',4,'sly'],['Cut','Trim selection',2,'focus'],['Wash','Painting',11,'smile'],['Loom','Patterns',12,'narrow']
])
edition('Sound',[
 ['Hush','Headphone mode',2,'drowsy'],['Loop','Playlist',7,'gaze'],['Groove','Now playing',1,'narrow'],['Booth','Radio',6,'pop'],['Beat','Metronome',5,'focus'],
 ['Amp','Speaker',3,'odd'],['Solo','Musician',4,'smile'],['Reel','Podcast archive',0,'peek'],['Fader','Audio settings',9,'pixel'],['Take','Voice memo',8,'wide'],
 ['Keys','Composer',5,'wink'],['Crate','Album collection',11,'gaze'],['Wave','Audio levels',1,'focus'],['Cue','Play clip',3,'odd'],['Broadcast','Live stream',4,'smile']
])
edition('Hardware',[
 ['Dotcom','Developer avatar',1,'pixel'],['Pocket','Mobile apps',2,'pop'],['Arcade','Game project',4,'wink'],['Click','Input device',5,'odd'],['Shift','Shortcut',3,'narrow'],
 ['Cache','Save draft',0,'focus'],['Chip','Processor',9,'pixel'],['Cable','Integration',11,'peek'],['Beam','Display',4,'wide'],['Battery','Power status',1,'drowsy'],
 ['Rack','Hosting',12,'gaze'],['Lens','Video call',6,'smile'],['Print','Print page',5,'sly'],['Pad','Numeric input',7,'odd'],['Signal','Wi-Fi',2,'wide']
])
edition('Paper',[
 ['Folio','Project folder',3,'wink'],['Index','Table of contents',4,'narrow'],['Letter','Newsletter',5,'peek'],['Scribe','Writing',0,'gaze'],['Edition','Latest article',2,'odd'],
 ['Spine','Book review',9,'drowsy'],['Leaflet','Brochure',1,'focus'],['Tab','New tab',7,'pixel'],['Scroll','Reading history',8,'peek'],['Date','Booking calendar',6,'smile'],
 ['Clip','Attachment',12,'wide'],['Copy','Copy link',14,'gaze'],['Memo','Sticky note',3,'sly'],['Box','Archive',13,'pop'],['Draft','Edit document',11,'wink']
])
edition('Directions',[
 ['North','Orientation',6,'focus'],['Route','Itinerary',4,'gaze'],['Marker','Location',0,'odd'],['Home','Homepage',3,'wink'],['Portal','External link',2,'wide'],
 ['Turn','Undo',1,'peek'],['Rise','Back to top',7,'narrow'],['Fetch','Download',9,'smile'],['Fork','Choose path',5,'pixel'],['Flag','Milestone',6,'wide'],
 ['Globe','Language',4,'gaze'],['Sweep','Discover',12,'focus'],['Ladder','Progress',1,'pop'],['Bridge','Connect',11,'odd'],['Exit','Sign out',8,'drowsy']
])
edition('Faces',[
 ['Muse','Creative profile',2,'wink'],['Page','Writer profile',8,'focus'],['Pilot','Founder profile',7,'gaze'],['Vibe','Music curator',9,'sly'],['Noon','Community host',3,'smile'],
 ['Pixel','Game designer',1,'pixel'],['Nova','Creator profile',6,'pop'],['Lux','Photographer',5,'odd'],['Pace','Coach profile',4,'wide'],['Mira','Reviewer',11,'narrow'],
 ['Rue','Editor profile',13,'drowsy'],['Lark','Speaker profile',12,'wink'],['Tess','Product designer',14,'gaze'],['Ivy','Mentor profile',10,'peek'],['Neo','Developer profile',0,'focus']
])
edition('Emblems',[
 ['Iris','Studio logo',1,'odd'],['Orbit','Research lab',2,'focus'],['Plex','Collective',7,'gaze'],['Spool','Thread',6,'pop'],['Grid','Project grid',4,'pixel'],
 ['Fuse','Creative coding',0,'peek'],['Knot','Partnership',9,'wide'],['Prism','Art direction',3,'wink'],['Ripple','Meditation',14,'drowsy'],['Twist','Brand designer',5,'narrow'],
 ['Plume','Editorial logo',2,'sly'],['Mosaic','Community',1,'gaze'],['Vault','Private project',11,'odd'],['Crest','Featured work',12,'smile'],['Bloom','Growth',6,'pop']
])
edition('Rewards',[
 ['Laurel','Award',3,'smile'],['Seal','Verified',4,'narrow'],['Prize','Giveaway',2,'wink'],['Crown','Premium tier',12,'pop'],['Medal','Achievement',0,'focus'],
 ['Bolt','Fast delivery',1,'sly'],['Spark','New feature',9,'wide'],['Token','Credits',7,'odd'],['Pass','Event ticket',6,'peek'],['Gift','Thank you',11,'smile'],
 ['Tag','Price',5,'gaze'],['Bag','Shop',3,'wink'],['Cart','Checkout',14,'pixel'],['Tip','Support a creator',2,'smile'],['Rocket','Launch',1,'focus']
])
let clipSequence=0
function drawMark(id,shape,c,S,D,H,face,shift,turn,pulse,t,still){
 const {name,expression}=cards[id],I=K
 const A=(d,k=c)=>p(k,d),L=(d,w=4,k=I)=>l(k,w,d),B=(x,y,w,h,a=5,k=c)=>r(k,x,y,w,h,a),Dsk=(x,y,z,k=c,ry=z)=>e(k,x,y,z,ry)
 const E=(x,y,z=1,a=0,m=expression)=>{
   const [d,w,h]=({odd:[11,10.9,12],peek:[10,9.9,6.2],gaze:[10,10,11],focus:[8,5,10],pop:[11,10.7,13],pixel:[9,5,7],wide:[12,6,9],narrow:[9,6,4],wink:[9,5,9],drowsy:[9,6,4],smile:[9,5,7],sly:[10,6,5]})[m]
   return g('translate('+x+' '+y+') scale('+z+')',face(0,0,d,w,h,a,m,0))
 }
 const V=(art,x=0,y=-6,s=3.2)=>shift(art,'0 0;0 0;'+x+' '+y+';'+(-x*.16)+' '+(-y*.16)+';0 0',s,'0;.23;.45;.64;1')
 const T=(art,x=60,y=60,deg=-9,s=3.7)=>turn(art,[0,0,deg,-deg*.17,0],s,x,y,'0;.24;.49;.68;1')
 const P=(art,x=60,y=60,s=2.8,n=1.12)=>pulse(art,x,y,'1;1;'+n+';.98;1',s)
 const spin=(art,x=60,y=60,s=6)=>turn(art,[0,360],s,x,y,undefined,true)
 const ring=(x,y,z,w=5,k=c)=>L(`M${x-z} ${y}a${z} ${z} 0 1 1 ${2*z} 0a${z} ${z} 0 1 1 ${-2*z} 0`,w,k)
 const star=(x,y,z,k=H)=>P(spark(x,y,k,z),x,y,1.7,1.38)
 const slant=(art,a=-9)=>rot(a,art)
 if(id>=150)return drawExtra({id,shape,c,S,D,H,I,face,A,L,B,Dsk,E,V,T,P,spin,ring,star,t})
 let art='',panX=0,panY=0,zoom=1.29
 switch(name){
 case 'Query':panY=16;art=T(L('M27 37C27 3 95 4 95 37Q95 54 74 60Q55 65 55 73',26,c)+E(63,26,.8,-6),52,78,9)+V(Dsk(55,104,13),0,-6);break
 case 'Bang':art=T(A('M26 14Q27 5 38 5H84Q95 5 93 16L77 77H43Z')+E(60,38,1.16),60,72,12)+Dsk(60,100,16,c,14);break
 case 'Join':art=T(L('M92 96L46 49C11 12 79 -2 70 32C64 53 6 59 25 92C44 121 92 93 101 60',21,c)+Dsk(52,76,20)+E(50,76,.85,9));break
 case 'Count':art=slant(L('M37 13V107M80 13V107',18,S)+V(B(5,23,110,31,9)+E(61,38,.98),5,0)+B(5,75,110,19,7),9);break
 case 'Mention':art=spin(L('M98 93A51 51 0 1 1 109 57Q110 91 85 79L80 41',12,c),60,60,10)+Dsk(56,60,24)+E(55,60);break
 case 'Pause':art=T(B(13,11,39,98,16)+E(33,42,.75),33,90)+T(B(68,11,39,98,16)+E(87,75,.77,0,'peek'),88,85,8);break
 case 'Split':art=shape!=='Native'?L('M30 120L90 0',18,S)+V(Dsk(39,37,25)+E(39,37,.8),2,-3)+Dsk(81,82,25)+E(81,82,.85,-7,'odd'):L('M27 105L94 14',16,S)+V(Dsk(29,30,24)+E(29,29,.79,12),4,-3)+V(Dsk(91,90,24)+E(91,89,.8,-7,'odd'),-4,3);zoom=1.15;break
 case 'Note':art=spin(wheel(5,A('M45 58L42 7L76 7L72 60Z')),60,60,13)+Dsk(60,60,28)+E(60,59,1.22,-6);break
 case 'Quote':zoom=1.17;art=rep(2,i=>V(A('M9 23H58V65L28 101H9L26 68H9Z',i?c:S)+E(33,45,.8,0,i?'odd':'wink'),0,-7,3+i*.62).replace(/^/,'<g transform="translate('+i*53+' 0)">')+'</g>');break
 case 'Stack':art=V(L('M40 25L10 60L40 95',17,c),-5,0)+V(L('M80 25L110 60L80 95',17,c),5,0)+slant(B(44,8,32,104,7,S)+E(60,59,.86),14);break
 case 'Ratio':art=V(Dsk(60,30,27)+E(60,30,1.1,-7),6,2)+Dsk(60,91,25,S);break
 case 'Equal':art=V(B(8,22,104,31,12)+E(60,37,1.34),0,7)+V(B(8,68,104,31,12,S),0,-7);break
 case 'Insert':art=T(B(40,5,40,110,9,S)+B(5,39,110,42,9)+E(60,60,1.18),60,60,45);break
 case 'Dash':art=T(B(4,35,112,56,27,S)+B(4,29,112,56,27)+E(64,56,1.55,-6),25,70,13);break
 case 'More':art=rep(3,i=>V(Dsk(20+i*40,60,19,i===1?c:S)+(i===1?E(60,60,.77):''),0,-13,1.75+i*.2));zoom=1.12;break
 case 'Nib':art=slant(T(A('M13 55L38 23H82L107 55L60 117Z')+A('M13 55L60 117L38 55Z',S)+L('M60 80V117',5)+Dsk(60,78,8,K)+E(60,49,1.1),60,108,11)+B(30,5,60,20,4,H));break
 case 'Roller':panY=13;art=L('M95 32H111V64H60V93',8,S)+B(47,79,26,35,8)+V(B(5,10,95,44,12)+E(54,32,1.25),6,0);break
 case 'Vector':art=L('M20 15H99V100H20Z',5,S)+Dsk(60,58,37)+E(60,58,1.25)+rep(4,i=>rot(i*90,P(B(8,6,22,22,2,H),19,17,2+i*.33)));break
 case 'Swatch':zoom=1.12;art=rep(3,i=>rot(74-i*37,turn(B(12,6,43,108,9,[S,H,c][i])+Dsk(33,92,6,K)+(i===2?E(33,40,.87):''),[0,0,-30+i*15,0],3.8,33,92),33,92));panX=24;panY=18;break
 case 'Crop':art=L('M8 31H89V111',20,S)+V(L('M31 9V89H111',20,c)+B(20,49,48,41,9)+E(44,70),6,-5);break
 case 'Frame':panY=-24;art=slant(B(10,6,99,108,7)+B(20,15,79,69,3,D)+Dsk(78,34,12,H)+A('M20 84V63L47 35L73 67L92 50L99 55V84Z',S)+V(E(60,99,.9),9,0),8);break
 case 'Measure':art=slant(B(35,3,50,114,4)+rep(9,i=>B(35,10+i*12,i%2?7:14,4,0,D))+V(E(65,56,.86),0,17),34);break
 case 'Chisel':art=slant(A('M36 34L84 15V104H36Z')+A('M36 34V15L84 1V15Z',H)+B(36,85,48,26,5,S)+V(E(60,55,.91)),23);break
 case 'Pinch':panY=12;art=slant(L('M60 42V89',28,H)+V(Dsk(60,106,9),0,7,2)+B(35,7,50,50,24)+B(23,43,74,14,7,S)+E(60,28,.89),32);break
 case 'Flash':art=B(5,31,110,70,15)+B(17,16,36,20,6)+P(Dsk(72,64,33,D)+Dsk(72,64,26,H)+E(72,64,1.12),72,64)+star(96,17,1.25)+Dsk(24,49,6,W);break
 case 'Curve':panY=22;art=L('M11 98Q60 -64 109 98',9,c)+L('M9 22H111',4,S)+B(4,14,16,16)+B(100,14,16,16)+T(B(35,5,50,45,8)+E(60,27),60,25,18)+Dsk(12,98,11)+Dsk(108,98,11);break
 case 'Mist':art=slant(B(26,33,64,82,12)+B(24,91,68,14,4,D)+B(39,10,38,21,4,H)+E(58,63,1.22)+V(L('M84 20H99M85 12L98 6M84 28L97 32',4,c),10,0,1.9),7);break
 case 'Cut':art=T(A('M58 63L103 5Q117 14 71 71Z',H)+ring(33,89,19,13),60,60,-16)+T(A('M62 63L17 5Q3 14 49 71Z')+ring(87,89,19,13),60,60,16)+Dsk(60,60,18,S)+E(60,59,.75);break
 case 'Wash':art=slant(B(46,5,28,72,14,S)+B(24,45,72,23,5,H)+V(A('M25 67H95L108 111H69L60 92L58 111H13Z')+E(60,82),5,0),-16);break
 case 'Loom':art=slant(rep(4,i=>B(8+27*i,8,22,104,4,i%2?S:c))+V(B(3,37,114,44,6,H)+E(60,59,1.48),0,12));break
 case 'Hush':art=L('M12 77V58A48 48 0 0 1 108 58V77',11,S)+Dsk(60,67,37)+E(60,65,1.25)+P(B(3,55,25,49,12,H)+B(92,55,25,49,12,H),60,78,1.6,1.06);break
 case 'Loop':art=slant(B(4,19,112,84,9)+B(13,28,94,49,6,H)+B(20,37,80,32,18,D)+rep(2,i=>spin(wheel(6,B(34+48*i,40,4,11,1,W),36+i*48,53),36+i*48,53,3))+E(60,53,1.05)+A('M23 103L30 84H90L97 103Z',S));break
 case 'Groove':art=Dsk(60,60,56)+rep(3,i=>ring(60,60,37+i*6,2,S))+spin(A('M60 60L49 5L19 22ZM60 60L71 115L101 98Z',H),60,60,5)+Dsk(60,60,27,S)+E(60,60,1.15);break
 case 'Booth':panX=-12;art=L('M22 42V14H99V42',8,S)+B(3,30,114,73,9)+P(Dsk(34,67,24,D)+Dsk(34,67,15,H),34,67,1.3)+B(65,46,43,28,5,H)+E(86,60,.76)+L('M70 85H101',5);break
 case 'Beat':art=A('M42 7H78L107 110H13Z')+T(L('M60 82V9',6,D)+B(49,22,22,17,2,S),60,82,34,1.9)+B(16,69,88,34,6,H)+E(60,86,1.18);break
 case 'Amp':panY=17;art=B(21,3,78,114,13)+P(Dsk(60,76,31,D)+Dsk(60,76,21,H),60,76,1.3,1.1)+E(60,27,1);break
 case 'Solo':panX=15;panY=-24;art=T(A('M38 24L105 6V86H91V38L52 49V99H38Z')+Dsk(30,96,23,c,17)+Dsk(83,84,22,c,17)+E(30,96,.8),32,91,9);break
 case 'Reel':art=B(10,57,100,49,7,S)+rep(2,i=>Dsk(33+i*54,39,28)+spin(wheel(3,Dsk(33+i*54,24,8,D),33+i*54,39),33+i*54,39,3))+B(32,69,56,28,8)+E(60,83);break
 case 'Fader':zoom=1;art=shape!=='Native'?rep(3,i=>B(24+i*32,-4,8,128,4,S)+V(B(13+i*32,28+i*15,30,34,7)+(i===1?E(60,60,.81,0,'pixel'):L('M'+(22+i*32)+' '+(45+i*15)+'h12',4)),0,i===2?-17:14-i*6,3+i*.5)):rep(3,i=>B(16+i*38,7,12,106,6,S)+V(B(5+i*38,16+i*25,34,35,7)+E(22+i*38,34+i*25,.71,0,['peek','pixel','smile'][i]),0,i? -22:24,3+i*.49));break
 case 'Take':art=L('M20 55Q20 90 60 90Q100 90 100 55M60 91V111M39 111H81',8,S)+P(B(33,4,54,72,26)+L('M37 24H48M72 24H83',4,D)+E(60,48,1.14),60,60,1.6,1.07);break
 case 'Keys':art=B(6,13,108,94,7)+rep(4,i=>B(8+i*27,21,23,78,4,H))+rep(3,i=>V(B(23+i*27,14,19,44,3,K),0,8,1.3+i*.5))+E(60,81,1.25);break
 case 'Crate':art=V(Dsk(60,48,44,S)+Dsk(60,48,22,H),0,-7)+B(7,48,106,62,7)+E(60,76,1.35)+L('M22 99H98',4,D);break
 case 'Wave':art=rep(7,i=>pulse(B(4+i*16,34,13,52,7,i%2?S:c),60,60,'1 1;1 '+(i%2?2:.5)+';1 1',.87+i*.13))+Dsk(60,60,24,H)+E(60,60);break
 case 'Cue':art=P(A('M19 20Q19 2 36 11L110 52Q121 60 110 68L36 109Q19 118 19 100Z')+E(52,60,1.21),60,60,2.5,1.06);break
 case 'Broadcast':art=rep(3,i=>P(A('M60 58L'+(38-i*14)+' '+(109-i*4)+'H'+(82+i*14)+'Z',i?S:c),60,60,3,1.04))+Dsk(60,50,27)+E(60,50)+P(L('M23 19Q-3 49 23 74M97 19Q123 49 97 74',8,c),60,50,2.4,1.1);break
 case 'Dotcom':art=B(12,8,96,88,13)+B(21,17,78,53,8,D)+V(E(60,43,1.55),7,0)+L('M68 82H92',4)+B(19,95,82,14,4,S);break
 case 'Pocket':art=T(B(28,3,64,114,15)+B(35,12,50,83,9,H)+E(60,51,1.06)+B(49,102,22,6,3,K),60,100,8,2.5);break
 case 'Arcade':art=T(A('M10 45Q13 19 36 28H84Q107 19 110 45L118 84Q120 115 87 80H33Q0 115 2 84Z')+L('M15 54H35M25 44V64',6)+Dsk(93,45,6,D)+Dsk(102,61,6,H)+E(60,58,.94));break
 case 'Click':art=slant(B(22,5,76,110,39)+L('M60 6V49M22 49H98',4,D)+V(B(54,17,12,24,7,K),0,6)+E(60,77,1.3));break
 case 'Shift':art=B(6,20,108,87,18,S)+V(B(10,11,100,77,16)+A('M18 51L60 19L102 51H82V80H38V51Z',H)+E(60,54,1.25),0,11);break
 case 'Cache':art=A('M12 8H89L108 27V112H12Z')+B(33,8,50,31,1,H)+B(63,12,13,23,0,D)+V(B(23,54,74,58,4,H)+E(60,79,1.3),0,-7);break
 case 'Chip':art=wheel(4,rep(4,i=>B(24+21*i,3,9,24,3,S)))+B(16,16,88,88,12)+P(B(30,30,60,60,8,H)+E(60,60,1.4));break
 case 'Cable':art=slant(L('M60 69V110',18,S)+B(37,7,46,47,2,H)+L('M50 20V27M70 20V27',8)+V(B(22,37,76,51,10)+E(60,62,1.3),0,-5),22);break
 case 'Beam':art=B(6,13,108,76,9)+B(14,21,92,59,4,H)+V(E(61,50,1.46),-12,0)+A('M51 89H69L75 106H45Z',S)+B(33,102,54,9);break
 case 'Battery':art=B(5,28,100,65,12)+B(104,44,13,32,4,S)+B(13,36,83,49,7,D)+pulse(B(17,40,73,41,5),17,60,'1 1;.62 1;.62 1;1 1',4)+E(40,60,1.07);break
 case 'Rack':art=rep(3,i=>B(9,8+37*i,102,31,7,i===1?S:c)+V(Dsk(24,24+37*i,5,K),7,0,1.6+i*.6)+(i===1?E(68,60):L('M65 '+(24+37*i)+'h30',5,D)));break
 case 'Lens':art=B(23,93,74,16,7,S)+T(Dsk(60,50,46)+Dsk(60,50,34,D)+Dsk(60,50,26,H)+E(60,50,1.1)+Dsk(42,28,5,W),60,93,-10);break
 case 'Print':art=V(B(28,6,64,43,2,H),0,13)+B(6,32,108,54,10)+B(18,65,84,13,6,K)+V(B(26,69,68,44,1,H)+E(60,89,1.27),0,-10);break
 case 'Pad':art=slant(B(18,4,84,112,12)+B(28,14,64,38,4,H)+E(60,33)+rep(9,i=>V(B(28+i%3*23,60+Math.floor(i/3)*17,17,13,3,i===8?W:S),0,3,1.2+i*.25)));break
 case 'Signal':panY=-20;art=rep(3,i=>P(L('M'+(9+13*i)+' '+(34+i*18)+'q'+(51-13*i)+' '+(-40+9*i)+' '+(102-26*i)+' 0',12,c),60,90,1.8+i*.25,1.08))+Dsk(60,95,20)+E(60,94,.82);break
 case 'Folio':art=A('M5 22H42L58 36H114V103H5Z',S)+V(B(17,30,86,57,6,H))+T(A('M12 105L2 46H118L107 105Z')+E(61,75,1.34),60,100,4);break
 case 'Index':panY=14;art=rep(3,i=>slant(B(20,15,80,90,10,[D,S,c][i]),(i-1)*15))+L('M33 57H87M33 70H77M33 83H66',5,D)+V(E(61,34),10,0);break
 case 'Letter':art=B(5,28,110,72,8,S)+A('M6 95L55 54H67L114 95Z',H)+V(A('M5 28H115L66 75Q60 80 54 75Z')+E(60,46),0,-9);break
 case 'Scribe':art=slant(B(39,12,42,74,3)+B(39,5,42,16,5,H)+A('M39 86H81L60 117Z',H)+A('M52 104H68L60 117Z',K)+V(E(60,54,.86),0,-10),33);break
 case 'Edition':art=B(3,24,114,82,10,S)+B(4,12,97,90,5)+L('M16 28H89M16 86H89M73 47H89M73 60H89',5,D)+V(B(15,39,49,38,5,H)+E(39,58,.91),3,0);break
 case 'Spine':art=slant(B(15,6,90,108,9)+B(18,91,88,17,8,H)+B(18,8,14,84,5,S)+V(E(66,51,1.3),0,-9)+A('M66 94H88V117L77 109L66 117Z',D),10);break
 case 'Leaflet':art=A('M6 25L41 10V92L6 110ZM76 28L113 11V97L76 111Z',S)+A('M41 10L76 28V111L41 92Z')+L('M15 46L32 37M85 76L103 67',5,H)+T(E(59,58,.87,19));break
 case 'Tab':art=slant(B(6,10,108,99,10)+B(13,34,94,68,5,H)+rep(3,i=>Dsk(20+i*11,22,3,D))+V(E(60,68,1.41),12,0),4);break
 case 'Scroll':art=A('M10 10H91Q108 10 108 32H93V107H32V24H10Z')+B(7,10,40,22,10,S)+B(19,87,80,25,12,S)+L('M42 69H82',5,D)+V(E(61,47,1.05));break
 case 'Date':art=B(11,19,98,93,11)+B(11,42,98,70,9,H)+B(29,6,12,29,5,S)+B(79,6,12,29,5,S)+V(E(60,74,1.55))+Dsk(89,97,6);break
 case 'Clip':art=slant(T(L('M92 41V80A32 32 0 1 1 28 80V32A22 22 0 0 1 72 32V79A11 11 0 1 1 50 79V37',12,c)+B(35,31,54,39,12)+E(62,50),53,31),21);break
 case 'Copy':art=B(7,30,79,84,10,S)+V(B(33,6,79,84,10)+E(72,46,1.23),-10,9);break
 case 'Memo':art=slant(A('M8 10H109V74L75 110H8Z')+T(A('M75 110V74H109Z',S),75,74,13)+E(58,46,1.48));break
 case 'Box':art=B(15,40,90,67,4)+V(B(6,17,108,29,6,H),0,-9)+B(32,58,56,34,7,S)+E(60,75,1.03);break
 case 'Draft':art=A('M17 9H75L104 38V111H17Z')+A('M75 9V38H104Z',H)+L('M32 84H63M32 96H87',4,D)+V(E(58,57,1.1),8,0);break
 case 'North':art=ring(60,60,51,7,S)+T(A('M60 5L90 87L60 74L30 87Z')+A('M30 87L60 74L90 87L60 115Z',H)+E(60,57,.85),60,60,32);break
 case 'Route':art=L('M25 17H80C126 17 119 60 80 60H38C-5 60 2 103 36 103H94',15,S)+Dsk(24,17,13)+Dsk(94,103,13)+V(Dsk(53,60,24)+E(53,60),23,0);break
 case 'Marker':art=V(A('M60 118Q-24 42 36 12Q60 0 84 12Q144 42 60 118Z')+Dsk(60,46,28,H)+E(60,46,1.2),0,-7);break
 case 'Home':art=B(21,53,78,58,5)+T(A('M2 60L60 5L118 60Z',S),60,60,7)+E(60,78,1.27);break
 case 'Portal':panX=-9;panY=13;art=L('M47 20H15V105H100V74',16,S)+V(A('M44 8H112V77L91 55L48 98L22 72L66 30Z')+E(78,35,.97),6,-6);break
 case 'Turn':art=T(A('M7 51L58 6V30Q121 29 110 109Q88 66 58 70V93Z')+E(50,49,1.03),98,97,11);break
 case 'Rise':art=B(13,101,94,12,6,S)+V(A('M60 12L118 63H83V91H37V63H2Z')+E(60,58,1.24),0,-10);break
 case 'Fetch':art=L('M10 82V106H110V82',13,S)+V(A('M37 6H83V45H111L60 91L9 45H37Z')+E(60,36,1.09),0,10);break
 case 'Fork':art=L('M60 105V61L22 22M60 61L98 22',23,S)+T(A('M4 54V4H54ZM66 4H116V54Z'),60,60,5)+B(37,64,46,48)+E(60,87,.96);break
 case 'Flag':panY=6;art=L('M17 10V112',10,H)+T(A('M20 17C58 -14 75 44 111 10V74C66 104 55 48 20 80Z')+E(58,47,1.08,11),20,60,-8);break
 case 'Globe':art=Dsk(60,60,55)+ring(60,60,53,4,S)+L('M8 42H112M8 78H112',4,S)+V(L('M60 6Q0 60 60 114Q120 60 60 6',5,S),9,0)+E(60,60,1.17);break
 case 'Sweep':art=Dsk(60,60,55,S)+ring(60,60,36,3,H)+spin(A('M60 60L60 5Q90 5 108 34Z'),60,60,3)+Dsk(60,60,22)+E(60,60,.96);break
 case 'Ladder':panX=10;panY=10;art=A('M6 112V78H39V46H73V13H113V112Z')+V(B(13,19,48,40,20,H)+E(37,39,.97),0,-11);break
 case 'Bridge':art=L('M14 96V62A46 46 0 1 1 106 62V96',20,S)+V(B(4,50,112,36,9)+E(60,68,1.06),0,-9);break
 case 'Exit':art=B(12,7,75,106,5,S)+A('M17 10L71 24V117L17 104Z')+E(44,58,1)+V(A('M72 52H89V34L114 61L89 87V70H72Z',H),6,0);break
 case 'Muse':art=wheel(8,Dsk(60,25,23,S))+Dsk(60,62,40)+A('M20 54Q28 0 88 29L98 54Q53 54 48 34Z',D)+E(59,65,1.2)+Dsk(35,79,6,H)+Dsk(84,79,6,H)+star(94,26,1);break
 case 'Page':art=B(20,15,80,95,35)+A('M17 61Q-5 14 56 6Q106 0 106 47L72 29L61 42L30 38L28 65Z',D)+V(Dsk(46,62,15,W)+Dsk(78,62,15,W)+E(62,62,1.23,0,'wide')+ring(46,62,15,3,I)+ring(78,62,15,3,I),0,-3,3.8)+L('M52 90H69',4);break
 case 'Pilot':art=Dsk(60,66,48)+B(10,14,100,58,23,S)+B(14,42,92,37,17,D)+V(E(62,61,1.4),9,0)+L('M47 94Q60 101 75 92',5)+B(39,10,42,10,5,H);break
 case 'Vibe':art=Dsk(60,64,43)+A('M19 68Q-6 4 60 8Q114 4 101 60L88 38L64 49L60 33L22 62Z',D)+P(B(5,47,22,46,9,H)+B(93,47,22,46,9,H))+E(60,67,1.33,-7)+L('M48 89Q64 95 72 84');break
 case 'Noon':art=slant(B(18,18,84,91,29)+T(A('M6 49Q8 5 56 7Q100 5 99 35L118 48Z',S),80,42,7)+B(62,41,56,12,5,H)+E(58,69,1.37)+A('M48 84H72Q60 109 48 84Z',I),7);break
 case 'Pixel':art=A('M7 25H23V7H97V25H113V95H91V111H29V95H7Z')+A('M7 25H23V7H97V25H113V51H90V30H70V45H48V30H27V51H7Z',D)+V(E(60,65,1.5),0,6)+B(44,88,31,7,0,K);break
 case 'Nova':art=Dsk(25,26,23,S)+Dsk(95,26,23,S)+Dsk(60,62,49,D)+Dsk(60,71,41)+A('M20 57L47 25L97 54H57L46 43L45 56Z',D)+E(60,73,1.28)+star(20,34,1.3)+Dsk(60,94,4,I);break
 case 'Lux':art=slant(B(15,12,90,100,40)+A('M12 58Q0 0 79 8L108 27L67 23L78 33L28 43Z',D)+E(61,63,1.42,-8)+T(ring(46,64,22,5,K)+L('M31 80L11 99',6,K),46,64,19)+L('M61 94L74 91'));break
 case 'Pace':art=B(20,10,80,102,38)+Dsk(17,67,12,S)+Dsk(103,67,12,S)+V(B(9,29,102,23,7,D)+L('M53 42L61 37L69 42',4,H),0,-4)+E(60,70,1.24)+L('M48 92H72');break
 case 'Mira':art=B(8,5,104,110,43,D)+B(22,30,76,76,32)+A('M16 60L18 20L92 17L100 45L50 32L30 66Z',D)+E(64,65,1.26)+L('M55 87Q64 79 73 86')+V(Dsk(98,88,9,H));break
 case 'Rue':art=Dsk(60,62,46)+A('M16 76Q6 119 64 114Q112 114 105 68L76 84Q57 65 40 83Z',D)+E(62,58,1.3)+V(B(10,6,98,34,19,H)+B(4,25,112,16,8,S))+L('M54 92H70',4,c);break
 case 'Lark':art=Dsk(60,59,51,S)+Dsk(60,64,42)+T(A('M9 58Q0 7 63 4L112 28Q58 24 27 55Z',D),16,51,6)+E(59,57,1.43)+A('M43 78H75Q57 110 43 78Z',I)+L('M19 61V84L42 95',5)+Dsk(41,94,7,K);break
 case 'Tess':art=slant(B(11,13,98,97,19)+B(6,11,108,37,13,S)+Dsk(60,19,16,D)+E(60,68,1.2)+B(35,85,13,6,3,H)+B(75,85,13,6,3,H)+star(91,25,.8),-6);break
 case 'Ivy':art=Dsk(60,22,20,D)+Dsk(60,64,50,S)+Dsk(60,71,40)+A('M19 53Q25 10 96 40L91 55L62 35L47 53Z',D)+V(E(60,69,1.37),-5,0)+L('M50 89Q60 97 70 89');break
 case 'Neo':art=B(7,7,106,108,46,S)+B(18,33,84,66,29,H)+A('M19 62L16 32L83 21L104 56L77 39L63 52L57 44L39 56L31 49Z',D)+E(61,69,1.24)+V(L('M27 90L40 108M91 90L80 108',5,I),0,5);break
 case 'Iris':art=spin(wheel(8,A('M53 61Q5 41 43 7L62 5Q31 34 69 54Z')+A('M43 7L62 5Q34 31 55 47Q23 32 43 7Z',S)),60,60,18)+Dsk(60,60,29)+E(60,60,1.37,9);break
 case 'Orbit':art=Dsk(60,60,38)+slant(L('M27 40C-40 43 44 99 103 76Q134 61 92 48',8,H),-24)+spin(Dsk(60,10,9,S))+E(59,53,1.02);break
 case 'Plex':art=rep(3,i=>rot(i*120,T(B(37,6,46,74,23,[S,c,H][i]),60,60,12)))+Dsk(60,60,24)+E(60,61,1.09);break
 case 'Spool':art=B(29,19,62,80,8,S)+rep(4,i=>slant(B(19,29+16*i,82,15,7,i===2?H:c)))+B(15,6,90,15,7)+B(15,99,90,15,7)+V(E(61,58,1.35),7,0);break
 case 'Grid':panY=21;panX=21;art=rep(4,i=>rot(i*90,T(B(6,6,51,51,i===2?25:8,[c,S,H,c][i]),31,31,20,2.9+i*.5)))+E(31,31,.98);break
 case 'Fuse':art=T(A('M5 77L52 5H88L69 37H117L66 115H30L51 77Z')+A('M51 77H5L69 37Z',S)+E(70,56,1.12));break
 case 'Knot':art=slant(ring(40,60,31,18,S)+ring(80,60,31,18,c)+V(B(33,40,54,40,19,H)+E(60,60),0,-5),-32);break
 case 'Prism':art=T(A('M5 107L56 6L116 103Z')+A('M56 6L116 103L73 87Z',S)+A('M5 107L73 87L116 103Z',D)+E(48,69,1.04),59,97,7);break
 case 'Ripple':art=rep(4,i=>V(Dsk(60,86-i*19,54-i*7,i%2?c:S,22),0,-7,3+i*.37))+E(60,32,1.43);panY=12;break
 case 'Twist':panY=18;art=T(A('M10 16Q46 -6 108 30L74 61L111 88Q75 125 8 95L45 56Z')+A('M10 16L74 61L45 56L8 95L42 50Z',S)+E(59,32,1.18,9));break
 case 'Plume':art=slant(rep(4,i=>T(A('M60 111Q-3 96 15 27Q65 30 60 111Z',[D,S,c,H][i]),60,110,i%2?5:-7,3+i*.4).replace(/^/,'<g transform="rotate('+(i*24-13)+' 60 110)">')+'</g>')+E(62,82,1.13),-10);break
 case 'Mosaic':art=T(wheel(4,A('M9 8H59V59H9Q-2 35 9 8Z')+Dsk(35,32,21,S)),60,60,7,4)+Dsk(60,60,28,H)+E(60,60,1.17);break
 case 'Vault':art=A('M8 110V56A52 52 0 1 1 112 56V110H76V65A16 16 0 0 0 44 65V110Z')+A('M8 110L25 97H44V110ZM76 110V97H95L112 110Z',S)+V(E(59,29,1.17),6,0);panY=14;break
 case 'Crest':art=T(A('M7 24L60 3L113 24Q111 87 60 117Q9 88 7 24Z')+A('M60 3L113 24Q111 87 60 117Z',S)+E(60,55,1.48)+L('M39 78L60 90L81 78',5,H));break
 case 'Bloom':art=rep(7,i=>rot(i*360/7,P(Dsk(60,29,18,i%2?S:c,25),60,60,2+i*.29,1.1)))+Dsk(60,60,28,H)+E(60,60,1.17,-7);break
 case 'Laurel':art=L('M27 31H7Q7 73 45 69M93 31H113Q113 73 75 69',9,S)+B(51,67,18,39)+B(23,99,74,14)+T(A('M23 12H97Q97 81 60 81Q23 81 23 12Z')+E(60,42,1.23),60,81,8);break
 case 'Seal':art=spin(wheel(12,B(49,5,22,27,6)),60,60,18)+Dsk(60,60,46)+Dsk(60,60,38,H)+E(60,45,1.36)+L('M44 69L55 80L77 60',7,D);break
 case 'Prize':art=A('M41 60L17 114L47 104L58 118L76 65Z',S)+A('M64 70L87 117L95 99L114 103L86 53Z',D)+P(Dsk(60,46,43)+ring(60,46,35,4,H)+E(60,48,1.35),60,46);break
 case 'Crown':art=T(A('M7 32L37 58L60 8L84 58L114 32L101 102H18Z')+B(17,96,86,12,5,S)+E(60,73,1.35))+star(59,11,1);break
 case 'Medal':art=A('M9 4H45L86 63H48Z',D)+A('M111 4H75L34 63H72Z',S)+T(Dsk(60,76,39)+ring(60,76,31,4,H)+E(60,76,1.21),60,35,14);break
 case 'Bolt':art=T(A('M50 4H98L70 44H112L29 117L46 69H10Z')+E(63,52,1.08,-11),50,70,8,2.2);break
 case 'Spark':art=P(A('M47 2Q48 54 1 63Q47 64 52 116Q57 67 105 58Q55 53 47 2Z')+E(51,59,.96),51,59,2.7,1.07)+star(95,24,1.42,c)+star(91,94,1,S);break
 case 'Token':art=Dsk(60,64,53,S)+pulse(Dsk(60,55,53)+ring(60,55,42,5,H)+E(60,56,1.56),60,60,'1 1;1 1;.56 1;1 1;1 1',4)+star(92,19,1,W);break
 case 'Pass':art=slant(A('M4 22H116V48A12 12 0 0 0 116 72V98H4V72A12 12 0 0 0 4 48Z')+rep(5,i=>B(80,24+i*16,4,9,2,D))+V(E(46,58,1.39)), -14);break
 case 'Gift':art=B(16,48,88,63,8)+B(51,49,18,62,0,S)+V(B(6,30,108,30,7,H)+L('M60 29C4 31 42 -16 60 29C78 -16 116 31 60 29',8,c),0,-7)+E(60,81,1.21);break
 case 'Tag':art=T(A('M10 64L69 6H113V50L53 113Z')+Dsk(94,25,10,D)+E(56,66,1.25,-24),95,25,9);break
 case 'Bag':art=L('M37 45V30A23 23 0 0 1 83 30V45',8,S)+T(A('M17 35H103L113 111H7Z')+E(60,68,1.45)+Dsk(35,47,5,D)+Dsk(85,47,5,D),60,36,6);break
 case 'Cart':art=L('M6 15H23L42 90H97',7,S)+Dsk(47,105,11)+Dsk(92,105,11)+V(A('M26 28H117L100 78H40Z')+E(70,51,1.33));break
 case 'Tip':art=B(18,28,84,84,18)+B(13,20,94,20,6,S)+V(Dsk(60,20,19,H),0,16)+E(60,72,1.32)+L('M45 92Q60 102 75 92',4,D);break
 case 'Rocket':art=slant(P(A('M44 80L60 119L76 80Z',H),60,81,1.2,1.18)+A('M22 98V72L60 45L98 72V98Z',D)+V(A('M60 5Q100 35 83 90H37Q20 35 60 5Z')+Dsk(60,53,21,H)+E(60,53,.89)),24);break
 default:throw Error('Missing artwork '+name)
 }
 if(shape==='Native')return art
 // Each cut is an enlarged crop. Fill the perimeter with the mark's own shadow ink.
 const outline=silhouettes[shape].outline
 const key='bk'+id+'-'+shape+'-'+(clipSequence++).toString(36)
 const backing=[
  A('M0 0H120Q58 44 0 120Z',S),
  A('M0 0H120V32L0 76Z',S)+A('M0 82L120 40V58L0 100Z',S),
  Dsk(60,60,66,S),
  A('M0 0H59V120H0Z',S),
  A('M0 0H120V100L0 40Z',S),
  A('M0 0L92 0L0 92ZM120 120H28L120 28Z',S),
  Dsk(60,90,82,S),
  A('M0 0L120 0L0 120Z',S),
  A('M0 0L60 61L120 0ZM0 120L60 61L120 120Z',S)
 ]
 const mat=A('M0 0H120V120H0Z',D)+backing[cards[id].r-3]
 return '<defs><clipPath id="'+key+'">'+outline+'</clipPath></defs><g clip-path="url(#'+key+')">'+mat+g('translate('+(60+panX)+' '+(60+panY)+') scale('+zoom+') translate(-60 -60)',art)+'</g>'
}


// Mark names are persistent API identifiers. Each collection has its own drawing system.
edition('Reactions',[
 ['Hello','Welcome',1,'wide'],['Glee','High score',3,'smile'],['Hmm','Pending',2,'peek'],['Blush','Compliment',11,'wink'],
 ['Wow','Milestone',4,'odd'],['Phew','Recovery',5,'drowsy'],['Ouch','Error',6,'sly'],['Quirk','Randomizer',9,'gaze'],
 ['Sleepy','Away',12,'drowsy'],['Hooray','Congratulations',7,'smile'],['Chill','Out of office',14,'narrow'],['Doubt','Review needed',8,'sly'],
 ['Gasp','New release',0,'pop'],['Lucky','Daily draw',1,'wink'],['Flushed','Rate limit',2,'wide'],['Focus','Deep work',10,'peek'],
 ['Cheers','Thank you',3,'wink'],['Giggle','Reaction',6,'smile'],['Mellow','All clear',4,'drowsy'],['Puzzled','Help',9,'odd']
])
edition('Modules',[
 ['Shell','Command line',1,'pixel'],['Volt','Power mode',7,'focus'],['Duet','Pair session',4,'gaze'],['Ticker','Live market',11,'narrow'],
 ['Meter','Usage limit',3,'gaze'],['Codec','Transcoding',2,'pixel'],['Bot','Chat agent',5,'odd'],['Core','Compute',6,'wide'],
 ['Router','Network',14,'pop'],['Modem','Dialing',12,'focus'],['Badge','Staff profile',9,'wink'],['Deck','Slideshow',0,'gaze'],
 ['Dial','Tuning',4,'narrow'],['Switch','Preferences',1,'wide'],['Drive','Cloud backup',8,'odd'],['Inbox','Messages',3,'pixel'],
 ['Patch','Release notes',2,'wink'],['Pointer','Remote control',7,'peek'],['Channel','Broadcasting',9,'focus'],['Dock','Device pairing',14,'gaze']
])
edition('Bitmaps',[
 ['Byte','Developer alias',1,'pixel'],['Wizard','Setup wizard',9,'pixel'],['Quest','Quest giver',7,'pixel'],['Bop','Playlist owner',2,'pixel'],
 ['Shade','Private browsing',4,'pixel'],['King','Leaderboard',3,'pixel'],['Hood','Incognito',11,'pixel'],['Coder','Code review',5,'pixel'],
 ['Ranger','Guide',10,'pixel'],['Brush','Pixel artist',0,'pixel'],['Gamer','Player one',6,'pixel'],['Trek','Explorer',12,'pixel'],
 ['Junior','New member',14,'pixel'],['Chief','Moderator',3,'pixel'],['Cloud','Sync profile',5,'pixel'],['Sail','Team captain',4,'pixel'],
 ['Glitch','Debug tools',2,'pixel'],['Latch','Vault profile',1,'pixel'],['Bento','Arcade menu',11,'pixel'],['Comet','Speed run',9,'pixel']
])
edition('Patterns',[
 ['Rotor','Motion studio',7,'gaze'],['Offset','Print shop',4,'wide'],['Synapse','Research',2,'focus'],['Helix','Tech collective',1,'peek'],
 ['Fold','Design journal',5,'focus'],['Quilt','Community',6,'smile'],['Vortex','Refresh',3,'pop'],['Optic','Photography',9,'wink'],
 ['Nest','Family account',14,'wide'],['Chime','Notification',11,'gaze'],['Knurl','Prototype',10,'pixel'],['Delta','Change log',0,'peek'],
 ['Woven','Collaboration',8,'focus'],['Burst','Featured work',1,'odd'],['Halo','Presence',2,'gaze'],['Strata','Layers',4,'focus'],
 ['Lattice','Framework',3,'wide'],['Pillar','Architecture',5,'sly'],['Turbine','Build status',6,'pop'],['Petal','Wellbeing',9,'smile']
])
edition('Workspace',[
 ['Branch','Version history',4,'gaze'],['Terminal','Run script',1,'pixel'],['Braces','Code example',6,'wide'],['Beacon','Service health',7,'focus'],
 ['Database','Data storage',9,'peek'],['Timer','Focus timer',3,'odd'],['Shield','Verified account',14,'gaze'],['Key','Access token',12,'pop'],
 ['Lock','Secure area',2,'wink'],['Tools','Maintenance',5,'wide'],['Cube','Package',11,'focus'],['Link','Copy link',1,'wide'],
 ['Chart','Analytics',10,'focus'],['Ticket','Support',6,'wink'],['Compass','Discover',4,'gaze'],['Wallet','Checkout',7,'wide'],
 ['Bell','Alerts',3,'odd'],['Filter','Filter results',2,'peek'],['Bin','Delete',8,'sly'],['Mug','Coffee break',5,'smile']
])

// Artwork is drawn in local 120-unit space. Alternate cuts share the detail layer.
function drawExtra({id,shape,c,S,D,H,I,face,A,L,B,Dsk,E,V,T,P,spin,ring,star,t}){
 const n=(id-150)%20,group=cards[id].r,native=shape==='Native'
 const ink=eyeTone(id,c),paper=W
 const disk=(x,y,z,k=ink)=>Dsk(x,y,z,k)
 const pen=(d,w=4,k=ink)=>L(d,w,k)
 const fill=(d,k=ink)=>A(d,k)
 const line=(x,y,w,h,k=ink,a=0)=>B(x,y,w,h,a,k)
 const key='bk'+id+'-'+shape+'-'+(clipSequence++).toString(36)
 const cut=silhouettes[shape]?.outline
 const crop=(art,base=c)=>'<defs><clipPath id="'+key+'">'+cut+'</clipPath></defs><g clip-path="url(#'+key+')">'+line(0,0,120,120,base)+art+'</g>'
 const blush=(x,y)=>e(mixColor(c,'#fb4c65',.67),x,y,8,4,-9)
 const wink=(x,y,z=1)=>g('translate('+x+' '+y+') scale('+z+')',pen('M-5 1Q0-6 5 1'))
 let art='',fg='',bg='',mouth='',eyes='',extra=''
 if(group===12){
   const heads=[
    'M5 63Q0 16 52 6Q108-4 115 55Q122 101 70 113Q10 126 5 63',
    'M3 62Q10 1 68 7Q110 8 117 65Q119 113 59 112Q3 115 3 62',
    'M10 28C24 2 89-3 106 26Q122 50 110 87C97 120 29 126 11 89Q-1 64 10 28',
    'M5 67Q12 8 53 5Q103 0 115 71Q116 111 63 114Q7 116 5 67',
    'M6 50C7-6 109-15 114 57C117 128 5 146 6 50'
   ]
   bg=A(heads[n%5])
   const faces=[
    [57,51,1.58,-7],[60,46,1.85,0],[63,52,1.5,7],[57,50,1.58,-8],[61,48,1.45,0],[57,51,1.64,6],[63,47,1.55,-4],[57,44,1.45,7],[60,52,1.8,0],[60,48,1.65,0],
    [60,52,1.8,0],[60,51,1.68,-5],[57,44,1.38,6],[61,52,1.74,0],[60,48,1.53,0],[60,54,1.67,0],[58,46,1.63,7],[58,47,1.87,0],[61,52,1.67,0],[60,49,1.58,-8]
   ]
   eyes=E(...faces[n])
   switch(n){
    case 0:mouth=pen('M44 73Q61 93 79 68',5);extra=blush(26,66)+blush(91,60);break
    case 1:mouth=fill('M30 62Q60 71 90 60C87 103 34 107 30 62')+fill('M44 87Q58 73 77 87Q60 102 44 87','#ff7384');break
    case 2:mouth=pen('M45 76Q60 67 76 79');extra=T(pen('M37 27Q47 23 54 29'),43,31,20);break
    case 3:mouth=pen('M48 72Q53 83 59 74Q67 81 73 71');extra=blush(29,68)+blush(87,64);break
    case 4:mouth=P(e(ink,62,82,10,13),62,82,1.8,1.24);extra=star(97,22,1.1,W);break
    case 5:mouth=pen('M45 76Q54 82 68 78');extra=V(fill('M86 31Q69 54 86 54Q103 54 86 31',S),1,9);break
    case 6:mouth=line(34,67,52,21,ink,9)+line(38,71,44,13,W,6)+pen('M52 68V85M67 68V85',3);break
    case 7:mouth=pen('M40 70Q51 82 59 71T81 74',5);extra=T(pen('M69 23L84 29'),72,26,22);break
    case 8:mouth=P(disk(60,78,7),60,78,3,1.35);extra=V(pen('M72 24H83L72 35H83',3),5,-7);break
    case 9:mouth=pen('M33 65Q59 100 89 64',6);extra=star(26,36,.88,W)+star(94,30,1.25,W);break
    case 10:eyes=rot(-7,line(19,40,38,26,K,9)+line(63,40,38,26,K,9)+pen('M52 47H68',6,K)+V(pen('M32 50L40 46M76 50L84 46',4,W),4,0));mouth=pen('M53 79Q65 87 79 73');break
    case 11:mouth=pen('M47 76L73 73');extra=disk(83,76,2.5);break
    case 12:mouth=e(ink,60,82,16,13)+e(H,60,87,9,4);break
    case 13:mouth=fill('M42 72L81 66Q71 96 42 72');extra=P(spark(85,32,W,1),85,32);break
    case 14:mouth=pen('M45 79Q60 65 75 79');extra=rep(3,i=>pen('M'+(23+i*6)+' 62l-3 7M'+(88+i*6)+' 62l-3 7',2.6,S));break
    case 15:mouth=pen('M53 75H67',5);extra=pen('M32 33L48 39M72 39L88 33',5);break
    case 16:mouth=fill('M35 64Q49 73 77 71Q61 105 35 64');extra=V(fill('M90 21C101 6 115 22 91 37C67 23 80 8 90 21','#ff476a'),0,-5);break
    case 17:mouth=pen('M40 68Q57 87 83 67',6)+V(fill('M58 78Q67 107 80 71L70 75Z','#ffaeb9'),0,3);extra=blush(29,61);break
    case 18:mouth=pen('M50 72Q61 83 72 72',4);extra=rep(2,i=>blush(27+i*66,69));break
    case 19:mouth=pen('M44 78L54 73L64 78L76 73',4);extra=T(pen('M69 27Q86 20 88 33'),77,30,-18);break
   }
   if(t)mouth=t===2?pen('M39 70Q60 94 81 70',5):t===3||t===5?pen('M45 78Q60 65 75 78'):t===1?rep(3,i=>V(disk(48+12*i,76,3),0,-6,1+i*.1)):pen('M53 77H67')
   fg=V(eyes+P(mouth,60,74,3.2+n*.04,1.065)+(t?'':extra),n%2?2:-2,-2,3.6+n*.042)
   return native?T(bg+fg,60,88,n%2?3:-3,4+n*.07):crop(fg)
 }
 if(group===13){
   // Controls, small displays and physical details on a family of pocket instruments.
   const led=(x,y)=>P(disk(x,y,3.6,W),x,y,1.8,1.24)
   const vent=(x,y,num)=>rep(num,i=>line(x+i*8,y,4,11,D,2))
   const pad=(x,y)=>disk(x,y,10,S)+disk(x,y-2,8,H)
   const glass=(x=60,y=55,w=76,h=44)=>B(x-w/2,y-h/2,w,h,12,H)
   let frame=B(7,8,106,106,23,S)+B(7,4,106,104,23)
   switch(n){
    case 0:fg=line(0,0,120,30,S)+rep(3,i=>disk(26+i*10,19,3,H))+pen('M23 73L32 81L23 89')+V(line(40,86,21,4),4,0,1.8)+E(71,57,1.6);break
    case 1:fg=fill('M58-8L20 65H53L41 124L105 41H65L80-8Z',S)+E(60,58,1.75)+led(90,86);break
    case 2:fg=glass(38,45,53,39)+E(38,45,.98)+V(glass(82,75,53,39)+E(82,75,.98),0,-7);break
    case 3:fg=pen('M0 99L36 79L54 88L80 66L99 73L120 61',8,S)+E(52,42,1.83)+led(90,32);break
    case 4:fg=ring(60,60,44,7,D)+T(line(57,10,6,17,W,3),60,60,60)+E(60,57,1.55)+pen('M52 79H68');break
    case 5:fg=rep(6,i=>V(line(21+i*14,80-i%3*6,9,45,S,4),0,-9,1.4+i*.2))+E(60,45,1.65);break
    case 6:frame=B(4,23,112,83,28)+pen('M60 27V8',6,S)+disk(60,9,8);fg=glass(60,62,90,48)+E(60,62,1.55);break
    case 7:fg=wheel(4,vent(44,0,5))+B(27,27,66,66,9,H)+E(60,61,1.65);break
    case 8:fg=rep(3,i=>led(40+i*19,88))+glass(60,47,83,45)+E(60,47,1.45);break
    case 9:fg=line(0,70,120,60,S)+E(60,46,1.6)+vent(25,80,6)+led(87,86);break
    case 10:fg=line(43,14,34,8,D,4)+disk(60,55,28,H)+E(60,54,1.23)+line(38,89,44,5,S,2);break
    case 11:fg=V(B(24,22,72,73,6,S),-7,4)+B(27,18,72,73,6,H)+E(63,52,1.4)+disk(60,99,3);break
    case 12:fg=spin(wheel(15,line(58,12,4,12,D,2)),60,60,15)+disk(60,60,31,H)+E(60,60,1.52);break
    case 13:fg=B(17,33,86,54,27,S)+V(disk(44,60,24,H)+E(44,60,1.14),30,0,3);break
    case 14:fg=line(0,31,120,8,S)+line(0,77,120,8,S)+E(60,56,1.38)+led(32,94)+vent(68,89,4);break
    case 15:fg=pen('M0 66H32L43 82H77L88 66H120',8,S)+V(E(60,46,1.69),0,6);break
    case 16:fg=wheel(4,B(53,2,14,116,6,S))+B(27,24,66,72,12,H)+E(60,57,1.59)+pen('M49 79Q60 85 72 76');break
    case 17:fg=V(fill('M24 17L100 69L66 72L54 103Z',H)+E(55,53,1.19,18),4,-4);break
    case 18:fg=glass(60,46,84,49)+E(60,45,1.5)+pad(35,86)+pad(60,86)+pad(85,86);break
    case 19:fg=B(21,18,78,59,12,S)+B(25,20,70,51,10,H)+E(60,45,1.56)+line(34,88,52,8,D,4)+V(led(39,92),41,0);break
   }
   if(!native)return crop(V(fg,0,t===5?3:-1.5,4+n*.06))
   return '<defs><clipPath id="'+key+'">'+B(7,4,106,104,23)+'</clipPath></defs>'+frame+'<g clip-path="url(#'+key+')">'+fg+'</g>'
 }


 if(group===14){
   const pix=(x,y,w,h,k=S)=>line(x*6,y*6,w*6,h*6,k)
   const stripe=(y,k=S)=>pix(0,y,20,2,k)
   const corner=(x,y,k=W)=>pix(x,y,3,1,k)+pix(x+1,y-1,1,3,k)
   const suit=pix(3,16,14,5,D)+pix(5,15,10,2,H)
   let hat='',trim='',body=A('M6 42H12V30H24V24H96V30H108V42H114V90H102V102H90V108H30V102H18V90H6Z')
   eyes=E(60,63,1.68);mouth=pix(9,13,3,1,ink)
   switch(n){
    case 0:hat=pix(6,3,8,3)+pix(9,1,2,4)+V(pix(8,0,4,2,H),6,0);trim=pix(0,9,3,4)+pix(17,9,3,4);break
    case 1:hat=pix(3,5,14,2,D)+pix(5,3,9,2)+pix(7,1,6,2)+pix(10,0,4,2)+star(66,19,.73,W);trim=pix(6,14,8,2,W)+pix(8,16,4,3,W);break
    case 2:hat=pix(1,3,18,3)+pix(4,1,9,3,D)+pix(6,2,3,2,W);trim=pix(2,6,2,7)+pix(16,6,2,7)+pix(5,14,4,2,D);break
    case 3:hat=pix(3,3,14,1,ink)+pix(4,2,12,1,ink)+pix(2,4,2,8,ink)+pix(16,4,2,8,ink);trim=rep(2,i=>P(pix(i*16,8,4,6,D),12+i*96,60,1.5));mouth=pix(8,13,5,1,ink);break
    case 4:hat=pix(4,3,12,2)+pix(6,2,8,1);eyes=V(pix(3,8,14,1,K)+pix(4,9,5,3,K)+pix(11,9,5,3,K)+pix(5,9,2,1,W)+pix(12,9,2,1,W),0,4);break
    case 5:hat=pix(4,2,2,5,D)+pix(14,2,2,5,D)+pix(9,1,2,4,D)+pix(5,4,10,3,S)+P(pix(9,4,2,2,W),60,30);trim=suit;break
    case 6:hat=pix(3,3,14,14,D)+pix(4,6,12,9,H)+pix(6,2,8,2,D);mouth=pix(5,12,10,4,S);break
    case 7:hat=pix(2,4,15,3,D)+pix(3,3,10,1,D)+pix(2,6,2,6,D);trim=pix(3,8,6,5,K)+pix(11,8,6,5,K)+pix(9,9,2,1,K)+pix(4,9,4,3,W)+pix(12,9,4,3,W);eyes=E(60,63,1.64);break
    case 8:hat=pix(2,5,16,2,D)+pix(4,2,12,3)+pix(7,1,6,2)+V(corner(9,4),0,-3);trim=pix(6,15,8,2,H);break
    case 9:hat=pix(2,4,14,2,D)+pix(3,3,12,1,D)+pix(5,2,10,1,D)+pix(11,1,2,2,D);trim=pix(4,12,2,2,H)+pix(14,12,2,2,H);break
    case 10:hat=pix(2,5,16,2,W)+pix(7,3,6,4,ink)+pix(9,4,2,2,H);trim=pix(2,6,2,7,S)+pix(16,6,2,7,S);mouth=pix(8,13,4,2,W);break
    case 11:hat=pix(3,3,14,4,S)+pix(5,2,10,2,D)+pix(6,4,8,2,H);trim=pix(2,12,3,3,D)+pix(15,12,3,3,D)+pix(5,15,10,2,D);break
    case 12:hat=pix(4,3,12,3)+pix(6,2,8,1)+pix(9,1,2,2,D)+T(pix(5,1,8,1,ink),60,10,28);trim=suit;break
    case 13:hat=pix(3,3,14,3,ink)+pix(4,2,12,2,ink)+pix(7,6,10,1,S)+corner(8,4,c);trim=suit;mouth=pix(7,13,6,1,ink);break
    case 14:hat=pix(1,5,18,3,W)+pix(2,3,6,3,W)+pix(7,1,6,6,W)+pix(13,3,4,3,W);trim=V(pix(8,15,4,1,D)+pix(9,16,2,2,D),0,5);break
    case 15:hat=pix(4,1,12,4,W)+pix(3,5,14,2,D)+pix(9,2,2,2,S);trim=suit;break
    case 16:hat=V(pix(4,2,12,3,D)+pix(2,6,10,1,W),9,0,1.7);trim=V(pix(1,12,6,1,D)+pix(12,14,8,1,H),-8,0,1.8);eyes=E(60,62,1.6,-8);break
    case 17:hat=pix(5,2,2,6,D)+pix(13,2,2,6,D)+pix(6,1,8,2,D)+pix(4,5,12,2,S);mouth=pix(9,13,2,3,ink);break
    case 18:hat=pix(4,3,5,4,H)+pix(11,3,5,4,S);trim=pix(4,8,5,5,S)+pix(11,8,5,5,H);mouth=pix(6,14,8,1,ink);break
    case 19:hat=pix(5,4,10,2,S)+pix(8,2,9,2,S)+pix(11,1,7,1,D);trim=V(corner(3,7)+corner(15,14),0,-5);break
   }
   if(t){eyes=E(60,63,1.55);mouth=t===2?pix(8,13,4,1,ink)+pix(9,14,2,1,ink):pix(9,13,2,1,ink)}
   fg=hat+trim+eyes+mouth
   return native?V(body+fg,0,-3,2.5+n*.05):crop(stripe(0,H)+stripe(18,S)+V(fg,0,-2,3.1+n*.07))
 }
 if(group===15){
   // Kinetic logos. The center stays steady while the printed layers move.
   const ray=(count,shape,duration=12)=>spin(wheel(count,shape),60,60,duration)
   const core=(radius=26)=>Dsk(60,60,radius)+E(60,60,1.11)
   switch(n){
    case 0:art=ray(5,A('M48 65Q20 30 65 4L85 10L64 50Z')+A('M65 4L85 10L64 50L56 54Z',S),9)+core();break
    case 1:art=rep(4,i=>V(Dsk(43+i*11,42+i*11,37,i===3?c:mixColor(c,K,.18+i*.1)),(i-2)*6,0))+E(72,71,1.47);break
    case 2:art=ray(6,pen('M60 60L48 17',8,c)+disk(48,17,13,H))+core();break
    case 3:art=rep(7,i=>V(B(40-Math.cos(i)*19,6+i*16,42,13,7,i%2?H:c),Math.cos(i)*34,0,2.7))+Dsk(60,60,24)+E(60,60,1);break
    case 4:art=rot(-18,T(A('M6 26H81V109L40 85V56H6Z')+A('M40 56L81 26V109L40 85Z',S)+A('M81 26L112 9V76L81 109Z',H)+E(61,68,1.12)));break
    case 5:art=wheel(4,P(B(6,6,52,52,16)+A('M6 40Q6 61 58 57V9Z',H),32,32,2.9,1.04))+core(30);break
    case 6:art=ray(8,A('M60 60Q13 27 35 8L49 6Q32 33 67 50Z'),14)+core();break
    case 7:art=T(A('M1 60Q60-32 119 60Q60 152 1 60Z')+disk(60,60,38,S)+disk(60,60,26,H)+E(60,60,1.31));break
    case 8:art=rep(4,i=>P(ring(60,60+i*5,53-i*10,6,[S,c,H,c][i]),60,60,3+i*.19,1.05))+disk(60,73,22,c)+E(60,74,1.08);break
    case 9:art=rep(5,i=>T(B(7+i*22,7+7*Math.abs(i-2),18,92-9*Math.abs(i-2),9,i%2?S:c),16+i*22,15,(i-2)*5))+core();break
    case 10:art=ray(16,B(54,4,12,28,2),18)+Dsk(60,60,39,S)+core(31);break
    case 11:art=V(A('M60 3L116 105H5Z')+A('M60 3L82 88L116 105Z',S)+A('M5 105L82 88L116 105Z',H)+E(55,67,1.2),0,-4);break
    case 12:art=rot(45,wheel(4,V(B(10,10,83,21,11)+B(10,10,25,21,10,S),0,-5)))+core(33);break
    case 13:art=ray(12,A('M50 52L57 3L70 32L65 55Z'),25)+core(28);break
    case 14:art=P(e(S,60,60,57,31,-23)+e(c,60,60,54,25,-23)+e(H,60,60,47,19,-23),60,60,4,1.09)+E(60,60,1.27,-19);break
    case 15:art=rep(3,i=>V(g('translate(0 '+(46-23*i)+')',A('M6 35L60 5L114 35L60 64Z',[D,S,c][i])),0,-4*i))+E(60,35,1.23);break
    case 16:art=rep(16,i=>P(B(7+(i%4)*27,7+Math.floor(i/4)*27,24,24,6,i%3?c:H),60,60,3+i*.04,1.04))+core(30);break
    case 17:art=rep(3,i=>V(A('M'+(9+i*35)+' 26l30-19v86l-30 19Z',[S,c,H][i]),0,7-i*7))+E(60,60,1.44);break
    case 18:art=ray(4,A('M55 60V22Q72 4 107 12Q87 20 81 56Z')+A('M81 56Q79 33 107 12L101 51Z',H),8)+core();break
    case 19:art=ray(6,e(c,60,32,15,29)+e(H,60,30,6,21),30)+core();break
   }
   return native?art:crop(wheel(4,A('M0 0H60L13 19L0 60Z',S))+g('translate(60 60) scale(1.24) translate(-60 -60)',art),D)
 }
 switch(n){
   case 0:art=pen('M29 25V96M29 78Q29 52 60 52T91 24',11,c)+disk(29,25,16,H)+disk(29,96,16,S)+V(disk(91,24,17,c),0,5)+Dsk(58,54,23)+E(58,54,1.05);break
   case 1:art=B(4,17,112,86,12)+B(12,28,96,65,6,H)+pen('M23 48L36 60L23 72',6)+E(76,58,1.34)+V(line(60,78,32,5),5,0);break
   case 2:art=rep(2,i=>rot(i*180,V(pen('M35 14Q22 14 22 31V44Q22 60 9 60Q22 60 22 76V90Q22 106 35 106',13,c),-5,0)))+Dsk(60,60,23)+E(60,60,1.2);break
   case 3:art=B(7,87,106,19,5,S)+A('M17 87V62A43 43 0 0 1 103 62V87Z')+E(60,59,1.77)+V(pen('M26 25L13 12M60 14V4M94 25L107 12',6,H),0,-4);break
   case 4:art=rep(3,i=>V(B(15,24+i*30,90,27,13,[D,S,c][2-i])+e([S,c,H][2-i],60,22+i*30,45,15),0,-3*i))+E(60,47,1.34);break
   case 5:art=disk(60,68,46,c)+disk(60,68,37,H)+B(44,4,32,16,6,S)+spin(line(58,29,4,13),60,68,4)+E(60,66,1.52);break
   case 6:art=A('M60 5L107 23Q110 87 60 115Q10 87 13 23Z')+A('M60 5L107 23Q110 87 60 115Z',S)+E(60,52,1.5)+V(pen('M47 77L56 85L75 68',6),0,4);break
   case 7:art=T(B(47,42,26,70,2,S)+B(64,84,22,13,2)+B(63,101,16,11,2)+disk(60,39,35,c)+E(60,39,1.36),60,39,11);break
   case 8:art=V(pen('M30 68V42Q30 14 60 14Q90 14 90 42V68',13,S),0,-9)+B(14,46,92,66,13)+E(60,74,1.64);break
   case 9:art=rot(-31,T(A('M28 7V37L60 58L92 37V7Q126 53 77 68V110H43V68Q-6 53 28 7Z')+disk(60,68,25,c)+E(60,67,1.2),60,94,8));break
   case 10:art=V(A('M60 8L111 34V87L60 114L9 87V34Z')+A('M9 34L60 8L111 34L60 60Z',H)+A('M60 60L111 34V87L60 114Z',S)+E(39,72,1.15,12),0,-6);break
   case 11:art=rep(2,i=>rot(i*180,V(ring(60,34,24,14,i?S:c),0,-5)))+Dsk(60,60,24)+E(60,60,1.24);break
   case 12:art=rep(3,i=>V(B(7+37*i,64-26*i,32,46+26*i,7,[S,c,H][i]),0,5-i*5))+E(60,75,1.44);break
   case 13:art=T(A('M6 20H114V47A13 13 0 0 0 114 73V100H6V73A13 13 0 0 0 6 47Z')+rep(5,i=>line(79,25+i*15,4,9,S))+E(48,60,1.44));break
   case 14:art=ring(60,60,50,9,S)+T(A('M25 95L43 43L95 25L76 76Z')+A('M25 95L76 76L95 25Z',H),60,60,27)+Dsk(60,60,24)+E(60,60,1.13);break
   case 15:art=V(rot(-9,B(16,18,85,55,8,H)),0,-6)+B(6,32,106,74,10)+B(81,54,35,27,9,S)+disk(95,67,5,W)+E(46,66,1.31);break
   case 16:art=T(disk(60,99,14,S)+A('M10 94Q23 79 23 56Q23 20 51 17Q60-5 69 17Q97 20 97 56Q97 79 110 94Z')+E(60,58,1.47),60,17,10,2.7);break
   case 17:art=A('M9 22H111L72 68V98L48 111V68Z')+V(B(6,10,108,15,5,S),0,-4)+E(60,43,1.26);break
   case 18:art=A('M18 34L26 108H94L102 34Z')+T(B(10,16,100,15,6,S)+B(44,6,32,19,5,S),19,31,-9)+E(60,64,1.55);break
   case 19:art=ring(90,65,23,11,S)+B(8,30,85,79,23)+V(pen('M33 22L38 12M57 22L62 12',6,H),0,-7)+E(50,68,1.66);break
 }
 const offsets=[[0,2],[0,0],[0,0],[0,0],[0,14],[0,-4],[0,5],[0,20],[0,-12],[0,0],[16,-7],[0,0],[0,-9],[10,0],[0,0],[12,-4],[0,0],[0,13],[0,0],[9,-4]]
 const [dx,dy]=offsets[n]
 return native?art:crop(A('M0 0H120L0 120Z',S)+g('translate('+(60+dx)+' '+(60+dy)+') scale(1.28) translate(-60 -60)',art),D)
}

// Each ribbon is a closed polar curve. The two harmonics control the folds
// and the offset of each successive sheet, independent of the palette.
const prisms=[
 ['Satin','Creative studio','#ec66bc','#652bff',3,2,16,7,52],
 ['Fluorite','Color tools','#61ecff','#3346ed',4,8,14,3,45],
 ['Flux','Live stream','#ff5036','#ffb915',2,5,24,5,78],
 ['Ion','Energy tracker','#cfff43','#008980',7,3,14,4,36],
 ['Sonar','Podcast cover','#986bff','#39bfff',5,2,10,8,88],
 ['Reef','Wellness app','#31f3bf','#058bdc',6,12,13,5,-42],
 ['Vinyl','Album cover','#ff877b','#a81169',1,14,5,5,145],
 ['Trefoil','Collective','#ffba36','#f43232',3,6,20,-6,-98],
 ['Lumen','Light mode','#fbec92','#fd83ca',9,4,14,4,31],
 ['Eddy','Sync engine','#96baff','#2e42dc',2,4,12,9,124],
 ['Silk','Textile label','#ffacc8','#be3f91',4,3,22,4,-62],
 ['Tidal','Ocean monitoring','#16dfef','#1134af',3,9,11,6,115],
 ['Aster','Featured work','#ff9742','#e82f75',8,16,18,-4,28],
 ['Axon','Research lab','#ac7cff','#5539ac',6,2,18,7,65],
 ['Glint','Highlight','#bdffa6','#20a577',4,8,21,-8,26],
 ['Phase','Focus session','#9d98ff','#ec3fa3',2,6,17,-6,-130],
 ['Caldera','Activity heatmap','#ff6041','#9d165f',5,11,10,8,43],
 ['Orbitals','Science profile','#7effdd','#6848dd',3,2,22,2,152],
 ['Hertz','Sound design','#f4ff63','#fe7922',13,2,10,4,18],
 ['Velvet','Artist avatar','#ff72ec','#4b1ed7',5,10,18,-5,-77]
]
const firstPrism=cards.length
regions.push('Prisms')
for(const [name,use,color] of prisms) cards.push({name,use,color,r:regions.length-1,story:'Prisms · '+use})
function drawPrism(id,shape,c,turn,t){
 const [, ,base,foil,n,m,a,b,twist]=prisms[id-firstPrism]
 const key='pr'+id+'x'+clipSequence++,native=shape==='Native'
 const edge=c===base?foil:mixColor(c,'#191838',.56)
 const dark=mixColor(edge,'#0b0528',.56),shine=mixColor(c,'#ffffff',.68)
 const stops=[dark,edge,c,shine,c,edge,dark]
 const gradient=(tag,list)=>'<linearGradient id="'+key+tag+'" x2="85%" y2="85%">'+list.map((color,i)=>'<stop offset="'+i/(list.length-1)+'" stop-color="'+color+'"/>').join('')+'</linearGradient>'
 let defs=gradient('a',stops)+gradient('b',[shine,c,edge,dark,edge,c,shine])
 const size=60-a-Math.abs(b)
 const points=Array.from({length:96},(_,j)=>{
   const u=j*Math.PI/48
   const radius=size+a*Math.cos(n*u)+b*Math.sin(m*u+.55)
   return [(radius*Math.cos(u)).toFixed(2),(radius*Math.sin(u)).toFixed(2)].join(' ')
 })
 const ribbon='M'+points.join('L')+'Z'
 defs+='<path id="'+key+'p" d="'+ribbon+'"/>'
 let layers=''
 for(let i=0;i<12;i++){
   const f=i/12,scale=(1-f*.82).toFixed(3)
   layers+='<use href="#'+key+'p" transform="translate(60 60) rotate('+(twist*f-90).toFixed(2)+') scale('+scale+')" fill="url(#'+key+(i%4<2?'a':'b')+')" stroke="'+shine+'" stroke-opacity=".36" stroke-width=".75"/>'
 }
 const spin=t===1||t===6
 const moving=turn(layers,spin?[0,360]:[0,twist*.21,0],spin?4:7+id%5,60,60,'',spin)
 if(native)return '<defs>'+defs+'</defs>'+moving
 return '<defs>'+defs+'<clipPath id="'+key+'c">'+silhouettes[shape].outline+'</clipPath></defs><g clip-path="url(#'+key+'c)">'+p('url(#'+key+'a)','M0 0H120V120H0Z')+g('translate(-45 -45) scale(1.75)',moving)+'</g>'
}

// Each key has a drawn legend so it exports without a font.
const firstKey=cards.length
const legends=[
 ['Command','Command palette',1,'M52 69H68V85H52ZM52 69H44a8 8 0 1 1 8-8v8M68 69v-8a8 8 0 1 1 8 8h-8M52 85v8a8 8 0 1 1-8-8h8M68 85h8a8 8 0 1 1-8 8v-8'],
 ['Return','Submit',4,'M84 63V79H36M47 67L35 79L47 91'],
 ['Eject','Disconnect drive',2,'M60 60L40 80H80ZM40 90H80'],
 ['ShiftKey','Keyboard shortcut',3,'M51 93V78H38L60 57L82 78H69V93Z'],
 ['Spacebar','Pause playback',9,'M34 71V84H86V71'],
 ['Tabulate','Next field',6,'M36 76H72M60 64L72 76L60 88M83 62V90'],
 ['Escape','Close overlay',0,'M75 66A17 17 0 1 1 53 61M36 69V55H50M36 55L60 78'],
 ['Option','Alternate action',10,'M32 62H47L70 90H86M68 62H86'],
 ['Erase','Clear text',7,'M48 61H85V90H48L32 76ZM57 69L71 83M71 69L57 83'],
 ['Caps','Caps lock',5,'M42 94H78M51 83V75H40L60 56L80 75H69V83Z'],
 ['Hotkey','Favorite shortcut',11,'M60 55L66 69L82 71L70 82L73 97L60 89L47 97L50 82L38 71L54 69Z'],
 ['Unmute','Turn on audio',14,'M34 70H44L57 59V93L44 82H34ZM68 68Q76 76 68 84M77 59Q94 76 77 93'],
 ['Rewind','Skip backward',12,'M37 59V92M45 76L61 61V91ZM61 76L81 61V91Z'],
 ['Capture','Take screenshot',8,'M36 72V62H46M74 62H84V72M84 82V92H74M46 92H36V82M69 77A9 9 0 1 1 51 77A9 9 0 1 1 69 77'],
 ['Compose','Create document',2,'M44 82L69 57L79 67L54 92L41 95ZM64 62L74 72M65 94H82']
]
edition('Keycaps',legends.map(([name,use,c])=>[name,use,c,'gaze']))
function keyArt(id,shape,c,shade,low,light,face,shift,t){
 const i=id-firstKey,ink=mixColor(c,'#11122c',.84)
 const native=shape==='Native',cut=native?r(c,5,7,110,106,23):silhouettes[shape].outline
 const key='key'+clipSequence++
 const back='<defs><clipPath id="'+key+'">'+cut+'</clipPath></defs>'
 const sides=r(low,0,0,120,120,0)+p(shade,'M0 0H120L100 88L120 118L100 108H21L0 119L19 87Z')+p(c,'M0 0H120V14L98 20H18Z')
 const top=r(c,12,6,96,96,19)+l(light,3,'M15 40V26Q15 9 33 9H87Q101 9 104 24')+l(shade,3,'M32 99H87Q105 99 105 78')
 const eyes=face(60,36,12,9,11,i%3*5-5,['gaze','odd','peek','paper','pop'][i%5])
 const legend=g('translate(6 3) scale(.9)',l(ink,5.4,legends[i][3]))
 const press=shift(top+legend+eyes,t===1?'0 0;0 9;0 0':'0 0;0 0;0 8;0 8;0 0;0 0',t===1?.8:3+i*.09,t===1?'':'0;.44;.49;.52;.6;1')
 return back+'<g clip-path="url(#'+key+')">'+sides+press+'</g>'
}

const firstScene=cards.length
const landscapes=[
 ['Beaconhill','Coastal guide','#ff9363','#543d84',0],['Summit','Mountain trail','#7bd8ff','#384989',1],
 ['Mirage','Desert retreat','#ffcd6d','#e15162',2],['Fjord','Sailing club','#6af3d2','#2152a6',3],
 ['Metro','City guide','#f8a5ce','#6041a0',4],['Oasis','Travel journal','#ffd978','#129980',5],
 ['Liftoff','Launch day','#9790ff','#3b3078',6],['Tundra','Winter holiday','#b4edff','#387ac8',7],
 ['Mesa','National park','#ff8c4e','#af3b44',8],['Crossing','Community bridge','#c8d6ff','#595fc1',9],
 ['Breeze','Wind power','#9fe8e6','#408989',10],['Haven','Weekend cabin','#ffc590','#a65383',11],
 ['BlueMoon','Night sky','#8070ef','#382965',12],['Highlands','Outdoor camp','#bedd76','#397269',13],
 ['Sundown','Evening radio','#ff78a0','#8e3082',14]
]
regions.push('Postcards')
for(const [name,use,color] of landscapes)cards.push({name,use,color,r:regions.length-1,story:'Postcards · '+use})
function landscapeArt(id,shape,c,face,shift,turn){
 const [,,base,hue,i]=landscapes[id-firstScene]
 const dusk=hue&&c===base?hue:mixColor(c,'#30255b',.56)
 const ink=mixColor(dusk,'#101438',.59),mist=mixColor(c,'#fff4be',.62),cream='#fff0b1'
 const key='view'+clipSequence++,cut=shape==='Native'?r(c,7,2,106,116,52):silhouettes[shape].outline
 const defs='<defs><clipPath id="'+key+'">'+cut+'</clipPath><linearGradient id="'+key+'sky" x2="0%" y2="100%"><stop stop-color="'+c+'"/><stop offset=".68" stop-color="'+mist+'"/></linearGradient></defs>'
 const sun=shift(e(cream,44,41,21)+face(44,41,6,3.6,6,-7,'ink'),'0 0;0 -5;0 0',4+i*.11)
 const clouds=shift(l(mist,4,'M-10 34H16M6 28H25M74 28H110M91 23H99'),'-9 0;9 0;-9 0',9)
 const hills=p(dusk,i%2?'M0 81L33 57L49 71L88 46L120 75V120H0Z':'M0 56Q39 61 57 76Q83 53 120 59V120H0Z')
 const pine=(x,y,z)=>g('translate('+x+' '+y+') scale('+z+')',p(ink,'M0 -43L-11 -20H-7L-15 -7H-2V0H2V-7H15L7 -20H11Z'))
 const tower=r(ink,80,46,4,38)
 const motif=()=>{
 switch(i){
 case 0:return p(ink,'M68 83L74 38H91L98 83ZM69 36L82 25L96 36Z')+r(cream,77,41,11,7)+l(cream,3,'M76 58H90')
 case 1:return p(ink,'M28 90L79 27L122 89Z')+p('#f5fbff','M79 27L100 57L82 48L73 56L73 46L58 53Z')
 case 2:return p(ink,'M78 85V35H86V85ZM79 53Q67 54 68 39H74V47H79ZM85 59H92V47H98Q100 66 85 65Z')+l(ink,4,'M47 82V64M40 68V73H48')
 case 3:return l(ink,3,'M77 80V37')+p('#fff7ee','M72 40L45 72H72ZM82 48V72H103Z')+p(ink,'M40 76H108L98 87H54Z')
 case 4:return r(ink,29,66,65,24,0)+r(ink,50,53,16,32,0)+r(ink,71,39,20,45,0)+r(ink,95,56,16,29,0)+l(ink,3,'M82 40V29')+rep(4,j=>l(cream,3,'M76 '+(46+j*8)+'h1m7 0h1'))
 case 5:return l(ink,5,'M69 88Q87 61 81 43')+wheel(6,p(ink,'M81 43Q88 22 109 35Q94 34 81 43'),81,43)
 case 6:return shift(g('translate(81 50) rotate(27)',p(ink,'M-10 10Q-14 -10 0 -26Q14 -10 10 10L16 20L6 15H-6L-16 20Z')+e(mist,0,-5,5)+p(cream,'M-5 20L0 35L5 20Z')),'0 0;-5 9;0 0',2)
 case 7:return pine(75,87,1.45)+pine(95,89,.95)+pine(30,90,.7)+l('#fff',3,'M68 43L75 29L82 43M90 60L95 49L101 60')
 case 8:return p(ink,'M11 83L23 68H41L55 85L63 70L70 40H92L96 62L115 80V93H11Z')+l(dusk,4,'M76 47L72 69M88 46V53')
 case 9:return l(ink,5,'M20 76H117M35 91V54M91 91V39')+l(ink,2,'M-4 73Q28 74 35 54Q69 93 91 39Q101 68 127 65M46 65V78M58 69V78M69 66V78M80 59V78')
 case 10:return tower+turn(wheel(3,p(ink,'M82 47L77 32L81 17L85 40Z'),82,47),[0,360],6,82,47,'',true)+e(cream,82,47,4)
 case 11:return r(ink,62,58,38,30,0)+p(ink,'M55 59L81 36L107 59Z')+r(cream,71,65,9,10,1)+r(dusk,86,66,8,22,1)+pine(44,87,.6)
 case 12:return e(ink,85,53,16)+rot(-22,l(cream,3,'M69 50C40 48 55 67 93 58Q123 50 101 48'),85,53)+spark(72,23,cream,.44)+spark(28,68,cream,.56)
 case 13:return pine(98,86,1.3)+p(ink,'M43 88L68 50L94 88Z')+p(cream,'M55 87L68 63L70 87Z')+pine(24,88,.83)
 case 14:return tower+e(ink,82,46,5)+rep(3,j=>l(ink,3,'M'+(88+j*5)+' '+(40-j*4)+'q'+(6+j*5)+' '+(6+j*4)+' 0 '+(12+j*8)))
 }
 }
 const shore=p(ink,'M0 80Q35 92 69 83T120 82V120H0Z')
 const water=shift(l(mist,3,'M23 95H46M53 96H58M34 102H50M66 101H81M56 109H71'),'-5 0;6 0;-5 0',4)
 return defs+'<g clip-path="url(#'+key+')">'+r('url(#'+key+'sky)',0,0,120,120,0)+clouds+sun+hills+motif()+shore+water+'</g>'
}

// Wardrobe uses the native artwork's top edge and keeps the upper-right
// status symbol free. Smaller exports omit the embroidery.
function wardrobe(id,shape,size){
 const swatches=['#ef4d46','#6b68eb','#009895','#fe703f','#e75095','#1e87df','#eb9831','#2d52bd','#ab50c7','#058966']
 const cloth=swatches[(id*3+Math.floor(id/10))%swatches.length]
 const shadow=mixColor(cloth,'#121436',.32),white='#fff6df'
 const detailed=size>=40
 const rib=(x,y,count)=>detailed?rep(count,i=>l(shadow,1.6,'M'+(x+i*5)+' '+y+'v4')):''
 const pom=(x,y)=>e(white,x,y,7)+e('#e1dedb',x-3,y+3,2)
 const hat=p(cloth,'M-24 0Q-22 -24 0 -24Q22 -24 24 0Z')+p(shadow,'M-24 0Q-23 -18 -8 -23Q-17 -16 -12 0Z')+l(white,3,'M-19 -11Q0 -16 20 -11')+r(white,-27,-5,54,11,5)+rib(-20,-2,9)+pom(0,-25)
 const night=p(cloth,'M-25 1C-22 -26 -1 -32 20 -23L34 -8L18 -13L24 1Z')+r(white,-28,-5,56,11,5)+pom(32,-9)+spark(0,-14,white,.53)
 const beret=e(shadow,0,0,21,6)+r(shadow,-3,-22,6,13,3)+e(cloth,2,-7,28,12,-5)+spark(14,-9,white,.6)
 const scarf=p(shadow,'M-29 2Q-33 11 -31 18L-14 20L-12 2Z')+l(white,3,'M-29 11L-16 13')+l(shadow,15,'M-32 -4Q-1 9 32 -4')+l(cloth,12,'M-32 -6Q-1 7 32 -6')+l(white,3,'M-24 -8L-27 -1M-17 -6L-19 1M17 -6L19 1M24 -8L27 -1')
 const muffs=l(shadow,6,'M-47 25C-46 -20 46 -20 47 25')+[-1,1].map(q=>e(white,46*q,28,11,16)+e(cloth,48*q,28,9,14)+spark(48*q,28,white,.48)).join('')
 const centered=shape==='Native'?id>=firstKey&&id<firstScene?14:11:16
 const x=40+(id*17%28),a=id*11%25-12
 const cap=art=>g('translate('+x+' '+(centered+7)+') rotate('+a+') scale(.68)',art)
 const collar=g('translate(60 '+(shape==='Native'?104:101)+') rotate('+(a*.44)+') scale(.88)',scarf)
 // Alternate combinations across adjacent marks in each pack.
 const outfit=[cap(hat),collar,cap(night),cap(beret)+collar,g('translate(60 15)',muffs),cap(hat)+collar][id%6]
 return '<g data-outfit="'+id%6+'">'+outfit+'</g>'
}

// The same quadratic segments meet at the same angles in all three cuts.
// Matching commands allow continuous SVG contour interpolation in the studio.
function silhouette(shape){
 function rim(i){
   const a=i*Math.PI/8
   const x=Math.sin(a),y=-Math.cos(a),n=shape==='Circle'?2:shape==='Squircle'?4.7:0
   const d=n?Math.pow(Math.abs(x)**n+Math.abs(y)**n,1/n):Math.max(Math.abs(x),Math.abs(y))
   return [60+60*x/d,60+60*y/d].map(u=>+u.toFixed(3))
 }
 const edge=(a,b)=>{
   let s='M'+rim(a).join(' ')
   for(let i=a;i<b;i++){

     for(let j=0;j<2;j++){
       const q=i+j/2,v=rim(q),w=rim(q+.5),m=rim(q+.25)
       s+='Q'+m.map((x,k)=>+(2*x-(v[k]+w[k])/2).toFixed(3)).join(' ')+' '+w.join(' ')
     }
   }
   return s
 }
 return {rim,edge,outline:p('#000',edge(0,16)+'Z')}
}
const silhouettes=Object.fromEntries(['Circle','Squircle','Square'].map(shape=>[shape,silhouette(shape)]))
function profileArt(shape,id,c,ink,face,turn,shift,pulse,glitter,t){
 const F=mixColor(c,K,.26),D=mixColor(c,K,.57),L=mixColor(c,W,.43)
 const {rim,edge}=silhouettes[shape]
 const panel=(color,a,b,path='')=>p(color,edge(a,b)+path+'Z')
 const surface=panel(c,0,16),f=face
 let print='',eyes=''
 switch(id){
 case 0:
   print=rep(4,i=>panel(i%2?F:D,4*i+1,4*i+3,'Q60 60 '+rim(i*4+5).join(' ')+'L60 60'))+
     turn(wheel(4,p(c,'M60 60L16 45Q16 26 32 22Z'))+e(c,60,60,28),[-9,-9,4,-9],3.6)
   eyes=f(61,60,10,5.9,13,-12,'ink',0)
   break
 case 1:
   print=panel(D,3,6,'L17 42')+panel(F,10,13,'L104 78')+
     shift(p(L,'M20 76L37 54L96 39L83 57Z'),'0 0;0 0;5 -5;0 0',3.4)
   eyes=f(58,30,9,5.5,10,-9,'ink',1)
   break
 case 2:
   print=panel(F,0,8,'C-36 65 129 36 60 0')+panel(L,2,8,'C-24 91 105 40 '+rim(2).join(' '))
   eyes=shift(f(36,46,8,4.8,10,-8,'ink',2),'0 0;2 -5;0 0;0 0',3.3)+shift(f(82,74,8,5,10,13,'ink',-2),'0 0;0 0;-1 -6;0 0',3.3)
   break
 case 3:
   print=panel(D,6,10,'V60Q60 -31 '+rim(6)[0]+' 60')+rep(3,i=>{
    const a=23+12*i
    return shift(l(i===2?K:c,7,`M${a} 91V60A${60-a} ${60-a} 0 0 1 ${120-a} 60V91`),'0 0;0 -6;0 0;0 0',2+i*.3)
   })
   eyes=e(K,60,72,21,29)+f(60,70,8,5,15,0,'reverse',0)
   break
 case 4:
   print=panel(L,14,18,'L60 46')+panel(D,2,6,'L60 118L82 45')+panel(F,10,14,'L39 45L60 118')+panel(L,6,10,'L60 114')+
    spark(36,32,L,.7)+glitter(34,30,.65,1.8)+glitter(86,82,.7,2.5)
   eyes=f(60,53,10,6,11,0,'ink',0)
   break
 case 5:
   print=rep(3,i=>pulse(e([F,D,c][i],60,60,51-i*10),60,60,'1;1.09;1;1;1',2.4,'0;'+(.31-.095*i)+';.46;.78;1'))
   eyes=f(60,60,9,5.5,12,0,'ink',0)
   break
 case 6:
   print=panel(D,5,11,'Q26 98 43 77L30 101L68 79Q97 79 '+rim(5).join(' '))+panel(L,12,14,'Q8 43 34 53')
   eyes=turn(f(61,52,16,15.5,18,-6,'odd',-1),[0,-6,0,0,0],3.7,58,90)
   break
 case 7:
   print=panel(F,10,13,'L'+rim(2).join(' '))+panel(D,6,10,'L'+rim(2).join(' ')+'L45 84')+panel(L,13,18,'L36 43')+
     shift(l(L,3,'M16 65L33 52M29 73L40 65'),'0 0;0 0;6 -4;0 0',2.85)
   eyes=f(82,61,7,4.8,10,-18,'ink',0)
   break
 case 8:
   print=panel(F,11,17,'L65 34H18')+panel(L,15,17,'V77L60 61L'+rim(15)[0]+' 77')+
    shift(l(D,5,'M34 88H78M34 99H57'),'0 0;0 0;6 0;0 0',2.8)
   eyes=shift(f(60,34,9,5,10,0,'ink',-1),'0 0;0 0;0 9;0 0',3.3)
   break
 case 9:
   print=panel(F,4,12,'Q4 42 60 28Q116 42 '+rim(4).join(' '))+
     pulse(p(c,'M60 98C-26 50 37 1 60 37C87 1 144 51 60 98'),60,60,'1;1.1;1;1.07;1;1',2,'0;.11;.21;.32;.44;1')
   eyes=f(60,56,10,5.7,11,0,'ink',0)
   break
 case 10:
   print=turn(rep(12,i=>rot(i*30,r(mixColor(c,ink,.13+i*.074),55,7,10,23,5))),[0,360],1.75,60,60,undefined,true)
   eyes=f(60,60,9,5,12,7,'ink',0)
   break
 case 11:
   print=panel(D,5,7,'L53 59')
   eyes=shift(e(L,53,52,43)+e(D,53,52,36)+f(52,52,13,12.7,16,0,'paper',-1.5),'-3 0;-3 0;6 -3;6 -3;-3 0',3,'0;.27;.44;.78;1')
   break
 case 12:
   print=panel(D,4,12,'L51 99')+panel(F,12,15,'L51 57L'+rim(2).join(' ')+'L51 84')+glitter(45,27,.94,1.8)
   eyes=turn(f(54,77,8,4.8,8.9,-7,'ink',0),[0,0,-7,4,0],3.1)
   break
 case 13:
   print=panel(D,7,15,'L40 55L70 44L52 82L81 76')+
     shift(l(c,6,'M20 68L31 64M24 84L35 80'),'0 0;5 -3;-1 0;0 0;0 0',3.5)
   eyes=f(83,51,7.6,5,10,-8,'ink',-1)
   break
 case 14:
   print=panel(F,7,10,'V69Q33 23 60 30V14L106 52L60 92V69H54V106')+
    panel(D,10,13,'Q23 20 55 30Q20 35 30 83')
   eyes=turn(f(76,51,9.5,9,12,0,'odd',-1),[0,0,8,-4,0],3.7,60,60)
   break
 }
 if(t===3)eyes=shift(eyes,'0 0;-3 0;3 0;-1 0;0 0;0 0',2.8,'0;.04;.08;.12;.17;1')
 if(t===2||t===7||t===11)eyes=shift(eyes,'0 0;0 -4;0 0;0 0',2.5)
 return surface+print+eyes
}

// Shared by the stage, the preview and the exported project module.
function followFace(root){
 const faces=[...root.querySelectorAll('[data-face]')].map(node=>({
   node,angle:Number(node.dataset.face||0)*Math.PI/180,pupils:[...node.querySelectorAll('[data-pupil]')].map(el=>({el,range:Number(el.dataset?.pupil||1)}))
 }))
 const sign=root.dataset?.reflected?-1:1
 let last=''
 return (x,y,hx=x,hy=y)=>{
   x*=sign;hx*=sign
   const key=x.toFixed(3)+' '+y.toFixed(3)+' '+hx.toFixed(3)+' '+hy.toFixed(3)
   if(key===last)return
   last=key
   for(const {node,angle,pupils} of faces){
     const a=angle,dx=x*Math.cos(a)+y*Math.sin(a),dy=y*Math.cos(a)-x*Math.sin(a)
     const lean=hx*Math.cos(a)+hy*Math.sin(a),rise=hy*Math.cos(a)-hx*Math.sin(a)
     node.setAttribute('transform','translate('+(lean*2.8).toFixed(2)+' '+(rise*2.2).toFixed(2)+') rotate('+(lean*3.6).toFixed(2)+')')
     for(const {el,range} of pupils)el.setAttribute('transform','translate('+(dx*1.92*range).toFixed(2)+' '+(dy*1.48*range).toFixed(2)+')')
   }
 }
}
function smoothLook(state,dx,dy,dt,rate){
 const k=1-Math.exp(-dt*rate)
 state.lx+=(dx-state.lx)*k;state.ly+=(dy-state.ly)*k
 state.hx+=(state.lx-state.hx)*(1-Math.exp(-dt*9))
 state.hy+=(state.ly-state.hy)*(1-Math.exp(-dt*9))
}
function trackBlinkkin(root,area=root){
 const follow=followFace(root),state={lx:0,ly:0,hx:0,hy:0}
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let dx=0,dy=0,raf=0,prev=0,point=null
 function tick(now){
 if(point){
 const b=root.getBoundingClientRect(),x=point.x-b.left-b.width/2,y=point.y-b.top-b.height/2,den=Math.hypot(x,y,b.width*.22)||1
 dx=x/den;dy=y/den;point=null
 }
 const dt=Math.min(.05,(now-prev)/1000||.016);prev=now
 smoothLook(state,dx,dy,dt,32)
 follow(state.lx,state.ly,state.hx,state.hy)
 if(point||Math.abs(state.lx-dx)+Math.abs(state.ly-dy)+Math.abs(state.hx-dx)+Math.abs(state.hy-dy)>.004)raf=requestAnimationFrame(tick)
 else{raf=0;prev=0;follow(dx,dy)}
 }
 function move(ev){
 if(reduce.matches)return
 point={x:ev.clientX,y:ev.clientY}
 if(!raf)raf=requestAnimationFrame(tick)
 }
 function leave(){point=null;dx=dy=0;if(!raf)raf=requestAnimationFrame(tick)}
 area.addEventListener('pointermove',move);area.addEventListener('pointerleave',leave)
 return ()=>{cancelAnimationFrame(raf);area.removeEventListener('pointermove',move);area.removeEventListener('pointerleave',leave);follow(0,0)}
}

const standard={shape:'Native',palette:'Original',size:96,speed:1,eyes:'',accent:'',season:'None',mirror:'Off',marks:'Auto',motion:'Animated'}
const palettes={
 Original:[],
 Signal:['#dcff48','#ff6444','#ffa6ce','#fff5df','#f5c255'],
 Porcelain:['#efeee4','#c5dacf','#f5c991','#c6bfd9','#ffd4d6'],
 Arcade:['#c3ff43','#ff8f4d','#fd628e','#c89afe','#7de6c2'],
 Espresso:['#cd9471','#e6c4a8','#bda689','#ffe1bc','#ed9970'],
 Cherry:['#ff5575','#ff99a0','#d56578','#ffbdce','#ff674e'],
 Alpine:['#9dfaca','#bde393','#59d8b3','#e5f2aa','#88c4a3'],
 Mauve:['#bc9eef','#ffb3cd','#ffcce8','#e79fe7','#cebeff'],
 Sherbet:['#ff925e','#ffbdc9','#f5df75','#96e3ac','#ff797c'],
 Print:['#ff4936','#fce8bf','#ff859d','#ffa93b','#eae5c9'],
 Meadow:['#87d09b','#dafe92','#d9bb67','#a0edb5','#f8ebbc'],
 Clay:['#ed886a','#ffc1a0','#ce7454','#f2dfb7','#e9a560'],
 Rouge:['#ffadb0','#fe405a','#ffc0a0','#ff6480','#fbe6cb'],
 Citrus:['#ffc62d','#fa8535','#f5f4ac','#ceeb4d','#ffad55'],
 Mint:['#b8ffca','#5fe19a','#dafbc2','#84db95','#b2dd9b'],
 Graphite:['#efefef','#b9b9b9','#dadada','#9b9b9b','#ffffff']
}
const shapes=['Native','Circle','Squircle','Square']
const seasons=['None','Spring','Summer','Autumn','Winter','Auto']
const ownerDefault='akshittiwarii'
function getBlinkkin(seed,collection){
 let label=String(seed).trim().toLowerCase().normalize('NFC')
 const region=collection===undefined?-1:regions.indexOf(collection)
 if(collection!==undefined&&region<0)throw new Error('Unknown Blinkkin collection')
 const pool=region<0?cards:cards.filter(c=>c.r===region)
 const num=cards.findIndex(c=>(region<0||c.r===region)&&c.name.toLowerCase()===label)
 if(num>=0)return num
 let n=0
 for(let c of label)n=(Math.imul(n,31)+c.codePointAt(0))>>>0
 return region<0?n%cards.length:cards.indexOf(pool[n%pool.length])
}
function stateIndex(name){
 if(Number.isInteger(name)&&name>=0&&name<states.length)return name
 let t=states.findIndex(s=>s.toLowerCase()===String(name).toLowerCase())
 if(t<0)throw new Error('Unknown Blinkkin state: '+name)
 return t
}
function options(raw={}){
 const o={...standard}
 for(let key of ['accent','eyes'])if(/^#[a-f0-9]{6}$/i.test(raw[key]))o[key]=raw[key]
 if(raw.mirror==='On')o.mirror='On'
 if(shapes.includes(raw.shape))o.shape=raw.shape
 if(seasons.includes(raw.season))o.season=raw.season
 if(Object.keys(palettes).includes(raw.palette))o.palette=raw.palette
 if(['Auto','Always','Never'].includes(raw.marks))o.marks=raw.marks
 if(['Animated','Still'].includes(raw.motion))o.motion=raw.motion
 o.speed=Math.max(.25,Math.min(3,Number(raw.speed)||1))
 o.size=Math.max(16,Math.min(2048,Math.round(Number(raw.size)||96)))
 return o
}
function colorFor(id,o){
 const set=palettes[o.palette]
 return o.accent||set[id%set.length]||cards[id].color
}
function customize(id,t=0,raw={}){
 const o=options(raw),still=o.motion==='Still'
 const art=svg(id,stateIndex(t),still,o.marks==='Always'||o.marks==='Auto'&&o.size>=40,colorFor(id,o),o.shape,o.eyes)
 let cut=art.indexOf('>')+1
 let layer=art.slice(cut,-6),header=art.slice(0,cut)
 if(o.mirror==='On'){
   const badge=art.endsWith(cue(stateIndex(t),still)+'</svg>')?cue(stateIndex(t),still):''
   layer=g('translate(120 0) scale(-1 1)',badge?layer.slice(0,-badge.length):layer)+badge
   header=header.replace('<svg ','<svg data-reflected="1" ')
 }
 let deco=''
 const season=o.season==='Auto'?['Winter','Spring','Summer','Autumn'][Math.floor(((new Date().getMonth()+1)%12)/3)]:o.season
 if(season==='Winter'){
   deco=wardrobe(id,o.shape,o.size)
 }else if(season!=='None'){
   const k=seasons.indexOf(season),color=['','#ff8bb5','#ffcb38','#ff793f','#ddf8ee'][k]
   const petal=wheel(5,e(color,17,12,3.7,5.4),17,18)+e('#ffeb91',17,18,3.6)
   const sun=e(color,17,18,6.4)+wheel(8,l('#ff9954',2.5,'M17 8V5'),17,18)
   const leaf=p(color,'M8 28Q5 9 27 7Q31 26 8 28Z')+l('#a44520',1.9,'M6 30L20 15M15 20L15 15')
   const motif=[null,petal,sun,leaf][k]
   const drift=(item,x,y,scale,seconds)=>g('translate('+x+' '+y+') scale('+scale+') translate(-17 -18)',still?item:'<g>'+item+'<animateTransform attributeName="transform" type="rotate" values="-14 17 18;14 17 18;-14 17 18" dur="'+seconds+'s" repeatCount="indefinite"/></g>')
   deco=drift(motif,18,19,1,3.8)
   if(o.size>=40)deco+=drift(motif,99,96,.68,2.9)+drift(motif,82,104,.42,4.2)
 }
 return (header+layer+deco+'</svg>').replace('width="132" height="132"','width="'+o.size+'" height="'+o.size+'"').replace(/dur="([\d.]+)s"/g,(_,s)=>'dur="'+(+s/o.speed).toFixed(4)+'s"')
}
/** Create an animated SVG avatar from a seed and a state.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
function blinkkin(seed,state='Idle',opts={}){
 return customize(getBlinkkin(seed),state,opts)
}

function reactToState(root,t){
 if(!root?.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 root.style.transformOrigin='50% 78%'
 const settle='translateY(0) scale(1) rotate(0deg)'
 const poses={
   2:[settle,'scale(1.09,.86)','translateY(-8%) scale(.97,1.06) rotate(-4deg)','scale(1.04,.96)',settle],
   3:[settle,'translateX(-4%)','translateX(3%)','translateX(-1%)',settle],
   4:[settle,'translateY(3%) scale(1.02,.95)',settle],
   5:[settle,'rotate(6deg) scale(.96)','rotate(-2deg)',settle],
   6:[settle,'rotate(-6deg)','rotate(3deg)',settle],
   7:[settle,'scale(1.08,.94)','translateY(-5%)',settle],
   11:[settle,'rotate(-7deg)','rotate(6deg)','rotate(-2deg)',settle]
 }
 root.animate((poses[t]||[settle,'scale(1.025,.965)',settle]).map(transform=>({transform})),{duration:t===2?540:t===3?310:380,easing:'ease-out'})
}
/** Mount an interactive SVG avatar in a host element.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
function mountBlinkkin(el,seed,state='Idle',opts={}){
 const mq=matchMedia('(prefers-reduced-motion:reduce)')
 let off=()=>{},dead=false,version=0,phase=stateIndex(state)
 const watch=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([item])=>{
   if(!dead&&el.firstElementChild) item.isIntersecting?el.firstElementChild.unpauseAnimations?.():el.firstElementChild.pauseAnimations?.()
 })
 function paint(react=false){
   if(dead)return
   off()
   const still=mq.matches||opts.motion==='Still'
   el.innerHTML=blinkkin(seed,phase,still?{...opts,motion:'Still'}:opts)
   const root=el.firstElementChild
   root.style.maxWidth='100%';root.style.height='auto';root.style.display='block'
   if(!still&&react===true)reactToState(root,phase)
   off=still||opts.interactive===false?()=>{}:trackBlinkkin(root,opts.area||el)
   if(watch){watch.disconnect();if(!still)watch.observe(el)}
 }
 function setState(next){
   if(dead)return
   const target=stateIndex(next)
   version++
   if(phase!==target){phase=target;paint(true)}
 }
 async function run(task,{pending='Loading',isEmpty=value=>Array.isArray(value)&&!value.length}={}){
   if(dead)throw Error('Actor has been destroyed')
   setState(pending)
   const token=version
   try{
     const value=await task()
     if(!dead&&token===version)setState(isEmpty(value)?'Empty':'Success')
     return value
   }catch(error){
     if(!dead&&token===version)setState(error?.name==='AbortError'?'Idle':navigator.onLine===false?'Offline':'Error')
     throw error
   }
 }
 paint();mq.addEventListener('change',paint)
 return {setState,run,destroy(){
   if(dead)return
   dead=true;version++;mq.removeEventListener('change',paint);watch?.disconnect();off();el.replaceChildren()
 }}
}

// Distinct motion cues keep app states readable even without a face.
function cue(t,still){
 if(!t)return ''
 const animate=(art,type,values,seconds,linear=false)=>{
   if(still)return art
   const curves=linear?'':' calcMode="spline" keySplines="'+Array(values.split(';').length-1).fill('.32 0 .21 1').join(';')+'"'
   return '<g>'+art+'<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" dur="'+seconds+'s" repeatCount="indefinite"'+curves+'/></g>'
 }
 const line=path=>l(K,2.8,path)
 let icon='',base=W,extra=''
 switch(t){
 case 1:
   icon=animate(l(K,3.2,'M0-8A8 8 0 1 1-8 0')+e(O,-6,-6,1.8),'rotate','0;360',.96,true)
   break
 case 2:
   base='#c0ec73'
   icon=animate(l(K,3.4,'M-7 0l5 5L8-6'),'scale','1;1;1;.85;1.12;1;1;1',2.4)
   extra=g('translate(15 87)',animate(spark(0,0,Y,.8),'scale','.6;1;.4;.6',1.6))+g('translate(29 99)',animate(spark(0,0,W,.44),'scale','.9;.4;1;.9',1.6))
   break
 case 3:
   base='#ff9270'
   icon=animate(l(K,4,'M0-8V1')+e(K,0,7,2.2),'rotate','0;-11;9;0;0;0;0;0',2.3)
   break
 case 4:
   icon=animate(line('M-7-5H4L-6 5H7')+l(K,1.8,'M4-10h5l-5 5h5'),'translate','0 1;0 -1;0 1',3.2)
   break
 case 5:
   icon=line('M-10-4Q-8-6-5-6M0-7Q6-7 10-4M-7 1Q-4-1-2-1M5 0L6 1M-3 6Q0 4 3 6')+l(R,2.8,'M-9-9L9 9')
   break
 case 6:
   icon=animate(l(K,2.7,'M4 4l5 5')+e(K,-1,-1,7.5)+e('#ffcb49',-1,-1,4.9)+e(W,-2.4,-2.5,1.6),'translate','-2 0;2 -1;2 -1;-2 0;-2 0',1.9)
   break
 case 7:
   icon=animate(line('M0 3V-7M-6-1l6-6 6 6'),'translate','0 1;0 -3;0 1;0 1',1.1)+line('M-8 5v3H8V5')
   break
 case 8:
   base='#ffd45d'
   icon=animate(line('M-5 0V-5a5 5 0 1 1 10 0V0'),'translate','0 0;0 0;0 -2;0 0;0 0;0 0',2.9)+r(K,-9,-2,18,12,3)+e(W,0,3,1.8)+l(W,1.7,'M0 3v3')
   break
 case 9:
   icon=animate(line('M-5-5C-5-12 7-12 6-5Q6-2 2 0Q0 1 0 3')+e(K,0,8,1.8),'rotate','-8;-8;9;9;-8',2.7)
   break
 case 10:
   icon=animate(wheel(8,r(K,-1.8,-10,3.6,6,1.2),0,0)+e(K,0,0,7.9)+e(W,0,0,3.4),'rotate','0;360',5,true)
   break
 case 11:
   base='#fda7bc'
   icon=animate(r(K,-10,-7,20,14,3)+l(W,1.8,'M-7-4L0 1L7-4'),'rotate','0;-14;13;-5;0;0;0;0;0',2)
   break
 }
 return extra+g('translate(100 17)',e(K,0,0,16)+e(base,0,0,14.6)+icon)
}

export { blinkkin, mountBlinkkin, getBlinkkin, trackBlinkkin, states, regions, cards };
