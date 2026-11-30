// scene-kit/player/camera.js
var FRAMED = 3 / 2;
var TILT_LIMIT = 86 * Math.PI / 180;
function viewFrom(header, yaw, pitch, zoom) {
  const distance = header.camDist / zoom, back = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)], level = Math.hypot(back[0], back[2]), right = [back[2] / level, 0, -back[0] / level], up = [back[1] * right[2] - back[2] * right[1], back[2] * right[0] - back[0] * right[2], back[0] * right[1] - back[1] * right[0]], [x, y, z] = header.camTarget;
  return { eye: [x + distance * back[0], y + distance * back[1], z + distance * back[2]], right, up, back, distance };
}

// scene-kit/scenes/coastal-race/sprint-effects.mjs
var maxParticles = 420;
var clamp01 = (value) => Math.max(0, Math.min(1, value));
function createRaceEffects(carCount) {
  const particles = [];
  let marks = [];
  let lastTime;
  let sequence = 0;
  let speedEffect = 0, boostEffect = 0;
  function emit(x, y, z, kind, vx, vy, vz, size, life, yaw = 0, shape = 0.65) {
    if (particles.length === maxParticles) particles.shift();
    particles.push({ x, y, z, kind, vx, vy, vz, size, life, yaw, shape, age: 0 });
  }
  function sparks(point, car, strength, count) {
    for (let i = 0; i < count; i++) {
      const spread = Math.sin(++sequence * 2.42);
      const kick = 1.7 + strength * 2.6 + Math.abs(spread) * 1.7;
      const vx = (car.vx ?? 0) * 0.28 + point.nx * kick - point.nz * spread * 1.6;
      const vz = (car.vz ?? 0) * 0.28 + point.nz * kick + point.nx * spread * 1.6;
      emit(
        point.x,
        0.31 + spread * 0.09,
        point.z,
        3,
        vx,
        0.65 + Math.abs(spread) * (1.28 + 2.3 * strength),
        vz,
        0.023 + strength * 0.015,
        0.14 + Math.abs(spread) * 0.17,
        Math.atan2(vx, vz),
        0.86 + strength * 0.78
      );
    }
  }
  function update(time, camera2, cars) {
    const dt = Math.min(0.05, Math.max(0, time - (lastTime ?? time)));
    lastTime = time;
    const response = 1 - Math.exp(-dt * 9);
    speedEffect += (clamp01((cars[0].speed - 18) / 25) - speedEffect) * response;
    boostEffect += (Number(Boolean(cars[0].boosting)) - boostEffect) * response;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life || p.kind === 3 && p.y < 0.02) {
        particles.splice(i, 1);
        continue;
      }
      const drag = p.kind === 3 ? 1 : Math.exp(-dt * (p.kind === 6 ? 1.85 : 3.4));
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vx *= drag;
      p.vz *= drag;
      if (p.kind === 3) p.vy -= dt * 7.4;
    }
    cars.forEach((car, i) => {
      const history = marks[i] ??= { smoke: 0, hit: 0, boost: false, jet: 0, sparkDelay: 0, rearContact: [] };
      const original = camera2.raceCars[i];
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw);
      const ax = original.rearAxle;
      const rear = ax ? Math.hypot(ax[0] - original.origin[0], ax[2] - original.origin[2]) : 1.25;
      const track = ax?.[3] ?? 0.91;
      const lateral = car.lateral ?? car.lane ?? 0;
      const side = Math.sign(lateral);
      const along = car.vx ?? 0, forward = car.vz ?? 0;
      const puffChance = car.speed > 6 ? clamp01(((car.slip ?? 0) - 0.13) * 4 + (car.drift ?? 0) * 0.86) : 0;
      const shoulder = car.speed > 8 && Math.abs(lateral) + track > (car.shoulderStart ?? 5.1);
      const wheels = [-1, 1].map((side2) => [car.x + c * side2 * track + s * rear, car.z - s * side2 * track + c * rear]);
      if (puffChance > 0.31 && !shoulder) {
        wheels.forEach(([x, z], index) => {
          const old = history.rearContact[index];
          if (!old) return;
          const dx = x - old[0], dz = z - old[1], distance = Math.hypot(dx, dz);
          if (distance < 0.032 || distance > 3) return;
          const width = 0.092, halfLength = 0.016 + distance * 0.5;
          emit(x - dx * 0.5, 0.014, z - dz * 0.5, 4, 0, 0, 0, width, 1.35, Math.atan2(dx, dz), halfLength / width);
        });
        history.rearContact = wheels;
      } else {
        history.rearContact = [];
      }
      history.smoke -= dt;
      if ((puffChance > 0.17 || shoulder) && history.smoke <= 0) {
        for (const [index, [x, z]] of wheels.entries()) {
          if (shoulder && index * 2 - 1 !== side) continue;
          const grit = Math.sin(++sequence * 9.17);
          emit(
            x,
            0.11,
            z,
            shoulder ? 2 : 5,
            along * 0.09 + s * 0.58 + grit * 0.72,
            0.34 + Math.abs(grit) * 0.24,
            forward * 0.09 + c * 0.58,
            0.079 + Math.abs(grit) * 0.062,
            shoulder ? 0.79 : 0.64
          );
          if (Math.abs(grit) > 0.38) emit(
            x + grit * 0.13,
            0.16,
            z + 0.046,
            shoulder ? 2 : 5,
            along * 0.12 + grit * 0.85,
            0.64,
            forward * 0.12,
            0.07,
            shoulder ? 0.62 : 0.52
          );
        }
        history.smoke = shoulder ? 0.059 : Math.max(0.034, 0.076 - puffChance * 0.031);
      }
      if (car.hit > history.hit && car.hitContact) {
        const strength = car.hitStrength ?? 0;
        sparks(car.hitContact, car, strength, 4 + Math.round(strength * 8));
        history.sparkDelay = 0.07;
      }
      history.sparkDelay = Math.max(0, history.sparkDelay - dt);
      if (car.scrapeContact && (car.scrape ?? 0) > 0.24 && car.speed > 6 && history.sparkDelay === 0) {
        const point = car.scrapeContact;
        if (Math.hypot(point.x - car.x, point.z - car.z) < 3.1) {
          sparks(point, car, car.scrape * 0.62, 1 + Math.round(car.scrape * 3));
          history.sparkDelay = 0.05;
        }
      }
      if (car.boosting && !history.boost) {
        for (const pipe of camera2.exhaust.slice(i * 4, i * 4 + 4)) {
          const [px, py, pz] = pipe.origin;
          const a = car.yaw - original.yaw, dx = px - original.origin[0], dz = pz - original.origin[2];
          emit(
            car.x + dx * Math.cos(a) + dz * Math.sin(a) + s * 0.14,
            py,
            car.z + dz * Math.cos(a) - dx * Math.sin(a) + c * 0.14,
            1,
            s * 1.75,
            0.18,
            c * 1.75,
            0.064,
            0.15
          );
        }
      }
      history.jet = Math.max(0, history.jet - dt);
      if (car.boosting && history.jet === 0) {
        for (const pipe of camera2.exhaust.slice(i * 4, i * 4 + 4).filter((_, index) => index % 2 === 0)) {
          const [px, py, pz] = pipe.origin;
          const a = car.yaw - original.yaw, dx = px - original.origin[0], dz = pz - original.origin[2];
          const eddy = Math.sin(++sequence * 4.237);
          emit(
            car.x + dx * Math.cos(a) + dz * Math.sin(a) + s * 0.33,
            py + 0.013,
            car.z + dz * Math.cos(a) - dx * Math.sin(a) + c * 0.33,
            6,
            along * 0.84 + s * 2.7 + c * eddy * 0.48,
            0.14 + Math.abs(eddy) * 0.28,
            forward * 0.84 + c * 2.7 - s * eddy * 0.48,
            0.072 + Math.abs(eddy) * 0.035,
            0.46 + Math.abs(eddy) * 0.18,
            car.yaw + eddy * 0.21,
            0.68 + Math.abs(eddy) * 0.28
          );
        }
        history.jet = 0.04;
      }
      history.hit = car.hit;
      history.boost = car.boosting;
    });
  }
  return {
    update,
    particles,
    post(time, blur) {
      return [speedEffect, boostEffect, time, Number(blur)];
    },
    reset() {
      particles.length = 0;
      marks = Array(carCount);
      lastTime = void 0;
      speedEffect = 0;
      boostEffect = 0;
      sequence = 0;
    },
    capacity: maxParticles
  };
}

// scene-kit/scenes/coastal-race/viewer-gpu.mjs
var raceFar = "1200.0";
var raceNear = ".12";
var carSlots = 15;
var lampSlots = 8;
var nightOffset = 36 + carSlots * 16;
var shader = `
struct CarPose { original: vec4f, current: vec4f, drive: vec4f, suspension: vec4f };
struct View {
  right: vec4f, up: vec4f, back: vec4f, eye: vec4f,
  sun: vec4f, across: vec4f, vertical: vec4f, fillLight: vec4f,
  race: vec4f, cars: array<CarPose,${carSlots}>, night: vec4f, street: array<vec4f,${lampSlots}>,
};
@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var sunDepth: texture_depth_2d;
@group(0) @binding(2) var shadowSampler: sampler_comparison;

struct Vertex {
  @location(0) point: vec3f, @location(1) normal: vec3f, @location(2) paint: vec4f,
  @location(3) axle: vec4f,
};
struct Surface {
  @builtin(position) position: vec4f, @location(0) point: vec3f,
  @location(1) @interpolate(flat) normal: vec3f, @location(2) @interpolate(flat) paint: vec4f, @location(3) distance: f32,
  @location(4) @interpolate(flat) carCode: f32,
};

fn sunClip(point: vec3f) -> vec4f {
  let p=point-select(vec3f(0,0,-38),vec3f(view.race.y,0,view.race.z),view.race.x>.5);
  return vec4f(dot(p,view.across.xyz)/47, dot(p,view.vertical.xyz)/33,
               0.5-dot(p,view.sun.xyz)/155, 1);
}

@vertex fn shadow(vertex: Vertex) -> @builtin(position) vec4f {
  if(view.race.x>.5 && vertex.axle.w!=0) {
    if(vertex.axle.w>=17) { return sunClip(moveEnvironment(vertex).point); }
    return sunClip(moveCar(vertex).point);
  }
  return sunClip(vertex.point);
}

@vertex fn sky(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let points=array(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
  return vec4f(points[index],1,1);
}
fn linear(rgb: vec3f) -> vec3f {
  let value=max(vec3f(0),rgb);
  return select(value/12.92,pow((value+0.055)/1.055,vec3f(2.4)),value>vec3f(.04045));
}

fn sunVisibility(point: vec3f, normal: vec3f, light: f32) -> f32 {
  if (light<=.02) { return 1; }
  let projected=sunClip(point+normal*.035);
  let uv=projected.xy*vec2f(.5,-.5)+.5;
  let border=max(abs(projected.x),abs(projected.y));
  if (border>=1 || projected.z<=0 || projected.z>=1) { return 1; }
  let size=vec2f(textureDimensions(sunDepth));
  let depth=projected.z-(.00020+.00024*(1-light));
  let blocker=textureLoad(sunDepth,vec2i(uv*size),0);
  let radius=clamp(.72+(depth-blocker)*155*.33,.72,3.6);
  let offsets=array(vec2f(.93,.34),vec2f(.22,.98),vec2f(-.71,.65),
    vec2f(-.93,-.34),vec2f(-.22,-.98),vec2f(.71,-.65));
  var shade=textureSampleCompareLevel(sunDepth,shadowSampler,uv,depth)*2;
  for(var i=0u;i<6u;i++){
    shade+=textureSampleCompareLevel(sunDepth,shadowSampler,uv+offsets[i]*radius/size,depth);
  }
  return mix(shade*.125,1,smoothstep(.90,1,border));
}

fn cirrusNoise(point: vec2f) -> f32 {
  let cell=floor(point);
  let f=fract(point);
  let weight=f*f*(vec2f(3)-2*f);
  return mix(mix(variation(cell),variation(cell+vec2f(1,0)),weight.x),
    mix(variation(cell+vec2f(0,1)),variation(cell+vec2f(1,1)),weight.x),weight.y);
}

fn skyRadiance(ray: vec3f) -> vec3f {
  let altitude=max(0,ray.y);
  let horizon=exp(-altitude*12);
  var sky=mix(vec3f(.18,.634,.944),vec3f(.66,.90,.99),horizon);
  let towardSun=max(0,dot(ray,view.sun.xyz));
  if(view.race.x>.5){
    if(view.night.x>.5){
      let horizonGlow=exp(-altitude*6.5);
      let navy=mix(vec3f(.006,.014,.047),vec3f(.025,.055,.098),horizonGlow);
      let dome=vec2f(atan2(ray.z,ray.x)*83,altitude*143);
      let cell=floor(dome);
      let sparkle=variation(cell);
      let starEdge=length(fract(dome)-vec2f(.5));
      let stars=step(.975,sparkle)*(1-smoothstep(.04,.17,starEdge))*smoothstep(.045,.22,altitude);
      let moon=normalize(vec3f(.20,.155,-.955));
      let disk=smoothstep(.99932,.99958,dot(ray,moon));
      let shade=smoothstep(.99928,.99963,dot(ray,normalize(moon+vec3f(.012,.006,-.005))));
      let lunar=pow(max(0,dot(ray,moon)),325.0)*.065+disk*(.68+shade*.82);
      let clock=view.fillLight.w-floor(view.fillLight.w/53)*53;
      let phase=clamp((clock-19)/1.7,0,1);
      let streakTarget=normalize(vec3f(.23+phase*.38,.31-phase*.10,-.94));
      let ribbon=normalize(vec3f(.35,-.10,.06));
      let streak=ray-streakTarget;
      let trail=clamp(-dot(streak,ribbon),0,.095);
      let comet=(1-smoothstep(.0007,.0031,length(streak+ribbon*trail)))*
        (1-trail/.095)*smoothstep(19,19.15,clock)*(1-smoothstep(20.3,20.7,clock));
      let phaseSeed=variation(cell+vec2f(51.2,16.7));
      let rateSeed=variation(cell+vec2f(9.7,82.1));
      let twinkle=.66+.25*sin(view.fillLight.w*mix(.48,2.2,rateSeed)+phaseSeed*6.2832);
      return navy+vec3f(.64,.75,1)*stars*twinkle*.62+
        vec3f(1,.93,.77)*lunar+vec3f(.66,.81,1)*comet;
    }
    let upper=smoothstep(.06,.72,altitude);
    let blue=mix(vec3f(.25,.68,.933),vec3f(.13,.47,.81),upper);
    let seaHaze=exp(-altitude*14.5);
    sky=mix(blue,vec3f(.71,.88,.96),seaHaze);
    if(altitude>.045 && altitude<.70) {
      let wind=view.fillLight.w*.007;
      let plane=ray.xz/max(.08,altitude);
      let along=vec2f(plane.x*.85+plane.y*.30,plane.y*.92-plane.x*.32);
      let uv=along*vec2f(1.45,6.5)+vec2f(wind,.17);
      let base=cirrusNoise(uv);
      let fiber=cirrusNoise(uv*vec2f(2.4,1.7)+vec2f(.83,3.1));
      let cover=smoothstep(.52,.82,base*.77+fiber*.23);
      let altitudeFade=smoothstep(.045,.16,altitude)*(1-smoothstep(.42,.70,altitude));
      sky=mix(sky,vec3f(.89,.96,1),cover*altitudeFade*.56);
    }
    let sunlight=vec3f(1,.88,.68)*(pow(towardSun,10)*.135+pow(towardSun,72)*.21+
      pow(towardSun,490)*.54);
    let disk=smoothstep(.999928,.999957,towardSun);
    return linear(sky)+sunlight+vec3f(8,6,3.8)*disk;
  }
  let bloom=pow(towardSun,5)*.29+pow(towardSun,32)*.28+pow(towardSun,290)*.76;
  let disk=smoothstep(.999928,.999957,towardSun);
  let air=vec3f(1,.82,.53)*bloom;
  return linear(sky)+air+vec3f(8,6,3.8)*disk;
}

@fragment fn skyColor(@builtin(position) p: vec4f) -> @location(0) vec4f {
  if (view.vertical.w>.5) { return vec4f(.037,.039,.043,1); }
  let screen=vec2f(p.x/view.across.w*2-1,1-p.y/view.sun.w*2);
  let ray=normalize(-view.back.xyz+view.right.xyz*screen.x/view.right.w+
    view.up.xyz*screen.y/view.up.w);
  return vec4f(skyRadiance(ray),1);
}

fn project(point: vec3f, normal: vec3f, paint: vec4f) -> Surface {
  let p=point-view.eye.xyz;
  let distance=-dot(p,view.back.xyz);
  var z=select(distance*1.000501-.1000501,(distance-.1)/199.9,view.back.w>.5);
  if(view.race.x>.5){
    z=select(${raceNear}*(${raceFar}-distance)/(${raceFar}-${raceNear}),
      (${raceFar}-distance)/(${raceFar}-${raceNear}),view.back.w>.5);
  }
  return Surface(vec4f(dot(p,view.right.xyz)*view.right.w,
    dot(p,view.up.xyz)*view.up.w,z,
    select(distance,1,view.back.w>.5)),
    point,normal,paint,distance,0);
}

@vertex fn surface(vertex: Vertex) -> Surface {
  if(view.race.x>.5 && vertex.axle.w!=0) {
    if(vertex.axle.w>=17) {
      let moved=moveEnvironment(vertex);
      return project(moved.point,moved.normal,vertex.paint);
    }
    let moved=moveCar(vertex);
    var result=project(moved.point,moved.normal,vertex.paint);
    let index=abs(vertex.axle.w);
    let original=view.cars[u32(index)-1u].original;
    result.carCode=select(-index,index,turnY(vertex.point-original.xyz,-original.w).x>=0);
    return result;
  }
  if (vertex.axle.w==0 || view.vertical.w>.5) {
    return project(vertex.point,vertex.normal,vertex.paint);
  }
  let yaw=vertex.axle.w-8;
  let axis=vec3f(cos(yaw),0,-sin(yaw));
  let phase=-view.fillLight.w*3.4-.25*sin(view.fillLight.w*2.1);
  let delta=vertex.point-vertex.axle.xyz;
  let point=vertex.axle.xyz+rotateAxle(delta,axis,phase);
  return project(point,rotateAxle(vertex.normal,axis,phase),vertex.paint);
}

fn variation(location: vec2f) -> f32 {
  return fract(sin(dot(location,vec2f(12.9898,78.233)))*43758.5453);
}

fn moveEnvironment(vertex: Vertex) -> Vertex {
  let point=vertex.point;
  let motion=vertex.axle;
  var moved=vertex;
  let t=view.fillLight.w;
  if(motion.w==17){
    let offset=turnY(point-vec3f(motion.x,0,motion.y),-motion.z);
    let arm=max(0,offset.x);
    let seed=variation(motion.xy);
    let flutter=sin(t*mix(5.4,7.5,seed)-arm*10+seed*6.28)+.26*sin(t*11-arm*17+seed*3);
    moved.point=point+turnY(vec3f(0,flutter*arm*.14,flutter*arm*.25),motion.z);
    return moved;
  }
  if(motion.w==18){
    let arm=smoothstep(.43,2.15,length((point-motion.xyz).xz));
    let seed=variation(motion.xz);
    let wind=.040+.034*sin(t*.73+motion.z*.13);
    let gust=sin(t*mix(1.14,2.37,seed)+seed*6.28)*mix(.046,.080,seed);
    let flutter=sin(t*mix(2.5,3.7,seed)+seed*11.0)*.022;
    let bend=wind+gust+flutter;
    moved.point=point+vec3f(bend,-abs(bend)*.34,wind*.63+gust*.37)*arm;
    return moved;
  }
  if(motion.w==21){
    let wave=sin(t*1.31+point.z*.198+motion.z);
    moved.point=point+vec3f(.29*wave,0,0);
    return moved;
  }
  if(motion.w==22){
    let drift=sin(t*mix(.039,.077,fract(abs(motion.z)))+motion.z);
    moved.point=point+vec3f(motion.x*drift,0,motion.y*drift);
    return moved;
  }
  if(motion.w==26){
    let seed=variation(motion.xz);
    let phase=t*(1.5+seed*2.3)+seed*18;
    moved.point=point+vec3f(sin(phase)*.33,sin(phase*1.8)*.18,cos(phase*.82)*.29);
    return moved;
  }
  let fast=motion.w==20;
  let cruise=motion.w==19;
  let seed=variation(motion.xy);
  let range=select(select(vec2f(2.2,2.6),vec2f(2.6,8.7),fast),vec2f(14,34),cruise)*mix(.73,1.19,seed);
  let start=(seed-.5)*select(select(1.68,1.42,fast),.92,cruise);
  let rate=select(select(.21,.65,fast),.016,cruise)*mix(.61,1.42,seed);
  let phase=t*rate+start;
  let wave=vec2f(sin(phase),cos(phase));
  let drift=turnY(vec3f(range.x*(cos(start)-wave.y),0,range.y*(sin(start)-wave.x)),motion.z);
  let heading=normalize(vec2f(range.y*wave.y,-range.x*wave.x));
  let center=vec3f(motion.x,0,motion.y);
  let bob=select(0.0,sin(t*mix(1.8,3.4,seed)+seed*6.28)*.037,fast&&vertex.paint.w!=23);
  moved.point=center+turnBy(point-center,heading)+drift+vec3f(0,bob,0);
  moved.normal=turnBy(vertex.normal,heading);
  return moved;
}

fn rotateAxle(p: vec3f, axis: vec3f, angle: f32) -> vec3f {
  let c=cos(angle);
  return p*c+cross(axis,p)*sin(angle)+axis*dot(p,axis)*(1-c);
}

fn turnY(p: vec3f, angle: f32) -> vec3f {
  return turnBy(p,vec2f(cos(angle),sin(angle)));
}

fn turnBy(p: vec3f, basis: vec2f) -> vec3f {
  return vec3f(p.x*basis.x+p.z*basis.y,p.y,p.z*basis.x-p.x*basis.y);
}

fn moveCar(vertex: Vertex) -> Vertex {
  let car=view.cars[u32(abs(vertex.axle.w))-1u];
  let original=car.original.xyz;
  let heading=car.original.w;
  let turn=car.current.w-heading;
  var point=vertex.point;
  var normal=vertex.normal;
  if(vertex.axle.w<0) {
    let axle=vec3f(cos(heading),0,-sin(heading));
    let forward=turnY(vertex.axle.xyz-original,-heading).z<0;
    let steer=select(0,car.drive.y,forward);
    point=vertex.axle.xyz+turnY(rotateAxle(point-vertex.axle.xyz,axle,car.drive.x),steer);
    normal=turnY(rotateAxle(normal,axle,car.drive.x),steer);
  }else{
    let center=vec3f(0,.34,0);
    let angle=car.suspension.xy;
    let local=turnY(point-original,-heading)-center;
    let n=turnY(normal,-heading);
    let rollAxis=vec3f(0,0,1);
    let pitchAxis=vec3f(1,0,0);
    point=original+turnY(center+rotateAxle(rotateAxle(local,rollAxis,angle.x),pitchAxis,angle.y),heading);
    normal=turnY(rotateAxle(rotateAxle(n,rollAxis,angle.x),pitchAxis,angle.y),heading);
  }
  return Vertex(car.current.xyz+turnY(point-original,turn),turnY(normal,turn),vertex.paint,vertex.axle);
}

@vertex fn exhaust(@builtin(vertex_index) index: u32, @location(0) puff: vec4f,
                  @location(1) appearance: vec4f) -> Surface {
  let corners=array(vec3f(-1,-1,-1),vec3f(1,-1,-1),vec3f(1,1,-1),vec3f(-1,1,-1),
    vec3f(-1,-1,1),vec3f(1,-1,1),vec3f(1,1,1),vec3f(-1,1,1));
  let indices=array(0u,3u,2u,0u,2u,1u,4u,5u,6u,4u,6u,7u,0u,1u,5u,0u,5u,4u,
    3u,7u,6u,3u,6u,2u,0u,4u,7u,0u,7u,3u,1u,2u,6u,1u,6u,5u);
  let normals=array(vec3f(0,0,-1),vec3f(0,0,1),vec3f(0,-1,0),
    vec3f(0,1,0),vec3f(-1,0,0),vec3f(1,0,0));
  var aspect=vec3f(1,.81,1.16);
  if(appearance.y==1){ aspect=vec3f(1,.66,1.8); }
  if(appearance.y==3){ aspect=vec3f(.39,.40,1.8+appearance.z*1.8); }
  if(appearance.y==4){ aspect=vec3f(.54,.058,appearance.z); }
  if(appearance.y==6){ aspect=vec3f(.84,.58,1.34+appearance.z*.32); }
  let local=turnY(corners[indices[index]]*aspect,appearance.w);
  return project(puff.xyz+local*puff.w,normals[index/6],vec4f(appearance.xyz,22));
}

fn patchTone(point: vec2f, footprint: vec2f) -> f32 {
  let cell=floor(point);
  let fade=1-smoothstep(.25,.95,max(footprint.x,footprint.y));
  return (fract(52.9829189*fract(dot(cell,vec2f(.06711056,.00583715))))-.5)*fade;
}

fn curveCap(value: f32, maximum: f32) -> f32 {
  if(view.race.x<.5) { return clamp(value,0,maximum); }
  let radius=.27;
  let t=(value-maximum+radius)/(2*radius);
  if(t<=0) { return max(0,value); }
  if(t>=1) { return maximum; }
  return maximum-radius+radius*t*(2-t);
}

@fragment fn color(input: Surface) -> @location(0) vec4f {
  let n=normalize(input.normal);
  let style=input.paint.w;
  let surfaceFootprint=fwidth(input.point);
  if (style==22) {
    let sun=max(0,dot(n,view.sun.xyz));
    if(input.paint.y==1){
      return vec4f(mix(vec3f(.31,.94,2.4),vec3f(2.9,3.5,4.0),input.paint.z),input.paint.x);
    }
    if(input.paint.y==2){ return vec4f(linear(mix(vec3f(.62,.46,.29),vec3f(.91,.76,.54),sun)),input.paint.x); }
    if(input.paint.y==3){ return vec4f(vec3f(2.5,.97,.21),input.paint.x); }
    if(input.paint.y==4){ return vec4f(linear(vec3f(.32,.26,.23)),input.paint.x); }
    if(input.paint.y==5){ return vec4f(linear(mix(vec3f(.61,.64,.67),vec3f(.92,.91,.84),sun)),input.paint.x); }
    if(input.paint.y==6){
      let steam=mix(vec3f(.44,.55,.67),vec3f(.73,.81,.89),sun);
      return vec4f(linear(steam)*select(1.0,.28,view.night.x>.5)+vec3f(.012,.031,.074),input.paint.x);
    }
    return vec4f(linear(mix(vec3f(.57,.61,.65),vec3f(.83,.80,.74),sun)),input.paint.x);
  }
  let ground=input.point.xz;
  let footprint=surfaceFootprint.xz;
  let light=max(0,dot(n,view.sun.xyz));
  let fill=max(0,dot(n,view.fillLight.xyz));
  var visibility=1.0;
  if (style!=6 && style!=20) {
    visibility=sunVisibility(input.point,n,light);
  }
  var bend=6*(1-cos(curveCap((-ground.y-21)/24,2.6)))-
    24*(1-cos(curveCap((-ground.y-77)/42,1.56)))-
    8*(1-cos(curveCap((ground.y-16)/29,1.62)))-31*(1-cos(curveCap((ground.y-52)/47,1.55)));
  if(view.race.x>.5) {
    let past=ground.y>0;
    let t=clamp((abs(ground.y)-select(469.0,228.0,past))/89,0,1);
    bend+=select(-35.0,-21.0,past)*t*t*(3-2*t);
  }
  let lateral=ground.x-bend;
  var pigment=input.paint.rgb;
  if (style==1) {
    let aggregate=patchTone(ground*vec2f(5.5,6.8),footprint*vec2f(5.5,6.8));
    let roadBed=patchTone(vec2f(lateral,-ground.y)*vec2f(1.36,.54),footprint*vec2f(1.36,.54));
    let repairs=patchTone(vec2f(lateral+.42,-ground.y+.97)*vec2f(2.12,.92),footprint*vec2f(2.12,.92));
    let roadside=select(smoothstep(4.15,5.48,abs(lateral)),.27,view.race.x>.5);
    pigment=mix(vec3f(.997,.862,.632),vec3f(.976,.818,.576),roadside*.69);
    pigment=pigment+roadBed*vec3f(.085,.094,.097)+repairs*.028+aggregate*.017;
  }
  let facing=normalize(view.eye.xyz-input.point);
  let slope=max(0,n.y);
  let sheen=1-clamp(dot(n,facing),0,1);
  let highlight=max(0,dot(n,normalize(view.sun.xyz+facing)));
  let skyBounce=vec3f(.20,.28,.43)*(.36+.64*slope);
  let groundBounce=vec3f(.25,.164,.099)*(1-slope*.79);
  let indirect=vec3f(.083,.087,.095)+skyBounce+groundBounce+
    vec3f(.14,.16,.21)*fill;
  let sunlight=vec3f(1.09,.95,.74)*light*visibility;
  let exposure=pow(indirect+sunlight,vec3f(.455));
  var rgb=pigment*exposure;
  var radiance=vec3f(0);
  var alpha=1.0;
  var drive=vec4f(0);
  let carId=u32(abs(input.carCode));
  if(carId>0) { drive=view.cars[carId-1u].drive; }
  let lampsOn=carId!=1u || view.race.w>.5;
  if(view.race.x>.5 && view.night.x>.5 && input.distance<106 &&
    style!=2 && style!=6 && style!=25 && style!=26){
    for(var i=0u;i<${carSlots}u;i++){
      let running=select(0.0,1.0,i!=0u || view.race.w>.5);
      let car=view.cars[i].current;
      let delta=input.point-car.xyz;
      if(dot(delta.xz,delta.xz)>1900.0){ continue; }
      let local=turnY(delta,-car.w);
      let behind=local.z-1.67;
      if(behind>0 && behind<7.4 && slope>.02){
        let brake=max(0,view.cars[i].drive.z);
        let tint=(1-smoothstep(.1,7.4,behind))*
          (1-smoothstep(.35,1.85,abs(abs(local.x)-.68)))*slope;
        radiance+=vec3f(.20,.017,.008)*tint*(running*.63+brake*1.52);
      }
      if(running==0.0){ continue; }
      let ahead=-local.z-1.92;
      if(ahead<=0 || ahead>=40.0){ continue; }
      let halfWidth=.54+ahead*.225;
      let twin=1-smoothstep(.29,1.0,abs(abs(local.x)-.68)/halfWidth);
      let beamHeight=.61-ahead*.018;
      let height=1-smoothstep(.25,1.16,abs(local.y-beamHeight)/(.56+ahead*.036));
      let falloff=smoothstep(.12,2.8,ahead)*(1-smoothstep(10.0,40.0,ahead));
      let toCar=normalize(vec3f(-delta.x,.65-delta.y,-delta.z));
      let face=max(slope*.66,max(0,dot(n,toCar)));
      radiance+=linear(pigment)*vec3f(1.33,1.24,1.08)*twin*height*falloff*face;
    }
  }else if(view.race.x>.5 && (style==1 || style==21) && input.distance<47){
    let shadowStrength=1-visibility*.78;
    for(var i=0u;i<4u;i++){
      if(i==0u && view.race.w<.5){ continue; }
      let car=view.cars[i].current;
      let local=turnY(input.point-car.xyz,-car.w);
      let ahead=-local.z-2.04;
      let beam=1-smoothstep(.14,.67,abs(abs(local.x)-.70)/max(.55,ahead*.42));
      let power=smoothstep(.10,1.0,ahead)*(1-smoothstep(2.2,13.0,ahead))*beam;
      radiance+=vec3f(.24,.20,.14)*power*shadowStrength;
    }
  }
  if (style==2) {
    let chop=patchTone(ground*vec2f(1.25,3.2),footprint*vec2f(1.25,3.2));
    let bands=patchTone(ground*vec2f(.48,1.8),footprint*vec2f(.48,1.8));
    let ripple=.74+.26*sin(ground.x*1.3+ground.y*.57-view.fillLight.w*2.8);
    let glint=smoothstep(.22,.44,max(chop,bands*.83)*ripple);
    let depth=smoothstep(12.2,39.0,lateral+bands*2.4);
    let reflection=pow(sheen,4);
    rgb=mix(vec3f(.14,.86,.85),vec3f(.025,.585,.94),depth);
    rgb=rgb+chop*vec3f(.10,.23,.21)+bands*vec3f(.078,.19,.17);
    rgb=mix(rgb,vec3f(.18,.71,.98),reflection*.37);
    alpha=mix(.37,.996,max(depth,smoothstep(.18,1,reflection)));
    let facet=normalize(vec3f(chop*.66+.093*sin(ground.y*1.8-view.fillLight.w*2),1,
      bands*.74+.08*sin(ground.x*.83+view.fillLight.w*1.8)));
    let reflected=reflect(-facing,facet);
    let sunPath=pow(max(0,dot(reflected,view.sun.xyz)),9)*.19+
      pow(max(0,dot(reflected,view.sun.xyz)),58)*.72;
    rgb*=.76+.24*visibility;
    radiance=(vec3f(.15,.31,.34)*glint*.54+vec3f(1,.92,.70)*sunPath*select(1,1.28,view.race.x>.5))*visibility;
    alpha=max(alpha,glint*.64);
  } else if (style==20) {
    let tile=patchTone(ground*vec2f(1.3,1.8),footprint*vec2f(1.3,1.8));
    let warp=sin(ground.x*2.1+sin(ground.y*1.8))*sin(ground.y*3.3-ground.x*.79);
    let caustic=smoothstep(.44,.96,abs(warp))*(1-smoothstep(.18,.62,max(footprint.x,footprint.y)));
    let depth=clamp((-input.point.y-1.45)*.35,0,1);
    rgb=pigment*(.61+.28*slope+tile*.42)+vec3f(.16,.31,.24)*caustic*(1-depth);
  } else if (style==21) {
    let paintGrain=patchTone(ground*vec2f(11,9),footprint*vec2f(11,9));
    rgb=pigment*(exposure+paintGrain*.024);
  } else if (style==19) {
    let grains=patchTone(ground*vec2f(8,13),footprint*vec2f(8,13));
    let swash=patchTone(ground*vec2f(1.9,3.8),footprint*vec2f(1.9,3.8));
    rgb=pigment*(exposure+grains*.045+swash*.043);
  } else if (style==12) {
    let strata=patchTone(input.point.xy*vec2f(2.7,8.2),surfaceFootprint.xy*vec2f(2.7,8.2));
    let grain=patchTone(input.point.zy*vec2f(5.8,6.2),surfaceFootprint.zy*vec2f(5.8,6.2));
    rgb=rgb+(strata*.043+grain*.028)*pigment;
    rgb=rgb+vec3f(.055,.064,.073)*fill+vec3f(.062,.037,.012)*light*visibility;
  } else if (style==13) {
    let leafGlow=.145*light*visibility+.078*fill;
    rgb=rgb+pigment*leafGlow+vec3f(.014,.027,.022)*(1-slope);
  } else if (style==14) {
    let barkGrain=patchTone(vec2f(ground.x+ground.y,input.point.y)*vec2f(11,7),footprint*5.0);
    rgb=rgb+pigment*barkGrain*.075+vec3f(.053,.026,.009)*light*visibility;
  } else if (style==15) {
    rgb=mix(rgb,pigment,.52)+vec3f(.065,.045,.018)*pow(highlight,12);
  } else if (style==3) {
    let reflection=pow(sheen,3);
    rgb=pigment*.77+vec3f(.48,.64,.80)*(.032+slope*.09+reflection*.31);
    alpha=.37+.46*reflection+.07*slope;
    radiance=vec3f(.30,.45,.58)*pow(highlight,32)*.15;
  } else if (style==4) {
    let panelLight=smoothstep(.34,1.51,input.point.y);
    let contour=pow(sheen,4);
    let localFill=select(0,.15*max(0,dot(n,normalize(view.up.xyz*.66+view.back.xyz*.65-view.right.xyz*.4))),view.vertical.w>.5);
    rgb=rgb+pigment*(.02+panelLight*.072+slope*.05+localFill);
    rgb=mix(rgb,vec3f(.52,.64,.83),contour*(.038+slope*.15));
    radiance=vec3f(.33,.26,.22)*pow(highlight,28)*visibility+
      vec3f(.11,.075,.061)*pow(highlight,8)*slope;
  } else if (style==5) {
    rgb=rgb+vec3f(.15,.19,.25)*slope*.30;
    radiance=vec3f(.28,.32,.39)*pow(highlight,18)*visibility;
  } else if (style==6) {
    let under=pigment*vec3f(.63,.77,.92);
    let side=pigment*vec3f(.76,.86,.99);
    let face=select(side,under,n.y<-.1);
    let sun=smoothstep(.01,.72,light);
    rgb=mix(face+vec3f(.072,.063,.042)*fill,pigment*vec3f(1.12,1.10,1.07),sun);
    if(view.race.x>.5){
      let skyBounce=smoothstep(-1.0,.46,n.y);
      let quiet=mix(vec3f(.80,.875,.97),vec3f(.875,.925,.99),skyBounce);
      let lit=vec3f(1.05,1.03,.996);
      let rim=pow(max(0,dot(-facing,view.sun.xyz)),8.0)*sun;
      rgb=pigment*mix(quiet,lit,sun*.78)+vec3f(.05,.044,.033)*rim;
    }
  } else if (style==7) {
    rgb=pigment*exposure;
  } else if (style==23 || style==24) {
    let t=view.fillLight.w;
    let pattern=sin(ground.y*5.3+ground.x*2.7-t*4.9);
    let surge=sin(t*1.31+ground.y*.198);
    alpha=select(.22+.68*smoothstep(-.62,.64,pattern),.2+.76*smoothstep(-.82,.54,surge),style==24)*max(0,n.y);
    rgb=mix(pigment,vec3f(.98,1,.98),.61);
  } else if (style==11) {
    let reflected=reflect(-facing,n);
    let skyWeight=smoothstep(-.08,.48,reflected.y);
    let horizon=1-smoothstep(0,.21,abs(reflected.y));
    let reflection=mix(vec3f(.38,.46,.53),vec3f(.62,.79,.94),skyWeight);
    rgb=reflection*pigment+vec3f(.22,.23,.24)*horizon;
    radiance=vec3f(.24,.28,.32)*pow(highlight,48);
  } else if (style==16) {
    let fresnel=pow(sheen,3);
    rgb=pigment*(.36+fresnel*.27);
    radiance=vec3f(.11,.14,.19)*pow(highlight,40);
    alpha=.12+.36*fresnel;
  } else if (style==17) {
    rgb=pigment*1.08;
    radiance=linear(pigment)*1.62+vec3f(.36,.081,.045);
    if(carId>0){
      let brake=max(0,drive.z);
      radiance=linear(pigment)*(.58+brake*2.25)+vec3f(.29,.041,.018)*brake;
      rgb=pigment*(.66+.47*brake);
      if(view.night.x>.5){
        let running=select(0.0,1.0,lampsOn);
        radiance=vec3f(1.48,.075,.033)*running+vec3f(2.95,.19,.063)*brake;
      }
    }
  } else if (style==18) {
    rgb=pigment;
    radiance=linear(pigment)*.58;
    if(carId>0){
      let on=select(0.0,abs(drive.w),input.carCode*drive.w>0);
      rgb=pigment*(.61+on*.44);
      radiance=linear(pigment)*(.07+on*2.3);
    }
  } else if (style==10) {
    rgb=pigment;
    radiance=linear(pigment)*1.95;
    if(carId>0 && !lampsOn){ rgb=pigment*.71; radiance=vec3f(0); }
  } else if (style==9) {
    let surfaceGrain=patchTone(ground*vec2f(44,31),footprint*vec2f(44,31));
    rgb=rgb*(1+surfaceGrain*.27);
  } else if (style==8) {
    rgb=mix(rgb,pigment,.43)+vec3f(.16,.15,.13)*pow(highlight,18);
    if(carId>0 && drive.z<0){ radiance+=linear(pigment)*1.65; }
  }
  if(view.race.x>.5){
    let distance=length(input.point-view.eye.xyz);
    if(view.night.x>.5){
      if(style==26){return vec4f(vec3f(.58,.36,.14),1);}
      if(style==27 || style==28){
        let glow=select(vec3f(1.0,.63,.30)*.92,vec3f(1.0,.79,.49)*.84,style==28);
        let fade=smoothstep(145.0,700.0,distance)*.72;
        return vec4f(mix(glow,vec3f(.035,.055,.09),fade),alpha);
      }
      if(style==25){
        let clock=view.fillLight.w+variation(floor(input.point.xz*.3))*22;
        let blink=1-.18*pow(max(0,sin(clock*.29)),82.0)*step(.73,variation(floor(input.point.xz*.1)));
        return vec4f(linear(pigment)*blink*1.7,alpha);
      }
      if(style==6){
        let cloudNight=linear(mix(vec3f(.20,.26,.40),vec3f(.38,.46,.60),max(0,n.y)))*
          (.70+max(0,dot(n,normalize(vec3f(.29,.215,-.955))))*.30);
        return vec4f(mix(cloudNight,skyRadiance(-facing),smoothstep(28,375,distance)*.73),alpha);
      }
      var pools=0.0;
      if(distance<105 && n.y>.01) {
        for(var i=0u;i<${lampSlots}u;i++){
          let lamp=view.street[i];
          let delta=input.point-lamp.xyz;
          let radius=1-smoothstep(1.25,8.4,length(delta.xz));
          let height=1-smoothstep(.75,4.8,abs(input.point.y));
          pools+=lamp.w*radius*radius*height;
        }
      }
      let ambient=linear(rgb)*vec3f(.15,.21,.34)+vec3f(.006,.010,.024);
      let street=linear(pigment)*vec3f(1.03,.68,.34)*min(pools,1.45)*max(.14,n.y);
      let nightFog=.86*smoothstep(70,565,distance);
      return vec4f(mix(ambient+street+radiance*.68,vec3f(.019,.035,.075),nightFog),alpha);
    }
    if(style==26){discard;}
    if(style==6){
      let air=.045+smoothstep(65.0,420.0,distance)*.54+
        smoothstep(.38,.92,sheen)*.10;
      return vec4f(mix(linear(rgb),skyRadiance(-facing),air),alpha);
    }
    let haze=.83*smoothstep(56.0,575.0,distance);
    let aerial=linear(vec3f(.56,.77,.89));
    var distant=mix(linear(rgb)+radiance,aerial,haze);
    if(distance>550.0){
      distant=mix(distant,skyRadiance(-facing),smoothstep(550.0,1090.0,distance));
    }
    return vec4f(distant,alpha);
  }
  let haze=smoothstep(34,145,input.distance);
  return vec4f(mix(linear(rgb)+radiance,linear(vec3f(.55,.77,.90)),haze*.73),alpha);
}
`;
var resolveShader = (race) => `
@group(0) @binding(0) var sceneColor: texture_2d<f32>;
@group(0) @binding(1) var geometryDepth: texture_depth_2d;
@group(0) @binding(2) var<uniform> effect: vec4f;

@vertex fn fullscreen(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let corners=array(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
  return vec4f(corners[index],0,1);
}

fn eyeDepth(pixel: vec2i) -> f32 {
  let limit=vec2i(textureDimensions(geometryDepth))-1;
  let d=textureLoad(geometryDepth,clamp(pixel,vec2i(0),limit),0);
  return ${race ? `(${raceNear}*${raceFar})/(${raceNear}+d*(${raceFar}-${raceNear}))` : ".1000501/(1.000501-d)"};
}

fn contactSide(pixel: vec2i, delta: vec2i, center: f32) -> f32 {
  let a=clamp(eyeDepth(pixel+delta)-center,-.65,.65);
  let b=clamp(eyeDepth(pixel-delta)-center,-.65,.65);
  let local=1-smoothstep(.24,.65,max(-a,-b));
  return smoothstep(.055,.22,-a-b)*local;
}

@fragment fn toneMap(@builtin(position) point: vec4f) -> @location(0) vec4f {
  let pixel=vec2i(point.xy);
  let center=eyeDepth(pixel);
  var contact=0.0;
  if (center<47) {
    let scale=i32(clamp(round(47/center),1,6));
    let occlusion=contactSide(pixel,vec2i(scale,scale),center)+
      contactSide(pixel,vec2i(-scale,scale),center);
    contact=occlusion*(1-smoothstep(25,47,center));
  }
  let size=vec2i(textureDimensions(sceneColor))-1;
  let frame=point.xy/vec2f(size+1);
  let edge=smoothstep(.28,.50,abs(frame.x-.50));
  let field=vec2f((frame.x-.50)*1.78,frame.y-.43);
  var base=textureLoad(sceneColor,pixel,0).rgb;
  if(effect.w>.5 && effect.x>.05 && edge>.01){
    let step=vec2i(round(field*edge*(effect.x*4+effect.y*2)));
    let inner=clamp(pixel-step,vec2i(0),size);
    let outer=clamp(pixel+step,vec2i(0),size);
    let nearWeight=1-smoothstep(.08,.26,abs(center-eyeDepth(inner))/max(1,center));
    let farWeight=1-smoothstep(.08,.26,abs(center-eyeDepth(outer))/max(1,center));
    let amount=edge*(effect.x*.17+effect.y*.10);
    base+=amount*((textureLoad(sceneColor,inner,0).rgb-base)*nearWeight+
      (textureLoad(sceneColor,outer,0).rgb-base)*farWeight);
  }
  let rgb0=base*(1-.20*contact);
  let offsets=array(vec2i(3,0),vec2i(-3,0),vec2i(0,3),vec2i(0,-3),
                    vec2i(5,5),vec2i(-5,5),vec2i(5,-5),vec2i(-5,-5));
  var halo=vec3f(0);
  for(var tap=0u;tap<8u;tap++){
    let sample=textureLoad(sceneColor,clamp(pixel+offsets[tap],vec2i(0),size),0).rgb;
    halo=halo+max(sample-vec3f(1.58),vec3f(0));
  }
  var rgb=rgb0+halo*.021;
  if(effect.x>.31 || effect.y>.02){
    let angle=atan2(field.y,field.x);
    let arc=(angle+3.14159)*13.0;
    let lane=floor(arc);
    let phase=fract(sin(lane*17.73)*1981.75);
    let cursor=fract(effect.z*(1.2+phase)+phase*7);
    let radius=length(field);
    let head=.29+cursor*.83;
    let dash=smoothstep(head-.154,head-.087,radius)*(1-smoothstep(head-.033,head,radius));
    let stripe=1-smoothstep(.023,.058,abs(fract(arc)-.5));
    let fade=smoothstep(0,.17,cursor)*(1-smoothstep(.73,1,cursor));
    let strength=smoothstep(.45,1,effect.x)*.082+effect.y*.27;
    rgb+=vec3f(.59,.85,1)*strength*edge*dash*stripe*fade*step(.36,phase)*smoothstep(.38,.58,frame.y);
  }
  let peak=max(rgb.r,max(rgb.g,rgb.b));
  let shoulder=max(peak-.83,0);
  let mapped=.83+.17*(1-exp(-shoulder/.17));
  let display=rgb*min(1,mapped/max(peak,.00001));
  let srgb=select(display*12.92,1.055*pow(display,vec3f(1.0/2.4))-.055,display>vec3f(.0031308));
  return vec4f(srgb,1);
}
`;
var length = (v) => Math.hypot(...v);
var unit = (v) => v.map((x) => x / length(v));
var cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
var puffsPerPipe = 6;
function fillExhaust(pipes, time, eye, instances, raceCars, cars, effects) {
  const puffs = [];
  const cycle = 1.28;
  for (let i = 0; i < pipes.length; i++) {
    let { origin: [x, y, z], direction: [dx, dz] } = pipes[i];
    const car = cars?.[Math.floor(i / 4)];
    if (car) {
      const original = raceCars[Math.floor(i / 4)];
      const a = car.yaw - original.yaw, c = Math.cos(a), s = Math.sin(a);
      const ox = x - original.origin[0], oz = z - original.origin[2];
      x = car.x + ox * c + oz * s;
      z = car.z + oz * c - ox * s;
      dx = Math.sin(car.yaw);
      dz = Math.cos(car.yaw);
    }
    for (let j = 0; j < puffsPerPipe; j++) {
      const phase = time + j * cycle / puffsPerPipe - i * 0.061 - Math.floor(i / 4) * 0.23;
      const age = (phase % cycle + cycle) % cycle / cycle;
      const lobe = Math.sin((i + 1) * 2.91 + (j + 1) * 6.39);
      const pedal = car?.load ?? 0;
      const travel = age * (0.62 + 0.2 * age + pedal * 0.53 + (car?.speed ?? 0) * 0.039);
      const sway = age * (0.09 * lobe + 0.12 * age);
      const px = x + dx * travel + dz * sway, pz = z + dz * travel - dx * sway;
      const py = y + 0.085 * age + 0.36 * age * age;
      const size = 0.024 + age * (0.083 + 0.028 * lobe);
      const strength = car?.boosting ? 0.34 : (car?.speed > 13 ? 0.49 : 0.74) + pedal * 0.21;
      const alpha = Math.min(1, age * 23) * (1 - age) ** 1.36 * (0.31 + 0.11 * lobe) * strength;
      const depth = (px - eye[0]) ** 2 + (py - eye[1]) ** 2 + (pz - eye[2]) ** 2;
      puffs.push({ depth, values: [px, py, pz, size, alpha, 0, 0, 0] });
    }
    if (car?.boosting) {
      const jitter = Math.sin(time * 96 + i * 2.31);
      for (let segment = 0; segment < 4; segment++) {
        const travel = 0.09 + segment * (0.141 + 0.022 * jitter);
        const px = x + dx * travel, pz = z + dz * travel;
        const py = y + segment * (5e-3 + jitter * 7e-3);
        const depth = (px - eye[0]) ** 2 + (py - eye[1]) ** 2 + (pz - eye[2]) ** 2;
        puffs.push({ depth, values: [px, py, pz, (0.082 + jitter * 9e-3) * (1 - segment * 0.16), 0.96 - segment * 0.17, 1, 1 - segment * 0.29, car.yaw] });
      }
    }
  }
  for (const p of effects ?? []) {
    const age = p.age / p.life;
    const ball = p.kind === 2 || p.kind === 5;
    const depth = (p.x - eye[0]) ** 2 + (p.y - eye[1]) ** 2 + (p.z - eye[2]) ** 2;
    const jet = p.kind === 6;
    const opacity = jet ? 0.32 * Math.min(1, age * 11) * (1 - age) ** 1.55 : (p.kind === 4 ? 0.31 : ball ? 0.57 : 0.95) * (1 - age) ** (ball ? 1.45 : 0.85);
    puffs.push({ depth, values: [
      p.x,
      p.y,
      p.z,
      p.size * (jet ? 1 + age * 2.6 : ball ? 1 + age * 1.55 : 1),
      opacity,
      p.kind,
      p.shape,
      p.yaw
    ] });
  }
  puffs.sort((a, b) => b.depth - a.depth);
  puffs.forEach(({ values }, i) => instances.set(values, i * 8));
  return puffs.length;
}
async function createSceneRenderer(device2, bytes, { width, height, format, studio: studio2 = false, race = false }) {
  const headerSize = 24;
  const stride = 56;
  const signature = race ? 1129468467 : 1129469491;
  const chunks = /* @__PURE__ */ new Map();
  function addSection(key, bytes2) {
    const header = new DataView(bytes2);
    if (header.byteLength < headerSize || header.getUint32(0) !== signature) throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");
    const count = header.getUint32(4, true);
    const ranges = Array.from({ length: 4 }, (_, i) => header.getUint32(8 + i * 4, true));
    if (ranges.some((size) => size % 3) || ranges.reduce((sum, size) => sum + size, 0) !== count || bytes2.byteLength !== headerSize + count * stride) throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430");
    if (!count) return;
    const vertices = device2.createBuffer({ size: count * stride, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
    device2.queue.writeBuffer(vertices, 0, bytes2, headerSize);
    chunks.set(key, { vertices, ranges });
  }
  function removeSection(key) {
    chunks.get(key)?.vertices.destroy();
    chunks.delete(key);
  }
  addSection("base", bytes);
  const data = new Float32Array(nightOffset + 4 + lampSlots * 4);
  const uniform = device2.createBuffer({ size: data.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const effectUniform = device2.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const effects = race ? createRaceEffects(carSlots) : null;
  const hdrFormat = "rgba16float";
  const hdrColor = device2.createTexture({
    size: [width, height],
    format: hdrFormat,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const shadowDepth = { format: "depth24plus", depthWriteEnabled: true, depthCompare: "less" };
  const depthStencil = race ? { format: "depth32float", depthWriteEnabled: true, depthCompare: "greater" } : shadowDepth;
  const depth = device2.createTexture({
    size: [width, height],
    format: depthStencil.format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const shadowMap = device2.createTexture({
    size: [2048, 2048],
    format: shadowDepth.format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const module = device2.createShaderModule({ code: shader });
  const resolveModule = device2.createShaderModule({ code: resolveShader(race) });
  const vertex = { module, entryPoint: "surface", buffers: [{ arrayStride: stride, attributes: [
    { shaderLocation: 0, offset: 0, format: "float32x3" },
    { shaderLocation: 1, offset: 12, format: "float32x3" },
    { shaderLocation: 2, offset: 24, format: "float32x4" },
    { shaderLocation: 3, offset: 40, format: "float32x4" }
  ] }] };
  const sceneFragment = { module, entryPoint: "color", targets: [{ format: hdrFormat }] };
  const blend = {
    color: { srcFactor: "src-alpha", dstFactor: "one-minus-src-alpha" },
    alpha: { srcFactor: "one", dstFactor: "one-minus-src-alpha" }
  };
  const smokeVertex = { module, entryPoint: "exhaust", buffers: [{ arrayStride: 32, stepMode: "instance", attributes: [
    { shaderLocation: 0, offset: 0, format: "float32x4" },
    { shaderLocation: 1, offset: 16, format: "float32x4" }
  ] }] };
  const [scenePipeline, transparentPipeline, shadowPipeline, skyPipeline, resolvePipeline, smokePipeline] = await Promise.all([
    device2.createRenderPipelineAsync({ layout: "auto", vertex, depthStencil, fragment: sceneFragment }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex,
      primitive: { cullMode: "back" },
      depthStencil: { ...depthStencil, depthWriteEnabled: false },
      fragment: { ...sceneFragment, targets: [{ format: hdrFormat, blend }] }
    }),
    device2.createRenderPipelineAsync({ layout: "auto", vertex: { ...vertex, entryPoint: "shadow" }, depthStencil: shadowDepth }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex: { module, entryPoint: "sky" },
      fragment: { module, entryPoint: "skyColor", targets: [{ format: hdrFormat }] },
      depthStencil: { ...depthStencil, depthWriteEnabled: false, depthCompare: "always" }
    }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex: { module: resolveModule, entryPoint: "fullscreen" },
      fragment: { module: resolveModule, entryPoint: "toneMap", targets: [{ format }] }
    }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex: smokeVertex,
      primitive: { cullMode: "back" },
      depthStencil: { ...depthStencil, depthWriteEnabled: false },
      fragment: { ...sceneFragment, targets: [{ format: hdrFormat, blend }] }
    })
  ]);
  const binding = { binding: 0, resource: { buffer: uniform } };
  const bind = (pipeline, entries) => device2.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });
  const shadowGroup = bind(shadowPipeline, [binding]);
  const skyGroup = bind(skyPipeline, [binding]);
  const shadingBindings = [binding, { binding: 1, resource: shadowMap }, {
    binding: 2,
    resource: device2.createSampler({ compare: "less-equal", minFilter: "linear", magFilter: "linear" })
  }];
  const sceneGroup = bind(scenePipeline, shadingBindings);
  const transparentGroup = bind(transparentPipeline, shadingBindings);
  const smokeGroup = bind(smokePipeline, shadingBindings);
  const resolveGroup = bind(resolvePipeline, [
    { binding: 0, resource: hdrColor },
    { binding: 1, resource: depth },
    { binding: 2, resource: { buffer: effectUniform } }
  ]);
  let shadowsReady = false;
  let smokeBuffer, smokeData;
  function depthAttachment(view, depthClearValue = 1) {
    return { view, depthLoadOp: "clear", depthStoreOp: "store", depthClearValue };
  }
  function draw2(target, camera2, time = 0, cars, { blur = true, headlights = true, night = false } = {}) {
    if (!shadowsReady) {
      const sun = unit(camera2.keyDirection);
      const fill = unit(camera2.fillDirection);
      const across = unit(cross([0, 1, 0], sun));
      const vertical = cross(sun, across);
      data.set([...sun, height, ...across, width, ...vertical, Number(studio2), ...fill, 0], 16);
    }
    const { right, up, back, eye } = viewFrom({ camDist: camera2.dist, camTarget: camera2.target }, camera2.yaw, camera2.pitch, 1);
    const f = camera2.orthoHeight ? 2 / camera2.orthoHeight : 1 / Math.tan(camera2.fov * 0.5);
    const angle = camera2.roll ?? 0, c = Math.cos(angle), s = Math.sin(angle);
    const bankedRight = right.map((value, i) => value * c + up[i] * s);
    const bankedUp = up.map((value, i) => value * c - right[i] * s);
    data.set([...bankedRight, f * height / width, ...bankedUp, f, ...back, Number(Boolean(camera2.orthoHeight)), ...eye, -camera2.pitch * 0.9], 0);
    data[31] = time;
    if (race) {
      const player = cars[0];
      data[nightOffset] = Number(night);
      data.fill(0, nightOffset + 4);
      if (night) {
        const near = (camera2.streetLights ?? []).map((point) => ({
          point,
          distance: Math.hypot(point[0] - eye[0], point[2] - eye[2])
        })).filter((light) => light.distance < 104).sort((a, b) => a.distance - b.distance).slice(0, lampSlots);
        near.forEach(({ point }, i) => data.set([...point, 1], nightOffset + 4 + i * 4));
      }
      data.set([1, player.x - Math.sin(player.yaw) * 22, player.z - Math.cos(player.yaw) * 22, Number(headlights)], 32);
      cars.forEach((car, i) => {
        const { origin, yaw } = camera2.raceCars[i];
        const braking = car.reverse ? -1 : car.braking ?? 0;
        data.set([
          ...origin,
          yaw,
          car.x,
          origin[1],
          car.z,
          car.yaw,
          car.wheel,
          car.steer,
          braking,
          car.signal ?? 0,
          car.roll ?? 0,
          car.pitch ?? 0,
          0,
          0
        ], 36 + i * 16);
      });
      effects.update(time, camera2, cars);
      device2.queue.writeBuffer(effectUniform, 0, new Float32Array(effects.post(time, blur)));
    }
    device2.queue.writeBuffer(uniform, 0, data);
    let smoke = 0;
    if (!studio2 && camera2.exhaust?.length) {
      if (!smokeBuffer) {
        smokeData = new Float32Array((camera2.exhaust.length * (puffsPerPipe + (race ? 4 : 0)) + (effects?.capacity ?? 0)) * 8);
        smokeBuffer = device2.createBuffer({ size: smokeData.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
      }
      smoke = fillExhaust(camera2.exhaust, time, eye, smokeData, camera2.raceCars, cars, effects?.particles);
      device2.queue.writeBuffer(smokeBuffer, 0, smokeData, 0, smoke * 8);
    }
    const encoder = device2.createCommandEncoder();
    if (race || !shadowsReady) {
      const pass2 = encoder.beginRenderPass({ colorAttachments: [], depthStencilAttachment: depthAttachment(shadowMap) });
      pass2.setPipeline(shadowPipeline);
      pass2.setBindGroup(0, shadowGroup);
      for (const { vertices, ranges: [casters] } of chunks.values()) {
        if (!casters) continue;
        pass2.setVertexBuffer(0, vertices);
        pass2.draw(casters);
      }
      pass2.end();
      shadowsReady = true;
    }
    const pass = encoder.beginRenderPass({
      colorAttachments: [{ view: hdrColor, loadOp: "clear", storeOp: "store" }],
      depthStencilAttachment: depthAttachment(depth, race ? 0 : 1)
    });
    pass.setPipeline(skyPipeline);
    pass.setBindGroup(0, skyGroup);
    pass.draw(3);
    pass.setPipeline(scenePipeline);
    pass.setBindGroup(0, sceneGroup);
    for (const { vertices, ranges: [casters, opaque] } of chunks.values()) {
      if (!casters && !opaque) continue;
      pass.setVertexBuffer(0, vertices);
      pass.draw(casters + opaque);
    }
    pass.setPipeline(transparentPipeline);
    pass.setBindGroup(0, transparentGroup);
    for (const { vertices, ranges: [casters, opaque, water, glass] } of chunks.values()) {
      if (!water && !glass) continue;
      pass.setVertexBuffer(0, vertices);
      if (water) pass.draw(water, 1, casters + opaque);
      if (glass) pass.draw(glass, 1, casters + opaque + water);
    }
    if (smoke) {
      pass.setPipeline(smokePipeline);
      pass.setBindGroup(0, smokeGroup);
      pass.setVertexBuffer(0, smokeBuffer);
      pass.draw(36, smoke);
    }
    pass.end();
    const resolve = encoder.beginRenderPass({ colorAttachments: [{ view: target, loadOp: "clear", storeOp: "store" }] });
    resolve.setPipeline(resolvePipeline);
    resolve.setBindGroup(0, resolveGroup);
    resolve.draw(3);
    resolve.end();
    device2.queue.submit([encoder.finish()]);
  }
  return { draw: draw2, addSection, removeSection, resetRaceEffects: () => effects?.reset() };
}

// <stdin>
var renderer;
var canvas;
var camera;
var device;
var pending;
var studio;
var paused;
var startTime;
var lastFrame = -Infinity;
function draw(now) {
  renderer.draw(canvas.getCurrentTexture().createView(), camera, (now - startTime) / 1e3);
}
function schedule() {
  if (pending || !renderer || paused) return;
  pending = true;
  const frame = async () => {
    const renderedCamera = camera;
    try {
      const now = performance.now();
      if (!paused && (studio || now - lastFrame >= 31)) {
        draw(now);
        lastFrame = now;
        await device.queue.onSubmittedWorkDone();
      }
    } catch (error) {
      paused = true;
      self.postMessage({ error: error.message });
    } finally {
      pending = false;
      if (!studio || renderedCamera !== camera) schedule();
    }
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(frame);
  else setTimeout(frame, 16);
}
async function initialize(message) {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: "high-performance" });
  if (!adapter) throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");
  device = await adapter.requestDevice();
  device.addEventListener("uncapturederror", (event) => self.postMessage({ error: event.error.message }));
  device.lost.then(({ message: message2 }) => self.postMessage({ error: message2 || "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 GPU \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E" }));
  const response = await fetch(message.studio ? "./car.bin.gz" : "./scene.bin.gz", { signal: AbortSignal.timeout(12e3) });
  if (!response.ok) throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");
  const format = navigator.gpu.getPreferredCanvasFormat();
  canvas = message.canvas.getContext("webgpu");
  if (!canvas) throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u043E\u0442\u043E\u043A\u0435");
  canvas.configure({ device, format, alphaMode: "opaque" });
  camera = message.camera;
  studio = message.studio;
  renderer = await createSceneRenderer(device, await readGeometry(response), {
    width: message.canvas.width,
    height: message.canvas.height,
    format,
    studio: message.studio
  });
  startTime = performance.now();
  draw(startTime);
  await device.queue.onSubmittedWorkDone();
  self.postMessage({ ready: true });
  if (!studio) schedule();
}
self.onmessage = ({ data }) => {
  if (data.canvas) initialize(data).catch((error) => self.postMessage({ error: error.message }));
  else if (data.camera) {
    camera = data.camera;
    schedule();
  } else if (typeof data.paused === "boolean") {
    paused = data.paused;
    schedule();
  }
};
async function readGeometry(response) {
  if (!response.ok || !response.body) throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");
  const bytes = response.body.pipeThrough(new DecompressionStream("gzip"));
  return new Response(bytes).arrayBuffer();
}
