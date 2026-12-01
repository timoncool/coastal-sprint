export const uiWidth=600,uiHeight=338;
const cream='#fff0c5',muted='#c1d0ca',ink='#122527',cyan='#78e4ed',gold='#ffcf76';
const hudGlass='#142b30bd',hudQuiet='#142b3099',trackGlass='#091c2466';
const rectangles={
  help:[508,8,24,22],sound:[536,8,24,22],fullscreen:[564,8,24,22],pause:[480,8,24,22],
  start:[153,224,104,28],resume:[231,150,138,25],next:[231,150,138,25],
  restart:[231,182,138,25],stop:[231,214,138,25],'help-close':[231,266,138,25],
};
const finishRectangles={next:[32,211,159,22],restart:[32,238,98,20],stop:[135,238,56,20]};
const buttonBounds=(state,id)=>state.screen==='finish'&&!state.helpOpen?(finishRectangles[id]??rectangles[id]):rectangles[id];
export function interfaceButtons({screen,helpOpen,ready,level,fullscreen}){
  if(helpOpen)return ['help-close'];
  if(screen==='pause')return ['resume','restart','stop'];
  if(screen==='finish')return level==='day'?['next','restart','stop']:['restart','stop'];
  return [
    ...(screen==='menu'?(ready?['start']:[]):['pause']),
    'help','sound',...(fullscreen?['fullscreen']:[]),
  ];
}
export function interfaceHitTest(state,x,y){
  return interfaceButtons(state).find(id=>{
    const [left,top,w,h]=buttonBounds(state,id);
    return x>=left&&x<left+w&&y>=top&&y<top+h;
  });
}

const logoLetters={
  V:['###...###','###...###','###...###','###...###','.###.###.','.###.###.','..#####..','..#####..','...###...','...###...'],
  O:['.#######.','#########','###...###','###...###','###...###','###...###','###...###','###...###','#########','.#######.'],
  X:['###...###','###...###','.###.###.','..#####..','...###...','...###...','..#####..','.###.###.','###...###','###...###'],
  E:['#########','#########','###......','###......','########.','########.','###......','###......','#########','#########'],
  L:['###......','###......','###......','###......','###......','###......','###......','###......','#########','#########'],
  R:['########.','#########','###...###','###...###','#########','########.','#####....','###.###..','###..###.','###...###'],
  A:['..#####..','.#######.','#########','###...###','###...###','#########','#########','###...###','###...###','###...###'],
  C:['.########','#########','###......','###......','###......','###......','###......','###......','#########','.########'],
  I:Array(10).fill('###'),
  N:['###...###','####..###','####..###','#####.###','###.#####','###.#####','###..####','###..####','###...###','###...###'],
  G:['.########','#########','###......','###......','###.#####','###.#####','###...###','###...###','#########','.#######.'],
};
const checkers=[[0,0],[2,0],[1,1],[0,2],[2,2]];
const startGlyphs={
  С:['01111','11000','10000','10000','10000','11000','01111'],
  Т:['11111','00100','00100','00100','00100','00100','00100'],
  А:['01110','11011','10001','11111','10001','10001','10001'],
  Р:['11110','10011','10001','10011','11110','10000','10000'],
};
const startChevron=['11000','01100','00110','00011','00110','01100','11000'];
const letters={
  start:'Старт',resume:'Продолжить',next:'Дальше · ночь',restart:'Начать заново',
  stop:'Выйти в меню','help-close':'Назад',help:'?',
};
const bonuses={nearMiss:'Близкий проезд · +25 очков',draft:'В воздушном кармане',drift:'Дрифт + нитро',oncoming:'Встречная + нитро'};
const slots=[
  {name:'gun',color:'#ffdb91',glyph:['01111110','11111111','00110000','00100000','01100000']},
  {name:'rocket',color:'#ff8570',glyph:['00110000','11111100','01111111','11111100','00110000']},
  {name:'mine',color:'#ffcc7b',glyph:['01001001','01001001','11111111','11111111']},
];

export function createSprintInterface(canvas){
  const ctx=canvas.getContext('2d');
  const fill=(x,y,w,h,color)=>{
    ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  };
  function text(value,x,y,{size=10,color=cream,align='left',italic=false}={}){
    ctx.fillStyle=color;
    ctx.textAlign=align;ctx.textBaseline='top';
    ctx.font=(italic?'italic ':'')+'bold '+size+'px monospace';
    ctx.fillText(String(value),x,y);
  }
  function panel(x,y,w,h,color=ink){
    fill(x+6,y,w-6,h-3,color);
    fill(x+3,y+3,w-6,h-3,color);
    fill(x,y+6,6,h-6,color);
  }
  function chip(x,y,w,h,color=hudGlass){
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.moveTo(x+8,y);
    for(const [a,b] of [[w,0],[w,4],[w-2,4],[w-2,h-5],[w-5,h-5],[w-5,h],
      [0,h],[0,h-4],[2,h-4],[2,5],[5,5],[5,2],[8,2]])ctx.lineTo(x+a,y+b);
    ctx.closePath();
    ctx.fill();
  }
  function pixels(rows,x,y,size,color){
    rows.forEach((row,dy)=>{
      for(let dx=0;dx<row.length;dx++)if(row[dx]==='1')fill(x+dx*size,y+dy*size,size,size,color);
    });
  }

  function polygon(points,color){
    ctx.fillStyle=color;
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fill();
  }

  function logo(){
    ctx.save();
    ctx.transform(1,-.105,0,1,0,22);
    polygon([[48,97],[71,88],[57,86],[80,80],[77,76],[122,75],[155,68],[143,75],
      [228,72],[283,68],[272,74],[350,69],[338,75],[376,73],[361,83],[384,84],
      [368,91],[382,95],[368,105],[376,110],[366,119],[377,125],[365,135],
      [370,144],[357,153],[374,155],[356,164],[364,170],[346,179],[359,181],
      [318,188],[324,182],[257,185],[197,193],[209,186],[127,191],[88,197],
      [100,189],[51,195],[73,183],[43,185],[61,172],[46,170],[61,159],[49,154],
      [65,143],[47,139],[57,130],[43,126],[57,116],[42,112],[61,104]],'#071923');
    polygon([[62,100],[111,82],[226,80],[308,76],[365,79],[351,97],[171,112],[57,116]],'#102b38');

    function word(label,y,unit,faces){
      const glyphs=[...label].map(letter=>logoLetters[letter]);
      const width=glyphs.reduce((sum,rows)=>sum+rows[0].length+1,0)-1;
      let x=Math.round(205-width*unit/2);
      for(const rows of glyphs){
        for(let v=0;v<rows.length;v++)for(let u=0;u<rows[v].length;u++){
          if(rows[v][u]!=='#')continue;
          const left=x+u*unit,top=y+v*unit,right=left+unit,bottom=top+unit;
          if(rows[v][u+1]!=='#')polygon([[right,top],[right+5,top+6],[right+5,bottom+6],[right,bottom]],faces.side);
          if(rows[v+1]?.[u]!=='#')polygon([[left,bottom],[right,bottom],[right+5,bottom+6],[left+5,bottom+6]],faces.bottom);
        }
        ctx.fillStyle=faces.front;
        ctx.beginPath();
        for(let v=0;v<rows.length;v++)for(const run of rows[v].matchAll(/#+/g)){
          const left=x+run.index*unit,top=y+v*unit,right=left+run[0].length*unit;
          ctx.moveTo(left,top);ctx.lineTo(right,top);
          ctx.lineTo(right,top+unit);ctx.lineTo(left,top+unit);ctx.closePath();
        }
        ctx.fill();
        for(let v=0;v<rows.length;v++)for(let u=0;u<rows[v].length;u++){
          if(rows[v][u]==='#'&&(u+v*2)%7===5)fill(x+u*unit,y+v*unit,unit,unit,v>6?faces.low:faces.light);
        }
        x+=(rows[0].length+1)*unit;
      }
    }
    word('VOXEL',84,5,{front:'#fff9e9',light:'#fffdf5',low:'#dfded8',side:'#8a9496',bottom:'#5d6f75'});
    word('RACING',140,5,{front:'#ffdb45',light:'#ffe86c',low:'#ffc027',side:'#d77722',bottom:'#a14921'});
    for(const [x,y] of [[57,121],[334,105]]){
      for(const [u,v] of checkers){
        fill(x+u*10+2,y+v*10+3,9,9,'#627276');
        fill(x+u*10,y+v*10,9,9,'#f8f2df');
      }
    }
    ctx.restore();
  }

  function bar(x,y,w,value,color,segments=12,rpm=false){
    const span=w/segments;
    for(let i=0;i<segments;i++){
      const left=Math.round(x+i*span),amount=Math.max(0,Math.min(1,value*segments-i));
      for(let row=0;row<4;row++){
        const step=row<2?1:0;
        fill(left+step,y+row,span-1,1,trackGlass);
        if(amount>0)fill(left+step,y+row,(span-1)*amount,1,rpm&&i>=segments-3?'#ff785f':color);
      }
    }
  }

  function button(id,state){
    const [x,y,w,h]=buttonBounds(state,id);
    const primary=['start','resume','next','help-close'].includes(id);
    const enabled=id!=='start'||state.ready;
    const active=enabled&&(state.hover===id||state.focus===id);
    if(state.screen==='finish'&&!state.helpOpen){
      chip(x,y,w,h,id==='next'?gold:active?'#47606a':'#29434c');
      if(active)fill(x+9,y+2,w-14,1,id==='next'?'#fff2cd':gold);
      const label={next:'ДАЛЬШЕ › НОЧЬ',restart:'ПОВТОРИТЬ',stop:'МЕНЮ'}[id];
      text(label,x+w*.5,y+(id==='next'?6:5),{size:id==='next'?11:9,align:'center',color:id==='next'?ink:cream});
      return;
    }
    if(id==='start'){
      const frame=(left,top,width,height,color)=>{
        const right=left+width,bottom=top+height;
        polygon([[left+3,top],[right-3,top],[right-3,top+2],[right,top+2],
          [right,bottom-2],[right-3,bottom-2],[right-3,bottom],[left+3,bottom],
          [left+3,bottom-2],[left,bottom-2],[left,top+2],[left+3,top+2]],color);
      };
      frame(x,y+2,w,h,'#07121994');
      frame(x,y,w,h,enabled?'#f4c365':'#81908c');
      frame(x+1,y+1,w-2,h-2,active?'#f4c365':'#132b31');
      const labelX=x+(w-76)/2,labelY=y+(h-14)/2;
      const labelColor=active?ink:enabled?cream:muted;
      [...'СТАРТ'].forEach((letter,i)=>pixels(startGlyphs[letter],labelX+i*12,labelY,2,labelColor));
      pixels(startChevron,labelX+66,labelY,2,active?ink:enabled?gold:muted);
      return;
    }
    if(w<28)chip(x+1,y+1,w-2,h-2,active?'#fbe7b2':hudGlass);
    else panel(x,y,w,h,active?'#fbe7b2':primary?(enabled?gold:'#82908d'):'#17282b');
    if(id==='pause'){
      for(const offset of [8,13])fill(x+offset,y+6,3,10,active?ink:cream);
    }else if(id==='sound'){
      pixels(['00100','01100','11101','11101','01100','00100'],x+6,y+5,2,active?'#102226':cream);
      if(!state.sound)for(let i=0;i<8;i++)fill(x+8+i,y+13-i,3,2,'#ff775b');
    }else if(id==='fullscreen'){
      for(const sx of [0,1])for(const sy of [0,1]){
        const a=x+6+sx*10,b=y+5+sy*9;
        fill(a-(sx?3:0),b,5,2,active?ink:cream);
        fill(a,b-(sy?3:0),2,5,active?ink:cream);
      }
    }else text(letters[id],x+w*.5,y+(w<28?4:7),{size:w<28?13:12,align:'center',color:primary||active?'#122326':cream});
  }

  function telemetry(hud){
    chip(8,8,77,13);
    chip(8,23,92,13);
    text('МЕСТО',17,11,{size:8,color:muted});
    text(hud.rank+' / 4',48,9,{size:11,italic:true});
    text('ВРЕМЯ',17,26,{size:8,color:muted});
    text(hud.elapsed.toFixed(2).padStart(5,'0'),49,25,{size:10,italic:true});
    const score=String(hud.score);
    chip(8,38,62+Math.max(0,score.length-4)*6,13);
    text('ОЧКИ',17,41,{size:8,color:muted});
    text(score,43,39,{size:11,italic:true});
    chip(183,8,234,11);
    text('1/1',194,10,{size:7});
    fill(214,13,186,1,'#eae7cc9c');
    for(const fraction of [.25,.5,.75])fill(214+186*fraction-1,12,3,3,cream);
    fill(212+186*hud.progress,11,4,5,gold);
    pixels(['101','010','101'],404,11,1,cream);
    chip(8,300,112,13);
    chip(8,315,112,13);
    pixels(['00100','00100','11111','00100','00100'],17,304,1,cream);
    pixels(['0011','0110','1111','0110','1100'],17,319,1,cream);
    bar(30,305,81,hud.health/100,hud.health<33?'#ff7668':'#ef9291');
    bar(30,320,81,hud.boost,cyan);
    const reward=bonuses[hud.driveBonus];
    if(reward){
      const width=reward.length*5+14;
      chip(8,285,width,12);
      text(reward,16,287,{size:8,color:cyan});
    }
    slots.forEach(({name,color,glyph},i)=>{
      const x=222+i*54,equipped=hud.equipped[name];
      chip(x,311,48,17,equipped?hudGlass:hudQuiet);
      pixels(glyph,x+9,317,1,equipped?color:muted);
      fill(x+22,315,1,8,'#e4e8da62');
      text(equipped?String(hud.ammo[name]).padStart(2,'0'):'—',x+39,314,{size:10,align:'right',italic:true});
    });
    chip(457,296,135,32);
    text(String(hud.speed).padStart(3,'0'),468,296,{size:20,italic:true});
    text('км/ч',507,304,{size:8,italic:true});
    fill(533,301,1,12,'#e4e8da85');
    text('ПЕР.',539,304,{size:8,color:muted,italic:true});
    text(hud.gear<0?'R':hud.gear,575,300,{size:14,color:gold,align:'center',italic:true});
    bar(466,319,116,hud.rpm/7600,gold,13,true);
    if(hud.count||hud.elapsed<.58){
      const cue=hud.count||'СТАРТ!';
      chip(258,111,84,36);
      text(cue,300,116,{size:24,align:'center',italic:true});
    }
    const feedback=hud.respawn?'Возврат через '+hud.respawn.toFixed(1)+' с':
      hud.incoming?'Ракета приближается':hud.shield?'Защита после респауна':hud.notice;
    if(feedback){
      chip(208,40,184,16);
      text(feedback,300,44,{size:10,align:'center',color:gold});
    }
    if(hud.confirmed)text('✧',300,156,{size:16,align:'center'});
  }

  function title(state){
    const shade=ctx.createLinearGradient(0,0,uiWidth,0);
    shade.addColorStop(0,'#061620b0');
    shade.addColorStop(.36,'#06162067');
    shade.addColorStop(.8,'#06162012');
    shade.addColorStop(1,'#06162029');
    fill(0,0,uiWidth,uiHeight,shade);
    logo();
    button('start',state);
    if(!state.ready)text(state.error||'Загрузка трассы…',205,269,{size:9,align:'center',color:muted});
  }

  function finishCard(state,hud){
    const win=hud.rank===1;
    const accent=win?gold:cyan;
    const shade=ctx.createLinearGradient(0,0,uiWidth,0);
    shade.addColorStop(0,'#07172084');
    shade.addColorStop(.44,'#07172019');
    shade.addColorStop(1,'#07172000');
    fill(0,0,uiWidth,uiHeight,shade);
    polygon([[28,54],[208,54],[208,248],[198,271],[17,271],[17,74]],'#0b232cf2');
    polygon([[28,54],[208,54],[208,55],[29,55],[18,74],[18,271],[17,271],[17,74]],accent);
    ctx.save();
    ctx.translate(0,25);
    text(state.level==='day'?'ПО ПОБЕРЕЖЬЮ':'ПОСЛЕ ЗАКАТА',32,39,{size:8,color:muted});
    if(win){
      polygon([[43,61],[63,61],[63,75],[59,81],[55,83],[55,88],[62,88],[62,92],[44,92],[44,88],
        [51,88],[51,83],[47,81],[43,75]],'#b66c2f');
      pixels(['1111111111111','1101111111011','1101111111011','0111111111110','0011111111100','0001111111000',
        '0000111110000','0000011100000','0000011100000','0001111111000'],39,59,2,accent);
      fill(47,61,4,10,'#fff4cd');
      fill(69,57,2,2,accent);
      fill(34,74,2,2,accent);
    }else{
      fill(39,59,2,30,accent);
      for(let y=0;y<4;y++)for(let x=0;x<6;x++)fill(41+x*4,59+y*4+(x>=3?2:0),4,4,(x+y)%2?ink:cream);
    }
    text(win?'ПОБЕДА':'ФИНИШ',78,62,{size:24,italic:true});
    text(hud.rank+' / 4 МЕСТО',80,87,{size:8,color:accent});
    text(hud.elapsed.toFixed(2)+' с',191,104,{size:12,align:'right'});
    text('ВРЕМЯ',32,106,{size:8,color:muted});
    fill(32,122,159,1,'#9bb6b85e');
    text('ОЧКИ',32,147,{size:9});
    text(hud.score,191,136,{size:23,color:accent,align:'right',italic:true});
    ctx.restore();
  }

  function dialog(state){
    fill(0,0,uiWidth,uiHeight,'#081418cf');
    if(state.helpOpen){
      panel(128,33,344,273);
      text('УПРАВЛЕНИЕ',150,53,{size:19,italic:true});
      const lines=[
        ['Вождение','WASD / стрелки · S удерживать для заднего хода'],
        ['Нитро и ручник','Shift · Пробел · C — посмотреть назад'],
        ['Оружие','ЛКМ / Z · ПКМ / X · колесо / V'],
        ['Ящики и дроп','При полном боезапасе ящик даёт 100 очков.'],
        ['Заряд нитро','Близкий проезд, дрифт, встречная, воздушный карман.'],
        ['Меню','Esc — пауза · R — заново · F — полный экран'],
      ];
      lines.forEach(([label,line],i)=>{
        text(label,150,87+i*27,{size:9,color:gold});
        text(line,150,98+i*27,{size:8,color:muted});
      });
    }else{
      panel(195,64,210,189);
      text(state.level==='day'?'КОЛЬЦО НА ПОБЕРЕЖЬЕ':'ПОСЛЕ ЗАКАТА',300,77,{size:8,color:gold,align:'center'});
      text('ПАУЗА',300,96,{size:23,italic:true,align:'center'});
    }
  }

  return function draw(state,hud){
    ctx.clearRect(0,0,uiWidth,uiHeight);
    if(state.screen==='menu')title(state);
    else if(state.screen!=='finish'&&!hud.done)telemetry(hud);
    if(state.helpOpen||state.screen==='pause')dialog(state);
    else if(state.screen==='finish'&&hud.done)finishCard(state,hud);
    for(const id of interfaceButtons(state))if(id!=='start')button(id,state);
  };
}
