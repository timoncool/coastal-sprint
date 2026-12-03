var qt=86*Math.PI/180;function at(e,s,a,l){let f=e.camDist/l,c=[Math.cos(a)*Math.sin(s),Math.sin(a),Math.cos(a)*Math.cos(s)],t=Math.hypot(c[0],c[2]),m=[c[2]/t,0,-c[0]/t],g=[c[1]*m[2]-c[2]*m[1],c[2]*m[0]-c[0]*m[2],c[0]*m[1]-c[1]*m[0]],[w,x,y]=e.camTarget;return{eye:[w+f*c[0],x+f*c[1],y+f*c[2]],right:m,up:g,back:c,distance:f}}var ot=e=>Math.max(0,Math.min(1,e));function st(e,s){let a=[],l=[],f=[],c=[],t,m=0,g=0,w=0,x=new Map;function y(h,r,o,z){if(!o||r.dead){f[h]=void 0;return}let n=f[h];(!n||n.generation!==r.generation)&&(n={generation:r.generation,x:0,z:0,vx:0,vz:0,lean:0},f[h]=n);let[v,b]=o.travel,i=(r.steer??0)*Math.min(20,(r.speed??0)**2*.056),d=Math.max(-4,Math.min(4,(r.acceleration??0)*.25));n.vx+=(i-n.x*9-n.vx*3.7)*z,n.vz+=(d-n.z*12-n.vz*4.8)*z,n.x+=n.vx*z,n.z+=n.vz*z,Math.abs(n.x)>v&&(n.x=Math.sign(n.x)*v,n.vx*=-.26),Math.abs(n.z)>b&&(n.z=Math.sign(n.z)*b,n.vz*=-.26);let p=Math.max(-.32,Math.min(.32,n.vx*.19+i*.018));n.lean+=(p-n.lean)*(1-Math.exp(-z*10))}function u(h,r,o,z,n,v,b,i,d,p=0,S=.65,T=0){a.length===420&&a.shift(),a.push({x:h,y:r,z:o,kind:z,vx:n,vy:v,vz:b,size:i,life:d,yaw:p,shape:S,spin:T,age:0})}function M(h,r,o,z,n,v){if(!s)return;let b=Math.cos(o.yaw),i=Math.sin(o.yaw),d=r.x-o.x,p=r.z-o.z,S=[d*b-p*i,(v?.43:.5)+n*.19-z.origin[1],d*i+p*b],T=[r.nx*b-r.nz*i,0,r.nx*i+r.nz*b],k=s.strike(h,S,T,n,v),D=k;if(!v&&n>.52){let j=new Map;for(let Y of k){let ae=Y.door?.17:.095,I=Y.pos.map(W=>Math.floor(W/ae)).join(",")+","+Y.material+","+ +!!Y.door,H=j.get(I);if(H){H.cells++;continue}j.set(I,{...Y,cells:1})}D=[...j.values()]}let C=Math.min(D.length,v?3:Math.round(9+n*35)),G=o.roll??0,B=o.pitch??0,U=Math.cos(G),R=Math.sin(G),N=Math.cos(B),Q=Math.sin(B);for(let j=0;j<C;j++){let Y=D[Math.floor((j+.5)*D.length/C)],[ae,I,H]=Y.pos,W=ae*U-(I-.34)*R,V=ae*R+(I-.34)*U,O=H*N+V*Q,te=z.origin[1]+.34+V*N-H*Q,ne=o.x+W*b+O*i,$=o.z+O*b-W*i,ie=++m,re=Math.sin(ie*7.13),oe=.5+.5*Math.sin(ie*2.91),de=.58+n*4.7+oe*1.5,J=(o.vx??0)*(.24+.18*oe)-r.nx*de+r.nz*re*(2+n*4),L=(o.vz??0)*(.24+.18*oe)-r.nz*de-r.nx*re*(2+n*4);u(ne,te,$,7,J,.6+oe*(1.8+n*3.8),L,Math.min(Y.door?.16:.074,Y.size*Math.cbrt(Y.cells??1)*(v?.5:.54+n*oe)),.9+oe*1.45,ie*.43,Y.glass?9947093:z.palette[Y.material][0],re*9.2)}}function P(h,r,o,z,n=.31){for(let v=0;v<z;v++){let b=Math.sin(++m*2.42),i=1.7+o*2.6+Math.abs(b)*1.7,d=(r.vx??0)*.28+h.nx*i-h.nz*b*1.6,p=(r.vz??0)*.28+h.nz*i+h.nx*b*1.6;u(h.x,n+b*.09,h.z,3,d,.65+Math.abs(b)*(1.28+2.3*o),p,.023+o*.015,.14+Math.abs(b)*.17,Math.atan2(d,p),.86+o*.78)}}function A(h,r,o){let z=new Map;for(let n of h?.shots??[]){if(n.kind!=="rocket"||n.travel<.75)continue;let v=n.x-n.nx*.75,b=n.z-n.nz*.75,i=x.get(n.id),d=i?Math.hypot(v-i.x,b-i.z):1;if(d<.32){z.set(n.id,i);continue}let p=i?Math.min(5,Math.ceil(d/.49)):1;for(let S=1;S<=p;S++){let T=S/p,k=Math.sin(++m*4.89),D=i?i.x+(v-i.x)*T:v,C=i?i.z+(b-i.z)*T:b;u(D+k*.067,n.y??1.06,C,15,-n.nx*.48,.32+k*.09,-n.nz*.48,.092+Math.abs(k)*.053,.48+Math.abs(k)*.23,m*.6)}z.set(n.id,{x:v,z:b})}x=z;for(let n of h?.effects??[]){let v=o[n.index];if(n.kind==="bulletHit"||n.kind==="blastHit"){let k=n.kind==="bulletHit"?.19:.66;M(n.index,n,v,r.raceCars[n.index],k,!1),P(n,v,k,n.kind==="bulletHit"?4:12,n.y??.56)}if(n.kind==="muzzle"||n.kind==="launch"){let k=n.kind==="launch",D=k?.072:.065,C=n.age??0;n.muzzle&&C<D&&v&&!v.dead&&v.generation===n.generation&&l.push({index:n.index,point:n.muzzle,generation:n.generation,rocket:k,life:D,age:C})}if(n.kind==="mineDrop"&&P(n,{},.26,5,.13),n.kind==="railHit"&&P(n,{},.24,3,n.y??.65),n.kind==="pickup")for(let k=0;k<9;k++)u(n.x,.58,n.z,7,Math.cos(k)*2,1.2+Math.sin(k),Math.sin(k)*2,.043,.32,k,11075558,3);if(!["rocketBlast","mineBlast","wreck"].includes(n.kind))continue;let b=n.kind==="wreck",i=n.kind==="mineBlast",d=i?.2:n.y??.77;u(n.x,d,n.z,12,0,.95,0,b?.97:i?.48:.79,.14,0,.98);for(let k=0;k<(b?24:18);k++){let D=k*2.399+n.id*.8,C=2.3+k%5*1.02,G=i?(k%7/6-.5)*n.halfWidth*2:0,B=i?n.x+n.nz*G:n.x,U=i?n.z-n.nx*G:n.z,R=Math.cos(D),N=Math.sin(D);u(B,d+k%3*.14,U,k%3===0?12:15,R*C,.8+k%4*(i?.69:1.22),N*C,.16+k%4*.065,.31+k%5*.19,D,.35),u(B,d+.06,U,3,R*(C+4),1.4+k%4*.93,N*(C+4),.037+k%3*.01,.28+k%5*.047,D,1.22),k%2===0&&u(B,.084,U,2,R*7,.13,N*7,.17,.44,D)}if(!b)continue;let p=r.raceCars[n.index],S=Math.sin(v.yaw),T=Math.cos(v.yaw);for(let k of s.fragments(n.index,94)){let[D,C,G]=k.pos,B=D*T+G*S,U=G*T-D*S,R=++m*2.399,N=2+3*(.5+.5*Math.sin(m*2.7));u(n.x+B,p.origin[1]+C,n.z+U,7,B*1.7+Math.cos(R)*N,2.1+3.8*Math.abs(Math.sin(R*.77)),U*1.7+Math.sin(R)*N,.047+Math.min(.047,k.size),1.15+Math.abs(Math.cos(R))*1.45,R,p.palette[k.material][0],Math.sin(R)*11)}}}function F(h,r,o,z){let n=Math.max(0,h-(t??h)),v=Math.min(.05,n);t=h;let b=1-Math.exp(-v*9);g+=(ot((o[0].speed-18)/25)-g)*b,w+=((o[0].boostForce??+!!o[0].boosting)-w)*b;for(let i=l.length-1;i>=0;i--){let d=l[i],p=o[d.index];d.age+=n,(d.age>=d.life||!p||p.dead||p.generation!==d.generation)&&l.splice(i,1)}for(let i=a.length-1;i>=0;i--){let d=a[i];if(d.age+=v,d.age>=d.life||(d.kind===3||d.kind===19)&&d.y<.02){a.splice(i,1);continue}let p=d.kind===3||d.kind===7?1:Math.exp(-v*(d.kind===6?1.85:3.4));if(d.x+=d.vx*v,d.y+=d.vy*v,d.z+=d.vz*v,d.vx*=p,d.vz*=p,d.kind===3&&(d.vy-=v*7.4),d.kind===19&&(d.vy-=v*5.8),d.kind===7&&(d.vy-=v*9.81,d.yaw+=d.spin*v,d.y<d.size)){d.y=d.size,d.vy=d.vy<-.7?-d.vy*.34:0;let S=Math.exp(-v*15);d.vx*=S,d.vz*=S,d.spin*=S}}A(z,r,o),o.forEach((i,d)=>{y(d,i,r.raceCars[d].cargoMount,v);let p=c[d]??={smoke:0,hit:0,boost:!1,jet:0,sparkDelay:0,rearContact:[],chipDelay:0};if(p.generation!==i.generation&&(p.generation!==void 0&&s?.reset(d),p.generation=i.generation,p.hit=i.generation?i.hit:0,p.rearContact=[]),i.dead){p.hit=i.hit,p.boost=!1,p.rearContact=[];return}let S=r.raceCars[d],T=Math.sin(i.yaw),k=Math.cos(i.yaw),D=S.rearAxle,C=D?Math.hypot(D[0]-S.origin[0],D[2]-S.origin[2]):1.25,G=D?.[3]??.91,B=i.lateral??i.lane??0,U=Math.sign(B),R=i.vx??0,N=i.vz??0;i.health<33&&(p.damageSmoke??0)<=h&&(u(i.x+T*.82,.72,i.z+k*.82,5,R*.09,.48,N*.09,.115,.61),p.damageSmoke=h+.13);let Q=i.speed>6?ot(((i.slip??0)-.13)*4+(i.drift??0)*.86):0,j=i.speed>8&&Math.abs(B)+G>(i.shoulderStart??5.1),Y=r.theme===2&&i.speed>11,ae=[-1,1].map(I=>[i.x+k*I*G+T*C,i.z-T*I*G+k*C]);if(Q>.31&&!j?(ae.forEach(([I,H],W)=>{let V=p.rearContact[W];if(!V)return;let O=I-V[0],te=H-V[1],ne=Math.hypot(O,te);if(ne<.032||ne>3)return;let $=.092,ie=.016+ne*.5;u(I-O*.5,.014,H-te*.5,4,0,0,0,$,1.35,Math.atan2(O,te),ie/$)}),p.rearContact=ae):p.rearContact=[],p.smoke-=v,(Q>.17||j||Y)&&p.smoke<=0){for(let[I,[H,W]]of ae.entries()){if(j&&!Y&&I*2-1!==U)continue;let V=Math.sin(++m*9.17);if(Y){let O=1.75+i.speed*.062;u(H,.1,W,19,T*O+V*.65,.59+Math.abs(V)*.86,k*O-V*.42,.028+Math.abs(V)*.036,.58,m*.72),Math.abs(V)>.37&&u(H+V*.09,.14,W,19,T*O-V*.93,.97,k*O+V*.32,.035,.42)}else u(H,.11,W,j?2:5,R*.09+T*.58+V*.72,.34+Math.abs(V)*.24,N*.09+k*.58,.079+Math.abs(V)*.062,j?.79:.64),Math.abs(V)>.38&&u(H+V*.13,.16,W+.046,j?2:5,R*.12+V*.85,.64,N*.12,.07,j?.62:.52)}p.smoke=Y?.065:j?.059:Math.max(.034,.076-Q*.031)}if(i.hit>p.hit&&i.hitContact){let I=i.hitStrength??0;P(i.hitContact,i,I,4+Math.round(I*8)),M(d,i.hitContact,i,S,I,!1),p.sparkDelay=.07,p.chipDelay=.16}if(p.sparkDelay=Math.max(0,p.sparkDelay-v),p.chipDelay=Math.max(0,p.chipDelay-v),i.scrapeContact&&(i.scrape??0)>.24&&i.speed>6&&p.sparkDelay===0){let I=i.scrapeContact;Math.hypot(I.x-i.x,I.z-i.z)<3.1&&(P(I,i,i.scrape*.62,1+Math.round(i.scrape*3)),p.sparkDelay=.05,p.chipDelay===0&&(M(d,I,i,S,i.scrape,!0),p.chipDelay=.23))}if(i.boosting&&!p.boost)for(let I of r.exhaust.slice(d*4,d*4+4)){let[H,W,V]=I.origin,O=i.yaw-S.yaw,te=H-S.origin[0],ne=V-S.origin[2];u(i.x+te*Math.cos(O)+ne*Math.sin(O)+T*.14,W,i.z+ne*Math.cos(O)-te*Math.sin(O)+k*.14,1,T*1.75,.18,k*1.75,.064,.15)}if(p.jet=Math.max(0,p.jet-v),i.boosting&&p.jet===0){for(let I of r.exhaust.slice(d*4,d*4+4).filter((H,W)=>W%2===0)){let[H,W,V]=I.origin,O=i.yaw-S.yaw,te=H-S.origin[0],ne=V-S.origin[2],$=Math.sin(++m*4.237);u(i.x+te*Math.cos(O)+ne*Math.sin(O)+T*.33,W+.013,i.z+ne*Math.cos(O)-te*Math.sin(O)+k*.33,6,R*.84+T*2.7+k*$*.48,.14+Math.abs($)*.28,N*.84+k*2.7-T*$*.48,.072+Math.abs($)*.035,.46+Math.abs($)*.18,i.yaw+$*.21,.68+Math.abs($)*.28)}p.jet=.04}p.hit=i.hit,p.boost=i.boosting})}return{update:F,particles:a,flashes:l,cargo:f,post(h,r){return[g,w,Number(r),Number(h)]},reset(){a.length=0,l.length=0,f.length=0,c=Array(e),t=void 0,x.clear(),g=0,w=0,m=0},capacity:420}}var Ye=[[1,2],[2,0],[0,1]],Le=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]],Pt=[[0,0,0],...Le],Tt=e=>e.map(s=>s.length-1);function Dt({axes:e,runs:s}){let a=Tt(e),l=new Uint8Array(a[0]*a[1]*a[2]),f=0;for(let t=0;t<s.length;t+=2){let m=f+s[t];l.fill(s[t+1],f,m),f=m}if(f!==l.length)throw new Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043E\u0431\u044A\u0451\u043C \u0432\u043E\u043A\u0441\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0443\u0437\u043E\u0432\u0430");let c=a.map(t=>Math.ceil(t/24));return{axes:e,size:a,chunks:c,cells:l}}var fe=(e,s,a,l)=>(a*e.size[2]+l)*e.size[0]+s;function ft(e,s,a){let[l,f,c]=a,[t,m,g]=e.size;return l>=0&&f>=0&&c>=0&&l<t&&f<m&&c<g?s[fe(e,l,f,c)]:0}function rt(e,s,a){let[l,,f]=e.chunks,c=[a%l,Math.floor(a/(l*f)),Math.floor(a/l)%f].map(w=>w*24),t=c.map((w,x)=>Math.min(w+24,e.size[x])),m=[],g=[1,e.size[0]*e.size[2],e.size[0]];for(let w=0;w<3;w++){let[x,y]=Ye[w],u=t[x]-c[x],M=t[y]-c[y],P=new Uint8Array(u*M);for(let A of[-1,1])for(let F=c[w];F<t[w];F++){let h=F*g[w]+c[x]*g[x]+c[y]*g[y],r=F+A<0||F+A>=e.size[w]?0:A*g[w];for(let o=0;o<M;o++)for(let z=0;z<u;z++){let n=h+z*g[x]+o*g[y];P[o*u+z]=r&&s[n+r]?0:s[n]}for(let o=0;o<M;o++)for(let z=0;z<u;z++){let n=P[o*u+z];if(!n)continue;let v=z+1,b=o+1;for(;v<u&&P[o*u+v]===n;)v++;e:for(;b<M;){for(let i=z;i<v;i++)if(P[b*u+i]!==n)break e;b++}for(let i=o;i<b;i++)P.fill(0,i*u+z,i*u+v);m.push(w,A,F+(A>0?1:0),c[x]+z,c[y]+o,c[x]+v,c[y]+b,n)}}}return m}function ee(e,s){let a=0,l=e.length-1;for(;a+1<l;){let f=a+l>>1;e[f]<=s?a=f:l=f}return a}var se=(e,s)=>(e[s]+e[s+1])*.5,Ve=([e,s,a])=>Math.abs(e)<.45&&(s<.6&&Math.abs(a)<.92||s<.32&&Math.abs(a)<1.5);function me(e,s,a,l,f,c=fe(e,a,l,f)){let{axes:t}=e;return{x:a,y:l,z:f,index:c,material:s[c],pos:[se(t[0],a),se(t[1],l),se(t[2],f)],size:Math.max(t[0][a+1]-t[0][a],t[1][l+1]-t[1][l],t[2][f+1]-t[2][f])}}function Ct(e,s){let{shape:a,cells:l}=e,[f,c,t]=a.size,m=new Set,g=s.length,w=3700;function x(y,u,M){if(y<0||u<0||M<0||y>=f||u>=c||M>=t)return;let P=fe(a,y,u,M);if(!l[P]||m.has(P))return;let A=[P],F=new Set(A),h=!1;for(let r=0;r<A.length;r++){if(--w<=0||A.length>2400){h=!0;break}let o=A[r],z=o%f,n=Math.floor(o/(f*t)),v=Math.floor(o/f)%t;if(m.has(o)||Ve([se(a.axes[0],z),se(a.axes[1],n),se(a.axes[2],v)])){h=!0;break}for(let[b,i,d]of Le){let p=z+b,S=n+i,T=v+d;if(p<0||S<0||T<0||p>=f||S>=c||T>=t)continue;let k=fe(a,p,S,T);!l[k]||F.has(k)||(A.push(k),F.add(k))}}for(let r of A){if(h){m.add(r);continue}s.push(me(a,l,r%f,Math.floor(r/(f*t)),Math.floor(r/f)%t,r)),l[r]=0}}for(let y=0;y<g&&w>0;y++){let{x:u,y:M,z:P}=s[y];for(let[A,F,h]of Le){if(w<=0)break;x(u+A,M+F,P+h)}}}function At(e,s){let{shape:a,cells:l}=e,[f,c,t]=a.size,{axes:m}=a,w=s.length+500;for(let x=0;x<s.length&&s.length<w;x++){let y=s[x];for(let[u,M,P]of Le){let A=y.x+u,F=y.y+M,h=y.z+P;if(A<0||F<0||h<0||A>=f||F>=c||h>=t)continue;let r=fe(a,A,F,h);if(!l[r])continue;let o=f*t;+(A>0&&l[r-1]>0)+ +(A+1<f&&l[r+1]>0)+ +(F>0&&l[r-o]>0)+ +(F+1<c&&l[r+o]>0)+ +(h>0&&l[r-f]>0)+ +(h+1<t&&l[r+f]>0)>1||Ve([se(m[0],A),se(m[1],F),se(m[2],h)])||(s.push(me(a,l,A,F,h,r)),l[r]=0)}}}function Bt(e,s,a,l,f){let{shape:c}=e,{axes:t,size:m}=c,g=e.cells??c.cells,w=(p,S)=>se(t[p],S),x=Math.abs(a[0])>Math.abs(a[2])?0:2,y=a[x]>=0?-1:1,[u,M]=Ye[x],P,A=1/0,F=[0,0,0];for(let p=ee(t[M],s[M]-.38);p<=ee(t[M],s[M]+.38);p++)for(let S=ee(t[u],s[u]-.38);S<=ee(t[u],s[u]+.38);S++){F[u]=S,F[M]=p;for(let T=y>0?m[x]-1:0;T>=0&&T<m[x];T-=y){if(F[x]=T,!ft(c,g,F))continue;let k=F.map((G,B)=>w(B,G)),D=Math.abs(k[x]-s[x]);if(D>.83)break;let C=(k[u]-s[u])**2+(k[M]-s[M])**2+D**2*.27;C<A&&(A=C,P=k);break}}if(!P)return[];let h=f?.035+l*.035:.052+l*.33,r=x===0?[h,.095+l*.24,.145+l*.33]:[.15+l*.37,.102+l*.25,h],o=t.map(p=>(p.at(-1)-p[0])/(p.length-1)),z=l>.52?.097:.054,n=Math.max(...o)<Math.min(...o)*1.25,v=o.map(p=>f||l<.2?1:n?Math.max(2,Math.round(z/o[0])):Math.max(1,Math.round(z/p))),b=P.map((p,S)=>Math.floor(ee(t[S],p-r[S])/v[S])*v[S]),i=P.map((p,S)=>ee(t[S],p+r[S])),d=[];for(let p=b[1];p<=i[1];p+=v[1])for(let S=b[2];S<=i[2];S+=v[2])for(let T=b[0];T<=i[0];T+=v[0]){let k=[T,p,S],D=k.map((B,U)=>Math.min(B+v[U],m[U])),C=k.map((B,U)=>(((t[U][B]+t[U][D[U]])*.5-P[U])/r[U])**2);if(!(C[0]+C[1]+C[2]>1.02+.25*Math.max(...C)))for(let B=p;B<D[1];B++)for(let U=S;U<D[2];U++)for(let R=T;R<D[0];R++){let N=fe(c,R,B,U);!g[N]||Ve([w(0,R),w(1,B),w(2,U)])||d.push(me(c,g,R,B,U,N))}}if(!d.length)return[];e.cells??=g.slice();for(let{index:p}of d)e.cells[p]=0;return!f&&l>.42&&(At(e,d),Ct(e,d)),qe(e,d),d}function qe(e,s){let{shape:{size:a,chunks:l}}=e,[f,,c]=l;for(let{x:t,y:m,z:g}of s)for(let[w,x,y]of Pt){let u=t+w,M=m+x,P=g+y;u<0||M<0||P<0||u>=a[0]||M>=a[1]||P>=a[2]||e.dirty.add(Math.floor(u/24)+f*(Math.floor(P/24)+c*Math.floor(M/24)))}}function lt(e,s,a,l){let f=0,c=0;for(let x=7;x<e.length;x+=8){let y=a[e[x]][1];y===3||y===16?c+=84:f+=84}let t=new Float32Array(f+c),m=0,g=f,w=[0,0,0];for(let x=0;x<e.length;x+=8){let y=e[x],u=e[x+1],M=e[x+2],[P,A]=Ye[y],[F,h]=a[e[x+7]],r=h===3||h===16,o=r?g:m,z=(F>>>16)/255,n=(F>>>8&255)/255,v=(F&255)/255,b=u>0?[0,1,2,0,2,3]:[0,3,2,0,2,1],i=s[P][e[x+3]],d=s[A][e[x+4]],p=s[P][e[x+5]],S=s[A][e[x+6]];w[y]=s[y][M];for(let T of b)w[P]=T===1||T===2?p:i,w[A]=T>=2?S:d,t[o]=w[0],t[o+1]=w[1],t[o+2]=w[2],t[o+3]=y===0?u:0,t[o+4]=y===1?u:0,t[o+5]=y===2?u:0,t[o+6]=z,t[o+7]=n,t[o+8]=v,t[o+9]=h,t[o+12]=1,t[o+13]=l+1,o+=14;r?g=o:m=o}return{data:t,opaque:f}}function Lt(e){let s=0,a=0;for(let t of e)s+=t.data.length,a+=t.opaque;let l=new Float32Array(s),f=0,c=a;for(let t of e)l.set(t.data.subarray(0,t.opaque),f),l.set(t.data.subarray(t.opaque),c),f+=t.opaque,c+=t.data.length-t.opaque;return{data:l,ranges:[a/14,0,0,(s-a)/14]}}function ct(e){let s=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let l=0;l<e.length;l+=7)for(let f=0;f<3;f++)s[f]=Math.min(s[f],e[l+f]),a[f]=Math.max(a[f],e[l+f]);return{low:s,high:a}}function Et(e,{low:s,high:a}){let l=a[0]-s[0]<a[2]-s[2]?0:2,f=l===0?2:0,c=Math.sign((s[l]+a[l])*.5)||1,t=c>0?a[l]+.025:s[l]-.025,m=ee(e.axes[l],t),g=ee(e.axes[l],t-c*.66),w=new Set,x=[0,0,0];for(let y of[.08,.25,.5,.75,.92])for(let u of[.1,.36,.64,.9]){x[f]=ee(e.axes[f],s[f]+y*(a[f]-s[f])),x[1]=ee(e.axes[1],s[1]+u*(a[1]-s[1]));for(let M=m;c*(M-g)>=0;M-=c)if(x[l]=M,!!ft(e,e.cells,x)){w.add(fe(e,...x));break}}return[...w]}var pt=new Set(["lamp","headlamp","lamp-lens","tail-lamp","signal","amber","side-indicator"]),ue=(e,s,a)=>Math.max(s-e,0,e-a);function Ft(e,s){let a=[];for(let l of s.trim??[]){if(!l.length)continue;let f={frame:[],glass:[],lamp:[]};for(let t=0;t<l.length;t+=21){let m=s.names[l[t+6]];f[m==="glass"?"glass":pt.has(m)?"lamp":"frame"].push(...l.slice(t,t+21))}let c=f.frame.length||f.lamp.length?Et(e,ct(l)):[];for(let[t,m]of Object.entries(f)){if(!m.length)continue;let g=ct(m),w=t==="lamp"&&m.some((P,A)=>A%7===6&&["lamp","headlamp","tail-lamp","lamp-lens"].includes(s.names[P]))&&m.some((P,A)=>A%7===5&&Math.abs(P)>.75),x=w||Math.abs(m[3])<=Math.abs(m[5])?2:0,y=Math.sign(g.low[x]+g.high[x]),u=w?1<<(y>0?2:0)+(g.low[0]+g.high[0]>0?1:0):0,M=t==="glass"&&x===0?e.doors.findIndex(P=>P.side===y&&Math.min(g.high[2],P.end)-Math.max(g.low[2],P.start)>(g.high[2]-g.low[2])*.5):-1;a.push({kind:t,vertices:m,...g,mounts:t==="glass"?[]:c,axis:x,side:y,owner:M,lightBit:u})}}return e.doors.forEach(({vertices:l},f)=>{l.length&&a.push({kind:"lining",vertices:l,mounts:[],owner:f})}),a}function Gt(e,s){let{shape:a}=e,{axes:l}=a;e.cells??=a.cells.slice();let{cells:f}=e,c=ee(l[0],s.side>0?s.inset:l[0][0]),t=ee(l[0],s.side<0?-s.inset:l[0].at(-1)),m=[];for(let g=ee(l[1],s.bottom);g<=ee(l[1],s.top);g++){let w=se(l[1],g);if(!(w<s.bottom||w>s.top))for(let x=ee(l[2],s.start);x<=ee(l[2],s.end);x++){let y=se(l[2],x);if(!(y<s.start||y>s.end))for(let u=c;u<=t;u++){let M=fe(a,u,g,x);if(!f[M]||se(l[0],u)*s.side<s.inset)continue;let P=me(a,f,u,g,x,M);P.door=!0,m.push(P),f[M]=0}}}return qe(e,m),m}function Ie(e,s,a){if(e.hidden.add(s),e.trimDirty=!0,s.kind==="lining")return;if(s.lightBit){let{shape:c}=e,{axes:t}=c;e.cells??=c.cells.slice();let m=s.low.map((x,y)=>ee(t[y],x-[.05,.07,.17][y])),g=s.high.map((x,y)=>ee(t[y],x+[.05,.07,.17][y])),w=[];for(let x=m[1];x<=g[1];x++)for(let y=m[2];y<=g[2];y++)for(let u=m[0];u<=g[0];u++){let M=fe(c,u,x,y);c.lampMaterials.has(e.cells[M])&&(w.push(me(c,e.cells,u,x,y,M)),e.cells[M]=0)}qe(e,w);for(let x of w)a.push(x)}let{vertices:l,kind:f}=s;for(let c=0;c<l.length&&c<126;c+=21)for(let t of[[.55,.23,.22],[.14,.63,.23],[.22,.16,.62]]){let m=[0,1,2].map(g=>t[0]*l[c+g]+t[1]*l[c+7+g]+t[2]*l[c+14+g]);a.push({pos:m,material:l[c+6],size:.048,glass:f==="glass"})}}function Ut(e,s,a,l,f){let{shape:{doors:c}}=e,t=Math.abs(a[0])>Math.abs(a[2])?0:2,m=a[t]>0?-1:1,g=t===0?2:0,w=-1;if(t===0&&l>=.31)if(w=c.findIndex(u=>u.side===m&&s[0]*m>=u.inset-.12&&ue(s[2],u.start,u.end)<.045&&ue(s[1],u.bottom,u.top)<.35),w>=0&&e.doorDamage[w]<.62)if(e.doorDamage[w]+=Math.max(.065,l-.16),l>=.68||e.doorDamage[w]>=.62){e.doorDamage[w]=1;for(let u of Gt(e,c[w]))f.push(u)}else w=-1;else w=-1;let x,y=1/0;for(let u of e.trim){if(e.hidden.has(u)||u.kind==="frame")continue;if(w>=0&&u.owner===w){Ie(e,u,f);continue}if(u.kind==="lining")continue;if(u.kind==="lamp"){let o=ue(s[0],u.low[0],u.high[0]),z=ue(s[2],u.low[2],u.high[2]),n=ue(s[1],u.low[1],u.high[1]);l>=.19&&o<(t===0?.35:.1)&&z<(t===2?.35:.1)&&n<.09+l*.45&&Ie(e,u,f);continue}if(u.axis!==t||u.side!==m)continue;let M=ue(s[g],u.low[g],u.high[g]),P=ue(s[t],u.low[t],u.high[t]),A=ue(s[1],u.low[1],u.high[1]),F=M<.085&&P<.24&&A<.09,h=l>=.55&&M<.12&&P<(t===0?.45:1.12)&&s[1]<u.low[1]&&A<(t===0?1.18:1.1),r=M*3+P+A;(F&&l>=.18||h)&&r<y&&(x=u,y=r)}x&&!e.hidden.has(x)&&w<0&&Ie(e,x,f)}function Rt(e,s,a){let l=0;for(let m=6;m<e.length;m+=7){let g=s[e[m]][1];g!==3&&g!==16&&(l+=14)}let f=new Float32Array(e.length*2),c=0,t=l;for(let m=0;m<e.length;m+=7){let[g,w]=s[e[m+6]],x=w===3||w===16,y=x?t:c;for(let u=0;u<6;u++)f[y+u]=e[m+u];f[y+6]=(g>>>16)/255,f[y+7]=(g>>>8&255)/255,f[y+8]=(g&255)/255,f[y+9]=w,f[y+12]=1,f[y+13]=a+1,x?t+=14:c+=14}return{data:f,opaque:l}}function je(e){let s=e.trim.filter(l=>!e.hidden.has(l)&&(!e.cells||!l.mounts.length||l.mounts.filter(f=>e.cells[f]).length>=l.mounts.length*.45)),a=s.reduce((l,f)=>l|(f.lightBit??0),0);return e.brokenLights=e.shape.lightMask&~a,Lt(e.chunks.concat(s.map(l=>l.geometry)))}function ut(e,s,a){let l=e.map(c=>{let t=Dt(c);t.lampMaterials=new Set(c.names.flatMap((g,w)=>pt.has(g)?[w]:[]));let m=t.chunks.reduce((g,w)=>g*w,1);return t.faces=Array.from({length:m},(g,w)=>rt(t,t.cells,w)),t.doors=c.doors??[],t.trim=Ft(t,c),t.lightMask=t.trim.reduce((g,w)=>g|(w.lightBit??0),0),t}),f=s.map(({shape:c,palette:t},m)=>{let g=l[c],w=g.faces.map(y=>lt(y,g.axes,t,m)),x=g.trim.map(({vertices:y,...u})=>({...u,geometry:Rt(y,t,m),vertices:y}));return{shape:g,palette:t,stock:w,trim:x,chunks:w.slice(),cells:null,dirty:new Set,doorDamage:new Float32Array(g.doors.length),hidden:new Set,trimDirty:!1}});return f.forEach((c,t)=>a(t,je(c))),{brokenLights:c=>f[c].brokenLights,strike(c,t,m,g,w=!1){let x=f[c],y=Bt(x,t,m,g,w);return w||Ut(x,t,m,g,y),y},fragments(c,t){let m=f[c],{shape:g}=m,w=m.cells??g.cells,[x,,y]=g.size,u=[],M=0;for(let P=0;P<w.length;P+=19){if(!w[P])continue;let A=M++<t?M-1:Math.floor(Math.random()*M);A>=t||(u[A]=me(g,w,P%x,Math.floor(P/(x*y)),Math.floor(P/x)%y,P))}return u},flush(){f.forEach((c,t)=>{if(!(!c.dirty.size&&!c.trimDirty)){for(let m of c.dirty){let g=rt(c.shape,c.cells,m);c.chunks[m]=lt(g,c.shape.axes,c.palette,t)}c.dirty.clear(),c.trimDirty=!1,a(t,je(c))}})},reset(c){f.forEach((t,m)=>{c!==void 0&&m!==c||(t.doorDamage.fill(0),!(!t.cells&&!t.hidden.size)&&(t.cells=null,t.chunks=t.stock.slice(),t.dirty.clear(),t.hidden.clear(),t.trimDirty=!1,a(m,je(t))))})}}}var ht={gun:{name:"\u041F\u0443\u043B\u0435\u043C\u0451\u0442",color:16757318,glyph:["00011000","11111100","11111111","11111000","00110000","01110000","01100000"]},rocket:{name:"\u0420\u0430\u043A\u0435\u0442\u0430",color:16739929,glyph:["00011000","00111100","00111100","01111110","01111110","00011000","00100100"]},mine:{name:"\u041C\u0438\u043D\u0430",color:12885247,glyph:["01001010","01001010","01111110","11111111","11111111","01011010","00000000"]},repair:{name:"\u0420\u0435\u043C\u043E\u043D\u0442",color:7268261,glyph:["00011000","00011000","00011000","11111111","00011000","00011000","00011000"]},ammo:{name:"\u0411\u043E\u0435\u0437\u0430\u043F\u0430\u0441",color:16046200,glyph:["01001010","11101111","11101111","11101111","11101111","11101111","00000000"]},nitro:{name:"\u041D\u0438\u0442\u0440\u043E",color:6348782,glyph:["00011100","00111000","01110000","11111110","00111100","00111000","00100000"]}};var dt={gun:[[0,.015,.035,.175,.0455,.18025,3423045],[0,.145,-.065,.1232,.0994,.287,5331815],[0,.145,.222,.122,.098,.022,6451584],[0,.162,.247,.096,.016,.006,10003367],[-.155,.085,.125,.08448,.06816,.1968,9139529],...[-.055,.055].flatMap(e=>[[e,.175,-.41,.039,.038,.153,3357251],[e,.175,-.536,.049,.038,.023,9083043],[e,.175,-.561,.033,.025,.007,2106412],...[-1,1].flatMap(s=>[[e+s*.038,.175,-.583,.012,.038,.023,9083043],[e,.175+s*.029,-.583,.031,.01,.023,9083043]])])],rocket:[[0,.013,.067,.153,.059,.192,3686474],[0,.096,.02,.12,.067,.18,4476493],[0,.159,-.157,.094,.091,.257,5857887],[0,.159,.104,.096,.091,.017,6911857],[0,.177,.124,.067,.018,.008,11449508],[0,.159,-.415,.084,.082,.011,2303794],[0,.159,-.438,.043,.043,.024,14309182],...[-1,1].flatMap(e=>[[e*.093,.159,-.442,.016,.107,.045,12616269],[0,.159+e*.092,-.442,.081,.016,.045,12616269]])],mine:[[0,0,.063,.31,.062,.084,3423045],...[-.24,0,.24].flatMap(e=>[[e,-.014,.144,.112,.071,.075,4739938],[e,-.014,.219,.055,.048,.026,12880713]])]};function vt(e,s,a){return e?.[a]?e[a]:a==="mine"?[0,.49,s.length*.5]:[s.width*(a==="gun"?-.26:.26),.75,-s.length*.35]}var xe="1200.0",ye=".12",ke=15,ge=8,ze=36+ke*16,Ee=ze+4+ge*4,Nt=`
struct CarPose { original: vec4f, current: vec4f, drive: vec4f, suspension: vec4f };
struct View {
  right: vec4f, up: vec4f, back: vec4f, eye: vec4f,
  sun: vec4f, across: vec4f, vertical: vec4f, fillLight: vec4f,
  race: vec4f, cars: array<CarPose,${ke}>, night: vec4f, street: array<vec4f,${ge}>,
  assembly: vec4f, visual: vec4f,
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
  @location(4) @interpolate(flat) carCode: f32, @location(5) offshore: f32,
};

fn sunClip(point: vec3f) -> vec4f {
  let p=point-select(vec3f(0,0,-38),vec3f(view.race.y,0,view.race.z),view.race.x>.5);
  return vec4f(dot(p,view.across.xyz)/47, dot(p,view.vertical.xyz)/33,
               0.5-dot(p,view.sun.xyz)/155, 1);
}

@vertex fn shadow(vertex: Vertex) -> @builtin(position) vec4f {
  if(view.race.x>.5 && vertex.axle.w!=0) {
    if(vertex.axle.w>=17) { return sunClip(moveEnvironment(vertex).point); }
    if(view.cars[u32(abs(vertex.axle.w))-1u].suspension.z>.54){return vec4f(2,2,2,1);}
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

fn lightThroughCanopy(ray: vec3f, distance: f32) -> f32 {
  let depth=min(64.0,distance);
  var illuminated=0.0;
  for(var i=0u;i<4u;i++){
    let t=(f32(i)+.67)*.25*depth;
    let sample=view.eye.xyz+ray*t;
    let clip=sunClip(sample);
    let border=max(abs(clip.x),abs(clip.y));
    if(border>=1 || clip.z<=0 || clip.z>=1){continue;}
    let uv=clip.xy*vec2f(.5,-.5)+.5;
    let visibility=textureSampleCompareLevel(sunDepth,shadowSampler,uv,clip.z-.0003);
    illuminated+=visibility*(1-smoothstep(8.0,20.0,sample.y))*.25;
  }
  let forward=.15+.85*pow(max(0,dot(ray,view.sun.xyz)),3.3);
  return illuminated*forward*smoothstep(4.0,46.0,distance)*
     (1-smoothstep(78.0,150.0,distance));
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
    if(view.visual.x>.5){
      let cloudPlane=ray.xz/max(.12,altitude+.09);
      let cloudUv=cloudPlane*vec2f(1.75,2.5)+vec2f(view.fillLight.w*.031,0);
      let cover=cirrusNoise(cloudUv)*.68+cirrusNoise(cloudUv*2.8)*.32;
      let clouds=mix(vec3f(.21,.26,.33),vec3f(.45,.50,.57),smoothstep(.23,.81,cover));
      return linear(mix(clouds,vec3f(.58,.65,.69),exp(-altitude*5.7)));
    }
    if(view.night.x>.5){
      let horizonGlow=exp(-altitude*6.5);
      var navy=mix(vec3f(.006,.014,.047),vec3f(.025,.055,.098),horizonGlow);
      if(view.night.y==1){navy=mix(navy,vec3f(.085,.013,.023),.66*horizonGlow);}
      if(view.night.y==3){navy=mix(navy,vec3f(.076,.029,.177),.58);}
      let dome=vec2f(atan2(ray.z,ray.x)*83,altitude*143);
      let cell=floor(dome);
      let sparkle=variation(cell);
      let starEdge=length(fract(dome)-vec2f(.5));
      let stars=step(.975,sparkle)*(1-smoothstep(.04,.17,starEdge))*smoothstep(.045,.22,altitude);
      let moon=normalize(vec3f(.20,.155,.955));
      let moonRight=normalize(cross(vec3f(0,1,0),moon));
      let moonUp=cross(moon,moonRight);
      let moonFace=vec2f(dot(ray,moonRight),dot(ray,moonUp));
      let moonEdge=max(abs(moonFace.x),abs(moonFace.y));
      let moonFacing=max(0,dot(ray,moon));
      let disk=(1-smoothstep(.0206,.0222,moonEdge))*step(.9,moonFacing);
      let tile=floor(moonFace/.0065+vec2f(4));
      let shade=variation(tile);
      let lunar=pow(moonFacing,325.0)*.065+disk*(.94+shade*.24+moonFace.y*7.0);
      let clock=view.fillLight.w-floor(view.fillLight.w/53)*53;
      let phase=clamp((clock-19)/1.7,0,1);
      let streakTarget=normalize(vec3f(.23+phase*.38,.31-phase*.10,.94));
      let ribbon=normalize(vec3f(.35,-.10,-.06));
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
      sky=mix(sky,vec3f(.89,.96,1),cover*altitudeFade*select(.56,.37,view.night.y==0));
    }
    let sunlight=vec3f(1,.88,.68)*(pow(towardSun,10)*.135+pow(towardSun,72)*.21+
      pow(towardSun,490)*.54);
    let disk=smoothstep(.999928,.999957,towardSun);
    if(view.night.y==1){
      let sunset=mix(vec3f(.39,.075,.14),vec3f(1,.49,.20),pow(horizon,.76));
      let ash=cirrusNoise(ray.xz/max(altitude,.065)*vec2f(2.0,6.2));
      sky=mix(sunset,vec3f(.98,.40,.18),smoothstep(.42,.79,ash)*horizon*.31);
    }
    if(view.night.y==2){ sky=mix(sky,vec3f(.61,.81,.98),.18); }
    if(view.night.y==3){ sky=mix(sky,vec3f(.63,.63,.75),.56); }
    if(view.night.y==4){ sky=mix(sky,vec3f(.96,.86,.66),.11+horizon*.24); }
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
    z=select(${ye}*(${xe}-distance)/(${xe}-${ye}),
      (${xe}-distance)/(${xe}-${ye}),view.back.w>.5);
  }
  return Surface(vec4f(dot(p,view.right.xyz)*view.right.w,
    dot(p,view.up.xyz)*view.up.w,z,
    select(distance,1,view.back.w>.5)),
    point,normal,paint,distance,0,select(0,paint.r,paint.w==38));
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
    let side=select(turnY(vertex.point-original.xyz,-original.w).x,vertex.point.x,
      vertex.axle.w>0 && vertex.axle.z==1);
    result.carCode=select(-index,index,side>=0);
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
  if(motion.w>=27 && motion.w<28){
    let yaw=fract(motion.w)*6.2831853;
    let axis=vec3f(sin(yaw),0,cos(yaw));
    let angle=-t*.63+variation(motion.xz)*6.2831853;
    moved.point=motion.xyz+rotateAxle(point-motion.xyz,axis,angle);
    moved.normal=rotateAxle(vertex.normal,axis,angle);
    return moved;
  }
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
  if(vertex.axle.w>0 && vertex.axle.z==1){
    point=original+turnY(point,heading);
    normal=turnY(normal,heading);
  }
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
  if(appearance.y==8 || appearance.y==10){ aspect=vec3f(1,.73,1); }
  if(appearance.y==9){ aspect=vec3f(.72,.70,3.3); }
  if(appearance.y==11){ aspect=vec3f(1,.27,1); }
  if(appearance.y==13){ aspect=vec3f(1,.26,1.03); }
  if(appearance.y==14){ aspect=vec3f(.88,.71,2.05); }
  if(appearance.y==15){ aspect=vec3f(1,.88,1.12); }
  if(appearance.y==17){ aspect=vec3f(1,.88,.055); }
  if(appearance.y==18){ aspect=vec3f(1,1,.035); }
  if(appearance.y==21){ aspect=vec3f(1); }
  if(appearance.y==41 || appearance.y==42){
    let gun=appearance.y==42;
    let corner=corners[indices[index]];
    let point=puff.xyz+vec3f(corner.xy*puff.w*vec2f(1,select(1.0,.81,gun)),(corner.z-1)*appearance.z);
    let paint=vec4f(appearance.x,12,select(.93,.88,gun),22);
    let flash=moveCar(Vertex(point,normals[index/6],paint,vec4f(0,0,1,appearance.w+1)));
    return project(flash.point,flash.normal,flash.paint);
  }
  if(appearance.y==20 || appearance.y==40 || appearance.y==43){
    let dimensions=u32(appearance.x);
    let halfSize=vec3f(f32(dimensions&31u),f32((dimensions>>5u)&31u),f32(dimensions>>10u));
    if(appearance.y!=20){
      let point=puff.xyz+corners[indices[index]]*halfSize*puff.w;
      let paint=vec4f(1,select(20.0,14.0,appearance.y==43),appearance.z,22);
      let part=moveCar(Vertex(point,normals[index/6],paint,vec4f(0,0,1,appearance.w+1)));
      return project(part.point,part.normal,part.paint);
    }
    let local=turnY(corners[indices[index]]*halfSize,appearance.w);
    return project(puff.xyz+local*puff.w,turnY(normals[index/6],appearance.w),vec4f(1,20,appearance.z,22));
  }
  if(appearance.y==7){
    let axis=normalize(vec3f(1,.45,.31));
    let turn=appearance.w*.82;
    let local=turnY(rotateAxle(corners[indices[index]],axis,turn),appearance.w);
    let normal=turnY(rotateAxle(normals[index/6],axis,turn),appearance.w);
    return project(puff.xyz+local*puff.w,normal,vec4f(appearance.xyz,22));
  }
  let local=turnY(corners[indices[index]]*aspect,appearance.w);
  return project(puff.xyz+local*puff.w,turnY(normals[index/6],appearance.w),vec4f(appearance.xyz,22));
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
  var assemblyLight=0.0;
  var assemblyPaint=1.0;
  if(view.assembly.w<1 && input.carCode==0 && style!=22){
    let tile=floor((input.point-view.assembly.xyz)/2.4);
    let block=variation(tile.xz+vec2f(.73,4.71)*tile.y);
    let sector=floor(tile.xz*.25);
    let distance=length(sector*9.6+vec2f(4.8));
    let threshold=.045+min(.45,log(1+distance*.058)*.115)+block*.14;
    if(view.assembly.w<threshold){discard;}
    assemblyPaint=smoothstep(.54+block*.12,.81+block*.14,view.assembly.w);
    assemblyLight=(1-smoothstep(.02,.135,view.assembly.w-threshold))*
      (.65+.35*block)*smoothstep(.76,.98,n.y);
  }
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
    if(input.paint.y==7){
      let packed=u32(input.paint.z);
      let body=vec3f(f32(packed>>16u),f32((packed>>8u)&255u),f32(packed&255u))/255.0;
      let daylight=.35+sun*.65;
      let light=select(vec3f(daylight),vec3f(.28,.32,.42)*(.81+max(0,n.y)*.40),view.night.x>.5);
      return vec4f(linear(body)*light+vec3f(.012,.014,.019),input.paint.x);
    }
    if(input.paint.y==12){
      return vec4f(mix(vec3f(2.5,.57,.09),vec3f(3.2,2.4,1.3),input.paint.z),input.paint.x);
    }
    if(input.paint.y==15){
      return vec4f(mix(vec3f(.026,.031,.036),vec3f(.106,.103,.10),sun),input.paint.x);
    }
    if(input.paint.y==19){
      let snow=mix(vec3f(.53,.69,.85),vec3f(.94,.97,1),sun);
      return vec4f(linear(snow)*select(1.0,.33,view.night.x>.5),input.paint.x);
    }
    if(input.paint.y==20){
      let packed=u32(input.paint.z);
      let body=vec3f(f32(packed>>16u),f32((packed>>8u)&255u),f32(packed&255u))/255.0;
      let soft=.45+max(0,n.y)*.17+sun*.42;
      return vec4f(linear(body)*soft*select(vec3f(1),vec3f(.30,.38,.57),view.night.x>.5),1);
    }
    if(input.paint.y>=8){
      let packed=u32(input.paint.z);
      let body=vec3f(f32(packed>>16u),f32((packed>>8u)&255u),f32(packed&255u))/255.0;
      if(input.paint.y==16){ return vec4f(linear(body)*(1.65+sun*.46),input.paint.x); }
      if(input.paint.y==17){ return vec4f(linear(body),input.paint.x); }
      if(input.paint.y==18){ return vec4f(linear(body)*1.28,input.paint.x); }
      if(input.paint.y==21){
        return vec4f(linear(body)*(.44+sun*.56)+vec3f(.012,.032,.041),input.paint.x);
      }
      let light=select(.47+sun*.53,select(.48,.90,input.paint.y==10),view.night.x>.5);
      return vec4f(linear(body)*light,input.paint.x);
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
  let carId=u32(abs(input.carCode));
  let coastDay=view.race.x>.5 && view.night.x<.5 && view.night.y==0;
  if (style==1) {
    let aggregate=patchTone(ground*vec2f(5.5,6.8),footprint*vec2f(5.5,6.8));
    let roadBed=patchTone(vec2f(lateral,-ground.y)*vec2f(1.36,.54),footprint*vec2f(1.36,.54));
    let repairs=patchTone(vec2f(lateral+.42,-ground.y+.97)*vec2f(2.12,.92),footprint*vec2f(2.12,.92));
    let roadside=select(smoothstep(4.15,5.48,abs(lateral)),.27,view.race.x>.5);
    pigment=mix(vec3f(.997,.862,.632),vec3f(.976,.818,.576),roadside*.69);
    pigment=pigment+roadBed*vec3f(.085,.094,.097)+repairs*.028+aggregate*.017;
    if(coastDay){
      pigment=vec3f(.918,.774,.564)+roadBed*vec3f(.076,.083,.076)+repairs*.043+aggregate*.044;
    }
  } else if (style==29 || style==30) {
    let grain=patchTone(ground*vec2f(1.85,2.57),footprint*vec2f(1.85,2.57));
    let chips=patchTone(ground*vec2f(5.6,6.2),footprint*vec2f(5.6,6.2));
    pigment=clamp(pigment*(1.0+.20*grain+.05*chips),vec3f(0),vec3f(1));
    if(view.night.y==1){
      let grit=patchTone(ground*vec2f(8.6,5.2),footprint*vec2f(8.6,5.2));
      pigment*=1+.32*grit;
    }
  }
  let facing=normalize(view.eye.xyz-input.point);
  let slope=max(0,n.y);
  let sheen=1-clamp(dot(n,facing),0,1);
  let highlight=max(0,dot(n,normalize(view.sun.xyz+facing)));
  let skyBounce=select(vec3f(.20,.28,.43),vec3f(.125,.221,.43),coastDay)*(.36+.64*slope);
  let groundBounce=select(vec3f(.25,.164,.099),vec3f(.161,.107,.073),coastDay)*(1-slope*.79);
  let indirect=vec3f(.083,.087,.095)+skyBounce+groundBounce+
    vec3f(.14,.16,.21)*fill;
  var sunTint=vec3f(1.09,.95,.74);
  if(coastDay){sunTint=vec3f(1.24,1.055,.82);}
  if(view.night.y==1){sunTint=vec3f(1.18,.75,.49);}
  if(view.night.y==2){sunTint=vec3f(.93,1.05,1.16);}
  if(view.night.y==3){sunTint=vec3f(.90,.92,1.04);}
  if(view.night.y==4){sunTint=vec3f(1.54,1.24,.76);}
  let sunlight=sunTint*light*visibility*select(1.0,.27,view.visual.x>.5);
  let exposure=pow(indirect+sunlight,vec3f(.455));
  var rgb=pigment*exposure;
  var radiance=vec3f(0);
  let pavement=style==1 || style==21 || style==29 || style==30;
  var wet=0.0;
  if(view.visual.x>.5 && pavement && slope>.55){
    let patches=.46+.25*sin(ground.x*.79+ground.y*.24)+.18*sin(ground.y*.57-ground.x*1.36);
    wet=smoothstep(.12,.68,patches)*slope;
    rgb*=1-wet*.30;

    let ray=reflect(-facing,n);
    radiance+=wet*skyRadiance(ray)*(.11+.51*pow(sheen,4));
    if(input.distance<90 && ray.y>.045){
      for(var i=0u;i<${ge}u;i++){
        let lamp=view.street[i];
        if(lamp.w<=0 || lamp.y<=input.point.y+.1){continue;}
        let delta=lamp.xyz-input.point;
        let reach=1-smoothstep(12.0,37.0,length(delta.xz));
        let miss=ray.xz*(delta.y/max(.07,ray.y))-delta.xz;
        let streak=vec2f(dot(miss,view.right.xz)*1.15,dot(miss,view.back.xz)*.29);
        let glint=exp(-dot(streak,streak));
        radiance+=vec3f(1.04,.66,.31)*glint*reach*lamp.w*wet*(.56+.44*sheen);
      }
    }
  }
  if(view.night.y==1 && input.distance<145 && style!=6 && style!=31){
    for(var i=0u;i<${ge}u;i++){
      let source=view.street[i];
      if(source.w>=0){continue;}
      let delta=source.xyz-input.point;
      let distance=length(delta);
      let falloff=1-smoothstep(2.0,23.0,distance);
      let facingSource=max(0,dot(n,delta/max(distance,.085)));
      radiance+=vec3f(1,.27,.065)*(-source.w)*falloff*falloff*
        (.056+facingSource*.47)*(.52+pigment*.48);
    }
  }
  var alpha=1.0;
  var drive=vec4f(0);
  if(carId>0) { drive=view.cars[carId-1u].drive; }
  let lampsOn=carId!=1u || view.race.w>.5;
  if(view.race.x>.5 && (view.night.x>.5||view.visual.x>.5) && input.distance<106 &&
    style!=2 && style!=6 && style!=25 && style!=26 && style!=38){
    for(var i=0u;i<${ke}u;i++){
      let running=select(0.0,1.0,i!=0u || view.race.w>.5);
      let car=view.cars[i].current;
      if(car.y< -10.0){ continue; }
      let delta=input.point-car.xyz;
      if(dot(delta.xz,delta.xz)>1900.0){ continue; }
      let local=turnY(delta,-car.w);
      let broken=u32(view.cars[i].suspension.w);
      let behind=local.z-1.67;
      if(behind>0 && behind<7.4 && slope>.02){
        let brake=max(0,view.cars[i].drive.z);
        let neon=view.night.y==3;
        let reach=select(7.4,3.8,neon);
        let width=select(1.45,.60,neon);
        let tailLeft=select(0.0,1-smoothstep(.12,width,abs(local.x+.68)),(broken&4u)==0u);
        let tailRight=select(0.0,1-smoothstep(.12,width,abs(local.x-.68)),(broken&8u)==0u);
        let tint=smoothstep(0,.55,behind)*(1-smoothstep(.1,reach,behind))*max(tailLeft,tailRight)*slope;
        radiance+=vec3f(.20,.017,.008)*tint*(running*.63+brake*1.52);
        if(wet>.0 && tint>.0){
          let source=turnY(vec3f(0,.64,1.72),car.w)-delta;
          let reflection=pow(max(0,dot(reflect(-normalize(source),n),facing)),24.0);
          radiance+=vec3f(.77,.068,.034)*reflection*wet*tint*(running+brake*2.0);
        }
      }
      if(running==0.0){ continue; }
      let ahead=-local.z-1.92;
      if(ahead<=0 || ahead>=40.0){ continue; }
      let halfWidth=.54+ahead*.225;
      let beamLeft=select(0.0,1-smoothstep(.29,1.0,abs(local.x+.68)/halfWidth),(broken&1u)==0u);
      let beamRight=select(0.0,1-smoothstep(.29,1.0,abs(local.x-.68)/halfWidth),(broken&2u)==0u);
      let twin=max(beamLeft,beamRight);
      let beamHeight=.61-ahead*.018;
      let height=1-smoothstep(.25,1.16,abs(local.y-beamHeight)/(.56+ahead*.036));
      let falloff=smoothstep(.12,2.8,ahead)*(1-smoothstep(10.0,40.0,ahead));
      let toCar=normalize(vec3f(-delta.x,.65-delta.y,-delta.z));
      let face=max(slope*.66,max(0,dot(n,toCar)));
      radiance+=linear(pigment)*vec3f(1.33,1.24,1.08)*twin*height*falloff*face;
      if(wet>.0 && twin>.0){
        let source=turnY(vec3f(0,.65,-1.95),car.w)-delta;
        let reflection=pow(max(0,dot(reflect(-normalize(source),n),facing)),38.0);
        radiance+=vec3f(.82,.69,.49)*reflection*wet*twin*falloff;
      }
    }
  }else if(view.race.x>.5 && (style==1 || style==21 || style==29 || style==30) && input.distance<47){
    let shadowStrength=1-visibility*.78;
    for(var i=0u;i<4u;i++){
      if(i==0u && view.race.w<.5){ continue; }
      let car=view.cars[i].current;
      if(car.y< -10.0){ continue; }
      let local=turnY(input.point-car.xyz,-car.w);
      let ahead=-local.z-2.04;
      let broken=u32(view.cars[i].suspension.w);
      let spread=max(.55,ahead*.42);
      let beamLeft=select(0.0,1-smoothstep(.14,.67,abs(local.x+.70)/spread),(broken&1u)==0u);
      let beamRight=select(0.0,1-smoothstep(.14,.67,abs(local.x-.70)/spread),(broken&2u)==0u);
      let beam=max(beamLeft,beamRight);
      let power=smoothstep(.10,1.0,ahead)*(1-smoothstep(2.2,13.0,ahead))*beam;
      radiance+=vec3f(.24,.20,.14)*power*shadowStrength;
    }
  }
  if (style==2 || style==34 || style==35 || style==38) {
    let chop=patchTone(ground*vec2f(1.25,3.2),footprint*vec2f(1.25,3.2));
    let bands=patchTone(ground*vec2f(.48,1.8),footprint*vec2f(.48,1.8));
    let ripple=.74+.26*sin(ground.x*1.3+ground.y*.57-view.fillLight.w*2.8);
    let glint=smoothstep(.22,.44,max(chop,bands*.83)*ripple);
    let offshore=input.offshore;
    let depth=select(smoothstep(12.2,39.0,lateral+bands*2.4),
      1-exp(-max(0,offshore-6.0+bands*5.2)/36.0),style==38);
    let reflection=pow(sheen,4);
    rgb=mix(vec3f(.14,.86,.85),vec3f(.025,.585,.94),depth);
    rgb=rgb+chop*vec3f(.10,.23,.21)+bands*vec3f(.078,.19,.17);
    rgb=mix(rgb,vec3f(.18,.71,.98),reflection*.37);
    if(coastDay && style==38){
      rgb=mix(vec3f(.075,.81,.80),vec3f(.053,.46,.77),depth);
      rgb+=chop*vec3f(.085,.18,.18)+bands*vec3f(.054,.13,.16);
      rgb=mix(rgb,vec3f(.18,.64,.90),reflection*.27);
    }
    alpha=mix(.37,.996,max(depth,smoothstep(.18,1,reflection)));
    if(style==38){
      alpha=mix(.59,1,max(smoothstep(5.5,29.0,offshore),reflection*.45));
    }
    if(style==34){
      rgb=mix(pigment*.82+vec3f(.018,.13,.19),vec3f(.64,.91,1),reflection*.63)+chop*.060+bands*.062;
      alpha=.66+.29*reflection;
    }
    if(style==35){
      rgb=mix(pigment*.79,vec3f(.38,.48,.56),reflection*.63)+chop*.027+bands*.032;
      alpha=.57+.32*reflection;
    }
    let facet=normalize(vec3f(chop*.66+.093*sin(ground.y*1.8-view.fillLight.w*2),1,
      bands*.74+.08*sin(ground.x*.83+view.fillLight.w*1.8)));
    let reflected=reflect(-facing,facet);
    let sunPath=pow(max(0,dot(reflected,view.sun.xyz)),9)*.19+
      pow(max(0,dot(reflected,view.sun.xyz)),58)*.72;
    rgb*=.76+.24*visibility;
    radiance=(vec3f(.15,.31,.34)*glint*.54+vec3f(1,.92,.70)*sunPath*select(1,1.28,view.race.x>.5))*visibility;
    if(coastDay && style==38){
      radiance+=vec3f(.18,.36,.39)*(glint*.16+sunPath*.41)*visibility;
    }
    if(style==34){
      let flecks=patchTone(ground*vec2f(3.1,8.3),footprint*vec2f(3.1,8.3));
      radiance+=vec3f(.20,.47,.75)*smoothstep(.34,.74,flecks+chop*.42)*(.17+sunPath*.33);
    }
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
  } else if (style==31) {
    let grain=patchTone(ground*vec2f(1.6,2.2),footprint*vec2f(1.6,2.2));
    let ripple=.88+.12*sin(ground.x*.26+ground.y*.37+view.fillLight.w*2.1);
    return vec4f(linear(pigment)*(.55+ripple*.65+grain*.24),1);
  } else if (style==32) {
    let ripples=patchTone(ground*vec2f(3.7,8.8),footprint*vec2f(3.7,8.8));
    let wet=patchTone(ground*vec2f(1.6,2.3),footprint*vec2f(1.6,2.3));
    let grazing=pow(sheen,2.5);
    let reflection=smoothstep(-.33,.46,ripples+wet*.65)*(.19+grazing*.81);
    let strength=select(.22,.56,view.night.x>.5);
    let opacity=reflection*strength*(1-smoothstep(50.0,240.0,input.distance));
    return vec4f(linear(pigment)*(.75+reflection*.8),opacity);
  } else if (style==33) {
    let grain=patchTone(ground*vec2f(5.5,6.4),footprint*4);
    return vec4f(linear(pigment)*select(.72,1.8,view.night.x>.5)*(1+grain*.16),1);
  } else if (style==36) {
    let front=abs(n.z)>abs(n.x);
    let wall=select(input.point.zy,input.point.xy,front)*vec2f(1.6,2.2);
    let wallFootprint=select(surfaceFootprint.zy,surfaceFootprint.xy,front)*vec2f(1.6,2.2);
    let edge=min(fract(wall),1-fract(wall));
    let joints=(1-smoothstep(.027,.068,min(edge.x,edge.y)))*
      (1-smoothstep(.09,.38,max(wallFootprint.x,wallFootprint.y)))*(1-slope);
    let tile=patchTone(wall,wallFootprint);
    rgb*=1-joints*.23+tile*.23;
  } else if (style==37) {
    let nearest=smoothstep(.15,.95,slope);
    let face=input.point.xz+input.point.y*vec2f(.41,-.37);
    let crust=patchTone(face*vec2f(5.2,6.1),footprint*6.1);
    let flakes=patchTone(face*vec2f(18.2,14.7),footprint*18.2);
    rgb*=.97+crust*(.11-nearest*.031)+flakes*.09;
    radiance+=vec3f(.11,.15,.21)*pow(highlight,27)*nearest*visibility*light;
  } else if (style==12) {
    let strata=patchTone(input.point.xy*vec2f(2.7,8.2),surfaceFootprint.xy*vec2f(2.7,8.2));
    let grain=patchTone(input.point.zy*vec2f(5.8,6.2),surfaceFootprint.zy*vec2f(5.8,6.2));
    rgb=rgb+(strata*.043+grain*.028)*pigment;
    rgb=rgb+vec3f(.055,.064,.073)*fill+vec3f(.062,.037,.012)*light*visibility;
    if(coastDay){
      let band=patchTone(vec2f((ground.x+ground.y)*.65,input.point.y*2.6),
        vec2f((footprint.x+footprint.y)*.65,surfaceFootprint.y*2.6));
      rgb+=pigment*(strata*.038+band*.095)*(.68+.32*visibility);
      let litStone=smoothstep(.58,.94,pigment.r)*smoothstep(.24,.81,light)*visibility;
      radiance+=linear(pigment)*vec3f(.20,.13,.07)*litStone*(.78+grain*.45);
    }
  } else if (style==13) {
    let leafGlow=.145*light*visibility+.078*fill;
    rgb=rgb+pigment*leafGlow+vec3f(.014,.027,.022)*(1-slope);
    if(coastDay){
      let leaves=patchTone(input.point.xz*2.3+input.point.y*vec2f(.63,.93),footprint*2.3);
      rgb*=1+leaves*.14;
      rgb+=vec3f(.085,.088,.015)*light*visibility;
      let canopy=smoothstep(.40,.82,pigment.g);
      let scatter=max(light,max(0,-dot(n,view.sun.xyz))*.34)*visibility;
      radiance+=vec3f(.15,.37,.050)*canopy*scatter*(.61+slope*.39);
    }
    if(view.night.y==4){
      let needles=patchTone(input.point.xz*vec2f(2.5,3.1)+input.point.y*.91,footprint*3.1);
      rgb=rgb*(1+needles*.18)+vec3f(.149,.127,.032)*light*visibility;
    }
  } else if (style==14) {
    let barkGrain=patchTone(vec2f(ground.x+ground.y,input.point.y)*vec2f(11,7),footprint*5.0);
    rgb=rgb+pigment*barkGrain*.075+vec3f(.053,.026,.009)*light*visibility;
  } else if (style==39 && coastDay) {
    let tiles=patchTone(input.point.xz*8.0,footprint*8.0);
    rgb*=1+tiles*.19;
    radiance+=linear(pigment)*vec3f(.26,.15,.075)*slope*light*visibility;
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
    if(coastDay){
      let satin=pow(highlight,11)*(.43+.57*slope);
      radiance=radiance*.72+linear(pigment)*.16*satin*visibility*light;
    }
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
    if(assemblyPaint<1){
      let gray=mix(dot(rgb,vec3f(.299,.587,.114)),.52,.30);
      rgb=mix(vec3f(gray),rgb,assemblyPaint);
      radiance*=assemblyPaint;
    }
    if(carId>0){
      let car=view.cars[carId-1u];
      let dissolve=car.suspension.z;
      if(dissolve>0){
        let local=turnY(input.point-car.current.xyz,-car.current.w);
        let cell=floor((local+vec3f(.05))/.18);
        let threshold=.15+.84*variation(cell.xz+cell.y*vec2f(6.97,9.47));
        if(dissolve>=threshold){discard;}
        let gray=dot(rgb,vec3f(.299,.587,.114));
        rgb=mix(rgb,vec3f(gray)*vec3f(.76,.96,1.04),smoothstep(0,.29,dissolve));
        radiance*=1-smoothstep(0,.23,dissolve);
      }
    }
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
          (.70+max(0,dot(n,normalize(vec3f(.20,.155,.955))))*.30);
        return vec4f(mix(cloudNight,skyRadiance(-facing),smoothstep(28,375,distance)*.73),alpha);
      }
      var pools=0.0;
      var wallPools=0.0;
      let city=view.night.y==3;
      if(distance<105 && (n.y>.01 || city)) {
        for(var i=0u;i<${ge}u;i++){
          let lamp=view.street[i];
          if(lamp.w<=0){continue;}
          let delta=input.point-lamp.xyz;
          let radius=1-smoothstep(1.25,8.4,length(delta.xz));
          let height=1-smoothstep(.75,4.8,abs(input.point.y));
          pools+=lamp.w*radius*radius*height;
          if(city){
            let lift=1-smoothstep(.5,8.0,abs(delta.y));
            let face=max(0,dot(n,-normalize(delta+vec3f(0,.001,0))));
            wallPools+=lamp.w*radius*lift*face*(1-slope);
          }
        }
      }
      var ambient=linear(rgb)*vec3f(.15,.21,.34)+vec3f(.006,.010,.024);
      var mist=vec3f(.019,.035,.075);
      if(view.night.y==1){mist=vec3f(.065,.021,.027);}
      if(view.night.y==3){
        ambient=linear(rgb)*vec3f(.24,.20,.36)+vec3f(.011,.006,.026);
        mist=vec3f(.042,.016,.095);
      }
      let street=linear(pigment)*vec3f(1.03,.68,.34)*
        (min(pools,1.45)*max(.14,n.y)+min(wallPools,1)*1.45);
      let nightFog=.86*smoothstep(70,565,distance);
      return vec4f(mix(ambient+street+radiance*.68,mist,nightFog),alpha);
    }
    if(style==26){discard;}
    if(style==6){
      let air=.045+smoothstep(65.0,420.0,distance)*.54+
        smoothstep(.38,.92,sheen)*.10;
      var cloud=linear(rgb);
      if(view.night.y==1){cloud*=vec3f(.56,.26,.22);}
      if(view.visual.x>.5){cloud=linear(mix(vec3f(.19,.24,.30),vec3f(.34,.40,.45),slope));}
      return vec4f(mix(cloud,skyRadiance(-facing),air),alpha);
    }
    var haze=.83*smoothstep(56.0,575.0,distance);
    var aerial=linear(vec3f(.56,.77,.89));
    if(view.night.y==1){
      haze=.64*smoothstep(86.0,670.0,distance);
      aerial=linear(vec3f(.56,.24,.23));
    }
    if(view.night.y==4){
      haze=.72*smoothstep(24.0,420.0,distance);
      aerial=linear(vec3f(.69,.68,.53));
      if(distance<150.0 && style!=3 && style!=16){
        radiance+=vec3f(.35,.22,.083)*lightThroughCanopy(-facing,distance);
      }
    }
    if(view.visual.x>.5){
      let lowMist=1-smoothstep(2.0,39.0,input.point.y);
      haze=max(haze,(.58+.27*lowMist)*smoothstep(24.0,260.0,distance));
      aerial=linear(vec3f(.55,.62,.67));
    }
    var distant=mix(linear(rgb)+radiance+vec3f(.055,.14,.18)*assemblyLight,aerial,haze);
    if(distance>550.0){
      distant=mix(distant,skyRadiance(-facing),smoothstep(550.0,1090.0,distance));
    }
    return vec4f(distant,alpha);
  }
  let haze=smoothstep(34,145,input.distance);
  return vec4f(mix(linear(rgb)+radiance,linear(vec3f(.55,.77,.90)),haze*.73),alpha);
}
`,It=e=>`
@group(0) @binding(0) var sceneColor: texture_2d<f32>;
@group(0) @binding(1) var geometryDepth: texture_depth_2d;
struct PostEffects { scene: vec4f, pixelArt: f32, rain: f32, time: f32 };
@group(0) @binding(2) var<uniform> post: PostEffects;

@vertex fn fullscreen(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let corners=array(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
  return vec4f(corners[index],0,1);
}

fn eyeDepth(pixel: vec2i) -> f32 {
  let limit=vec2i(textureDimensions(geometryDepth))-1;
  let d=textureLoad(geometryDepth,clamp(pixel,vec2i(0),limit),0);
  return ${e?`(${ye}*${xe})/(${ye}+d*(${xe}-${ye}))`:".1000501/(1.000501-d)"};
}

fn contactSide(pixel: vec2i, delta: vec2i, center: f32) -> f32 {
  let a=clamp(eyeDepth(pixel+delta)-center,-.65,.65);
  let b=clamp(eyeDepth(pixel-delta)-center,-.65,.65);
  let local=1-smoothstep(.24,.65,max(-a,-b));
  return smoothstep(.055,.22,-a-b)*local;
}

fn rainStreak(pixel: vec2f, size: vec2f, grid: vec2f, speed: f32, seed: f32) -> f32 {
  let skew=vec2f(pixel.x+pixel.y*.24,pixel.y);
  let lane=floor(skew.x/grid.x);
  let delay=fract(sin(lane*91.23+seed)*43758.54);
  let t=skew.y/grid.y+delay-post.time*speed;
  let cell=floor(t);
  let noise=fract(sin(lane*37.61+cell*53.17+seed)*18467.85);
  let x=fract(skew.x/grid.x);
  let across=abs(x-(.18+.64*noise))*grid.x*size.x;
  let streak=(1-smoothstep(.35,1.35,across))*smoothstep(.02,.09,fract(t))*
    (1-smoothstep(.16+noise*.15,.26+noise*.15,fract(t)));
  return streak*step(.34,noise);
}

@fragment fn toneMap(@builtin(position) point: vec4f) -> @location(0) vec4f {
  let size=vec2i(textureDimensions(sceneColor))-1;
  let pixelArt=post.pixelArt>.5;
  let outputPixel=vec2i(point.xy);
  let cell=outputPixel/2;
  let pixel=select(outputPixel,min(cell*2+1,size),pixelArt);
  let effect=post.scene;
  let center=eyeDepth(pixel);
  var contact=0.0;
  if (center<47) {
    let scale=i32(clamp(round(47/center),1,6));
    let occlusion=contactSide(pixel,vec2i(scale,scale),center)+
      contactSide(pixel,vec2i(-scale,scale),center);
    contact=occlusion*(1-smoothstep(25,47,center));
  }
  let frame=(vec2f(pixel)+.5)/vec2f(size+1);
  let edge=smoothstep(.23,.49,abs(frame.x-.50));
  let field=frame-vec2f(.50,.43);
  var base=textureLoad(sceneColor,pixel,0).rgb;
  let rush=effect.x*.007+effect.y*.010;
  if(effect.w>.5 && rush>.0005 && edge>.01 && center>4.0){
    // Smear the passing scenery away from the vanishing point while keeping the car and road ahead sharp.
    let travel=field*vec2f(size+1)*edge*rush;
    var smear=vec3f(0);
    for(var tap=1;tap<=3;tap++){
      let sampleAt=clamp(pixel-vec2i(round(travel*f32(tap)*.60)),vec2i(0),size);
      let depthWeight=1-smoothstep(.055,.24,abs(center-eyeDepth(sampleAt))/center);
      smear+=(textureLoad(sceneColor,sampleAt,0).rgb-base)*depthWeight;
    }
    base+=smear*(edge*smoothstep(4,10,center)*(.07*effect.x+.115*effect.y));
  }
  let rgb0=base*(1-mix(.20,.25,effect.z)*contact);
  let radius=select(1,i32(clamp(round(f32(size.y)/540),1,3)),effect.z>.5);
  let offsets=array(vec2i(3,0),vec2i(-3,0),vec2i(0,3),vec2i(0,-3),
                    vec2i(6,6),vec2i(-6,6),vec2i(6,-6),vec2i(-6,-6));
  var halo=vec3f(0);
  for(var tap=0u;tap<8u;tap++){
    let sample=textureLoad(sceneColor,clamp(pixel+offsets[tap]*radius,vec2i(0),size),0).rgb;
    let peak=max(sample.r,max(sample.g,sample.b));
    let spill=sample*(smoothstep(1.06,1.56,peak)*.15);
    halo+=max(sample-vec3f(1.58),vec3f(0))+spill*effect.z;
  }
  let rgb=rgb0+halo*.021;
  let peak=max(rgb.r,max(rgb.g,rgb.b));
  let shoulder=max(peak-.83,0);
  let mapped=.83+.17*(1-exp(-shoulder/.17));
  let display=rgb*min(1,mapped/max(peak,.00001));
  var srgb=select(display*12.92,1.055*pow(display,vec3f(1.0/2.4))-.055,display>vec3f(.0031308));
  if(post.rain>.0){
    let resolution=vec2f(size+1);
    let frameInHeights=frame*vec2f(resolution.x/resolution.y,1);
    let fine=rainStreak(frameInHeights,vec2f(resolution.y),vec2f(.020,.074),9.8,5.0);
    let near=rainStreak(frameInHeights,vec2f(resolution.y),vec2f(.048,.17),6.1,13.0);
    let exposed=smoothstep(1.4,5.6,center);
    srgb=mix(srgb,srgb*vec3f(.86,.92,.98),post.rain*.78);
    srgb=mix(srgb,vec3f(.68,.83,.96),(fine*.22+near*.35)*exposed*post.rain);
  }
  if(pixelArt){
    let bayer=array(0.0,8.0,2.0,10.0,12.0,4.0,14.0,6.0,3.0,11.0,1.0,9.0,15.0,7.0,13.0,5.0);
    let threshold=(bayer[(cell.y%4)*4+cell.x%4]+.5)/16.0;
    let levels=47.0;
    return vec4f(floor(clamp(srgb,vec3f(0),vec3f(1))*levels+threshold)/levels,1);
  }
  return vec4f(srgb,1);
}
`,jt=e=>Math.hypot(...e),_e=e=>e.map(s=>s/jt(e)),mt=([e,s,a],[l,f,c])=>[s*c-a*f,a*l-e*c,e*f-s*l],Oe=6;function Yt(e,s,a,l,f,c,t,m,g,w,x){let y=[],u=[],M=(h,r=h)=>{let o=(r[0]-a[0])**2+(r[1]-a[1])**2+(r[2]-a[2])**2;y.push({depth:o,values:h})};for(let[h,r,o,z,n,v]of w)M([h,r,o,z,n,16,v,0]);for(let[h,r,o,z,n,v,b]of x)M([h,r,o,z,n,21,v,b]);let P=1.28;for(let h=0;h<e.length;h++){let{origin:[r,o,z],direction:[n,v]}=e[h],b=c?.[Math.floor(h/4)];if(!(b?.dead||b?.dissolve>.25)){if(b){let i=f[Math.floor(h/4)],d=b.yaw-i.yaw,p=Math.cos(d),S=Math.sin(d),T=r-i.origin[0],k=z-i.origin[2];r=b.x+T*p+k*S,z=b.z+k*p-T*S,n=Math.sin(b.yaw),v=Math.cos(b.yaw)}for(let i=0;i<Oe;i++){let p=((s+i*P/Oe-h*.061-Math.floor(h/4)*.23)%P+P)%P/P,S=Math.sin((h+1)*2.91+(i+1)*6.39),T=b?.load??0,k=p*(.62+.2*p+T*.53+(b?.speed??0)*.039),D=p*(.09*S+.12*p),C=r+n*k+v*D,G=z+v*k-n*D,B=o+.085*p+.36*p*p,U=.024+p*(.083+.028*S),R=b?.boosting?.34:(b?.speed>13?.49:.74)+T*.21,N=Math.min(1,p*23)*(1-p)**1.36*(.31+.11*S)*R,Q=(C-a[0])**2+(B-a[1])**2+(G-a[2])**2;y.push({depth:Q,values:[C,B,G,U,N,0,0,0]})}if(b?.boosting){let i=Math.sin(s*96+h*2.31);for(let d=0;d<4;d++){let p=.09+d*(.141+.022*i),S=r+n*p,T=z+v*p,k=o+d*(.005+i*.007),D=(S-a[0])**2+(k-a[1])**2+(T-a[2])**2;y.push({depth:D,values:[S,k,T,(.082+i*.009)*(1-d*.16),.96-d*.17,1,1-d*.29,b.yaw]})}}}}for(let h of t?.particles??[]){let r=h.age/h.life,o=h.kind===2||h.kind===5||h.kind===15,z=(h.x-a[0])**2+(h.y-a[1])**2+(h.z-a[2])**2,n=h.kind===6,v=h.kind===7?Math.min(1,5*(1-r)):n?.32*Math.min(1,r*11)*(1-r)**1.55:(h.kind===4?.31:o?.57:.95)*(1-r)**(o?1.45:.85);y.push({depth:z,values:[h.x,h.y,h.z,h.size*(n?1+r*2.6:o?1+r*1.55:1),v,h.kind,h.shape,h.yaw]})}for(let{index:h,point:r,age:o,life:z,rocket:n}of t?.flashes??[]){let v=c[h],b=1-o/z,i=[v.x,r[1]+f[h].origin[1],v.z];M(n?[...r,.102*(.7+b*.3),b,41,.24*(.65+b*.35),h]:[...r,.13,.95*b**.85,42,.1508,h],i)}for(let[h,r]of(t?.cargo??[]).entries()){if(!r)continue;let o=c[h];if(o.dissolve>.25||Math.hypot(o.x-a[0],o.z-a[2])>65)continue;let{cargoMount:{position:z,parts:n},cargoScale:v,origin:b}=f[h],i=Math.cos(o.yaw),d=Math.sin(o.yaw),p=Math.cos(r.lean),S=Math.sin(r.lean),T=o.roll??0,k=o.pitch??0,D=Math.cos(T),C=Math.sin(T),G=Math.cos(k),B=Math.sin(k),U=Math.min(1,Math.abs(r.vx)*.64+Math.abs(r.lean)*2.5),R=Math.min(.045,Math.abs(r.vx)*.029)*Math.abs(Math.sin(s*24+h));for(let[N,Q,j,Y,ae,I,H]of n){let W=Q-.25,V=Math.abs(N)>.14&&Q<.35?Math.sin(s*27+h+N*2)*.05*U:0,O=(z[0]+r.x+N*p-W*S)*v[0],te=(z[1]+.25+R+N*S+W*p+V)*v[1]-.34,ne=(z[2]+r.z+j)*v[2],$=O*D-te*C,ie=O*C+te*D,re=ne*G+ie*B,oe=[Y,ae,I].map((J,L)=>Math.max(1,Math.round(J*v[L]*100))),de=oe[0]|oe[1]<<5|oe[2]<<10;M([o.x+$*i+re*d,b[1]+.34+ie*G-ne*B,o.z+re*i-$*d,.01,de,20,H,o.yaw])}}if(m){for(let[r,o]of c.entries())if(!(o.dead||Math.hypot(o.x-a[0],o.z-a[2])>74)){if(!o.civilian)for(let[z,n]of Object.entries(dt)){if(!o.equipped?.[z])continue;let[v,b,i]=vt(f[r].weaponMounts,o,z);for(let[d,p,S,T,k,D,C]of n){let G=Math.round(T*100)|Math.round(k*100)<<5|Math.round(D*100)<<10;u.push([v+d,b+p,i+S,.01,G,z==="gun"?43:40,C,r])}}if(!(o===c[0]||o.health===o.maxHealth||Math.hypot(o.x-a[0],o.z-a[2])>34))for(let z=0;z<6;z++){let n=(z-2.5)*.2;M([o.x+Math.cos(g)*n,1.97,o.z-Math.sin(g)*n,.095,1,11,(z+.3)/6<o.health/o.maxHealth?7661212:3423046,g])}}for(let r of m.shots){let o=Math.atan2(r.nx,r.nz);if(r.kind==="mine"){let z=r.halfWidth,n=r.armed?Math.sin(r.age*15)>-.25?16734263:9189426:16762737;for(let v=0;v<7;v++){let b=(v-3)*z*2/7,i=r.x+r.nz*b,d=r.z-r.nx*b;M([i,.055,d,z/7,1,13,v%2?4936542:3160129,o]),M([i,.13,d,.083,1,8,v%2?12291145:9937320,o]),(v===0||v===3||v===6)&&M([i,.213,d,.051,1,10,n,o])}}else if(r.kind==="rocket"){let z=r.travel??.8;if(z<.045)continue;let n=r.y??1.06,v=(b,i,d,p,S=1)=>M([r.x-r.nx*b,n,r.z-r.nz*b,i,S,d,p,o]);v(Math.min(z*.55,.075),Math.min(.075,z*.44),8,15096120),z>.3&&v(.19,Math.min(.138,(z-.24)*.62),8,16049095),z>.54&&v(.35,Math.min(.16,(z-.39)*.81),8,16049095),z>.62&&v(.49,.102,8,10767924);for(let b=0;b<4;b++){let i=.65+b*.16;z>i+.1&&v(i,.12-b*.02,12,.95-b*.22,.98-b*.18)}}else M([r.x,r.y??.97,r.z,.07,.95,9,16768133,o])}let h=m.drops.map(r=>({item:r,distance:Math.hypot(r.x-a[0],r.z-a[2])})).filter(({distance:r})=>r<110).sort((r,o)=>r.distance-o.distance);for(let[r,{item:o,distance:z}]of h.entries()){let n=o.weapon?1:.79,v=o.age*1.55,b=.31+Math.sin(o.age*3.5)*.065,i=Math.cos(v),d=Math.sin(v),{color:p,glyph:S}=ht[o.kind],T=16771500,k=o.kind==="repair",D=(C,G,B,U,R,N)=>M([o.x+(C*i+B*d)*n,b+G*n,o.z+(B*i-C*d)*n,U*n,1,R,N,v]);M([o.x,.022,o.z,.51*n,.48,11,p,v]),D(0,0,0,.36,13,1978422),D(0,.14,0,.374,13,T),D(0,.24,0,.382,13,3294025),D(0,.35,0,o.weapon?.34:.26,13,k?2251078:p);for(let C of[-1,1])for(let G of[-1,1])D(C*.29,.08,G*.29,.086,8,p),D(C*.29,.25,G*.29,.086,8,p);if(o.kind==="gun")for(let C of[-.125,.125])D(C,.47,0,.113,14,p);else if(o.kind==="ammo"||o.kind==="mine")for(let C of[-.19,0,.19])D(C,.45,0,.082,8,p),D(C,.55,0,.072,8,o.kind==="ammo"?T:p),o.kind==="mine"&&D(C,.63,0,.043,8,T);else if(k)for(let[C,G]of S.entries())for(let B=0;B<G.length;B++)G[B]==="1"&&D((B-3.5)*.065,.44,(C-3)*.065,.039,8,p);else{let C={rocket:[[0,-2],[-1,-1],[0,-1],[1,-1],[0,0],[0,1]],nitro:[[0,-2],[0,-1],[-1,0],[0,0],[1,0],[0,1],[-1,2]]}[o.kind];for(let[G,B]of C)D(G*.105,.462,B*.105,.062,10,T)}if(r<8&&z<66){let C=b+.9*n,G=Math.sin(g),B=Math.cos(g),U=(N,Q,j,Y,ae,I)=>M([o.x+N*B+j*G,C+Q,o.z-N*G+j*B,Y,1,ae,I,g]);U(0,0,0,.367,17,p),U(0,0,.042,.327,17,1123117);let R=k?.073:.066;S.forEach((N,Q)=>{for(let j=0;j<N.length;j++)N[j]==="1"&&U((j-3.5)*R,(3-Q)*R,.078,R*.49,18,p)})}}}y.sort((h,r)=>r.depth-h.depth);let A=Math.min(u.length,l.length/8),F=Math.min(y.length,l.length/8-A);for(let h=0;h<A;h++)l.set(u[h],h*8);for(let h=0;h<F;h++)l.set(y[h].values,(h+A)*8);return{mounted:A,smoke:F}}async function xt(e,s,{width:a,height:l,format:f,studio:c=!1,race:t=!1}){let w=t?1129468467:1129469491,x=new Map;function y(J,L){let le=new DataView(L);if(le.byteLength<24||le.getUint32(0)!==w)throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");let ce=le.getUint32(4,!0),we=Array.from({length:4},(pe,ve)=>le.getUint32(8+ve*4,!0));if(we.some(pe=>pe%3)||we.reduce((pe,ve)=>pe+ve,0)!==ce||L.byteLength!==24+ce*56)throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430");if(!ce){u(J);return}let Se=e.createBuffer({size:ce*56,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(Se,0,L,24),u(J),x.set(J,{vertices:Se,ranges:we})}function u(J){x.get(J)?.vertices.destroy(),x.delete(J)}y("base",s);let M=new Float32Array(Ee+8),P=new Float32Array(8),A=e.createBuffer({size:M.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),F=e.createBuffer({size:P.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h,r,o="rgba16float",z=e.createTexture({size:[a,l],format:o,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),n={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},v=t?{format:"depth32float",depthWriteEnabled:!0,depthCompare:"greater"}:n,b=e.createTexture({size:[a,l],format:v.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),i=e.createTexture({size:[2048,2048],format:n.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),d=e.createShaderModule({code:Nt}),p=e.createShaderModule({code:It(t)}),S={module:d,entryPoint:"surface",buffers:[{arrayStride:56,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x4"},{shaderLocation:3,offset:40,format:"float32x4"}]}]},T={module:d,entryPoint:"color",targets:[{format:o}]},k={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},D={module:d,entryPoint:"exhaust",buffers:[{arrayStride:32,stepMode:"instance",attributes:[{shaderLocation:0,offset:0,format:"float32x4"},{shaderLocation:1,offset:16,format:"float32x4"}]}]},[C,G,B,U,R,N,Q]=await Promise.all([e.createRenderPipelineAsync({layout:"auto",vertex:S,depthStencil:v,fragment:T}),e.createRenderPipelineAsync({layout:"auto",vertex:S,primitive:{cullMode:"back"},depthStencil:{...v,depthWriteEnabled:!1},fragment:{...T,targets:[{format:o,blend:k}]}}),e.createRenderPipelineAsync({layout:"auto",vertex:{...S,entryPoint:"shadow"},depthStencil:n}),e.createRenderPipelineAsync({layout:"auto",vertex:{module:d,entryPoint:"sky"},fragment:{module:d,entryPoint:"skyColor",targets:[{format:o}]},depthStencil:{...v,depthWriteEnabled:!1,depthCompare:"always"}}),e.createRenderPipelineAsync({layout:"auto",vertex:{module:p,entryPoint:"fullscreen"},fragment:{module:p,entryPoint:"toneMap",targets:[{format:f}]}}),e.createRenderPipelineAsync({layout:"auto",vertex:D,primitive:{cullMode:"back"},depthStencil:{...v,depthWriteEnabled:!1},fragment:{...T,targets:[{format:o,blend:k}]}}),t?e.createRenderPipelineAsync({layout:"auto",vertex:D,primitive:{cullMode:"back"},depthStencil:v,fragment:T}):null]),j={binding:0,resource:{buffer:A}},Y=(J,L)=>e.createBindGroup({layout:J.getBindGroupLayout(0),entries:L}),ae=Y(B,[j]),I=Y(U,[j]),H=[j,{binding:1,resource:i},{binding:2,resource:e.createSampler({compare:"less-equal",minFilter:"linear",magFilter:"linear"})}],W=Y(C,H),V=Y(G,H),O=Y(N,H),te=t?Y(Q,H):null,ne=Y(R,[{binding:0,resource:z},{binding:1,resource:b},{binding:2,resource:{buffer:F}}]),$=!1,ie,re;function oe(J,L=1){return{view:J,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:L}}function de(J,L,le=0,ce,{blur:we=!0,headlights:Se=!0,night:pe=!1,combat:ve,fireworks:wt=[],previewBlocks:Xe=[],courseReveal:bt=1,pixelArt:zt=!1,rain:Pe=!1}={}){let Ne=t&&!!L.raceCars;if(Ne&&!r&&(r=ut(L.voxelShells,L.raceCars,(E,{data:q,ranges:K})=>{let _="car-shell-"+E,Z=x.get(_);if(!Z||Z.capacity<q.byteLength){Z?.vertices.destroy();let Be=Math.max(56,Math.ceil(q.byteLength*1.2/56)*56);Z={vertices:e.createBuffer({size:Be,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),capacity:Be,ranges:K},x.set(_,Z)}Z.ranges=K,q.byteLength&&e.queue.writeBuffer(Z.vertices,0,q)}),h=st(ke,r)),!$){let E=_e(L.keyDirection),q=_e(L.fillDirection),K=_e(mt([0,1,0],E)),_=mt(E,K);M.set([...E,l,...K,a,..._,Number(c),...q,0],16)}let{right:Ze,up:Je,back:kt,eye:Te}=at({camDist:L.dist,camTarget:L.target},L.yaw,L.pitch,1),Ke=L.orthoHeight?2/L.orthoHeight:1/Math.tan(L.fov*.5),Qe=L.roll??0,et=Math.cos(Qe),tt=Math.sin(Qe),Mt=Ze.map((E,q)=>E*et+Je[q]*tt),St=Je.map((E,q)=>E*et-Ze[q]*tt);if(M.set([...Mt,Ke*l/a,...St,Ke,...kt,+!!L.orthoHeight,...Te,-L.pitch*.9],0),M[31]=le,M.set([L.target[0],0,L.target[2],bt],Ee),t){let E=ce[0];M.set([1,E.x-Math.sin(E.yaw)*22,E.z-Math.cos(E.yaw)*22,Number(Ne&&Se)],32),M[ze]=Number(pe),M[ze+1]=L.theme??0,M.fill(0,ze+4,Ee);let q=pe||Pe?(L.streetLights??[]).map(_=>[..._,1]):[];for(let[_,Z,Be,it]of L.glowSources??[])q.push([_,Z,Be,-it]);q.map(_=>({point:_,distance:Math.hypot(_[0]-Te[0],_[2]-Te[2])})).filter(({distance:_,point:Z})=>_<(Z[3]<0?70:104)).sort((_,Z)=>_.distance-Z.distance).slice(0,ge).forEach(({point:_},Z)=>M.set(_,ze+4+Z*4))}M[Ee+4]=Number(Pe);let nt=t&&!pe&&!Pe&&(L.theme??0)===0;P[4]=Number(zt),P[5]=Pe?1-(L.rainCover??0):0,P[6]=le,Ne?(h.update(le,L,ce,ve),r.flush(),ce.forEach((E,q)=>{let{origin:K,yaw:_}=L.raceCars[q],Z=E.reverse?-1:E.braking??0;M.set([...K,_,E.x,E.dead?-100:K[1],E.z,E.yaw,E.wheel,E.steer,Z,E.signal??0,E.roll??0,E.pitch??0,E.dissolve??0,r.brokenLights(q)],36+q*16)}),P.set(h.post(we,nt))):t&&P.set([0,0,Number(nt),0]),e.queue.writeBuffer(F,0,P),e.queue.writeBuffer(A,0,M);let be=0,De=0;if(!c&&(L.exhaust?.length||Xe.length)){let E=L.exhaust??[];if(!ie){let q=L.raceCars?.reduce((K,_)=>K+(_.cargoMount?.parts.length??0),0)??0;re=new Float32Array((E.length*(Oe+(t?4:0))+(h?.capacity??0)+(t?680:0)+q)*8),ie=e.createBuffer({size:re.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}({mounted:be,smoke:De}=Yt(E,le,Te,re,L.raceCars,ce,h,ve,L.yaw,wt,Xe)),e.queue.writeBuffer(ie,0,re,0,(be+De)*8)}let Ce=e.createCommandEncoder();if(t||!$){let E=Ce.beginRenderPass({colorAttachments:[],depthStencilAttachment:oe(i)});E.setPipeline(B),E.setBindGroup(0,ae);for(let{vertices:q,ranges:[K]}of x.values())K&&(E.setVertexBuffer(0,q),E.draw(K));E.end(),$=!0}let X=Ce.beginRenderPass({colorAttachments:[{view:z,loadOp:"clear",storeOp:"store"}],depthStencilAttachment:oe(b,t?0:1)});X.setPipeline(U),X.setBindGroup(0,I),X.draw(3),X.setPipeline(C),X.setBindGroup(0,W);for(let{vertices:E,ranges:[q,K]}of x.values())!q&&!K||(X.setVertexBuffer(0,E),X.draw(q+K));be&&(X.setPipeline(Q),X.setBindGroup(0,te),X.setVertexBuffer(0,ie),X.draw(36,be)),X.setPipeline(G),X.setBindGroup(0,V);for(let{vertices:E,ranges:[q,K,_,Z]}of x.values())!_&&!Z||(X.setVertexBuffer(0,E),_&&X.draw(_,1,q+K),Z&&X.draw(Z,1,q+K+_));De&&(X.setPipeline(N),X.setBindGroup(0,O),X.setVertexBuffer(0,ie),X.draw(36,De,0,be)),X.end();let Ae=Ce.beginRenderPass({colorAttachments:[{view:J,loadOp:"clear",storeOp:"store"}]});Ae.setPipeline(R),Ae.setBindGroup(0,ne),Ae.draw(3),Ae.end(),e.queue.submit([Ce.finish()])}return{draw:de,addSection:y,removeSection:u,replaceWorld(J){y("base",J),$=!1},replaceFleet(J){y("fleet",J);for(let L=0;L<ke;L++)u("car-shell-"+L);h=void 0,r=void 0,ie?.destroy(),ie=void 0,re=void 0,$=!1},resetRaceEffects(){h?.reset(),r?.reset()}}}var $e,Fe,Me,he,He,Ue,Ge,We,gt=-1/0;function yt(e){$e.draw(Fe.getCurrentTexture().createView(),Me,(e-We)/1e3)}function Re(){if(He||!$e||Ge)return;He=!0;let e=async()=>{let s=Me;try{let a=performance.now();!Ge&&(Ue||a-gt>=31)&&(yt(a),gt=a,await he.queue.onSubmittedWorkDone())}catch(a){Ge=!0,self.postMessage({error:a.message})}finally{He=!1,(!Ue||s!==Me)&&Re()}};typeof requestAnimationFrame=="function"?requestAnimationFrame(e):setTimeout(e,16)}async function Vt(e){let s=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!s)throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");he=await s.requestDevice(),he.addEventListener("uncapturederror",m=>self.postMessage({error:m.error.message})),he.lost.then(({message:m})=>self.postMessage({error:m||"\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 GPU \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E"}));let a=e.model,l=["scarlet","sakura","farm","canyon","safari"].includes(a)?a:"scarlet",f=e.studio?"./inspect/"+l+(e.includePilot===!1?"/car-empty.bin.gz":"/car.bin.gz"):"./scene.bin.gz",c=await fetch(f,{signal:AbortSignal.timeout(12e3)});if(!c.ok)throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");let t=navigator.gpu.getPreferredCanvasFormat();if(Fe=e.canvas.getContext("webgpu"),!Fe)throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u043E\u0442\u043E\u043A\u0435");Fe.configure({device:he,format:t,alphaMode:"opaque"}),Me=e.camera,Ue=e.studio,$e=await xt(he,await new Response(c.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),{width:e.canvas.width,height:e.canvas.height,format:t,studio:e.studio}),We=performance.now(),yt(We),await he.queue.onSubmittedWorkDone(),self.postMessage({ready:!0}),Ue||Re()}self.onmessage=({data:e})=>{e.canvas?Vt(e).catch(s=>self.postMessage({error:s.message})):e.camera?(Me=e.camera,Re()):typeof e.paused=="boolean"&&(Ge=e.paused,Re())};
