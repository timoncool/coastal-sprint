var Ot=86*Math.PI/180;function rt(e,o,i,l){let f=e.camDist/l,c=[Math.cos(i)*Math.sin(o),Math.sin(i),Math.cos(i)*Math.cos(o)],t=Math.hypot(c[0],c[2]),m=[c[2]/t,0,-c[0]/t],x=[c[1]*m[2]-c[2]*m[1],c[2]*m[0]-c[0]*m[2],c[0]*m[1]-c[1]*m[0]],[w,g,y]=e.camTarget;return{eye:[w+f*c[0],g+f*c[1],y+f*c[2]],right:m,up:x,back:c,distance:f}}var lt=e=>Math.max(0,Math.min(1,e));function ct(e,o){let i=[],l=[],f=[],c=[],t,m=0,x=0,w=0,g=new Map;function y(h,s,r,b){if(!r||s.dead){f[h]=void 0;return}let n=f[h];(!n||n.generation!==s.generation)&&(n={generation:s.generation,x:0,z:0,vx:0,vz:0,lean:0},f[h]=n);let[d,z]=r.travel,a=(s.steer??0)*Math.min(20,(s.speed??0)**2*.056),v=Math.max(-4,Math.min(4,(s.acceleration??0)*.25));n.vx+=(a-n.x*9-n.vx*3.7)*b,n.vz+=(v-n.z*12-n.vz*4.8)*b,n.x+=n.vx*b,n.z+=n.vz*b,Math.abs(n.x)>d&&(n.x=Math.sign(n.x)*d,n.vx*=-.26),Math.abs(n.z)>z&&(n.z=Math.sign(n.z)*z,n.vz*=-.26);let p=Math.max(-.32,Math.min(.32,n.vx*.19+a*.018));n.lean+=(p-n.lean)*(1-Math.exp(-b*10))}function u(h,s,r,b,n,d,z,a,v,p=0,S=.65,T=0){i.length===420&&i.shift(),i.push({x:h,y:s,z:r,kind:b,vx:n,vy:d,vz:z,size:a,life:v,yaw:p,shape:S,spin:T,age:0})}function M(h,s,r,b,n,d){if(!o)return;let z=Math.cos(r.yaw),a=Math.sin(r.yaw),v=s.x-r.x,p=s.z-r.z,S=[v*z-p*a,(d?.43:.5)+n*.19-b.origin[1],v*a+p*z],T=[s.nx*z-s.nz*a,0,s.nx*a+s.nz*z],k=o.strike(h,S,T,n,d),C=k;if(!d&&n>.52){let I=new Map;for(let Y of k){let ae=Y.door?.17:.095,j=Y.pos.map(W=>Math.floor(W/ae)).join(",")+","+Y.material+","+ +!!Y.door,H=I.get(j);if(H){H.cells++;continue}I.set(j,{...Y,cells:1})}C=[...I.values()]}let D=Math.min(C.length,d?3:Math.round(9+n*35)),G=r.roll??0,L=r.pitch??0,U=Math.cos(G),R=Math.sin(G),N=Math.cos(L),Q=Math.sin(L);for(let I=0;I<D;I++){let Y=C[Math.floor((I+.5)*C.length/D)],[ae,j,H]=Y.pos,W=ae*U-(j-.34)*R,q=ae*R+(j-.34)*U,O=H*N+q*Q,te=b.origin[1]+.34+q*N-H*Q,ne=r.x+W*z+O*a,$=r.z+O*z-W*a,re=++m,oe=Math.sin(re*7.13),ie=.5+.5*Math.sin(re*2.91),he=.58+n*4.7+ie*1.5,we=(r.vx??0)*(.24+.18*ie)-s.nx*he+s.nz*oe*(2+n*4),J=(r.vz??0)*(.24+.18*ie)-s.nz*he-s.nx*oe*(2+n*4);u(ne,te,$,7,we,.6+ie*(1.8+n*3.8),J,Math.min(Y.door?.16:.074,Y.size*Math.cbrt(Y.cells??1)*(d?.5:.54+n*ie)),.9+ie*1.45,re*.43,Y.glass?9947093:b.palette[Y.material][0],oe*9.2)}}function P(h,s,r,b,n=.31){for(let d=0;d<b;d++){let z=Math.sin(++m*2.42),a=1.7+r*2.6+Math.abs(z)*1.7,v=(s.vx??0)*.28+h.nx*a-h.nz*z*1.6,p=(s.vz??0)*.28+h.nz*a+h.nx*z*1.6;u(h.x,n+z*.09,h.z,3,v,.65+Math.abs(z)*(1.28+2.3*r),p,.023+r*.015,.14+Math.abs(z)*.17,Math.atan2(v,p),.86+r*.78)}}function A(h,s,r){let b=new Map;for(let n of h?.shots??[]){if(n.kind!=="rocket"||n.travel<.75)continue;let d=n.x-n.nx*.75,z=n.z-n.nz*.75,a=g.get(n.id),v=a?Math.hypot(d-a.x,z-a.z):1;if(v<.32){b.set(n.id,a);continue}let p=a?Math.min(5,Math.ceil(v/.49)):1;for(let S=1;S<=p;S++){let T=S/p,k=Math.sin(++m*4.89),C=a?a.x+(d-a.x)*T:d,D=a?a.z+(z-a.z)*T:z;u(C+k*.067,n.y??1.06,D,15,-n.nx*.48,.32+k*.09,-n.nz*.48,.092+Math.abs(k)*.053,.48+Math.abs(k)*.23,m*.6)}b.set(n.id,{x:d,z})}g=b;for(let n of h?.effects??[]){let d=r[n.index];if(n.kind==="bulletHit"||n.kind==="blastHit"){let k=n.kind==="bulletHit"?.19:.66;M(n.index,n,d,s.raceCars[n.index],k,!1),P(n,d,k,n.kind==="bulletHit"?4:12,n.y??.56)}if(n.kind==="muzzle"||n.kind==="launch"){let k=n.kind==="launch",C=k?.072:.065,D=n.age??0;n.muzzle&&D<C&&d&&!d.dead&&d.generation===n.generation&&l.push({index:n.index,point:n.muzzle,generation:n.generation,rocket:k,life:C,age:D})}if(n.kind==="mineDrop"&&P(n,{},.26,5,.13),n.kind==="railHit"&&P(n,{},.24,3,n.y??.65),n.kind==="pickup")for(let k=0;k<9;k++)u(n.x,.58,n.z,7,Math.cos(k)*2,1.2+Math.sin(k),Math.sin(k)*2,.043,.32,k,11075558,3);if(!["rocketBlast","mineBlast","wreck"].includes(n.kind))continue;let z=n.kind==="wreck",a=n.kind==="mineBlast",v=a?.2:n.y??.77;u(n.x,v,n.z,12,0,.95,0,z?.97:a?.48:.79,.14,0,.98);for(let k=0;k<(z?24:18);k++){let C=k*2.399+n.id*.8,D=2.3+k%5*1.02,G=a?(k%7/6-.5)*n.halfWidth*2:0,L=a?n.x+n.nz*G:n.x,U=a?n.z-n.nx*G:n.z,R=Math.cos(C),N=Math.sin(C);u(L,v+k%3*.14,U,k%3===0?12:15,R*D,.8+k%4*(a?.69:1.22),N*D,.16+k%4*.065,.31+k%5*.19,C,.35),u(L,v+.06,U,3,R*(D+4),1.4+k%4*.93,N*(D+4),.037+k%3*.01,.28+k%5*.047,C,1.22),k%2===0&&u(L,.084,U,2,R*7,.13,N*7,.17,.44,C)}if(!z)continue;let p=s.raceCars[n.index],S=Math.sin(d.yaw),T=Math.cos(d.yaw);for(let k of o.fragments(n.index,94)){let[C,D,G]=k.pos,L=C*T+G*S,U=G*T-C*S,R=++m*2.399,N=2+3*(.5+.5*Math.sin(m*2.7));u(n.x+L,p.origin[1]+D,n.z+U,7,L*1.7+Math.cos(R)*N,2.1+3.8*Math.abs(Math.sin(R*.77)),U*1.7+Math.sin(R)*N,.047+Math.min(.047,k.size),1.15+Math.abs(Math.cos(R))*1.45,R,p.palette[k.material][0],Math.sin(R)*11)}}}function F(h,s,r,b){let n=Math.max(0,h-(t??h)),d=Math.min(.05,n);t=h;let z=1-Math.exp(-d*9);x+=(lt((r[0].speed-18)/25)-x)*z,w+=((r[0].boostForce??+!!r[0].boosting)-w)*z;for(let a=l.length-1;a>=0;a--){let v=l[a],p=r[v.index];v.age+=n,(v.age>=v.life||!p||p.dead||p.generation!==v.generation)&&l.splice(a,1)}for(let a=i.length-1;a>=0;a--){let v=i[a];if(v.age+=d,v.age>=v.life||(v.kind===3||v.kind===19)&&v.y<.02){i.splice(a,1);continue}let p=v.kind===3||v.kind===7?1:Math.exp(-d*(v.kind===6?1.85:3.4));if(v.x+=v.vx*d,v.y+=v.vy*d,v.z+=v.vz*d,v.vx*=p,v.vz*=p,v.kind===3&&(v.vy-=d*7.4),v.kind===19&&(v.vy-=d*5.8),v.kind===7&&(v.vy-=d*9.81,v.yaw+=v.spin*d,v.y<v.size)){v.y=v.size,v.vy=v.vy<-.7?-v.vy*.34:0;let S=Math.exp(-d*15);v.vx*=S,v.vz*=S,v.spin*=S}}A(b,s,r),r.forEach((a,v)=>{y(v,a,s.raceCars[v].cargoMount,d);let p=c[v]??={smoke:0,hit:0,boost:!1,jet:0,sparkDelay:0,rearContact:[],chipDelay:0};if(p.generation!==a.generation&&(p.generation!==void 0&&o?.reset(v),p.generation=a.generation,p.hit=a.generation?a.hit:0,p.rearContact=[]),a.dead){p.hit=a.hit,p.boost=!1,p.rearContact=[];return}let S=s.raceCars[v],T=Math.sin(a.yaw),k=Math.cos(a.yaw),C=S.rearAxle,D=C?Math.hypot(C[0]-S.origin[0],C[2]-S.origin[2]):1.25,G=C?.[3]??.91,L=a.lateral??a.lane??0,U=Math.sign(L),R=a.vx??0,N=a.vz??0;a.health<33&&(p.damageSmoke??0)<=h&&(u(a.x+T*.82,.72,a.z+k*.82,5,R*.09,.48,N*.09,.115,.61),p.damageSmoke=h+.13);let Q=a.speed>6?lt(((a.slip??0)-.13)*4+(a.drift??0)*.86):0,I=a.speed>8&&Math.abs(L)+G>(a.shoulderStart??5.1),Y=s.theme===2&&a.speed>11,ae=[-1,1].map(j=>[a.x+k*j*G+T*D,a.z-T*j*G+k*D]);if(Q>.31&&!I?(ae.forEach(([j,H],W)=>{let q=p.rearContact[W];if(!q)return;let O=j-q[0],te=H-q[1],ne=Math.hypot(O,te);if(ne<.032||ne>3)return;let $=.092,re=.016+ne*.5;u(j-O*.5,.014,H-te*.5,4,0,0,0,$,1.35,Math.atan2(O,te),re/$)}),p.rearContact=ae):p.rearContact=[],p.smoke-=d,(Q>.17||I||Y)&&p.smoke<=0){for(let[j,[H,W]]of ae.entries()){if(I&&!Y&&j*2-1!==U)continue;let q=Math.sin(++m*9.17);if(Y){let O=1.75+a.speed*.062;u(H,.1,W,19,T*O+q*.65,.59+Math.abs(q)*.86,k*O-q*.42,.028+Math.abs(q)*.036,.58,m*.72),Math.abs(q)>.37&&u(H+q*.09,.14,W,19,T*O-q*.93,.97,k*O+q*.32,.035,.42)}else u(H,.11,W,I?2:5,R*.09+T*.58+q*.72,.34+Math.abs(q)*.24,N*.09+k*.58,.079+Math.abs(q)*.062,I?.79:.64),Math.abs(q)>.38&&u(H+q*.13,.16,W+.046,I?2:5,R*.12+q*.85,.64,N*.12,.07,I?.62:.52)}p.smoke=Y?.065:I?.059:Math.max(.034,.076-Q*.031)}if(a.hit>p.hit&&a.hitContact){let j=a.hitStrength??0;P(a.hitContact,a,j,4+Math.round(j*8)),M(v,a.hitContact,a,S,j,!1),p.sparkDelay=.07,p.chipDelay=.16}if(p.sparkDelay=Math.max(0,p.sparkDelay-d),p.chipDelay=Math.max(0,p.chipDelay-d),a.scrapeContact&&(a.scrape??0)>.24&&a.speed>6&&p.sparkDelay===0){let j=a.scrapeContact;Math.hypot(j.x-a.x,j.z-a.z)<3.1&&(P(j,a,a.scrape*.62,1+Math.round(a.scrape*3)),p.sparkDelay=.05,p.chipDelay===0&&(M(v,j,a,S,a.scrape,!0),p.chipDelay=.23))}if(a.boosting&&!p.boost)for(let j of s.exhaust.slice(v*4,v*4+4)){let[H,W,q]=j.origin,O=a.yaw-S.yaw,te=H-S.origin[0],ne=q-S.origin[2];u(a.x+te*Math.cos(O)+ne*Math.sin(O)+T*.14,W,a.z+ne*Math.cos(O)-te*Math.sin(O)+k*.14,1,T*1.75,.18,k*1.75,.064,.15)}if(p.jet=Math.max(0,p.jet-d),a.boosting&&p.jet===0){for(let j of s.exhaust.slice(v*4,v*4+4).filter((H,W)=>W%2===0)){let[H,W,q]=j.origin,O=a.yaw-S.yaw,te=H-S.origin[0],ne=q-S.origin[2],$=Math.sin(++m*4.237);u(a.x+te*Math.cos(O)+ne*Math.sin(O)+T*.33,W+.013,a.z+ne*Math.cos(O)-te*Math.sin(O)+k*.33,6,R*.84+T*2.7+k*$*.48,.14+Math.abs($)*.28,N*.84+k*2.7-T*$*.48,.072+Math.abs($)*.035,.46+Math.abs($)*.18,a.yaw+$*.21,.68+Math.abs($)*.28)}p.jet=.04}p.hit=a.hit,p.boost=a.boosting})}return{update:F,particles:i,flashes:l,cargo:f,post(h,s){return[x,w,Number(s),Number(h)]},reset(){i.length=0,l.length=0,f.length=0,c=Array(e),t=void 0,g.clear(),x=0,w=0,m=0},capacity:420}}var Ve=[[1,2],[2,0],[0,1]],Ge=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]],Ct=[[0,0,0],...Ge],Dt=e=>e.map(o=>o.length-1);function At({axes:e,runs:o}){let i=Dt(e),l=new Uint8Array(i[0]*i[1]*i[2]),f=0;for(let t=0;t<o.length;t+=2){let m=f+o[t];l.fill(o[t+1],f,m),f=m}if(f!==l.length)throw new Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043E\u0431\u044A\u0451\u043C \u0432\u043E\u043A\u0441\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0443\u0437\u043E\u0432\u0430");let c=i.map(t=>Math.ceil(t/24));return{axes:e,size:i,chunks:c,cells:l}}var fe=(e,o,i,l)=>(i*e.size[2]+l)*e.size[0]+o;function ht(e,o,i){let[l,f,c]=i,[t,m,x]=e.size;return l>=0&&f>=0&&c>=0&&l<t&&f<m&&c<x?o[fe(e,l,f,c)]:0}function ft(e,o,i){let[l,,f]=e.chunks,c=[i%l,Math.floor(i/(l*f)),Math.floor(i/l)%f].map(w=>w*24),t=c.map((w,g)=>Math.min(w+24,e.size[g])),m=[],x=[1,e.size[0]*e.size[2],e.size[0]];for(let w=0;w<3;w++){let[g,y]=Ve[w],u=t[g]-c[g],M=t[y]-c[y],P=new Uint8Array(u*M);for(let A of[-1,1])for(let F=c[w];F<t[w];F++){let h=F*x[w]+c[g]*x[g]+c[y]*x[y],s=F+A<0||F+A>=e.size[w]?0:A*x[w];for(let r=0;r<M;r++)for(let b=0;b<u;b++){let n=h+b*x[g]+r*x[y];P[r*u+b]=s&&o[n+s]?0:o[n]}for(let r=0;r<M;r++)for(let b=0;b<u;b++){let n=P[r*u+b];if(!n)continue;let d=b+1,z=r+1;for(;d<u&&P[r*u+d]===n;)d++;e:for(;z<M;){for(let a=b;a<d;a++)if(P[z*u+a]!==n)break e;z++}for(let a=r;a<z;a++)P.fill(0,a*u+b,a*u+d);m.push(w,A,F+(A>0?1:0),c[g]+b,c[y]+r,c[g]+d,c[y]+z,n)}}}return m}function ee(e,o){let i=0,l=e.length-1;for(;i+1<l;){let f=i+l>>1;e[f]<=o?i=f:l=f}return i}var se=(e,o)=>(e[o]+e[o+1])*.5,_e=([e,o,i])=>Math.abs(e)<.45&&(o<.6&&Math.abs(i)<.92||o<.32&&Math.abs(i)<1.5);function me(e,o,i,l,f,c=fe(e,i,l,f)){let{axes:t}=e;return{x:i,y:l,z:f,index:c,material:o[c],pos:[se(t[0],i),se(t[1],l),se(t[2],f)],size:Math.max(t[0][i+1]-t[0][i],t[1][l+1]-t[1][l],t[2][f+1]-t[2][f])}}function Lt(e,o){let{shape:i,cells:l}=e,[f,c,t]=i.size,m=new Set,x=o.length,w=3700;function g(y,u,M){if(y<0||u<0||M<0||y>=f||u>=c||M>=t)return;let P=fe(i,y,u,M);if(!l[P]||m.has(P))return;let A=[P],F=new Set(A),h=!1;for(let s=0;s<A.length;s++){if(--w<=0||A.length>2400){h=!0;break}let r=A[s],b=r%f,n=Math.floor(r/(f*t)),d=Math.floor(r/f)%t;if(m.has(r)||_e([se(i.axes[0],b),se(i.axes[1],n),se(i.axes[2],d)])){h=!0;break}for(let[z,a,v]of Ge){let p=b+z,S=n+a,T=d+v;if(p<0||S<0||T<0||p>=f||S>=c||T>=t)continue;let k=fe(i,p,S,T);!l[k]||F.has(k)||(A.push(k),F.add(k))}}for(let s of A){if(h){m.add(s);continue}o.push(me(i,l,s%f,Math.floor(s/(f*t)),Math.floor(s/f)%t,s)),l[s]=0}}for(let y=0;y<x&&w>0;y++){let{x:u,y:M,z:P}=o[y];for(let[A,F,h]of Ge){if(w<=0)break;g(u+A,M+F,P+h)}}}function Bt(e,o){let{shape:i,cells:l}=e,[f,c,t]=i.size,{axes:m}=i,w=o.length+500;for(let g=0;g<o.length&&o.length<w;g++){let y=o[g];for(let[u,M,P]of Ge){let A=y.x+u,F=y.y+M,h=y.z+P;if(A<0||F<0||h<0||A>=f||F>=c||h>=t)continue;let s=fe(i,A,F,h);if(!l[s])continue;let r=f*t;+(A>0&&l[s-1]>0)+ +(A+1<f&&l[s+1]>0)+ +(F>0&&l[s-r]>0)+ +(F+1<c&&l[s+r]>0)+ +(h>0&&l[s-f]>0)+ +(h+1<t&&l[s+f]>0)>1||_e([se(m[0],A),se(m[1],F),se(m[2],h)])||(o.push(me(i,l,A,F,h,s)),l[s]=0)}}}function Et(e,o,i,l,f){let{shape:c}=e,{axes:t,size:m}=c,x=e.cells??c.cells,w=(p,S)=>se(t[p],S),g=Math.abs(i[0])>Math.abs(i[2])?0:2,y=i[g]>=0?-1:1,[u,M]=Ve[g],P,A=1/0,F=[0,0,0];for(let p=ee(t[M],o[M]-.38);p<=ee(t[M],o[M]+.38);p++)for(let S=ee(t[u],o[u]-.38);S<=ee(t[u],o[u]+.38);S++){F[u]=S,F[M]=p;for(let T=y>0?m[g]-1:0;T>=0&&T<m[g];T-=y){if(F[g]=T,!ht(c,x,F))continue;let k=F.map((G,L)=>w(L,G)),C=Math.abs(k[g]-o[g]);if(C>.83)break;let D=(k[u]-o[u])**2+(k[M]-o[M])**2+C**2*.27;D<A&&(A=D,P=k);break}}if(!P)return[];let h=f?.035+l*.035:.052+l*.33,s=g===0?[h,.095+l*.24,.145+l*.33]:[.15+l*.37,.102+l*.25,h],r=t.map(p=>(p.at(-1)-p[0])/(p.length-1)),b=l>.52?.097:.054,n=Math.max(...r)<Math.min(...r)*1.25,d=r.map(p=>f||l<.2?1:n?Math.max(2,Math.round(b/r[0])):Math.max(1,Math.round(b/p))),z=P.map((p,S)=>Math.floor(ee(t[S],p-s[S])/d[S])*d[S]),a=P.map((p,S)=>ee(t[S],p+s[S])),v=[];for(let p=z[1];p<=a[1];p+=d[1])for(let S=z[2];S<=a[2];S+=d[2])for(let T=z[0];T<=a[0];T+=d[0]){let k=[T,p,S],C=k.map((L,U)=>Math.min(L+d[U],m[U])),D=k.map((L,U)=>(((t[U][L]+t[U][C[U]])*.5-P[U])/s[U])**2);if(!(D[0]+D[1]+D[2]>1.02+.25*Math.max(...D)))for(let L=p;L<C[1];L++)for(let U=S;U<C[2];U++)for(let R=T;R<C[0];R++){let N=fe(c,R,L,U);!x[N]||_e([w(0,R),w(1,L),w(2,U)])||v.push(me(c,x,R,L,U,N))}}if(!v.length)return[];e.cells??=x.slice();for(let{index:p}of v)e.cells[p]=0;return!f&&l>.42&&(Bt(e,v),Lt(e,v)),Oe(e,v),v}function Oe(e,o){let{shape:{size:i,chunks:l}}=e,[f,,c]=l;for(let{x:t,y:m,z:x}of o)for(let[w,g,y]of Ct){let u=t+w,M=m+g,P=x+y;u<0||M<0||P<0||u>=i[0]||M>=i[1]||P>=i[2]||e.dirty.add(Math.floor(u/24)+f*(Math.floor(P/24)+c*Math.floor(M/24)))}}function pt(e,o,i,l){let f=0,c=0;for(let g=7;g<e.length;g+=8){let y=i[e[g]][1];y===3||y===16?c+=84:f+=84}let t=new Float32Array(f+c),m=0,x=f,w=[0,0,0];for(let g=0;g<e.length;g+=8){let y=e[g],u=e[g+1],M=e[g+2],[P,A]=Ve[y],[F,h]=i[e[g+7]],s=h===3||h===16,r=s?x:m,b=(F>>>16)/255,n=(F>>>8&255)/255,d=(F&255)/255,z=u>0?[0,1,2,0,2,3]:[0,3,2,0,2,1],a=o[P][e[g+3]],v=o[A][e[g+4]],p=o[P][e[g+5]],S=o[A][e[g+6]];w[y]=o[y][M];for(let T of z)w[P]=T===1||T===2?p:a,w[A]=T>=2?S:v,t[r]=w[0],t[r+1]=w[1],t[r+2]=w[2],t[r+3]=y===0?u:0,t[r+4]=y===1?u:0,t[r+5]=y===2?u:0,t[r+6]=b,t[r+7]=n,t[r+8]=d,t[r+9]=h,t[r+12]=1,t[r+13]=l+1,r+=14;s?x=r:m=r}return{data:t,opaque:f}}function Ft(e){let o=0,i=0;for(let t of e)o+=t.data.length,i+=t.opaque;let l=new Float32Array(o),f=0,c=i;for(let t of e)l.set(t.data.subarray(0,t.opaque),f),l.set(t.data.subarray(t.opaque),c),f+=t.opaque,c+=t.data.length-t.opaque;return{data:l,ranges:[i/14,0,0,(o-i)/14]}}function ut(e){let o=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let l=0;l<e.length;l+=7)for(let f=0;f<3;f++)o[f]=Math.min(o[f],e[l+f]),i[f]=Math.max(i[f],e[l+f]);return{low:o,high:i}}function Gt(e,{low:o,high:i}){let l=i[0]-o[0]<i[2]-o[2]?0:2,f=l===0?2:0,c=Math.sign((o[l]+i[l])*.5)||1,t=c>0?i[l]+.025:o[l]-.025,m=ee(e.axes[l],t),x=ee(e.axes[l],t-c*.66),w=new Set,g=[0,0,0];for(let y of[.08,.25,.5,.75,.92])for(let u of[.1,.36,.64,.9]){g[f]=ee(e.axes[f],o[f]+y*(i[f]-o[f])),g[1]=ee(e.axes[1],o[1]+u*(i[1]-o[1]));for(let M=m;c*(M-x)>=0;M-=c)if(g[l]=M,!!ht(e,e.cells,g)){w.add(fe(e,...g));break}}return[...w]}var vt=new Set(["lamp","headlamp","lamp-lens","tail-lamp","signal","amber","side-indicator"]),ue=(e,o,i)=>Math.max(o-e,0,e-i);function Ut(e,o){let i=[];for(let l of o.trim??[]){if(!l.length)continue;let f={frame:[],glass:[],lamp:[]};for(let t=0;t<l.length;t+=21){let m=o.names[l[t+6]];f[m==="glass"?"glass":vt.has(m)?"lamp":"frame"].push(...l.slice(t,t+21))}let c=f.frame.length||f.lamp.length?Gt(e,ut(l)):[];for(let[t,m]of Object.entries(f)){if(!m.length)continue;let x=ut(m),w=t==="lamp"&&m.some((P,A)=>A%7===6&&["lamp","headlamp","tail-lamp","lamp-lens"].includes(o.names[P]))&&m.some((P,A)=>A%7===5&&Math.abs(P)>.75),g=w||Math.abs(m[3])<=Math.abs(m[5])?2:0,y=Math.sign(x.low[g]+x.high[g]),u=w?1<<(y>0?2:0)+(x.low[0]+x.high[0]>0?1:0):0,M=t==="glass"&&g===0?e.doors.findIndex(P=>P.side===y&&Math.min(x.high[2],P.end)-Math.max(x.low[2],P.start)>(x.high[2]-x.low[2])*.5):-1;i.push({kind:t,vertices:m,...x,mounts:t==="glass"?[]:c,axis:g,side:y,owner:M,lightBit:u})}}return e.doors.forEach(({vertices:l},f)=>{l.length&&i.push({kind:"lining",vertices:l,mounts:[],owner:f})}),i}function Rt(e,o){let{shape:i}=e,{axes:l}=i;e.cells??=i.cells.slice();let{cells:f}=e,c=ee(l[0],o.side>0?o.inset:l[0][0]),t=ee(l[0],o.side<0?-o.inset:l[0].at(-1)),m=[];for(let x=ee(l[1],o.bottom);x<=ee(l[1],o.top);x++){let w=se(l[1],x);if(!(w<o.bottom||w>o.top))for(let g=ee(l[2],o.start);g<=ee(l[2],o.end);g++){let y=se(l[2],g);if(!(y<o.start||y>o.end))for(let u=c;u<=t;u++){let M=fe(i,u,x,g);if(!f[M]||se(l[0],u)*o.side<o.inset)continue;let P=me(i,f,u,x,g,M);P.door=!0,m.push(P),f[M]=0}}}return Oe(e,m),m}function Ye(e,o,i){if(e.hidden.add(o),e.trimDirty=!0,o.kind==="lining")return;if(o.lightBit){let{shape:c}=e,{axes:t}=c;e.cells??=c.cells.slice();let m=o.low.map((g,y)=>ee(t[y],g-[.05,.07,.17][y])),x=o.high.map((g,y)=>ee(t[y],g+[.05,.07,.17][y])),w=[];for(let g=m[1];g<=x[1];g++)for(let y=m[2];y<=x[2];y++)for(let u=m[0];u<=x[0];u++){let M=fe(c,u,g,y);c.lampMaterials.has(e.cells[M])&&(w.push(me(c,e.cells,u,g,y,M)),e.cells[M]=0)}Oe(e,w);for(let g of w)i.push(g)}let{vertices:l,kind:f}=o;for(let c=0;c<l.length&&c<126;c+=21)for(let t of[[.55,.23,.22],[.14,.63,.23],[.22,.16,.62]]){let m=[0,1,2].map(x=>t[0]*l[c+x]+t[1]*l[c+7+x]+t[2]*l[c+14+x]);i.push({pos:m,material:l[c+6],size:.048,glass:f==="glass"})}}function Nt(e,o,i,l,f){let{shape:{doors:c}}=e,t=Math.abs(i[0])>Math.abs(i[2])?0:2,m=i[t]>0?-1:1,x=t===0?2:0,w=-1;if(t===0&&l>=.31)if(w=c.findIndex(u=>u.side===m&&o[0]*m>=u.inset-.12&&ue(o[2],u.start,u.end)<.045&&ue(o[1],u.bottom,u.top)<.35),w>=0&&e.doorDamage[w]<.62)if(e.doorDamage[w]+=Math.max(.065,l-.16),l>=.68||e.doorDamage[w]>=.62){e.doorDamage[w]=1;for(let u of Rt(e,c[w]))f.push(u)}else w=-1;else w=-1;let g,y=1/0;for(let u of e.trim){if(e.hidden.has(u)||u.kind==="frame")continue;if(w>=0&&u.owner===w){Ye(e,u,f);continue}if(u.kind==="lining")continue;if(u.kind==="lamp"){let r=ue(o[0],u.low[0],u.high[0]),b=ue(o[2],u.low[2],u.high[2]),n=ue(o[1],u.low[1],u.high[1]);l>=.19&&r<(t===0?.35:.1)&&b<(t===2?.35:.1)&&n<.09+l*.45&&Ye(e,u,f);continue}if(u.axis!==t||u.side!==m)continue;let M=ue(o[x],u.low[x],u.high[x]),P=ue(o[t],u.low[t],u.high[t]),A=ue(o[1],u.low[1],u.high[1]),F=M<.085&&P<.24&&A<.09,h=l>=.55&&M<.12&&P<(t===0?.45:1.12)&&o[1]<u.low[1]&&A<(t===0?1.18:1.1),s=M*3+P+A;(F&&l>=.18||h)&&s<y&&(g=u,y=s)}g&&!e.hidden.has(g)&&w<0&&Ye(e,g,f)}function jt(e,o,i){let l=0;for(let m=6;m<e.length;m+=7){let x=o[e[m]][1];x!==3&&x!==16&&(l+=14)}let f=new Float32Array(e.length*2),c=0,t=l;for(let m=0;m<e.length;m+=7){let[x,w]=o[e[m+6]],g=w===3||w===16,y=g?t:c;for(let u=0;u<6;u++)f[y+u]=e[m+u];f[y+6]=(x>>>16)/255,f[y+7]=(x>>>8&255)/255,f[y+8]=(x&255)/255,f[y+9]=w,f[y+12]=1,f[y+13]=i+1,g?t+=14:c+=14}return{data:f,opaque:l}}function qe(e){let o=e.trim.filter(l=>!e.hidden.has(l)&&(!e.cells||!l.mounts.length||l.mounts.filter(f=>e.cells[f]).length>=l.mounts.length*.45)),i=o.reduce((l,f)=>l|(f.lightBit??0),0);return e.brokenLights=e.shape.lightMask&~i,Ft(e.chunks.concat(o.map(l=>l.geometry)))}function dt(e,o,i){let l=e.map(c=>{let t=At(c);t.lampMaterials=new Set(c.names.flatMap((x,w)=>vt.has(x)?[w]:[]));let m=t.chunks.reduce((x,w)=>x*w,1);return t.faces=Array.from({length:m},(x,w)=>ft(t,t.cells,w)),t.doors=c.doors??[],t.trim=Ut(t,c),t.lightMask=t.trim.reduce((x,w)=>x|(w.lightBit??0),0),t}),f=o.map(({shape:c,palette:t},m)=>{let x=l[c],w=x.faces.map(y=>pt(y,x.axes,t,m)),g=x.trim.map(({vertices:y,...u})=>({...u,geometry:jt(y,t,m),vertices:y}));return{shape:x,palette:t,stock:w,trim:g,chunks:w.slice(),cells:null,dirty:new Set,doorDamage:new Float32Array(x.doors.length),hidden:new Set,trimDirty:!1}});return f.forEach((c,t)=>i(t,qe(c))),{brokenLights:c=>f[c].brokenLights,strike(c,t,m,x,w=!1){let g=f[c],y=Et(g,t,m,x,w);return w||Nt(g,t,m,x,y),y},fragments(c,t){let m=f[c],{shape:x}=m,w=m.cells??x.cells,[g,,y]=x.size,u=[],M=0;for(let P=0;P<w.length;P+=19){if(!w[P])continue;let A=M++<t?M-1:Math.floor(Math.random()*M);A>=t||(u[A]=me(x,w,P%g,Math.floor(P/(g*y)),Math.floor(P/g)%y,P))}return u},flush(){f.forEach((c,t)=>{if(!(!c.dirty.size&&!c.trimDirty)){for(let m of c.dirty){let x=ft(c.shape,c.cells,m);c.chunks[m]=pt(x,c.shape.axes,c.palette,t)}c.dirty.clear(),c.trimDirty=!1,i(t,qe(c))}})},reset(c){f.forEach((t,m)=>{c!==void 0&&m!==c||(t.doorDamage.fill(0),!(!t.cells&&!t.hidden.size)&&(t.cells=null,t.chunks=t.stock.slice(),t.dirty.clear(),t.hidden.clear(),t.trimDirty=!1,i(m,qe(t))))})}}}var mt={gun:{name:"\u041F\u0443\u043B\u0435\u043C\u0451\u0442",color:16757318,glyph:["00011000","11111100","11111111","11111000","00110000","01110000","01100000"]},rocket:{name:"\u0420\u0430\u043A\u0435\u0442\u0430",color:16739929,glyph:["00011000","00111100","00111100","01111110","01111110","00011000","00100100"]},mine:{name:"\u041C\u0438\u043D\u0430",color:12885247,glyph:["01001010","01001010","01111110","11111111","11111111","01011010","00000000"]},repair:{name:"\u0420\u0435\u043C\u043E\u043D\u0442",color:7268261,glyph:["00011000","00011000","00011000","11111111","00011000","00011000","00011000"]},ammo:{name:"\u0411\u043E\u0435\u0437\u0430\u043F\u0430\u0441",color:16046200,glyph:["01001010","11101111","11101111","11101111","11101111","11101111","00000000"]},nitro:{name:"\u041D\u0438\u0442\u0440\u043E",color:6348782,glyph:["00011100","00111000","01110000","11111110","00111100","00111000","00100000"]}};var He={gun:[[0,.015,.035,.175,.0455,.18025,3423045],[0,.145,-.065,.1232,.0994,.287,5331815],[0,.145,.222,.122,.098,.022,6451584],[0,.162,.247,.096,.016,.006,10003367],[-.155,.085,.125,.08448,.06816,.1968,9139529],...[-.055,.055].flatMap(e=>[[e,.175,-.41,.039,.038,.153,3357251],[e,.175,-.536,.049,.038,.023,9083043],[e,.175,-.561,.033,.025,.007,2106412],...[-1,1].flatMap(o=>[[e+o*.038,.175,-.583,.012,.038,.023,9083043],[e,.175+o*.029,-.583,.031,.01,.023,9083043]])])],rocket:[[0,.013,.067,.153,.059,.192,3686474],[0,.096,.02,.12,.067,.18,4476493],[0,.159,-.157,.094,.091,.257,5857887],[0,.159,.104,.096,.091,.017,6911857],[0,.177,.124,.067,.018,.008,11449508],[0,.159,-.415,.084,.082,.011,2303794],[0,.159,-.438,.043,.043,.024,14309182],...[-1,1].flatMap(e=>[[e*.093,.159,-.442,.016,.107,.045,12616269],[0,.159+e*.092,-.442,.081,.016,.045,12616269]])],mine:[[0,0,.063,.31,.062,.084,3423045],...[-.24,0,.24].flatMap(e=>[[e,-.014,.144,.112,.071,.075,4739938],[e,-.014,.219,.055,.048,.026,12880713]])]},Zt=Object.fromEntries(["gun","rocket"].map(e=>[e,Math.min(...He[e].map(([,,o,,,i])=>o-Math.round(i*100)/100))]));function gt(e,o,i){return e?.[i]?e[i]:i==="mine"?[0,.49,o.length*.5]:[o.width*(i==="gun"?-.26:.26),.75,-o.length*.35]}var ge="1200.0",ye=".12",Pe=15,xe=8,Se=36+Pe*16,Me=Se+4+xe*4,It=`
struct CarPose { original: vec4f, current: vec4f, drive: vec4f, suspension: vec4f };
struct View {
  right: vec4f, up: vec4f, back: vec4f, eye: vec4f,
  sun: vec4f, across: vec4f, vertical: vec4f, fillLight: vec4f,
  race: vec4f, cars: array<CarPose,${Pe}>, night: vec4f, street: array<vec4f,${xe}>,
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

fn sunSquare(ray: vec3f, sun: vec3f, halfSize: f32) -> f32 {
  let right=normalize(cross(vec3f(0,1,0),sun));
  let up=cross(sun,right);
  let edge=max(abs(dot(ray,right)),abs(dot(ray,up)));
  return (1-smoothstep(halfSize,halfSize+.0016,edge))*step(.9,dot(ray,sun));
}

fn sunsetSun() -> vec3f { return normalize(vec3f(.47,.041,.88)); }

fn skyRadiance(ray: vec3f) -> vec3f {
  let altitude=max(0,ray.y);
  let horizon=exp(-altitude*12);
  var sky=mix(vec3f(.18,.634,.944),vec3f(.66,.90,.99),horizon);
  let towardSun=max(0,dot(ray,view.sun.xyz));
  if(view.race.x>.5){
    if(view.visual.y>.5){
      let sun=sunsetSun();
      let facing=max(0,dot(ray,sun));
      let glow=exp(-altitude*6.8);
      let upper=mix(vec3f(.48,.32,.65),vec3f(.25,.25,.52),smoothstep(.08,.71,altitude));
      let warm=mix(vec3f(.95,.49,.56),vec3f(1,.63,.27),pow(facing,3.5));
      let plane=ray.xz/max(.085,altitude+.035);
      let bands=cirrusNoise(plane*vec2f(2.2,6.7)+vec2f(view.fillLight.w*.009,0));
      let streaks=smoothstep(.55,.81,bands)*smoothstep(.035,.17,altitude)*(1-smoothstep(.36,.66,altitude));
      let skyColor=mix(mix(upper,warm,glow),vec3f(.95,.57,.65),streaks*.44);
      let disk=sunSquare(ray,sun,.039);
      return linear(skyColor)+vec3f(1,.48,.14)*(pow(facing,26)*.45+disk*3.6);
    }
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
    let daySun=normalize(vec3f(.34,.147,-.93));
    let dayFacing=max(0,dot(ray,daySun));
    let disk=select(smoothstep(.999928,.999957,towardSun),sunSquare(ray,daySun,.016),view.night.y==0);
    if(view.night.y==1){
      let sunset=mix(vec3f(.39,.075,.14),vec3f(1,.49,.20),pow(horizon,.76));
      let ash=cirrusNoise(ray.xz/max(altitude,.065)*vec2f(2.0,6.2));
      sky=mix(sunset,vec3f(.98,.40,.18),smoothstep(.42,.79,ash)*horizon*.31);
    }
    if(view.night.y==2){ sky=mix(sky,vec3f(.61,.81,.98),.18); }
    if(view.night.y==3){ sky=mix(sky,vec3f(.63,.63,.75),.56); }
    if(view.night.y==4){ sky=mix(sky,vec3f(.96,.86,.66),.11+horizon*.24); }
    let glow=select(vec3f(0),vec3f(.9,.63,.30)*pow(dayFacing,135)*.31,view.night.y==0);
    return linear(sky)+sunlight+glow+vec3f(8,6,3.8)*disk;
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
    z=select(${ye}*(${ge}-distance)/(${ge}-${ye}),
      (${ge}-distance)/(${ge}-${ye}),view.back.w>.5);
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
  if(view.visual.y>.5){sunTint=vec3f(1.72,.91,.49);}
  let sunlight=sunTint*light*visibility*select(1.0,.27,view.visual.x>.5);
  let exposure=pow(indirect+sunlight,vec3f(.455));
  var rgb=pigment*exposure;
  if(view.visual.y>.5){rgb*=mix(vec3f(.91,.76,1.08),vec3f(1.06,.93,.84),light*visibility);}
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
      for(var i=0u;i<${xe}u;i++){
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
    for(var i=0u;i<${xe}u;i++){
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
    for(var i=0u;i<${Pe}u;i++){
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
    if(view.visual.y>.5){
      let alignment=max(0,dot(reflected,sunsetSun()));
      let goldPath=pow(alignment,17)*.18+pow(alignment,82)*.91;
      rgb=mix(rgb,rgb*vec3f(.61,.54,.67)+vec3f(.07,.038,.07),.65);
      radiance=radiance*.34+vec3f(1,.46,.22)*goldPath*1.27*visibility+skyRadiance(reflected)*.09;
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
        for(var i=0u;i<${xe}u;i++){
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
      if(view.visual.y>.5){cloud=linear(mix(vec3f(.49,.35,.50),vec3f(.99,.64,.53),max(slope,light)));}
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
    if(view.visual.y>.5){
      haze=.72*smoothstep(75.0,580.0,distance);
      aerial=linear(vec3f(.76,.48,.55));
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
`,Yt=e=>`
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
  return ${e?`(${ye}*${ge})/(${ye}+d*(${ge}-${ye}))`:".1000501/(1.000501-d)"};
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
`,qt=e=>Math.hypot(...e),We=e=>e.map(o=>o/qt(e)),xt=([e,o,i],[l,f,c])=>[o*c-i*f,i*l-e*c,e*f-o*l],$e=6;function Vt(e,o,i,l,f,c,t,m,x,w,g){let y=[],u=[],M=(h,s=h)=>{let r=(s[0]-i[0])**2+(s[1]-i[1])**2+(s[2]-i[2])**2;y.push({depth:r,values:h})};for(let[h,s,r,b,n,d]of w)M([h,s,r,b,n,16,d,0]);for(let[h,s,r,b,n,d,z]of g)M([h,s,r,b,n,21,d,z]);let P=1.28;for(let h=0;h<e.length;h++){let{origin:[s,r,b],direction:[n,d]}=e[h],z=c?.[Math.floor(h/4)];if(!(z?.dead||z?.dissolve>.25)){if(z){let a=f[Math.floor(h/4)],v=z.yaw-a.yaw,p=Math.cos(v),S=Math.sin(v),T=s-a.origin[0],k=b-a.origin[2];s=z.x+T*p+k*S,b=z.z+k*p-T*S,n=Math.sin(z.yaw),d=Math.cos(z.yaw)}for(let a=0;a<$e;a++){let p=((o+a*P/$e-h*.061-Math.floor(h/4)*.23)%P+P)%P/P,S=Math.sin((h+1)*2.91+(a+1)*6.39),T=z?.load??0,k=p*(.62+.2*p+T*.53+(z?.speed??0)*.039),C=p*(.09*S+.12*p),D=s+n*k+d*C,G=b+d*k-n*C,L=r+.085*p+.36*p*p,U=.024+p*(.083+.028*S),R=z?.boosting?.34:(z?.speed>13?.49:.74)+T*.21,N=Math.min(1,p*23)*(1-p)**1.36*(.31+.11*S)*R,Q=(D-i[0])**2+(L-i[1])**2+(G-i[2])**2;y.push({depth:Q,values:[D,L,G,U,N,0,0,0]})}if(z?.boosting){let a=Math.sin(o*96+h*2.31);for(let v=0;v<4;v++){let p=.09+v*(.141+.022*a),S=s+n*p,T=b+d*p,k=r+v*(.005+a*.007),C=(S-i[0])**2+(k-i[1])**2+(T-i[2])**2;y.push({depth:C,values:[S,k,T,(.082+a*.009)*(1-v*.16),.96-v*.17,1,1-v*.29,z.yaw]})}}}}for(let h of t?.particles??[]){let s=h.age/h.life,r=h.kind===2||h.kind===5||h.kind===15,b=(h.x-i[0])**2+(h.y-i[1])**2+(h.z-i[2])**2,n=h.kind===6,d=h.kind===7?Math.min(1,5*(1-s)):n?.32*Math.min(1,s*11)*(1-s)**1.55:(h.kind===4?.31:r?.57:.95)*(1-s)**(r?1.45:.85);y.push({depth:b,values:[h.x,h.y,h.z,h.size*(n?1+s*2.6:r?1+s*1.55:1),d,h.kind,h.shape,h.yaw]})}for(let{index:h,point:s,age:r,life:b,rocket:n}of t?.flashes??[]){let d=c[h],z=1-r/b,a=[d.x,s[1]+f[h].origin[1],d.z];M(n?[...s,.102*(.7+z*.3),z,41,.24*(.65+z*.35),h]:[...s,.13,.95*z**.85,42,.1508,h],a)}for(let[h,s]of(t?.cargo??[]).entries()){if(!s)continue;let r=c[h];if(r.dissolve>.25||Math.hypot(r.x-i[0],r.z-i[2])>65)continue;let{cargoMount:{position:b,parts:n},cargoScale:d,origin:z}=f[h],a=Math.cos(r.yaw),v=Math.sin(r.yaw),p=Math.cos(s.lean),S=Math.sin(s.lean),T=r.roll??0,k=r.pitch??0,C=Math.cos(T),D=Math.sin(T),G=Math.cos(k),L=Math.sin(k),U=Math.min(1,Math.abs(s.vx)*.64+Math.abs(s.lean)*2.5),R=Math.min(.045,Math.abs(s.vx)*.029)*Math.abs(Math.sin(o*24+h));for(let[N,Q,I,Y,ae,j,H]of n){let W=Q-.25,q=Math.abs(N)>.14&&Q<.35?Math.sin(o*27+h+N*2)*.05*U:0,O=(b[0]+s.x+N*p-W*S)*d[0],te=(b[1]+.25+R+N*S+W*p+q)*d[1]-.34,ne=(b[2]+s.z+I)*d[2],$=O*C-te*D,re=O*D+te*C,oe=ne*G+re*L,ie=[Y,ae,j].map((we,J)=>Math.max(1,Math.round(we*d[J]*100))),he=ie[0]|ie[1]<<5|ie[2]<<10;M([r.x+$*a+oe*v,z[1]+.34+re*G-ne*L,r.z+oe*a-$*v,.01,he,20,H,r.yaw])}}if(m){for(let[s,r]of c.entries())if(!(r.dead||Math.hypot(r.x-i[0],r.z-i[2])>74)){if(!r.civilian)for(let[b,n]of Object.entries(He)){if(!r.equipped?.[b])continue;let[d,z,a]=gt(f[s].weaponMounts,r,b);for(let[v,p,S,T,k,C,D]of n){let G=Math.round(T*100)|Math.round(k*100)<<5|Math.round(C*100)<<10;u.push([d+v,z+p,a+S,.01,G,b==="gun"?43:40,D,s])}}if(!(r===c[0]||r.health===r.maxHealth||Math.hypot(r.x-i[0],r.z-i[2])>34))for(let b=0;b<6;b++){let n=(b-2.5)*.2;M([r.x+Math.cos(x)*n,1.97,r.z-Math.sin(x)*n,.095,1,11,(b+.3)/6<r.health/r.maxHealth?7661212:3423046,x])}}for(let s of m.shots){let r=Math.atan2(s.nx,s.nz);if(s.kind==="mine"){let b=s.halfWidth,n=s.armed?Math.sin(s.age*15)>-.25?16734263:9189426:16762737;for(let d=0;d<7;d++){let z=(d-3)*b*2/7,a=s.x+s.nz*z,v=s.z-s.nx*z;M([a,.055,v,b/7,1,13,d%2?4936542:3160129,r]),M([a,.13,v,.083,1,8,d%2?12291145:9937320,r]),(d===0||d===3||d===6)&&M([a,.213,v,.051,1,10,n,r])}}else if(s.kind==="rocket"){let b=s.travel??.8;if(b<.045)continue;let n=s.y??1.06,d=(z,a,v,p,S=1)=>M([s.x-s.nx*z,n,s.z-s.nz*z,a,S,v,p,r]);d(Math.min(b*.55,.075),Math.min(.075,b*.44),8,15096120),b>.3&&d(.19,Math.min(.138,(b-.24)*.62),8,16049095),b>.54&&d(.35,Math.min(.16,(b-.39)*.81),8,16049095),b>.62&&d(.49,.102,8,10767924);for(let z=0;z<4;z++){let a=.65+z*.16;b>a+.1&&d(a,.12-z*.02,12,.95-z*.22,.98-z*.18)}}else{let b=Math.min(.07,s.travel/6.6),n=b*3.3;M([s.x-s.nx*n,s.y??.97,s.z-s.nz*n,b,.95,9,16768133,r])}}let h=m.drops.map(s=>({item:s,distance:Math.hypot(s.x-i[0],s.z-i[2])})).filter(({distance:s})=>s<110).sort((s,r)=>s.distance-r.distance);for(let[s,{item:r,distance:b}]of h.entries()){let n=r.weapon?1:.79,d=r.age*1.55,z=.31+Math.sin(r.age*3.5)*.065,a=Math.cos(d),v=Math.sin(d),{color:p,glyph:S}=mt[r.kind],T=16771500,k=r.kind==="repair",C=(D,G,L,U,R,N)=>M([r.x+(D*a+L*v)*n,z+G*n,r.z+(L*a-D*v)*n,U*n,1,R,N,d]);M([r.x,.022,r.z,.51*n,.48,11,p,d]),C(0,0,0,.36,13,1978422),C(0,.14,0,.374,13,T),C(0,.24,0,.382,13,3294025),C(0,.35,0,r.weapon?.34:.26,13,k?2251078:p);for(let D of[-1,1])for(let G of[-1,1])C(D*.29,.08,G*.29,.086,8,p),C(D*.29,.25,G*.29,.086,8,p);if(r.kind==="gun")for(let D of[-.125,.125])C(D,.47,0,.113,14,p);else if(r.kind==="ammo"||r.kind==="mine")for(let D of[-.19,0,.19])C(D,.45,0,.082,8,p),C(D,.55,0,.072,8,r.kind==="ammo"?T:p),r.kind==="mine"&&C(D,.63,0,.043,8,T);else if(k)for(let[D,G]of S.entries())for(let L=0;L<G.length;L++)G[L]==="1"&&C((L-3.5)*.065,.44,(D-3)*.065,.039,8,p);else{let D={rocket:[[0,-2],[-1,-1],[0,-1],[1,-1],[0,0],[0,1]],nitro:[[0,-2],[0,-1],[-1,0],[0,0],[1,0],[0,1],[-1,2]]}[r.kind];for(let[G,L]of D)C(G*.105,.462,L*.105,.062,10,T)}if(s<8&&b<66){let D=z+.9*n,G=Math.sin(x),L=Math.cos(x),U=(N,Q,I,Y,ae,j)=>M([r.x+N*L+I*G,D+Q,r.z-N*G+I*L,Y,1,ae,j,x]);U(0,0,0,.367,17,p),U(0,0,.042,.327,17,1123117);let R=k?.073:.066;S.forEach((N,Q)=>{for(let I=0;I<N.length;I++)N[I]==="1"&&U((I-3.5)*R,(3-Q)*R,.078,R*.49,18,p)})}}}y.sort((h,s)=>s.depth-h.depth);let A=Math.min(u.length,l.length/8),F=Math.min(y.length,l.length/8-A);for(let h=0;h<A;h++)l.set(u[h],h*8);for(let h=0;h<F;h++)l.set(y[h].values,(h+A)*8);return{mounted:A,smoke:F}}async function yt(e,o,{width:i,height:l,format:f,studio:c=!1,race:t=!1}){let w=t?1129468467:1129469491,g=new Map;function y(J,B){let le=new DataView(B);if(le.byteLength<24||le.getUint32(0)!==w)throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");let ce=le.getUint32(4,!0),be=Array.from({length:4},(pe,de)=>le.getUint32(8+de*4,!0));if(be.some(pe=>pe%3)||be.reduce((pe,de)=>pe+de,0)!==ce||B.byteLength!==24+ce*56)throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430");if(!ce){u(J);return}let Ce=e.createBuffer({size:ce*56,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(Ce,0,B,24),u(J),g.set(J,{vertices:Ce,ranges:be})}function u(J){g.get(J)?.vertices.destroy(),g.delete(J)}y("base",o);let M=new Float32Array(Me+8),P=new Float32Array(8),A=e.createBuffer({size:M.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),F=e.createBuffer({size:P.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h,s,r="rgba16float",b=e.createTexture({size:[i,l],format:r,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),n={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},d=t?{format:"depth32float",depthWriteEnabled:!0,depthCompare:"greater"}:n,z=e.createTexture({size:[i,l],format:d.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),a=e.createTexture({size:[2048,2048],format:n.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),v=e.createShaderModule({code:It}),p=e.createShaderModule({code:Yt(t)}),S={module:v,entryPoint:"surface",buffers:[{arrayStride:56,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x4"},{shaderLocation:3,offset:40,format:"float32x4"}]}]},T={module:v,entryPoint:"color",targets:[{format:r}]},k={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},C={module:v,entryPoint:"exhaust",buffers:[{arrayStride:32,stepMode:"instance",attributes:[{shaderLocation:0,offset:0,format:"float32x4"},{shaderLocation:1,offset:16,format:"float32x4"}]}]},[D,G,L,U,R,N,Q]=await Promise.all([e.createRenderPipelineAsync({layout:"auto",vertex:S,depthStencil:d,fragment:T}),e.createRenderPipelineAsync({layout:"auto",vertex:S,primitive:{cullMode:"back"},depthStencil:{...d,depthWriteEnabled:!1},fragment:{...T,targets:[{format:r,blend:k}]}}),e.createRenderPipelineAsync({layout:"auto",vertex:{...S,entryPoint:"shadow"},depthStencil:n}),e.createRenderPipelineAsync({layout:"auto",vertex:{module:v,entryPoint:"sky"},fragment:{module:v,entryPoint:"skyColor",targets:[{format:r}]},depthStencil:{...d,depthWriteEnabled:!1,depthCompare:"always"}}),e.createRenderPipelineAsync({layout:"auto",vertex:{module:p,entryPoint:"fullscreen"},fragment:{module:p,entryPoint:"toneMap",targets:[{format:f}]}}),e.createRenderPipelineAsync({layout:"auto",vertex:C,primitive:{cullMode:"back"},depthStencil:{...d,depthWriteEnabled:!1},fragment:{...T,targets:[{format:r,blend:k}]}}),t?e.createRenderPipelineAsync({layout:"auto",vertex:C,primitive:{cullMode:"back"},depthStencil:d,fragment:T}):null]),I={binding:0,resource:{buffer:A}},Y=(J,B)=>e.createBindGroup({layout:J.getBindGroupLayout(0),entries:B}),ae=Y(L,[I]),j=Y(U,[I]),H=[I,{binding:1,resource:a},{binding:2,resource:e.createSampler({compare:"less-equal",minFilter:"linear",magFilter:"linear"})}],W=Y(D,H),q=Y(G,H),O=Y(N,H),te=t?Y(Q,H):null,ne=Y(R,[{binding:0,resource:b},{binding:1,resource:z},{binding:2,resource:{buffer:F}}]),$=!1,re=!1,oe,ie;function he(J,B=1){return{view:J,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:B}}function we(J,B,le=0,ce,{blur:be=!0,headlights:Ce=!0,night:pe=!1,combat:de,fireworks:zt=[],previewBlocks:Ke=[],courseReveal:kt=1,pixelArt:Mt=!1,rain:De=!1,sunset:ze=!1}={}){let Ie=t&&!!B.raceCars;if(Ie&&!s&&(s=dt(B.voxelShells,B.raceCars,(E,{data:V,ranges:K})=>{let _="car-shell-"+E,Z=g.get(_);if(!Z||Z.capacity<V.byteLength){Z?.vertices.destroy();let Fe=Math.max(56,Math.ceil(V.byteLength*1.2/56)*56);Z={vertices:e.createBuffer({size:Fe,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),capacity:Fe,ranges:K},g.set(_,Z)}Z.ranges=K,V.byteLength&&e.queue.writeBuffer(Z.vertices,0,V)}),h=ct(Pe,s)),!$||ze!==re){let E=We(ze?[.57,.16,.81]:B.keyDirection),V=We(B.fillDirection),K=We(xt([0,1,0],E)),_=xt(E,K);M.set([...E,l,...K,i,..._,Number(c),...V,0],16),re=ze}let{right:Qe,up:et,back:St,eye:Ae}=rt({camDist:B.dist,camTarget:B.target},B.yaw,B.pitch,1),tt=B.orthoHeight?2/B.orthoHeight:1/Math.tan(B.fov*.5),nt=B.roll??0,it=Math.cos(nt),at=Math.sin(nt),Pt=Qe.map((E,V)=>E*it+et[V]*at),Tt=et.map((E,V)=>E*it-Qe[V]*at);if(M.set([...Pt,tt*l/i,...Tt,tt,...St,+!!B.orthoHeight,...Ae,-B.pitch*.9],0),M[31]=le,M.set([B.target[0],0,B.target[2],kt],Me),t){let E=ce[0];M.set([1,E.x-Math.sin(E.yaw)*22,E.z-Math.cos(E.yaw)*22,Number(Ie&&Ce)],32),M[Se]=Number(pe),M[Se+1]=B.theme??0,M.fill(0,Se+4,Me);let V=pe||De?(B.streetLights??[]).map(_=>[..._,1]):[];for(let[_,Z,Fe,st]of B.glowSources??[])V.push([_,Z,Fe,-st]);V.map(_=>({point:_,distance:Math.hypot(_[0]-Ae[0],_[2]-Ae[2])})).filter(({distance:_,point:Z})=>_<(Z[3]<0?70:104)).sort((_,Z)=>_.distance-Z.distance).slice(0,xe).forEach(({point:_},Z)=>M.set(_,Se+4+Z*4))}M[Me+4]=Number(De),M[Me+5]=Number(ze);let ot=t&&!pe&&!De&&!ze&&(B.theme??0)===0;P[4]=Number(Mt),P[5]=De?1-(B.rainCover??0):0,P[6]=le,Ie?(h.update(le,B,ce,de),s.flush(),ce.forEach((E,V)=>{let{origin:K,yaw:_}=B.raceCars[V],Z=E.reverse?-1:E.braking??0;M.set([...K,_,E.x,E.dead?-100:K[1],E.z,E.yaw,E.wheel,E.steer,Z,E.signal??0,E.roll??0,E.pitch??0,E.dissolve??0,s.brokenLights(V)],36+V*16)}),P.set(h.post(be,ot))):t&&P.set([0,0,Number(ot),0]),e.queue.writeBuffer(F,0,P),e.queue.writeBuffer(A,0,M);let ke=0,Le=0;if(!c&&(B.exhaust?.length||Ke.length)){let E=B.exhaust??[];if(!oe){let V=B.raceCars?.reduce((K,_)=>K+(_.cargoMount?.parts.length??0),0)??0;ie=new Float32Array((E.length*($e+(t?4:0))+(h?.capacity??0)+(t?680:0)+V)*8),oe=e.createBuffer({size:ie.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}({mounted:ke,smoke:Le}=Vt(E,le,Ae,ie,B.raceCars,ce,h,de,B.yaw,zt,Ke)),e.queue.writeBuffer(oe,0,ie,0,(ke+Le)*8)}let Be=e.createCommandEncoder();if(t||!$){let E=Be.beginRenderPass({colorAttachments:[],depthStencilAttachment:he(a)});E.setPipeline(L),E.setBindGroup(0,ae);for(let{vertices:V,ranges:[K]}of g.values())K&&(E.setVertexBuffer(0,V),E.draw(K));E.end(),$=!0}let X=Be.beginRenderPass({colorAttachments:[{view:b,loadOp:"clear",storeOp:"store"}],depthStencilAttachment:he(z,t?0:1)});X.setPipeline(U),X.setBindGroup(0,j),X.draw(3),X.setPipeline(D),X.setBindGroup(0,W);for(let{vertices:E,ranges:[V,K]}of g.values())!V&&!K||(X.setVertexBuffer(0,E),X.draw(V+K));ke&&(X.setPipeline(Q),X.setBindGroup(0,te),X.setVertexBuffer(0,oe),X.draw(36,ke)),X.setPipeline(G),X.setBindGroup(0,q);for(let{vertices:E,ranges:[V,K,_,Z]}of g.values())!_&&!Z||(X.setVertexBuffer(0,E),_&&X.draw(_,1,V+K),Z&&X.draw(Z,1,V+K+_));Le&&(X.setPipeline(N),X.setBindGroup(0,O),X.setVertexBuffer(0,oe),X.draw(36,Le,0,ke)),X.end();let Ee=Be.beginRenderPass({colorAttachments:[{view:J,loadOp:"clear",storeOp:"store"}]});Ee.setPipeline(R),Ee.setBindGroup(0,ne),Ee.draw(3),Ee.end(),e.queue.submit([Be.finish()])}return{draw:we,addSection:y,removeSection:u,replaceWorld(J){y("base",J),$=!1},replaceFleet(J){y("fleet",J);for(let B=0;B<Pe;B++)u("car-shell-"+B);h=void 0,s=void 0,oe?.destroy(),oe=void 0,ie=void 0,$=!1},resetRaceEffects(){h?.reset(),s?.reset()}}}var Je,Ue,Te,ve,Xe,Ne,Re,Ze,wt=-1/0;function bt(e){Je.draw(Ue.getCurrentTexture().createView(),Te,(e-Ze)/1e3)}function je(){if(Xe||!Je||Re)return;Xe=!0;let e=async()=>{let o=Te;try{let i=performance.now();!Re&&(Ne||i-wt>=31)&&(bt(i),wt=i,await ve.queue.onSubmittedWorkDone())}catch(i){Re=!0,self.postMessage({error:i.message})}finally{Xe=!1,(!Ne||o!==Te)&&je()}};typeof requestAnimationFrame=="function"?requestAnimationFrame(e):setTimeout(e,16)}async function _t(e){let o=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!o)throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");ve=await o.requestDevice(),ve.addEventListener("uncapturederror",m=>self.postMessage({error:m.error.message})),ve.lost.then(({message:m})=>self.postMessage({error:m||"\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 GPU \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E"}));let i=e.model,l=["scarlet","sakura","farm","canyon","safari"].includes(i)?i:"scarlet",f=e.studio?"./inspect/"+l+(e.includePilot===!1?"/car-empty.bin.gz":"/car.bin.gz"):"./scene.bin.gz",c=await fetch(f,{signal:AbortSignal.timeout(12e3)});if(!c.ok)throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");let t=navigator.gpu.getPreferredCanvasFormat();if(Ue=e.canvas.getContext("webgpu"),!Ue)throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u043E\u0442\u043E\u043A\u0435");Ue.configure({device:ve,format:t,alphaMode:"opaque"}),Te=e.camera,Ne=e.studio,Je=await yt(ve,await new Response(c.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),{width:e.canvas.width,height:e.canvas.height,format:t,studio:e.studio}),Ze=performance.now(),bt(Ze),await ve.queue.onSubmittedWorkDone(),self.postMessage({ready:!0}),Ne||je()}self.onmessage=({data:e})=>{e.canvas?_t(e).catch(o=>self.postMessage({error:o.message})):e.camera?(Te=e.camera,je()):typeof e.paused=="boolean"&&(Re=e.paused,je())};
