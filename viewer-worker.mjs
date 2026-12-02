var It=86*Math.PI/180;function nt(e,o,a,r){let f=e.camDist/r,c=[Math.cos(a)*Math.sin(o),Math.sin(a),Math.cos(a)*Math.cos(o)],t=Math.hypot(c[0],c[2]),m=[c[2]/t,0,-c[0]/t],x=[c[1]*m[2]-c[2]*m[1],c[2]*m[0]-c[0]*m[2],c[0]*m[1]-c[1]*m[0]],[w,g,y]=e.camTarget;return{eye:[w+f*c[0],g+f*c[1],y+f*c[2]],right:m,up:x,back:c,distance:f}}var it=e=>Math.max(0,Math.min(1,e));function at(e,o){let a=[],r=[],f=[],c=[],t,m=0,x=0,w=0,g=new Map;function y(h,l,s,z){if(!s||l.dead){f[h]=void 0;return}let n=f[h];(!n||n.generation!==l.generation)&&(n={generation:l.generation,x:0,z:0,vx:0,vz:0,lean:0},f[h]=n);let[v,b]=s.travel,i=(l.steer??0)*Math.min(20,(l.speed??0)**2*.056),d=Math.max(-4,Math.min(4,(l.acceleration??0)*.25));n.vx+=(i-n.x*9-n.vx*3.7)*z,n.vz+=(d-n.z*12-n.vz*4.8)*z,n.x+=n.vx*z,n.z+=n.vz*z,Math.abs(n.x)>v&&(n.x=Math.sign(n.x)*v,n.vx*=-.26),Math.abs(n.z)>b&&(n.z=Math.sign(n.z)*b,n.vz*=-.26);let p=Math.max(-.32,Math.min(.32,n.vx*.19+i*.018));n.lean+=(p-n.lean)*(1-Math.exp(-z*10))}function u(h,l,s,z,n,v,b,i,d,p=0,S=.65,P=0){a.length===420&&a.shift(),a.push({x:h,y:l,z:s,kind:z,vx:n,vy:v,vz:b,size:i,life:d,yaw:p,shape:S,spin:P,age:0})}function k(h,l,s,z,n,v){if(!o)return;let b=Math.cos(s.yaw),i=Math.sin(s.yaw),d=l.x-s.x,p=l.z-s.z,S=[d*b-p*i,(v?.43:.5)+n*.19-z.origin[1],d*i+p*b],P=[l.nx*b-l.nz*i,0,l.nx*i+l.nz*b],M=o.strike(h,S,P,n,v),D=M;if(!v&&n>.52){let I=new Map;for(let O of M){let ie=O.door?.17:.095,j=O.pos.map(H=>Math.floor(H/ie)).join(",")+","+O.material+","+ +!!O.door,$=I.get(j);if($){$.cells++;continue}I.set(j,{...O,cells:1})}D=[...I.values()]}let C=Math.min(D.length,v?3:Math.round(9+n*35)),G=s.roll??0,B=s.pitch??0,U=Math.cos(G),R=Math.sin(G),N=Math.cos(B),ee=Math.sin(B);for(let I=0;I<C;I++){let O=D[Math.floor((I+.5)*D.length/C)],[ie,j,$]=O.pos,H=ie*U-(j-.34)*R,V=ie*R+(j-.34)*U,_=$*N+V*ee,ne=z.origin[1]+.34+V*N-$*ee,K=s.x+H*b+_*i,W=s.z+_*b-H*i,ae=++m,le=Math.sin(ae*7.13),se=.5+.5*Math.sin(ae*2.91),X=.58+n*4.7+se*1.5,E=(s.vx??0)*(.24+.18*se)-l.nx*X+l.nz*le*(2+n*4),re=(s.vz??0)*(.24+.18*se)-l.nz*X-l.nx*le*(2+n*4);u(K,ne,W,7,E,.6+se*(1.8+n*3.8),re,Math.min(O.door?.16:.074,O.size*Math.cbrt(O.cells??1)*(v?.5:.54+n*se)),.9+se*1.45,ae*.43,O.glass?9947093:z.palette[O.material][0],le*9.2)}}function T(h,l,s,z,n=.31){for(let v=0;v<z;v++){let b=Math.sin(++m*2.42),i=1.7+s*2.6+Math.abs(b)*1.7,d=(l.vx??0)*.28+h.nx*i-h.nz*b*1.6,p=(l.vz??0)*.28+h.nz*i+h.nx*b*1.6;u(h.x,n+b*.09,h.z,3,d,.65+Math.abs(b)*(1.28+2.3*s),p,.023+s*.015,.14+Math.abs(b)*.17,Math.atan2(d,p),.86+s*.78)}}function A(h,l,s){let z=new Map;for(let n of h?.shots??[]){if(n.kind!=="rocket"||n.travel<.75)continue;let v=n.x-n.nx*.75,b=n.z-n.nz*.75,i=g.get(n.id),d=i?Math.hypot(v-i.x,b-i.z):1;if(d<.32){z.set(n.id,i);continue}let p=i?Math.min(5,Math.ceil(d/.49)):1;for(let S=1;S<=p;S++){let P=S/p,M=Math.sin(++m*4.89),D=i?i.x+(v-i.x)*P:v,C=i?i.z+(b-i.z)*P:b;u(D+M*.067,n.y??1.06,C,15,-n.nx*.48,.32+M*.09,-n.nz*.48,.092+Math.abs(M)*.053,.48+Math.abs(M)*.23,m*.6)}z.set(n.id,{x:v,z:b})}g=z;for(let n of h?.effects??[]){let v=s[n.index];if(n.kind==="bulletHit"||n.kind==="blastHit"){let M=n.kind==="bulletHit"?.19:.66;k(n.index,n,v,l.raceCars[n.index],M,!1),T(n,v,M,n.kind==="bulletHit"?4:12,n.y??.56)}if(n.kind==="muzzle"||n.kind==="launch"){let M=n.kind==="launch",D=M?.072:.065,C=n.age??0;n.muzzle&&C<D&&v&&!v.dead&&v.generation===n.generation&&r.push({index:n.index,point:n.muzzle,generation:n.generation,rocket:M,life:D,age:C})}if(n.kind==="mineDrop"&&T(n,{},.26,5,.13),n.kind==="railHit"&&T(n,{},.24,3,n.y??.65),n.kind==="pickup")for(let M=0;M<9;M++)u(n.x,.58,n.z,7,Math.cos(M)*2,1.2+Math.sin(M),Math.sin(M)*2,.043,.32,M,11075558,3);if(!["rocketBlast","mineBlast","wreck"].includes(n.kind))continue;let b=n.kind==="wreck",i=n.kind==="mineBlast",d=i?.2:n.y??.77;u(n.x,d,n.z,12,0,.95,0,b?.97:i?.48:.79,.14,0,.98);for(let M=0;M<(b?24:18);M++){let D=M*2.399+n.id*.8,C=2.3+M%5*1.02,G=i?(M%7/6-.5)*n.halfWidth*2:0,B=i?n.x+n.nz*G:n.x,U=i?n.z-n.nx*G:n.z,R=Math.cos(D),N=Math.sin(D);u(B,d+M%3*.14,U,M%3===0?12:15,R*C,.8+M%4*(i?.69:1.22),N*C,.16+M%4*.065,.31+M%5*.19,D,.35),u(B,d+.06,U,3,R*(C+4),1.4+M%4*.93,N*(C+4),.037+M%3*.01,.28+M%5*.047,D,1.22),M%2===0&&u(B,.084,U,2,R*7,.13,N*7,.17,.44,D)}if(!b)continue;let p=l.raceCars[n.index],S=Math.sin(v.yaw),P=Math.cos(v.yaw);for(let M of o.fragments(n.index,94)){let[D,C,G]=M.pos,B=D*P+G*S,U=G*P-D*S,R=++m*2.399,N=2+3*(.5+.5*Math.sin(m*2.7));u(n.x+B,p.origin[1]+C,n.z+U,7,B*1.7+Math.cos(R)*N,2.1+3.8*Math.abs(Math.sin(R*.77)),U*1.7+Math.sin(R)*N,.047+Math.min(.047,M.size),1.15+Math.abs(Math.cos(R))*1.45,R,p.palette[M.material][0],Math.sin(R)*11)}}}function L(h,l,s,z){let n=Math.max(0,h-(t??h)),v=Math.min(.05,n);t=h;let b=1-Math.exp(-v*9);x+=(it((s[0].speed-18)/25)-x)*b,w+=((s[0].boostForce??+!!s[0].boosting)-w)*b;for(let i=r.length-1;i>=0;i--){let d=r[i],p=s[d.index];d.age+=n,(d.age>=d.life||!p||p.dead||p.generation!==d.generation)&&r.splice(i,1)}for(let i=a.length-1;i>=0;i--){let d=a[i];if(d.age+=v,d.age>=d.life||(d.kind===3||d.kind===19)&&d.y<.02){a.splice(i,1);continue}let p=d.kind===3||d.kind===7?1:Math.exp(-v*(d.kind===6?1.85:3.4));if(d.x+=d.vx*v,d.y+=d.vy*v,d.z+=d.vz*v,d.vx*=p,d.vz*=p,d.kind===3&&(d.vy-=v*7.4),d.kind===19&&(d.vy-=v*5.8),d.kind===7&&(d.vy-=v*9.81,d.yaw+=d.spin*v,d.y<d.size)){d.y=d.size,d.vy=d.vy<-.7?-d.vy*.34:0;let S=Math.exp(-v*15);d.vx*=S,d.vz*=S,d.spin*=S}}A(z,l,s),s.forEach((i,d)=>{y(d,i,l.raceCars[d].cargoMount,v);let p=c[d]??={smoke:0,hit:0,boost:!1,jet:0,sparkDelay:0,rearContact:[],chipDelay:0};if(p.generation!==i.generation&&(p.generation!==void 0&&o?.reset(d),p.generation=i.generation,p.hit=i.generation?i.hit:0,p.rearContact=[]),i.dead){p.hit=i.hit,p.boost=!1,p.rearContact=[];return}let S=l.raceCars[d],P=Math.sin(i.yaw),M=Math.cos(i.yaw),D=S.rearAxle,C=D?Math.hypot(D[0]-S.origin[0],D[2]-S.origin[2]):1.25,G=D?.[3]??.91,B=i.lateral??i.lane??0,U=Math.sign(B),R=i.vx??0,N=i.vz??0;i.health<33&&(p.damageSmoke??0)<=h&&(u(i.x+P*.82,.72,i.z+M*.82,5,R*.09,.48,N*.09,.115,.61),p.damageSmoke=h+.13);let ee=i.speed>6?it(((i.slip??0)-.13)*4+(i.drift??0)*.86):0,I=i.speed>8&&Math.abs(B)+G>(i.shoulderStart??5.1),O=l.theme===2&&i.speed>11,ie=[-1,1].map(j=>[i.x+M*j*G+P*C,i.z-P*j*G+M*C]);if(ee>.31&&!I?(ie.forEach(([j,$],H)=>{let V=p.rearContact[H];if(!V)return;let _=j-V[0],ne=$-V[1],K=Math.hypot(_,ne);if(K<.032||K>3)return;let W=.092,ae=.016+K*.5;u(j-_*.5,.014,$-ne*.5,4,0,0,0,W,1.35,Math.atan2(_,ne),ae/W)}),p.rearContact=ie):p.rearContact=[],p.smoke-=v,(ee>.17||I||O)&&p.smoke<=0){for(let[j,[$,H]]of ie.entries()){if(I&&!O&&j*2-1!==U)continue;let V=Math.sin(++m*9.17);if(O){let _=1.75+i.speed*.062;u($,.1,H,19,P*_+V*.65,.59+Math.abs(V)*.86,M*_-V*.42,.028+Math.abs(V)*.036,.58,m*.72),Math.abs(V)>.37&&u($+V*.09,.14,H,19,P*_-V*.93,.97,M*_+V*.32,.035,.42)}else u($,.11,H,I?2:5,R*.09+P*.58+V*.72,.34+Math.abs(V)*.24,N*.09+M*.58,.079+Math.abs(V)*.062,I?.79:.64),Math.abs(V)>.38&&u($+V*.13,.16,H+.046,I?2:5,R*.12+V*.85,.64,N*.12,.07,I?.62:.52)}p.smoke=O?.065:I?.059:Math.max(.034,.076-ee*.031)}if(i.hit>p.hit&&i.hitContact){let j=i.hitStrength??0;T(i.hitContact,i,j,4+Math.round(j*8)),k(d,i.hitContact,i,S,j,!1),p.sparkDelay=.07,p.chipDelay=.16}if(p.sparkDelay=Math.max(0,p.sparkDelay-v),p.chipDelay=Math.max(0,p.chipDelay-v),i.scrapeContact&&(i.scrape??0)>.24&&i.speed>6&&p.sparkDelay===0){let j=i.scrapeContact;Math.hypot(j.x-i.x,j.z-i.z)<3.1&&(T(j,i,i.scrape*.62,1+Math.round(i.scrape*3)),p.sparkDelay=.05,p.chipDelay===0&&(k(d,j,i,S,i.scrape,!0),p.chipDelay=.23))}if(i.boosting&&!p.boost)for(let j of l.exhaust.slice(d*4,d*4+4)){let[$,H,V]=j.origin,_=i.yaw-S.yaw,ne=$-S.origin[0],K=V-S.origin[2];u(i.x+ne*Math.cos(_)+K*Math.sin(_)+P*.14,H,i.z+K*Math.cos(_)-ne*Math.sin(_)+M*.14,1,P*1.75,.18,M*1.75,.064,.15)}if(p.jet=Math.max(0,p.jet-v),i.boosting&&p.jet===0){for(let j of l.exhaust.slice(d*4,d*4+4).filter(($,H)=>H%2===0)){let[$,H,V]=j.origin,_=i.yaw-S.yaw,ne=$-S.origin[0],K=V-S.origin[2],W=Math.sin(++m*4.237);u(i.x+ne*Math.cos(_)+K*Math.sin(_)+P*.33,H+.013,i.z+K*Math.cos(_)-ne*Math.sin(_)+M*.33,6,R*.84+P*2.7+M*W*.48,.14+Math.abs(W)*.28,N*.84+M*2.7-P*W*.48,.072+Math.abs(W)*.035,.46+Math.abs(W)*.18,i.yaw+W*.21,.68+Math.abs(W)*.28)}p.jet=.04}p.hit=i.hit,p.boost=i.boosting})}return{update:L,particles:a,flashes:r,cargo:f,post(h,l){return[x,w,Number(l),Number(h)]},reset(){a.length=0,r.length=0,f.length=0,c=Array(e),t=void 0,g.clear(),x=0,w=0,m=0},capacity:420}}var Ne=[[1,2],[2,0],[0,1]],Ae=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]],Mt=[[0,0,0],...Ae],kt=e=>e.map(o=>o.length-1);function St({axes:e,runs:o}){let a=kt(e),r=new Uint8Array(a[0]*a[1]*a[2]),f=0;for(let t=0;t<o.length;t+=2){let m=f+o[t];r.fill(o[t+1],f,m),f=m}if(f!==r.length)throw new Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043E\u0431\u044A\u0451\u043C \u0432\u043E\u043A\u0441\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0443\u0437\u043E\u0432\u0430");let c=a.map(t=>Math.ceil(t/24));return{axes:e,size:a,chunks:c,cells:r}}var fe=(e,o,a,r)=>(a*e.size[2]+r)*e.size[0]+o;function lt(e,o,a){let[r,f,c]=a,[t,m,x]=e.size;return r>=0&&f>=0&&c>=0&&r<t&&f<m&&c<x?o[fe(e,r,f,c)]:0}function ot(e,o,a){let[r,,f]=e.chunks,c=[a%r,Math.floor(a/(r*f)),Math.floor(a/r)%f].map(w=>w*24),t=c.map((w,g)=>Math.min(w+24,e.size[g])),m=[],x=[1,e.size[0]*e.size[2],e.size[0]];for(let w=0;w<3;w++){let[g,y]=Ne[w],u=t[g]-c[g],k=t[y]-c[y],T=new Uint8Array(u*k);for(let A of[-1,1])for(let L=c[w];L<t[w];L++){let h=L*x[w]+c[g]*x[g]+c[y]*x[y],l=L+A<0||L+A>=e.size[w]?0:A*x[w];for(let s=0;s<k;s++)for(let z=0;z<u;z++){let n=h+z*x[g]+s*x[y];T[s*u+z]=l&&o[n+l]?0:o[n]}for(let s=0;s<k;s++)for(let z=0;z<u;z++){let n=T[s*u+z];if(!n)continue;let v=z+1,b=s+1;for(;v<u&&T[s*u+v]===n;)v++;e:for(;b<k;){for(let i=z;i<v;i++)if(T[b*u+i]!==n)break e;b++}for(let i=s;i<b;i++)T.fill(0,i*u+z,i*u+v);m.push(w,A,L+(A>0?1:0),c[g]+z,c[y]+s,c[g]+v,c[y]+b,n)}}}return m}function te(e,o){let a=0,r=e.length-1;for(;a+1<r;){let f=a+r>>1;e[f]<=o?a=f:r=f}return a}var oe=(e,o)=>(e[o]+e[o+1])*.5,je=([e,o,a])=>Math.abs(e)<.45&&(o<.6&&Math.abs(a)<.92||o<.32&&Math.abs(a)<1.5);function ve(e,o,a,r,f,c=fe(e,a,r,f)){let{axes:t}=e;return{x:a,y:r,z:f,index:c,material:o[c],pos:[oe(t[0],a),oe(t[1],r),oe(t[2],f)],size:Math.max(t[0][a+1]-t[0][a],t[1][r+1]-t[1][r],t[2][f+1]-t[2][f])}}function Tt(e,o){let{shape:a,cells:r}=e,[f,c,t]=a.size,m=new Set,x=o.length,w=3700;function g(y,u,k){if(y<0||u<0||k<0||y>=f||u>=c||k>=t)return;let T=fe(a,y,u,k);if(!r[T]||m.has(T))return;let A=[T],L=new Set(A),h=!1;for(let l=0;l<A.length;l++){if(--w<=0||A.length>2400){h=!0;break}let s=A[l],z=s%f,n=Math.floor(s/(f*t)),v=Math.floor(s/f)%t;if(m.has(s)||je([oe(a.axes[0],z),oe(a.axes[1],n),oe(a.axes[2],v)])){h=!0;break}for(let[b,i,d]of Ae){let p=z+b,S=n+i,P=v+d;if(p<0||S<0||P<0||p>=f||S>=c||P>=t)continue;let M=fe(a,p,S,P);!r[M]||L.has(M)||(A.push(M),L.add(M))}}for(let l of A){if(h){m.add(l);continue}o.push(ve(a,r,l%f,Math.floor(l/(f*t)),Math.floor(l/f)%t,l)),r[l]=0}}for(let y=0;y<x&&w>0;y++){let{x:u,y:k,z:T}=o[y];for(let[A,L,h]of Ae){if(w<=0)break;g(u+A,k+L,T+h)}}}function Pt(e,o){let{shape:a,cells:r}=e,[f,c,t]=a.size,{axes:m}=a,w=o.length+500;for(let g=0;g<o.length&&o.length<w;g++){let y=o[g];for(let[u,k,T]of Ae){let A=y.x+u,L=y.y+k,h=y.z+T;if(A<0||L<0||h<0||A>=f||L>=c||h>=t)continue;let l=fe(a,A,L,h);if(!r[l])continue;let s=f*t;+(A>0&&r[l-1]>0)+ +(A+1<f&&r[l+1]>0)+ +(L>0&&r[l-s]>0)+ +(L+1<c&&r[l+s]>0)+ +(h>0&&r[l-f]>0)+ +(h+1<t&&r[l+f]>0)>1||je([oe(m[0],A),oe(m[1],L),oe(m[2],h)])||(o.push(ve(a,r,A,L,h,l)),r[l]=0)}}}function Dt(e,o,a,r,f){let{shape:c}=e,{axes:t,size:m}=c,x=e.cells??c.cells,w=(p,S)=>oe(t[p],S),g=Math.abs(a[0])>Math.abs(a[2])?0:2,y=a[g]>=0?-1:1,[u,k]=Ne[g],T,A=1/0,L=[0,0,0];for(let p=te(t[k],o[k]-.38);p<=te(t[k],o[k]+.38);p++)for(let S=te(t[u],o[u]-.38);S<=te(t[u],o[u]+.38);S++){L[u]=S,L[k]=p;for(let P=y>0?m[g]-1:0;P>=0&&P<m[g];P-=y){if(L[g]=P,!lt(c,x,L))continue;let M=L.map((G,B)=>w(B,G)),D=Math.abs(M[g]-o[g]);if(D>.83)break;let C=(M[u]-o[u])**2+(M[k]-o[k])**2+D**2*.27;C<A&&(A=C,T=M);break}}if(!T)return[];let h=f?.035+r*.035:.052+r*.33,l=g===0?[h,.095+r*.24,.145+r*.33]:[.15+r*.37,.102+r*.25,h],s=t.map(p=>(p.at(-1)-p[0])/(p.length-1)),z=r>.52?.097:.054,n=Math.max(...s)<Math.min(...s)*1.25,v=s.map(p=>f||r<.2?1:n?Math.max(2,Math.round(z/s[0])):Math.max(1,Math.round(z/p))),b=T.map((p,S)=>Math.floor(te(t[S],p-l[S])/v[S])*v[S]),i=T.map((p,S)=>te(t[S],p+l[S])),d=[];for(let p=b[1];p<=i[1];p+=v[1])for(let S=b[2];S<=i[2];S+=v[2])for(let P=b[0];P<=i[0];P+=v[0]){let M=[P,p,S],D=M.map((B,U)=>Math.min(B+v[U],m[U])),C=M.map((B,U)=>(((t[U][B]+t[U][D[U]])*.5-T[U])/l[U])**2);if(!(C[0]+C[1]+C[2]>1.02+.25*Math.max(...C)))for(let B=p;B<D[1];B++)for(let U=S;U<D[2];U++)for(let R=P;R<D[0];R++){let N=fe(c,R,B,U);!x[N]||je([w(0,R),w(1,B),w(2,U)])||d.push(ve(c,x,R,B,U,N))}}if(!d.length)return[];e.cells??=x.slice();for(let{index:p}of d)e.cells[p]=0;return!f&&r>.42&&(Pt(e,d),Tt(e,d)),Ie(e,d),d}function Ie(e,o){let{shape:{size:a,chunks:r}}=e,[f,,c]=r;for(let{x:t,y:m,z:x}of o)for(let[w,g,y]of Mt){let u=t+w,k=m+g,T=x+y;u<0||k<0||T<0||u>=a[0]||k>=a[1]||T>=a[2]||e.dirty.add(Math.floor(u/24)+f*(Math.floor(T/24)+c*Math.floor(k/24)))}}function st(e,o,a,r){let f=0,c=0;for(let g=7;g<e.length;g+=8){let y=a[e[g]][1];y===3||y===16?c+=84:f+=84}let t=new Float32Array(f+c),m=0,x=f,w=[0,0,0];for(let g=0;g<e.length;g+=8){let y=e[g],u=e[g+1],k=e[g+2],[T,A]=Ne[y],[L,h]=a[e[g+7]],l=h===3||h===16,s=l?x:m,z=(L>>>16)/255,n=(L>>>8&255)/255,v=(L&255)/255,b=u>0?[0,1,2,0,2,3]:[0,3,2,0,2,1],i=o[T][e[g+3]],d=o[A][e[g+4]],p=o[T][e[g+5]],S=o[A][e[g+6]];w[y]=o[y][k];for(let P of b)w[T]=P===1||P===2?p:i,w[A]=P>=2?S:d,t[s]=w[0],t[s+1]=w[1],t[s+2]=w[2],t[s+3]=y===0?u:0,t[s+4]=y===1?u:0,t[s+5]=y===2?u:0,t[s+6]=z,t[s+7]=n,t[s+8]=v,t[s+9]=h,t[s+12]=1,t[s+13]=r+1,s+=14;l?x=s:m=s}return{data:t,opaque:f}}function Ct(e){let o=0,a=0;for(let t of e)o+=t.data.length,a+=t.opaque;let r=new Float32Array(o),f=0,c=a;for(let t of e)r.set(t.data.subarray(0,t.opaque),f),r.set(t.data.subarray(t.opaque),c),f+=t.opaque,c+=t.data.length-t.opaque;return{data:r,ranges:[a/14,0,0,(o-a)/14]}}function rt(e){let o=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let r=0;r<e.length;r+=7)for(let f=0;f<3;f++)o[f]=Math.min(o[f],e[r+f]),a[f]=Math.max(a[f],e[r+f]);return{low:o,high:a}}function At(e,{low:o,high:a}){let r=a[0]-o[0]<a[2]-o[2]?0:2,f=r===0?2:0,c=Math.sign((o[r]+a[r])*.5)||1,t=c>0?a[r]+.025:o[r]-.025,m=te(e.axes[r],t),x=te(e.axes[r],t-c*.66),w=new Set,g=[0,0,0];for(let y of[.08,.25,.5,.75,.92])for(let u of[.1,.36,.64,.9]){g[f]=te(e.axes[f],o[f]+y*(a[f]-o[f])),g[1]=te(e.axes[1],o[1]+u*(a[1]-o[1]));for(let k=m;c*(k-x)>=0;k-=c)if(g[r]=k,!!lt(e,e.cells,g)){w.add(fe(e,...g));break}}return[...w]}var ct=new Set(["lamp","headlamp","lamp-lens","tail-lamp","signal","amber","side-indicator"]),ue=(e,o,a)=>Math.max(o-e,0,e-a);function Bt(e,o){let a=[];for(let r of o.trim??[]){if(!r.length)continue;let f={frame:[],glass:[],lamp:[]};for(let t=0;t<r.length;t+=21){let m=o.names[r[t+6]];f[m==="glass"?"glass":ct.has(m)?"lamp":"frame"].push(...r.slice(t,t+21))}let c=f.frame.length||f.lamp.length?At(e,rt(r)):[];for(let[t,m]of Object.entries(f)){if(!m.length)continue;let x=rt(m),w=t==="lamp"&&m.some((T,A)=>A%7===6&&["lamp","headlamp","tail-lamp","lamp-lens"].includes(o.names[T]))&&m.some((T,A)=>A%7===5&&Math.abs(T)>.75),g=w||Math.abs(m[3])<=Math.abs(m[5])?2:0,y=Math.sign(x.low[g]+x.high[g]),u=w?1<<(y>0?2:0)+(x.low[0]+x.high[0]>0?1:0):0,k=t==="glass"&&g===0?e.doors.findIndex(T=>T.side===y&&Math.min(x.high[2],T.end)-Math.max(x.low[2],T.start)>(x.high[2]-x.low[2])*.5):-1;a.push({kind:t,vertices:m,...x,mounts:t==="glass"?[]:c,axis:g,side:y,owner:k,lightBit:u})}}return e.doors.forEach(({vertices:r},f)=>{r.length&&a.push({kind:"lining",vertices:r,mounts:[],owner:f})}),a}function Lt(e,o){let{shape:a}=e,{axes:r}=a;e.cells??=a.cells.slice();let{cells:f}=e,c=te(r[0],o.side>0?o.inset:r[0][0]),t=te(r[0],o.side<0?-o.inset:r[0].at(-1)),m=[];for(let x=te(r[1],o.bottom);x<=te(r[1],o.top);x++){let w=oe(r[1],x);if(!(w<o.bottom||w>o.top))for(let g=te(r[2],o.start);g<=te(r[2],o.end);g++){let y=oe(r[2],g);if(!(y<o.start||y>o.end))for(let u=c;u<=t;u++){let k=fe(a,u,x,g);if(!f[k]||oe(r[0],u)*o.side<o.inset)continue;let T=ve(a,f,u,x,g,k);T.door=!0,m.push(T),f[k]=0}}}return Ie(e,m),m}function Ue(e,o,a){if(e.hidden.add(o),e.trimDirty=!0,o.kind==="lining")return;if(o.lightBit){let{shape:c}=e,{axes:t}=c;e.cells??=c.cells.slice();let m=o.low.map((g,y)=>te(t[y],g-[.05,.07,.17][y])),x=o.high.map((g,y)=>te(t[y],g+[.05,.07,.17][y])),w=[];for(let g=m[1];g<=x[1];g++)for(let y=m[2];y<=x[2];y++)for(let u=m[0];u<=x[0];u++){let k=fe(c,u,g,y);c.lampMaterials.has(e.cells[k])&&(w.push(ve(c,e.cells,u,g,y,k)),e.cells[k]=0)}Ie(e,w);for(let g of w)a.push(g)}let{vertices:r,kind:f}=o;for(let c=0;c<r.length&&c<126;c+=21)for(let t of[[.55,.23,.22],[.14,.63,.23],[.22,.16,.62]]){let m=[0,1,2].map(x=>t[0]*r[c+x]+t[1]*r[c+7+x]+t[2]*r[c+14+x]);a.push({pos:m,material:r[c+6],size:.048,glass:f==="glass"})}}function Et(e,o,a,r,f){let{shape:{doors:c}}=e,t=Math.abs(a[0])>Math.abs(a[2])?0:2,m=a[t]>0?-1:1,x=t===0?2:0,w=-1;if(t===0&&r>=.31)if(w=c.findIndex(u=>u.side===m&&o[0]*m>=u.inset-.12&&ue(o[2],u.start,u.end)<.045&&ue(o[1],u.bottom,u.top)<.35),w>=0&&e.doorDamage[w]<.62)if(e.doorDamage[w]+=Math.max(.065,r-.16),r>=.68||e.doorDamage[w]>=.62){e.doorDamage[w]=1;for(let u of Lt(e,c[w]))f.push(u)}else w=-1;else w=-1;let g,y=1/0;for(let u of e.trim){if(e.hidden.has(u)||u.kind==="frame")continue;if(w>=0&&u.owner===w){Ue(e,u,f);continue}if(u.kind==="lining")continue;if(u.kind==="lamp"){let s=ue(o[0],u.low[0],u.high[0]),z=ue(o[2],u.low[2],u.high[2]),n=ue(o[1],u.low[1],u.high[1]);r>=.19&&s<(t===0?.35:.1)&&z<(t===2?.35:.1)&&n<.09+r*.45&&Ue(e,u,f);continue}if(u.axis!==t||u.side!==m)continue;let k=ue(o[x],u.low[x],u.high[x]),T=ue(o[t],u.low[t],u.high[t]),A=ue(o[1],u.low[1],u.high[1]),L=k<.085&&T<.24&&A<.09,h=r>=.55&&k<.12&&T<(t===0?.45:1.12)&&o[1]<u.low[1]&&A<(t===0?1.18:1.1),l=k*3+T+A;(L&&r>=.18||h)&&l<y&&(g=u,y=l)}g&&!e.hidden.has(g)&&w<0&&Ue(e,g,f)}function Ft(e,o,a){let r=0;for(let m=6;m<e.length;m+=7){let x=o[e[m]][1];x!==3&&x!==16&&(r+=14)}let f=new Float32Array(e.length*2),c=0,t=r;for(let m=0;m<e.length;m+=7){let[x,w]=o[e[m+6]],g=w===3||w===16,y=g?t:c;for(let u=0;u<6;u++)f[y+u]=e[m+u];f[y+6]=(x>>>16)/255,f[y+7]=(x>>>8&255)/255,f[y+8]=(x&255)/255,f[y+9]=w,f[y+12]=1,f[y+13]=a+1,g?t+=14:c+=14}return{data:f,opaque:r}}function Re(e){let o=e.trim.filter(r=>!e.hidden.has(r)&&(!e.cells||!r.mounts.length||r.mounts.filter(f=>e.cells[f]).length>=r.mounts.length*.45)),a=o.reduce((r,f)=>r|(f.lightBit??0),0);return e.brokenLights=e.shape.lightMask&~a,Ct(e.chunks.concat(o.map(r=>r.geometry)))}function ft(e,o,a){let r=e.map(c=>{let t=St(c);t.lampMaterials=new Set(c.names.flatMap((x,w)=>ct.has(x)?[w]:[]));let m=t.chunks.reduce((x,w)=>x*w,1);return t.faces=Array.from({length:m},(x,w)=>ot(t,t.cells,w)),t.doors=c.doors??[],t.trim=Bt(t,c),t.lightMask=t.trim.reduce((x,w)=>x|(w.lightBit??0),0),t}),f=o.map(({shape:c,palette:t},m)=>{let x=r[c],w=x.faces.map(y=>st(y,x.axes,t,m)),g=x.trim.map(({vertices:y,...u})=>({...u,geometry:Ft(y,t,m),vertices:y}));return{shape:x,palette:t,stock:w,trim:g,chunks:w.slice(),cells:null,dirty:new Set,doorDamage:new Float32Array(x.doors.length),hidden:new Set,trimDirty:!1}});return f.forEach((c,t)=>a(t,Re(c))),{brokenLights:c=>f[c].brokenLights,strike(c,t,m,x,w=!1){let g=f[c],y=Dt(g,t,m,x,w);return w||Et(g,t,m,x,y),y},fragments(c,t){let m=f[c],{shape:x}=m,w=m.cells??x.cells,[g,,y]=x.size,u=[],k=0;for(let T=0;T<w.length;T+=19){if(!w[T])continue;let A=k++<t?k-1:Math.floor(Math.random()*k);A>=t||(u[A]=ve(x,w,T%g,Math.floor(T/(g*y)),Math.floor(T/g)%y,T))}return u},flush(){f.forEach((c,t)=>{if(!(!c.dirty.size&&!c.trimDirty)){for(let m of c.dirty){let x=ot(c.shape,c.cells,m);c.chunks[m]=st(x,c.shape.axes,c.palette,t)}c.dirty.clear(),c.trimDirty=!1,a(t,Re(c))}})},reset(c){f.forEach((t,m)=>{c!==void 0&&m!==c||(t.doorDamage.fill(0),!(!t.cells&&!t.hidden.size)&&(t.cells=null,t.chunks=t.stock.slice(),t.dirty.clear(),t.hidden.clear(),t.trimDirty=!1,a(m,Re(t))))})}}}var pt={gun:{name:"\u041F\u0443\u043B\u0435\u043C\u0451\u0442",color:16757318,glyph:["00011000","11111100","11111111","11111000","00110000","01110000","01100000"]},rocket:{name:"\u0420\u0430\u043A\u0435\u0442\u0430",color:16739929,glyph:["00011000","00111100","00111100","01111110","01111110","00011000","00100100"]},mine:{name:"\u041C\u0438\u043D\u0430",color:12885247,glyph:["01001010","01001010","01111110","11111111","11111111","01011010","00000000"]},repair:{name:"\u0420\u0435\u043C\u043E\u043D\u0442",color:7268261,glyph:["00011000","00011000","00011000","11111111","00011000","00011000","00011000"]},ammo:{name:"\u0411\u043E\u0435\u0437\u0430\u043F\u0430\u0441",color:16046200,glyph:["01001010","11101111","11101111","11101111","11101111","11101111","00000000"]},nitro:{name:"\u041D\u0438\u0442\u0440\u043E",color:6348782,glyph:["00011100","00111000","01110000","11111110","00111100","00111000","00100000"]}};var ut={gun:[[0,.015,.035,.175,.0455,.18025,3423045],[0,.145,-.065,.1232,.0994,.287,5331815],[0,.145,.222,.122,.098,.022,6451584],[0,.162,.247,.096,.016,.006,10003367],[-.155,.085,.125,.08448,.06816,.1968,9139529],...[-.055,.055].flatMap(e=>[[e,.175,-.41,.039,.038,.153,3357251],[e,.175,-.536,.049,.038,.023,9083043],[e,.175,-.561,.033,.025,.007,2106412],...[-1,1].flatMap(o=>[[e+o*.038,.175,-.583,.012,.038,.023,9083043],[e,.175+o*.029,-.583,.031,.01,.023,9083043]])])],rocket:[[0,.013,.067,.153,.059,.192,3686474],[0,.096,.02,.12,.067,.18,4476493],[0,.159,-.157,.094,.091,.257,5857887],[0,.159,.104,.096,.091,.017,6911857],[0,.177,.124,.067,.018,.008,11449508],[0,.159,-.415,.084,.082,.011,2303794],[0,.159,-.438,.043,.043,.024,14309182],...[-1,1].flatMap(e=>[[e*.093,.159,-.442,.016,.107,.045,12616269],[0,.159+e*.092,-.442,.081,.016,.045,12616269]])],mine:[[0,0,.063,.31,.062,.084,3423045],...[-.24,0,.24].flatMap(e=>[[e,-.014,.144,.112,.071,.075,4739938],[e,-.014,.219,.055,.048,.026,12880713]])]};function ht(e,o,a){return e?.[a]?e[a]:a==="mine"?[0,.49,o.length*.5]:[o.width*(a==="gun"?-.26:.26),.75,-o.length*.35]}var me="1200.0",ge=".12",ze=15,be=8,we=36+ze*16,Ve=we+4+be*4,Gt=`
struct CarPose { original: vec4f, current: vec4f, drive: vec4f, suspension: vec4f };
struct View {
  right: vec4f, up: vec4f, back: vec4f, eye: vec4f,
  sun: vec4f, across: vec4f, vertical: vec4f, fillLight: vec4f,
  race: vec4f, cars: array<CarPose,${ze}>, night: vec4f, street: array<vec4f,${be}>,
  assembly: vec4f,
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
    z=select(${ge}*(${me}-distance)/(${me}-${ge}),
      (${me}-distance)/(${me}-${ge}),view.back.w>.5);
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
  let sunlight=sunTint*light*visibility;
  let exposure=pow(indirect+sunlight,vec3f(.455));
  var rgb=pigment*exposure;
  var radiance=vec3f(0);
  if(view.night.y==1 && input.distance<145 && style!=6 && style!=31){
    for(var i=0u;i<${be}u;i++){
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
  if(view.race.x>.5 && view.night.x>.5 && input.distance<106 &&
    style!=2 && style!=6 && style!=25 && style!=26 && style!=38){
    for(var i=0u;i<${ze}u;i++){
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
        for(var i=0u;i<${be}u;i++){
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
    var distant=mix(linear(rgb)+radiance+vec3f(.055,.14,.18)*assemblyLight,aerial,haze);
    if(distance>550.0){
      distant=mix(distant,skyRadiance(-facing),smoothstep(550.0,1090.0,distance));
    }
    return vec4f(distant,alpha);
  }
  let haze=smoothstep(34,145,input.distance);
  return vec4f(mix(linear(rgb)+radiance,linear(vec3f(.55,.77,.90)),haze*.73),alpha);
}
`,Ut=e=>`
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
  return ${e?`(${ge}*${me})/(${ge}+d*(${me}-${ge}))`:".1000501/(1.000501-d)"};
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
  let srgb=select(display*12.92,1.055*pow(display,vec3f(1.0/2.4))-.055,display>vec3f(.0031308));
  return vec4f(srgb,1);
}
`,Rt=e=>Math.hypot(...e),Ye=e=>e.map(o=>o/Rt(e)),dt=([e,o,a],[r,f,c])=>[o*c-a*f,a*r-e*c,e*f-o*r],qe=6;function Nt(e,o,a,r,f,c,t,m,x,w,g){let y=[],u=[],k=(h,l=h)=>{let s=(l[0]-a[0])**2+(l[1]-a[1])**2+(l[2]-a[2])**2;y.push({depth:s,values:h})};for(let[h,l,s,z,n,v]of w)k([h,l,s,z,n,16,v,0]);for(let[h,l,s,z,n,v,b]of g)k([h,l,s,z,n,21,v,b]);let T=1.28;for(let h=0;h<e.length;h++){let{origin:[l,s,z],direction:[n,v]}=e[h],b=c?.[Math.floor(h/4)];if(!(b?.dead||b?.dissolve>.25)){if(b){let i=f[Math.floor(h/4)],d=b.yaw-i.yaw,p=Math.cos(d),S=Math.sin(d),P=l-i.origin[0],M=z-i.origin[2];l=b.x+P*p+M*S,z=b.z+M*p-P*S,n=Math.sin(b.yaw),v=Math.cos(b.yaw)}for(let i=0;i<qe;i++){let p=((o+i*T/qe-h*.061-Math.floor(h/4)*.23)%T+T)%T/T,S=Math.sin((h+1)*2.91+(i+1)*6.39),P=b?.load??0,M=p*(.62+.2*p+P*.53+(b?.speed??0)*.039),D=p*(.09*S+.12*p),C=l+n*M+v*D,G=z+v*M-n*D,B=s+.085*p+.36*p*p,U=.024+p*(.083+.028*S),R=b?.boosting?.34:(b?.speed>13?.49:.74)+P*.21,N=Math.min(1,p*23)*(1-p)**1.36*(.31+.11*S)*R,ee=(C-a[0])**2+(B-a[1])**2+(G-a[2])**2;y.push({depth:ee,values:[C,B,G,U,N,0,0,0]})}if(b?.boosting){let i=Math.sin(o*96+h*2.31);for(let d=0;d<4;d++){let p=.09+d*(.141+.022*i),S=l+n*p,P=z+v*p,M=s+d*(.005+i*.007),D=(S-a[0])**2+(M-a[1])**2+(P-a[2])**2;y.push({depth:D,values:[S,M,P,(.082+i*.009)*(1-d*.16),.96-d*.17,1,1-d*.29,b.yaw]})}}}}for(let h of t?.particles??[]){let l=h.age/h.life,s=h.kind===2||h.kind===5||h.kind===15,z=(h.x-a[0])**2+(h.y-a[1])**2+(h.z-a[2])**2,n=h.kind===6,v=h.kind===7?Math.min(1,5*(1-l)):n?.32*Math.min(1,l*11)*(1-l)**1.55:(h.kind===4?.31:s?.57:.95)*(1-l)**(s?1.45:.85);y.push({depth:z,values:[h.x,h.y,h.z,h.size*(n?1+l*2.6:s?1+l*1.55:1),v,h.kind,h.shape,h.yaw]})}for(let{index:h,point:l,age:s,life:z,rocket:n}of t?.flashes??[]){let v=c[h],b=1-s/z,i=[v.x,l[1]+f[h].origin[1],v.z];k(n?[...l,.102*(.7+b*.3),b,41,.24*(.65+b*.35),h]:[...l,.13,.95*b**.85,42,.1508,h],i)}for(let[h,l]of(t?.cargo??[]).entries()){if(!l)continue;let s=c[h];if(s.dissolve>.25||Math.hypot(s.x-a[0],s.z-a[2])>65)continue;let{cargoMount:{position:z,parts:n},cargoScale:v,origin:b}=f[h],i=Math.cos(s.yaw),d=Math.sin(s.yaw),p=Math.cos(l.lean),S=Math.sin(l.lean),P=s.roll??0,M=s.pitch??0,D=Math.cos(P),C=Math.sin(P),G=Math.cos(M),B=Math.sin(M),U=Math.min(1,Math.abs(l.vx)*.64+Math.abs(l.lean)*2.5),R=Math.min(.045,Math.abs(l.vx)*.029)*Math.abs(Math.sin(o*24+h));for(let[N,ee,I,O,ie,j,$]of n){let H=ee-.25,V=Math.abs(N)>.14&&ee<.35?Math.sin(o*27+h+N*2)*.05*U:0,_=(z[0]+l.x+N*p-H*S)*v[0],ne=(z[1]+.25+R+N*S+H*p+V)*v[1]-.34,K=(z[2]+l.z+I)*v[2],W=_*D-ne*C,ae=_*C+ne*D,le=K*G+ae*B,se=[O,ie,j].map((E,re)=>Math.max(1,Math.round(E*v[re]*100))),X=se[0]|se[1]<<5|se[2]<<10;k([s.x+W*i+le*d,b[1]+.34+ae*G-K*B,s.z+le*i-W*d,.01,X,20,$,s.yaw])}}if(m){for(let[l,s]of c.entries())if(!(s.dead||Math.hypot(s.x-a[0],s.z-a[2])>74)){if(!s.civilian)for(let[z,n]of Object.entries(ut)){if(!s.equipped?.[z])continue;let[v,b,i]=ht(f[l].weaponMounts,s,z);for(let[d,p,S,P,M,D,C]of n){let G=Math.round(P*100)|Math.round(M*100)<<5|Math.round(D*100)<<10;u.push([v+d,b+p,i+S,.01,G,z==="gun"?43:40,C,l])}}if(!(s===c[0]||s.health===s.maxHealth||Math.hypot(s.x-a[0],s.z-a[2])>34))for(let z=0;z<6;z++){let n=(z-2.5)*.2;k([s.x+Math.cos(x)*n,1.97,s.z-Math.sin(x)*n,.095,1,11,(z+.3)/6<s.health/s.maxHealth?7661212:3423046,x])}}for(let l of m.shots){let s=Math.atan2(l.nx,l.nz);if(l.kind==="mine"){let z=l.halfWidth,n=l.armed?Math.sin(l.age*15)>-.25?16734263:9189426:16762737;for(let v=0;v<7;v++){let b=(v-3)*z*2/7,i=l.x+l.nz*b,d=l.z-l.nx*b;k([i,.055,d,z/7,1,13,v%2?4936542:3160129,s]),k([i,.13,d,.083,1,8,v%2?12291145:9937320,s]),(v===0||v===3||v===6)&&k([i,.213,d,.051,1,10,n,s])}}else if(l.kind==="rocket"){let z=l.travel??.8;if(z<.045)continue;let n=l.y??1.06,v=(b,i,d,p,S=1)=>k([l.x-l.nx*b,n,l.z-l.nz*b,i,S,d,p,s]);v(Math.min(z*.55,.075),Math.min(.075,z*.44),8,15096120),z>.3&&v(.19,Math.min(.138,(z-.24)*.62),8,16049095),z>.54&&v(.35,Math.min(.16,(z-.39)*.81),8,16049095),z>.62&&v(.49,.102,8,10767924);for(let b=0;b<4;b++){let i=.65+b*.16;z>i+.1&&v(i,.12-b*.02,12,.95-b*.22,.98-b*.18)}}else k([l.x,l.y??.97,l.z,.07,.95,9,16768133,s])}let h=m.drops.map(l=>({item:l,distance:Math.hypot(l.x-a[0],l.z-a[2])})).filter(({distance:l})=>l<110).sort((l,s)=>l.distance-s.distance);for(let[l,{item:s,distance:z}]of h.entries()){let n=s.weapon?1:.79,v=s.age*1.55,b=.31+Math.sin(s.age*3.5)*.065,i=Math.cos(v),d=Math.sin(v),{color:p,glyph:S}=pt[s.kind],P=16771500,M=s.kind==="repair",D=(C,G,B,U,R,N)=>k([s.x+(C*i+B*d)*n,b+G*n,s.z+(B*i-C*d)*n,U*n,1,R,N,v]);k([s.x,.022,s.z,.51*n,.48,11,p,v]),D(0,0,0,.36,13,1978422),D(0,.14,0,.374,13,P),D(0,.24,0,.382,13,3294025),D(0,.35,0,s.weapon?.34:.26,13,M?2251078:p);for(let C of[-1,1])for(let G of[-1,1])D(C*.29,.08,G*.29,.086,8,p),D(C*.29,.25,G*.29,.086,8,p);if(s.kind==="gun")for(let C of[-.125,.125])D(C,.47,0,.113,14,p);else if(s.kind==="ammo"||s.kind==="mine")for(let C of[-.19,0,.19])D(C,.45,0,.082,8,p),D(C,.55,0,.072,8,s.kind==="ammo"?P:p),s.kind==="mine"&&D(C,.63,0,.043,8,P);else if(M)for(let[C,G]of S.entries())for(let B=0;B<G.length;B++)G[B]==="1"&&D((B-3.5)*.065,.44,(C-3)*.065,.039,8,p);else{let C={rocket:[[0,-2],[-1,-1],[0,-1],[1,-1],[0,0],[0,1]],nitro:[[0,-2],[0,-1],[-1,0],[0,0],[1,0],[0,1],[-1,2]]}[s.kind];for(let[G,B]of C)D(G*.105,.462,B*.105,.062,10,P)}if(l<8&&z<66){let C=b+.9*n,G=Math.sin(x),B=Math.cos(x),U=(N,ee,I,O,ie,j)=>k([s.x+N*B+I*G,C+ee,s.z-N*G+I*B,O,1,ie,j,x]);U(0,0,0,.367,17,p),U(0,0,.042,.327,17,1123117);let R=M?.073:.066;S.forEach((N,ee)=>{for(let I=0;I<N.length;I++)N[I]==="1"&&U((I-3.5)*R,(3-ee)*R,.078,R*.49,18,p)})}}}y.sort((h,l)=>l.depth-h.depth);let A=Math.min(u.length,r.length/8),L=Math.min(y.length,r.length/8-A);for(let h=0;h<A;h++)r.set(u[h],h*8);for(let h=0;h<L;h++)r.set(y[h].values,(h+A)*8);return{mounted:A,smoke:L}}async function vt(e,o,{width:a,height:r,format:f,studio:c=!1,race:t=!1}){let w=t?1129468467:1129469491,g=new Map;function y(X,E){let re=new DataView(E);if(re.byteLength<24||re.getUint32(0)!==w)throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");let ce=re.getUint32(4,!0),xe=Array.from({length:4},(pe,de)=>re.getUint32(8+de*4,!0));if(xe.some(pe=>pe%3)||xe.reduce((pe,de)=>pe+de,0)!==ce||E.byteLength!==24+ce*56)throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430");if(!ce){u(X);return}let ke=e.createBuffer({size:ce*56,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(ke,0,E,24),u(X),g.set(X,{vertices:ke,ranges:xe})}function u(X){g.get(X)?.vertices.destroy(),g.delete(X)}y("base",o);let k=new Float32Array(Ve+4),T=e.createBuffer({size:k.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),A=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),L,h,l="rgba16float",s=e.createTexture({size:[a,r],format:l,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),z={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},n=t?{format:"depth32float",depthWriteEnabled:!0,depthCompare:"greater"}:z,v=e.createTexture({size:[a,r],format:n.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),b=e.createTexture({size:[2048,2048],format:z.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),i=e.createShaderModule({code:Gt}),d=e.createShaderModule({code:Ut(t)}),p={module:i,entryPoint:"surface",buffers:[{arrayStride:56,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x4"},{shaderLocation:3,offset:40,format:"float32x4"}]}]},S={module:i,entryPoint:"color",targets:[{format:l}]},P={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},M={module:i,entryPoint:"exhaust",buffers:[{arrayStride:32,stepMode:"instance",attributes:[{shaderLocation:0,offset:0,format:"float32x4"},{shaderLocation:1,offset:16,format:"float32x4"}]}]},[D,C,G,B,U,R,N]=await Promise.all([e.createRenderPipelineAsync({layout:"auto",vertex:p,depthStencil:n,fragment:S}),e.createRenderPipelineAsync({layout:"auto",vertex:p,primitive:{cullMode:"back"},depthStencil:{...n,depthWriteEnabled:!1},fragment:{...S,targets:[{format:l,blend:P}]}}),e.createRenderPipelineAsync({layout:"auto",vertex:{...p,entryPoint:"shadow"},depthStencil:z}),e.createRenderPipelineAsync({layout:"auto",vertex:{module:i,entryPoint:"sky"},fragment:{module:i,entryPoint:"skyColor",targets:[{format:l}]},depthStencil:{...n,depthWriteEnabled:!1,depthCompare:"always"}}),e.createRenderPipelineAsync({layout:"auto",vertex:{module:d,entryPoint:"fullscreen"},fragment:{module:d,entryPoint:"toneMap",targets:[{format:f}]}}),e.createRenderPipelineAsync({layout:"auto",vertex:M,primitive:{cullMode:"back"},depthStencil:{...n,depthWriteEnabled:!1},fragment:{...S,targets:[{format:l,blend:P}]}}),t?e.createRenderPipelineAsync({layout:"auto",vertex:M,primitive:{cullMode:"back"},depthStencil:n,fragment:S}):null]),ee={binding:0,resource:{buffer:T}},I=(X,E)=>e.createBindGroup({layout:X.getBindGroupLayout(0),entries:E}),O=I(G,[ee]),ie=I(B,[ee]),j=[ee,{binding:1,resource:b},{binding:2,resource:e.createSampler({compare:"less-equal",minFilter:"linear",magFilter:"linear"})}],$=I(D,j),H=I(C,j),V=I(R,j),_=t?I(N,j):null,ne=I(U,[{binding:0,resource:s},{binding:1,resource:v},{binding:2,resource:{buffer:A}}]),K=!1,W,ae;function le(X,E=1){return{view:X,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:E}}function se(X,E,re=0,ce,{blur:xe=!0,headlights:ke=!0,night:pe=!1,combat:de,fireworks:xt=[],previewBlocks:$e=[],courseReveal:yt=1}={}){let Ge=t&&!!E.raceCars;if(Ge&&!h&&(h=ft(E.voxelShells,E.raceCars,(F,{data:Y,ranges:Q})=>{let q="car-shell-"+F,J=g.get(q);if(!J||J.capacity<Y.byteLength){J?.vertices.destroy();let Ce=Math.max(56,Math.ceil(Y.byteLength*1.2/56)*56);J={vertices:e.createBuffer({size:Ce,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),capacity:Ce,ranges:Q},g.set(q,J)}J.ranges=Q,Y.byteLength&&e.queue.writeBuffer(J.vertices,0,Y)}),L=at(ze,h)),!K){let F=Ye(E.keyDirection),Y=Ye(E.fillDirection),Q=Ye(dt([0,1,0],F)),q=dt(F,Q);k.set([...F,r,...Q,a,...q,Number(c),...Y,0],16)}let{right:He,up:Xe,back:wt,eye:Se}=nt({camDist:E.dist,camTarget:E.target},E.yaw,E.pitch,1),Ze=E.orthoHeight?2/E.orthoHeight:1/Math.tan(E.fov*.5),Je=E.roll??0,Ke=Math.cos(Je),Qe=Math.sin(Je),bt=He.map((F,Y)=>F*Ke+Xe[Y]*Qe),zt=Xe.map((F,Y)=>F*Ke-He[Y]*Qe);if(k.set([...bt,Ze*r/a,...zt,Ze,...wt,+!!E.orthoHeight,...Se,-E.pitch*.9],0),k[31]=re,k.set([E.target[0],0,E.target[2],yt],Ve),t){let F=ce[0];k.set([1,F.x-Math.sin(F.yaw)*22,F.z-Math.cos(F.yaw)*22,Number(Ge&&ke)],32),k[we]=Number(pe),k[we+1]=E.theme??0,k.fill(0,we+4,Ve);let Y=pe?(E.streetLights??[]).map(q=>[...q,1]):[];for(let[q,J,Ce,tt]of E.glowSources??[])Y.push([q,J,Ce,-tt]);Y.map(q=>({point:q,distance:Math.hypot(q[0]-Se[0],q[2]-Se[2])})).filter(({distance:q,point:J})=>q<(J[3]<0?70:104)).sort((q,J)=>q.distance-J.distance).slice(0,be).forEach(({point:q},J)=>k.set(q,we+4+J*4))}let et=t&&!pe&&(E.theme??0)===0;Ge?(L.update(re,E,ce,de),h.flush(),ce.forEach((F,Y)=>{let{origin:Q,yaw:q}=E.raceCars[Y],J=F.reverse?-1:F.braking??0;k.set([...Q,q,F.x,F.dead?-100:Q[1],F.z,F.yaw,F.wheel,F.steer,J,F.signal??0,F.roll??0,F.pitch??0,F.dissolve??0,h.brokenLights(Y)],36+Y*16)}),e.queue.writeBuffer(A,0,new Float32Array(L.post(xe,et)))):t&&e.queue.writeBuffer(A,0,new Float32Array([0,0,Number(et),0])),e.queue.writeBuffer(T,0,k);let ye=0,Te=0;if(!c&&(E.exhaust?.length||$e.length)){let F=E.exhaust??[];if(!W){let Y=E.raceCars?.reduce((Q,q)=>Q+(q.cargoMount?.parts.length??0),0)??0;ae=new Float32Array((F.length*(qe+(t?4:0))+(L?.capacity??0)+(t?680:0)+Y)*8),W=e.createBuffer({size:ae.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}({mounted:ye,smoke:Te}=Nt(F,re,Se,ae,E.raceCars,ce,L,de,E.yaw,xt,$e)),e.queue.writeBuffer(W,0,ae,0,(ye+Te)*8)}let Pe=e.createCommandEncoder();if(t||!K){let F=Pe.beginRenderPass({colorAttachments:[],depthStencilAttachment:le(b)});F.setPipeline(G),F.setBindGroup(0,O);for(let{vertices:Y,ranges:[Q]}of g.values())Q&&(F.setVertexBuffer(0,Y),F.draw(Q));F.end(),K=!0}let Z=Pe.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store"}],depthStencilAttachment:le(v,t?0:1)});Z.setPipeline(B),Z.setBindGroup(0,ie),Z.draw(3),Z.setPipeline(D),Z.setBindGroup(0,$);for(let{vertices:F,ranges:[Y,Q]}of g.values())!Y&&!Q||(Z.setVertexBuffer(0,F),Z.draw(Y+Q));ye&&(Z.setPipeline(N),Z.setBindGroup(0,_),Z.setVertexBuffer(0,W),Z.draw(36,ye)),Z.setPipeline(C),Z.setBindGroup(0,H);for(let{vertices:F,ranges:[Y,Q,q,J]}of g.values())!q&&!J||(Z.setVertexBuffer(0,F),q&&Z.draw(q,1,Y+Q),J&&Z.draw(J,1,Y+Q+q));Te&&(Z.setPipeline(R),Z.setBindGroup(0,V),Z.setVertexBuffer(0,W),Z.draw(36,Te,0,ye)),Z.end();let De=Pe.beginRenderPass({colorAttachments:[{view:X,loadOp:"clear",storeOp:"store"}]});De.setPipeline(U),De.setBindGroup(0,ne),De.draw(3),De.end(),e.queue.submit([Pe.finish()])}return{draw:se,addSection:y,removeSection:u,replaceWorld(X){y("base",X),K=!1},replaceFleet(X){y("fleet",X);for(let E=0;E<ze;E++)u("car-shell-"+E);L=void 0,h=void 0,W?.destroy(),W=void 0,ae=void 0,K=!1},resetRaceEffects(){L?.reset(),h?.reset()}}}var We,Be,Me,he,_e,Ee,Le,Oe,mt=-1/0;function gt(e){We.draw(Be.getCurrentTexture().createView(),Me,(e-Oe)/1e3)}function Fe(){if(_e||!We||Le)return;_e=!0;let e=async()=>{let o=Me;try{let a=performance.now();!Le&&(Ee||a-mt>=31)&&(gt(a),mt=a,await he.queue.onSubmittedWorkDone())}catch(a){Le=!0,self.postMessage({error:a.message})}finally{_e=!1,(!Ee||o!==Me)&&Fe()}};typeof requestAnimationFrame=="function"?requestAnimationFrame(e):setTimeout(e,16)}async function jt(e){let o=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!o)throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");he=await o.requestDevice(),he.addEventListener("uncapturederror",m=>self.postMessage({error:m.error.message})),he.lost.then(({message:m})=>self.postMessage({error:m||"\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 GPU \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E"}));let a=e.model,r=["scarlet","sakura","farm","canyon","safari"].includes(a)?a:"scarlet",f=e.studio?"./inspect/"+r+(e.includePilot===!1?"/car-empty.bin.gz":"/car.bin.gz"):"./scene.bin.gz",c=await fetch(f,{signal:AbortSignal.timeout(12e3)});if(!c.ok)throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");let t=navigator.gpu.getPreferredCanvasFormat();if(Be=e.canvas.getContext("webgpu"),!Be)throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u043E\u0442\u043E\u043A\u0435");Be.configure({device:he,format:t,alphaMode:"opaque"}),Me=e.camera,Ee=e.studio,We=await vt(he,await new Response(c.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),{width:e.canvas.width,height:e.canvas.height,format:t,studio:e.studio}),Oe=performance.now(),gt(Oe),await he.queue.onSubmittedWorkDone(),self.postMessage({ready:!0}),Ee||Fe()}self.onmessage=({data:e})=>{e.canvas?jt(e).catch(o=>self.postMessage({error:o.message})):e.camera?(Me=e.camera,Fe()):typeof e.paused=="boolean"&&(Le=e.paused,Fe())};
