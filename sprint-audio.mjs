const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));

function roadNoise(ctx){
  const length=ctx.sampleRate*8;
  const buffer=ctx.createBuffer(1,length,ctx.sampleRate);
  const channel=buffer.getChannelData(0);
  let seed=0x6ecf2a07;
  for(let i=0;i<length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    channel[i]=seed/2147483648-1;
  }
  // Warm up over the loop's tail so the filter history wraps with the signal.
  let low=0,mid=0;
  for(let i=-2048;i<length;i++){
    const at=(i+length)%length;
    const white=channel[at];
    low+=.016*(white-low);
    mid+=.104*(white-mid);
    if(i>=0)channel[i]=1.30*low+.64*mid+.12*white;
  }
  return buffer;
}

function cylinderWave(ctx,character){
  // Eight unequal firing pulses across two crank revolutions.
  const exhaust=[1,.55,.82,.92,.60,.85,.95,.65];
  const block=[.79,.68,1,.67,.73,.88,.64,.90];
  const cylinders=character==='block'?block:exhaust;
  const real=new Float32Array(29),imag=new Float32Array(real.length);
  for(let h=1;h<real.length;h++){
    const width=character==='block'?.167:.113;
    const damping=Math.exp(-.5*(width*h)**2)/(1+.036*h);
    for(let c=0;c<cylinders.length;c++){
      const position=c/8+(c%3-1)*.009;
      const phase=2*Math.PI*h*position;
      real[h]+=Math.cos(phase)*cylinders[c]*damping;
      imag[h]+=Math.sin(phase)*cylinders[c]*damping;
    }
  }
  return ctx.createPeriodicWave(real,imag);
}

export function createSprintAudio(ctx){
  const master=ctx.createGain(),compressor=ctx.createDynamicsCompressor(),output=ctx.createGain();
  master.gain.value=0;
  compressor.threshold.value=-12;
  compressor.knee.value=12;
  compressor.ratio.value=2.6;
  compressor.attack.value=.006;
  compressor.release.value=.18;
  output.gain.value=.84;
  master.connect(compressor).connect(output).connect(ctx.destination);
  const bed=ctx.createGain();
  bed.connect(master);

  function filter(output,type,frequency,q){
    const node=ctx.createBiquadFilter();
    node.type=type;node.frequency.value=frequency;node.Q.value=q;
    node.connect(output);
    return node;
  }

  const gearDip=ctx.createGain();
  const motorLevel=ctx.createGain();
  motorLevel.gain.value=.58;
  gearDip.connect(motorLevel).connect(bed);
  const motorTop=filter(gearDip,'lowpass',1420,.59);
  const exhaustBass=filter(motorTop,'peaking',122,.89);
  exhaustBass.gain.value=3.1;
  const exhaustBody=filter(exhaustBass,'peaking',267,1.06);
  exhaustBody.gain.value=2.7;
  const exhaustTone=filter(exhaustBody,'lowpass',650,.63);
  const blockTone=filter(motorTop,'bandpass',127,.62);
  const exhaustWave=cylinderWave(ctx,'exhaust'),blockWave=cylinderWave(ctx,'block');
  function cylinder(wave,output){
    const source=ctx.createOscillator(),level=ctx.createGain();
    source.setPeriodicWave(wave);
    source.frequency.value=1050/120;
    level.gain.value=0;
    source.connect(level).connect(output);
    source.start();
    return {source,level};
  }
  const exhaust=cylinder(exhaustWave,exhaustTone);
  const block=cylinder(blockWave,blockTone);
  const others=Array.from({length:5},()=>{
    const spatial=typeof ctx.createPanner==='function'?ctx.createPanner():null;
    const stereo=!spatial&&typeof ctx.createStereoPanner==='function'?ctx.createStereoPanner():null;
    if(spatial){
      spatial.panningModel='HRTF';
      spatial.distanceModel='inverse';
      spatial.refDistance=7;
      spatial.rolloffFactor=1.05;
      spatial.maxDistance=118;
    }
    const pan=spatial??stereo;
    if(pan)pan.connect(bed);
    const tone=filter(pan??bed,'lowpass',520,.62);
    return {...cylinder(exhaustWave,tone),tone,spatial,stereo,id:null};
  });
  const uneven=ctx.createOscillator(),modulation=ctx.createGain();
  uneven.frequency.value=10.8;
  modulation.gain.value=5.5;
  uneven.connect(modulation);
  modulation.connect(exhaust.source.detune);
  modulation.connect(block.source.detune);
  uneven.start();

  const buffer=roadNoise(ctx);
  function filtered(type,frequency,q,offset,rolloff,destination=bed){
    const level=ctx.createGain();
    level.gain.value=0;
    level.connect(destination);
    const tail=rolloff?filter(level,'lowpass',rolloff,.62):level;
    const tone=filter(tail,type,frequency,q);
    const source=ctx.createBufferSource();
    source.buffer=buffer;
    source.loop=true;
    source.connect(tone);
    source.start(0,offset);
    return {tone,level};
  }
  const intake=filtered('bandpass',455,.70,2.2,1075,motorTop);
  const exhaustBreath=filtered('bandpass',246,.62,3.08,610,exhaustBody);
  const road=filtered('bandpass',135,.59,.42,690);
  const wind=filtered('bandpass',310,.62,3.47,1020);
  const tires=filtered('bandpass',660,1.25,5.19,1370);
  const boost=filtered('bandpass',470,.74,6.21,1080);
  const boostAir=filtered('bandpass',1020,.76,1.8,1960);
  const boostValve=filtered('bandpass',690,.66,5.8,1470,master);
  const brakes=filtered('bandpass',570,.84,2.61,1240);
  const brakeBody=filtered('bandpass',224,.78,3.23,760);
  const brakeBite=filtered('bandpass',365,1.06,6.8,1080,master);
  const gravelBody=filtered('bandpass',245,1.30,4.11,840);
  const gravelTicks=filtered('bandpass',980,1.36,7.1,2140);
  const metalLevel=ctx.createGain();
  metalLevel.gain.value=0;
  metalLevel.connect(master);
  const roughness=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
  const ridges=roughness.getChannelData(0);
  const noise=buffer.getChannelData(0);
  for(let at=0;at<ridges.length;){
    const rough=noise[at];
    ridges[at]=Math.sign(rough)*(.34+Math.min(.65,Math.abs(rough)*2));
    ridges[at+1]=-ridges[at]*.54;
    at+=Math.round(ctx.sampleRate*(.0014+Math.abs(rough)*.012));
  }
  const ridgeNoise=ctx.createBufferSource();
  ridgeNoise.buffer=roughness;
  ridgeNoise.loop=true;
  ridgeNoise.connect(gravelTicks.tone);
  const metalModes=[[517,3,.68],[731,7,.74],[1189,11,.79],[1763,15,.55],[2581,20,.29]];
  for(const [frequency,q,gain] of metalModes){
    const peak=ctx.createGain();
    peak.gain.value=gain;
    peak.connect(metalLevel);
    ridgeNoise.connect(filter(peak,'bandpass',frequency,q));
  }
  ridgeNoise.start();

  let previousShift,previousHit=0,previousPedal,previousBrake=0,wasBoosting=false;
  function nitroTransition(time,engaged){
    const body=ctx.createOscillator(),level=ctx.createGain();
    const end=time+(engaged?.14:.11);
    body.frequency.setValueAtTime(engaged?124:102,time);
    body.frequency.exponentialRampToValueAtTime(engaged?49:43,end);
    level.gain.setValueAtTime(.0001,time);
    level.gain.exponentialRampToValueAtTime(engaged?.135:.085,time+.012);
    level.gain.exponentialRampToValueAtTime(.0001,end);
    body.connect(level).connect(master);
    body.start(time);
    body.stop(end);
    body.onended=()=>{body.disconnect();level.disconnect();};

    const valve=boostValve.level.gain;
    valve.cancelScheduledValues(time);
    boostValve.tone.frequency.setTargetAtTime(engaged?780:540,time,.018);
    valve.setTargetAtTime(engaged?.27:.17,time,.009);
    valve.setTargetAtTime(0,time+(engaged?.044:.026),engaged?.082:.062);
  }

  function impulse(time,severity,surface){
    const rail=surface==='rail';
    const strength=(rail?.117:.145)+severity*.185;
    const level=ctx.createGain();
    const duration=.21;
    level.gain.setValueAtTime(.0001,time);
    level.gain.exponentialRampToValueAtTime(strength,time+.009);
    level.gain.exponentialRampToValueAtTime(.0001,time+duration);
    level.connect(master);
    bed.gain.cancelScheduledValues(time);
    bed.gain.setTargetAtTime(1-.31*severity,time,.012);
    bed.gain.setTargetAtTime(1,time+.072,.095);

    const pressure=ctx.createOscillator();
    pressure.frequency.setValueAtTime(rail?138:109,time);
    pressure.frequency.exponentialRampToValueAtTime(rail?60:46,time+duration*.62);
    pressure.connect(level);
    pressure.start(time);
    pressure.stop(time+duration+.012);
    pressure.onended=()=>{pressure.disconnect();level.disconnect();};

    const knock=ctx.createBufferSource(),noiseLevel=ctx.createGain();
    knock.buffer=buffer;
    const body=filter(noiseLevel,'bandpass',(rail?880:460)+severity*155,rail?1.28:.83);
    noiseLevel.connect(master);
    noiseLevel.gain.setValueAtTime(.0001,time);
    noiseLevel.gain.exponentialRampToValueAtTime(.26+severity*.37,time+.006);
    noiseLevel.gain.exponentialRampToValueAtTime(.0001,time+.082);
    knock.connect(body);
    knock.start(time,4.61,.092);
    knock.onended=()=>{knock.disconnect();body.disconnect();noiseLevel.disconnect();};
  }

  function shiftSound(now,up,power){
    const strength=.54+.46*power;
    const dip=gearDip.gain;
    dip.cancelScheduledValues(now);
    dip.setTargetAtTime(up?.56:.79,now,.013);
    dip.setTargetAtTime(1,now+(up?.081:.046),up?.051:.038);

    const click=ctx.createBufferSource(),hit=ctx.createGain();
    click.buffer=buffer;
    const tone=filter(hit,'bandpass',up?780:650,1.06);
    const tail=filter(master,'lowpass',1520,.66);
    click.connect(tone);
    hit.connect(tail);
    const at=now+.016;
    hit.gain.setValueAtTime(.0001,at);
    hit.gain.exponentialRampToValueAtTime(strength*.16,at+.004);
    hit.gain.exponentialRampToValueAtTime(.0001,at+.064);
    click.start(at,up?1.67:2.81,.074);
    click.onended=()=>{click.disconnect();tone.disconnect();hit.disconnect();tail.disconnect();};

    const engage=ctx.createOscillator(),level=ctx.createGain();
    const when=now+(up?.070:.034);
    engage.frequency.setValueAtTime(up?144:103,when);
    engage.frequency.exponentialRampToValueAtTime(up?78:136,when+.070);
    level.gain.setValueAtTime(.0001,when);
    level.gain.exponentialRampToValueAtTime(strength*(up?.054:.041),when+.012);
    level.gain.exponentialRampToValueAtTime(.0001,when+.111);
    engage.connect(level).connect(gearDip);
    engage.start(when);
    engage.stop(when+.12);
    engage.onended=()=>{engage.disconnect();level.disconnect();};
  }

  return {
    context:ctx,
    update(state,active){
      const now=ctx.currentTime;
      const target=(param,value,decay=.075)=>param.setTargetAtTime(value,now,decay);
      target(master.gain,active?.88:0,.095);
      if(!state)return;
      const rpm=clamp(state.rpm,950,7600);
      const load=clamp(state.load,0,1),v=clamp(state.speed/165,0,1.18);
      const pedal=clamp(state.throttle??load,0,1);
      const change=pedal-(previousPedal??pedal);
      const shifted=previousShift!==undefined&&state.shiftId>previousShift;
      const shift=state.shift??0;
      const toneLoad=(pedal*.72+load*.28)*(1-.48*clamp(shift/.135,0,1));
      const crank=rpm/120;
      const rev=(rpm-950)/6650;
      target(exhaust.source.frequency,crank,shifted?.027:.044);
      target(block.source.frequency,crank,shifted?.031:.057);
      target(exhaust.level.gain,.053+toneLoad*.185+rev*.021,change<-.08?.085:.032);
      target(block.level.gain,.030+load*.057+rev*.022,.069);
      target(intake.level.gain,.004+toneLoad**1.5*(.052+rev*.018),change<-.08?.056:.043);
      target(exhaustTone.frequency,350+rev*228+toneLoad*330,change<-.08?.098:.057);
      if(active&&Math.abs(change)>.20&&!shifted){
        const transient=exhaustBreath.level.gain;
        transient.cancelScheduledValues(now);
        transient.setTargetAtTime((change>0?.19:.052)*Math.abs(change),now,.011);
        transient.setTargetAtTime(0,now+.042,change>0?.079:.054);
      }
      target(blockTone.frequency,107+rev*71,.105);
      target(intake.tone.frequency,360+toneLoad*240+rev*155,.105);
      target(modulation.gain,2+5*(1-rev),.12);

      const nearby=state.engines??[];
      const ids=new Set(nearby.map(car=>car.id));
      for(const voice of others)if(!ids.has(voice.id))voice.id=null;
      for(const car of nearby){
        const voice=others.find(item=>item.id===car.id)??others.find(item=>item.id===null);
        if(!voice)continue;
        voice.id=car.id;
        const nearness=clamp(1-car.distance/118,0,1);
        const falloff=voice.spatial?1:7/(7+Math.max(0,car.distance-7)*1.05);
        const edge=clamp((118-car.distance)/26,0,1);
        target(voice.source.frequency,clamp(car.rpm,950,7600)/120*(car.doppler??1),.052);
        target(voice.tone.frequency,370+nearness*440,.096);
        target(voice.level.gain,(car.civilian?.16:.22)*edge*falloff*(.71+.29*car.load),.077);
        if(voice.spatial){
          const [x,y,z]=car.position??[(car.pan??0)*car.distance,0,-car.distance*.82];
          target(voice.spatial.positionX,x,.041);
          target(voice.spatial.positionY,y,.041);
          target(voice.spatial.positionZ,z,.041);
        }else if(voice.stereo)target(voice.stereo.pan,car.pan,.060);
      }
      for(const voice of others)if(voice.id===null)target(voice.level.gain,0,.082);

      target(road.tone.frequency,118+v*127,.13);
      target(road.level.gain,.079*v**.91,.13);
      target(wind.tone.frequency,258+v*358,.16);
      target(wind.level.gain,.086*v**1.85,.18);
      target(tires.tone.frequency,626+v*184,.12);
      target(tires.level.gain,clamp((state.slip-.14)*.57,0,.110)*v,.071);
      const boosting=Boolean(state.boosting);
      const boostForce=clamp(state.boostForce??Number(boosting),0,1);
      target(boost.tone.frequency,420+v*224,.13);
      target(boost.level.gain,boostForce*.126,boosting?.028:.095);
      target(boostAir.tone.frequency,850+v*410,.11);
      target(boostAir.level.gain,boostForce*.070,.073);
      if(active&&boosting!==wasBoosting)nitroTransition(now,boosting);
      const braking=clamp(state.brakePedal??state.braking??0,0,1);
      const moving=clamp((state.speed-2.5)/25,0,1);
      target(brakes.tone.frequency,345+v*235,.085);
      const padGrip=1-.43*clamp((state.slip-.18)/.5,0,1);
      target(brakes.level.gain,braking*moving*padGrip*.194,braking>.05?.032:.076);
      target(brakeBody.level.gain,braking*moving*.135,.052);
      if(active&&previousBrake<.15&&braking>=.15&&state.speed>5){
        const bite=brakeBite.level.gain;
        bite.cancelScheduledValues(now);
        bite.setTargetAtTime((.24+.41*Math.sqrt(moving))*braking,now,.009);
        bite.setTargetAtTime(0,now+.039,.046);
      }
      const scrape=clamp(state.scrape??0,0,1);
      target(ridgeNoise.playbackRate,.55+.85*clamp(v,0,1)+.18*scrape,.075);
      const metalGain=Math.pow(scrape,.72)*clamp((state.speed-3)/14,0,1)*6.8;
      target(metalLevel.gain,metalGain,metalGain>metalLevel.gain.value?.019:.105);
      const gravel=clamp(state.gravel??0,0,1)*moving;
      target(gravelBody.level.gain,gravel*(.035+.037*v),.065);
      target(gravelTicks.level.gain,gravel*(.064+.052*v),.060);

      if(active&&state.hit>previousHit)
        impulse(now,clamp(state.hitStrength??0,0,1),state.hitSurface);
      if(active&&shifted&&state.gear>0&&state.speed>9)
        shiftSound(now,state.shiftDirection>0,clamp(state.shiftPower??load,0,1));
      previousShift=state.shiftId;
      previousHit=state.hit;
      previousPedal=pedal;
      previousBrake=braking;
      wasBoosting=boosting;
    },
  };
}
