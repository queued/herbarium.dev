import{a as e,i as t,n,o as r,r as i,t as a}from"./driver-C8MCyXFA.js";import{B as o,G as s,H as c,K as l,L as u,R as d,U as f,V as p,W as m,c as h,d as g,g as _,i as v,m as y,n as b,o as x,p as S,r as C,s as w,t as T,u as E}from"./mount-BdlXP7Is.js";import{t as D}from"./points-DLEBX7uZ.js";function O(e,t,n,r,i){let a=h(i.aspect),o=(.5-(e*a[0]+i.pan))*n/.69444,s=-(t*a[1])*n/1.11111,c=Math.cos(r.rx),l=Math.sin(r.rx),u=n*c-s*l,d=n*l+s*c,f=Math.cos(-r.rz),p=Math.sin(-r.rz);return[r.cam[0]+f*o+p*u,r.cam[1]-p*o+f*u,r.cam[2]+d]}function k(e,t,n){let r=e[0]-t.cam[0],i=e[1]-t.cam[1],a=e[2]-t.cam[2],o=Math.cos(-t.rz),s=Math.sin(-t.rz),c=o*r-s*i,l=s*r+o*i,u=Math.cos(t.rx),d=Math.sin(t.rx),f=l*u+a*d,p=a*u-l*d,m=[.5-c/f*.69444,.5-p/f*1.11111],g=h(n.aspect);return{z:f,uv:m,screen:[(m[0]-n.pan)/g[0],(m[1]-.5)/g[1]]}}var A=(e,t=1,n=0)=>n+(t-n)*e.random(),j=(e,t,n,r)=>O(t,n,r,b,e.lens),M=(e,t)=>k(t,b,e.lens);function N(e,t,n,r,i={}){return{shape:e,at:[t[0],t[1],t[2],n],turn:r,flap:[0,0,0],look:[0,0,0],breath:0,wet:!1,glow:0,visible:1,gait:[0,0,0],feet:[0,0,0,0],squash:1,...i}}var P=[[7.5,30,5],[1.5,28.5,5.4],[-4.5,29.5,6],[-16,34,7.2]],F=[16,33,6.4],I=class{world;avoid;list;wait;direction=-1;leg=0;flying=!1;constructor(e,t){this.world=e,this.avoid=t,this.list=[0,1,2].map(t=>({i:t,p:[15+t,31+t*.8,6+t*.4],v:[-4,0,0],beat:A(e,6),yaw:3.1,roll:0})),this.wait=A(e,4,1)}step(e){this.wait-=e;let t=this.list[0];if(!this.flying){if(this.wait>0)return;this.flying=!0,this.leg=0,this.direction*=-1,this.list.forEach((e,t)=>{e.p=[this.direction*(-15-1.2*t),32.5+t*.7,5+t*.5],e.v=[this.direction*4.6,-.6,0]})}let n=P[this.direction<0?this.leg:3-this.leg];if(!n){this.flying=!1,this.wait=A(this.world,20,9);return}let r=this.direction>0&&this.leg===3?F:n;(t.p[0]-r[0])*this.direction>-1.2&&(this.leg+=1);for(let n of this.list)this.fly(n,t,r,e)}fly(e,t,n,r){let i=(e.i?[t.p[0]-t.v[0]*.3*e.i,t.p[1]-t.v[1]*.3*e.i+(e.i%2?1.1:-.9),t.p[2]+.45*e.i]:n).map((t,n)=>t-e.p[n]),a=Math.hypot(...i)||1,s=e.i?o(3.6+a*1.1,3,6.4):4.7,c=i.map((t,n)=>(t/a*s-e.v[n])*1.7),u=[0,0,0];this.avoid(e.p,1.3,u);for(let e=0;e<3;e+=1)c[e]+=u[e]*2.2;for(let t of this.list){if(t===e)continue;let n=e.p.map((e,n)=>e-t.p[n]),r=Math.hypot(...n);if(r<1.5)for(let e=0;e<3;e+=1)c[e]+=n[e]/r*(1.5-r)*9}for(let t=0;t<3;t+=1)e.v[t]+=c[t]*r,e.p[t]+=e.v[t]*r;let d=l(Math.atan2(e.v[1],e.v[0])-e.yaw);e.yaw+=d*Math.min(1,r*6),e.roll+=(o(-d*2.6,-.7,.7)-e.roll)*Math.min(1,r*3),e.beat+=r*(6.4+Math.max(0,e.v[2])*2)}figures(e,t){return!this.flying||t<=.02?[]:this.list.map(n=>N(`macaw`,n.p,1.5,[n.yaw,Math.atan2(n.v[2],Math.hypot(n.v[0],n.v[1])),n.roll],{flap:[.62,n.beat,1.1],visible:e*t*s(16,13,Math.abs(n.p[0]))}))}},L=class{world;seats;seat=0;p;from=null;hop=1;next=9;look=.8;lookSpeed=0;yaw=0;constructor(e,t){this.world=e,this.seats=t,this.p=[...t[0].p]}step(e,t,n){this.next-=t;let r=this.seats[this.seat];if(this.next<0&&this.hop>=1&&(this.from=[...this.p],this.seat=1-this.seat,this.hop=0,this.next=A(this.world,20,9)),this.hop<1){this.hop=Math.min(1,this.hop+t/.55);let e=this.hop,n=this.seats[this.seat].p;this.p=this.from.map((t,r)=>c(t,n[r],e)+(r===2?.8*e*(1-e):0))}else this.p=[...r.p];let i=n[Math.floor(e/6)%n.length],a=r.yaw-Math.PI/2+.22,s=Math.floor(e/3.1)%3?o(l(Math.atan2(i.p[1]-this.p[1],i.p[0]-this.p[0])-a),-1.15,1.25):.95;this.yaw=a,this.lookSpeed+=((s-this.look)*60-13*this.lookSpeed)*t,this.look+=this.lookSpeed*t}figure(e,t){let n=this.hop<1?.25*Math.sin(this.hop*6.28):0;return N(`toucan`,this.p,1.12,[this.yaw,n,0],{look:[this.look,.1*Math.sin(e*.7),0],breath:.0012*Math.sin(e*2.4),visible:t})}},R=1.7,z=class{world;flowers;flower=0;state=0;timer=0;p;v=[0,0,0];yaw=0;constructor(e,t){this.world=e,this.flowers=t,this.p=[...t[0].p],this.p[2]+=.5}step(e,t){let{world:n}=this;this.timer-=t,this.timer<0&&(this.state=(this.state+1)%3,this.timer=[.55,A(n,2.6,1.3),.35][this.state],this.state===0&&(this.flower=(this.flower+1+Math.floor(A(n,3)))%Math.min(5,this.flowers.length)));let{p:r,open:i}=this.flowers[this.flower],a=Math.hypot(i[0],i[1])||1,o=[i[0]/a,i[1]/a],s=this.state===1,c=R*.06+(s?-.012:.26),u=[r[0]+o[0]*c,r[1]+o[1]*c,r[2]-R*.0215+(s?0:.05)+.006*Math.sin(e*5)],[d,f]=M(n,this.p).screen,p=d-n.pointerX.x,m=Math.hypot(p*1.6,f-n.pointerY.x);m<.1&&(u[0]-=p/m*.5,u[2]+=.25);for(let e=0;e<3;e+=1)this.v[e]+=((u[e]-this.p[e])*90-17*this.v[e])*t,this.p[e]+=this.v[e]*t;this.yaw+=l(Math.atan2(-o[1],-o[0])-this.yaw)*Math.min(1,t*9)}figure(e,t){return N(`hummingbird`,this.p,R,[this.yaw,.12,o(this.v[1]*.3,-.4,.4)],{flap:[1.05,e*62,.5],visible:t})}},B=-.09,ee=class{head;data;blocked;clearance;constructor(e,t,n){this.head=e,this.data=t,this.blocked=t.blocked;for(let[e,t,r]of n)for(let n=-r;n<=r;n+=.1)for(let i=-r;i<=r;i+=.1){let a=this.cell(e+n,t+i);n*n+i*i<r*r&&a>=0&&(this.blocked[a]=1)}this.clearance=this.measureClearance()}cell(e,t){let{head:n}=this,r=Math.round((e-n.x)/n.s),i=Math.round((t-n.y)/n.s);return r<0||i<0||r>=n.nx||i>=n.ny?-1:i*n.nx+r}isBlocked(e,t){let n=this.cell(e,t);return n<0||this.blocked[n]===1}height(e,t){let{head:n}=this,r=this.data.heights,i=o((e-n.x)/n.s,0,n.nx-1.001),a=o((t-n.y)/n.s,0,n.ny-1.001),s=i|0,c=a|0,l=i-s,u=a-c,d=c*n.nx+s,f=r[d]*(1-l)+r[d+1]*l,p=r[d+n.nx]*(1-l)+r[d+n.nx+1]*l;return(f*(1-u)+p*u)/1e3}fits(e,t,n,r=1){let i=this.cell(t,n);if(i<0||this.clearance[i]<e.radius*r)return!1;if(!e.wader)return!0;let a=this.data.heights[i]/1e3;return a<-.13&&a>-.39}air(e){let{head:t}=this,n=Math.floor((e[0]-t.vx)/t.v),r=Math.floor((e[1]-t.vy)/t.v),i=Math.floor((e[2]-t.vz)/t.v);return n<0||r<0||i<0||n>=t.vnx||r>=t.vny||i>=t.vnz?9:this.data.air[(i*t.vny+r)*t.vnx+n]}route(e,t,n){let{nx:r,s:i}=this.head,a=this.data.heights,o=this.cell(e.x,e.y),s=this.cell(t,n);if(o<0||s<0)return null;let c=e=>[this.head.x+e%r*i,this.head.y+(e/r|0)*i],l=new Map([[o,0]]),u=new Map,d=[[0,o]],[f,p]=c(s);for(let t=0;d.length&&t<9e3;t+=1){let t=d.pop()[1];if(t===s)break;let[n,r]=c(t);for(let o=-1;o<2;o+=1)for(let s=-1;s<2;s+=1){if(!o&&!s)continue;let c=n+o*i,m=r+s*i,h=this.cell(c,m);if(h<0||!this.fits(e,c,m))continue;let g=Math.abs(a[h]-a[t])/1e3,_=a[h]/1e3<-.43999999999999995?e.waterCost:1,v=l.get(t)+Math.hypot(o,s)*i*_+g*2.5;if(v>=(l.get(h)??1e9))continue;l.set(h,v),u.set(h,t);let y=v+Math.hypot(c-f,m-p),b=0,x=d.length;for(;b<x;){let e=b+x>>1;d[e][0]>y?b=e+1:x=e}d.splice(b,0,[y,h])}}if(!u.has(s)&&s!==o)return null;let m=[];for(let e=s;e!==o&&e!==void 0;e=u.get(e))m.unshift(c(e));return this.straighten(e,m)}straighten(e,t){let n=(t,n)=>{let r=Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.1);for(let i=0;i<=r;i+=1)if(!this.fits(e,t[0]+(n[0]-t[0])*i/r,t[1]+(n[1]-t[1])*i/r))return!1;return!0},r=[],i=[e.x,e.y];for(let e=0;e<t.length;){let a=t.length-1;for(;a>e&&!n(i,t[a]);)--a;i=t[a],r.push(i),e=a+1}return r}measureClearance(){let{nx:e,s:t}=this.head,n=new Float32Array(this.blocked.length).map((e,t)=>this.blocked[t]?0:99);for(let r of[-1,1])for(let i=0;i<n.length;i+=1){let a=r>0?n.length-1-i:i,o=a%e,s=n[a];o+r>=0&&o+r<e&&(s=Math.min(s,n[a+r]+t));let c=a+r*e;c>=0&&c<n.length&&(s=Math.min(s,n[c]+t),o>0&&(s=Math.min(s,n[c-1]+t*1.414)),o<e-1&&(s=Math.min(s,n[c+1]+t*1.414))),n[a]=s}return n}},V=2.1,te=class{world;avoid;list=[];seats;lead=1;constructor(e,t,n,r){this.world=e,this.avoid=t;let i=n.list.filter(e=>e.shape===`capybara`&&e.scale>.6).map(e=>({host:e,at:()=>this.back(e)}));this.seats=[...r.map(e=>({at:()=>e})),...i,...this.groundSeats()];let{portrait:a}=e;for(let t=0;t<(a?6:10);t+=1){let n=a?-.2+.08*t:.02+.045*t;this.list.push({id:t,p:j(e,n,-.16+.06*(t*3%6),t?3.2+.95*t:2.6),v:[0,0,0],yaw:0,pitch:0,roll:0,beat:A(e,6),open:1,goal:null,next:A(e,5),on:null,landing:null,lastLanding:null,flutter:A(e,99)})}}back(e){let t=-.12*e.scale,n=(.655-e.rest*.2)*e.scale;return[e.x+Math.cos(e.yaw)*t,e.y+Math.sin(e.yaw)*t,e.z+n+t*Math.tan(e.tilt[0])]}groundSeats(){let{world:e}=this,t=[];for(let n=0;n<2;n+=1)for(let r=3;r<14;r+=.1){let i=j(e,e.portrait?0:.05+.07*n,.42-.05*n,r),a=e.ground.height(i[0],i[1]);if(i[2]<=a){let e=[i[0],i[1],a+.01];t.push({at:()=>e});break}}return t}step(e){for(let t of this.list)t.next-=e,t.on?this.sit(t,t.on,e):this.fly(t,e)}pointerGap(e){let{world:t}=this,[n,r]=M(t,e.p).screen,i=n-t.pointerX.x,a=r-t.pointerY.x;return{dx:i,dy:a,near:Math.hypot(i*t.lens.aspect,a),speed:Math.hypot(t.pointerX.v,t.pointerY.v)}}sit(e,t,n){let{world:r}=this,i=this.pointerGap(e),a=t.at(),o=Math.min(1,n*12);e.p[0]+=(a[0]-e.p[0])*o,e.p[1]+=(a[1]-e.p[1])*o,e.p[2]+=(a[2]+.012-e.p[2])*o,e.v=[0,0,0],t.host&&(e.yaw=t.host.yaw+.4),e.roll*=1-n*5,e.pitch*=1-n*5,e.open+=(.12-e.open)*Math.min(1,n*3),e.beat+=n*1.5,(i.near<.13&&i.speed>.02||e.next<0||t.host&&t.host.stride>.6)&&(t.taken=null,e.on=null,e.goal=null,e.v=[A(r,.4,-.4),A(r,.4,-.4),1.1],e.next=A(r,3,1))}chooseGoal(e){let{world:t}=this;e.landing=null;let n=this.seats[Math.floor(A(t,this.seats.length))];if(e.id&&t.random()<.42&&!n.taken)n.taken=e,e.landing=n,e.next=14;else{e.next=A(t,6,3);for(let n=0;n<12&&(e.goal=j(t,A(t,.44,t.portrait?-.4:-.04),A(t,t.portrait?-.02:.24,-.36),e.id?A(t,12,3):A(t,3.4,2.3)),!(t.ground.air(e.goal)>.8&&e.goal[1]<33));n+=1);}let r=e.lastLanding;r&&r!==e.landing&&r.taken===e&&(r.taken=null),e.lastLanding=e.landing}fly(e,t){let{world:n}=this,r=this.pointerGap(e),i=!e.landing&&e.goal&&Math.hypot(...e.p.map((t,n)=>t-e.goal[n]))<.4;(!e.goal||e.next<0||i)&&this.chooseGoal(e),e.landing&&(e.goal=e.landing.at());let a=e.goal.map((t,n)=>t-e.p[n]),s=Math.hypot(...a)||1;if(e.landing&&s<.05){e.on=e.landing,e.landing=null,e.next=A(n,16,6);return}let c=e.landing?Math.min(1,s*1.3+.1):1,u=a.map((t,n)=>(t/s*c*(n<2?1.15:.9)-e.v[n])*2.4),d=e.landing!==null&&s<.7,f=d?.15:1;e.flutter+=t;let p=e.flutter;u[0]+=f*1.5*Math.sin(p*2.1+e.id*7),u[1]+=f*1.5*Math.cos(p*1.7+e.id*3),u[2]+=f*(2.2*Math.sin(p*4.3+e.id)+.9*Math.sin(p*9.1)),this.avoid(e.p,d?.5:1.1,u);for(let t of this.list){if(t===e)continue;let n=e.p.map((e,n)=>e-t.p[n]),r=Math.hypot(...n);if(r<.55&&r>.001)for(let e=0;e<3;e+=1)u[e]+=n[e]/r*(.55-r)*12}if(r.near<.16){let e=(.16-r.near)/r.near*26*Math.min(1,.35+r.speed*2);u[0]-=r.dx*e*Math.cos(b.rz),u[1]-=r.dx*e*Math.sin(b.rz),u[2]-=r.dy*e}for(let n=0;n<3;n+=1)e.v[n]+=u[n]*t;let m=Math.hypot(...e.v);m>V&&(e.v=e.v.map(e=>e*V/m));for(let n=0;n<3;n+=1)e.p[n]+=e.v[n]*t;if(Math.hypot(e.v[0],e.v[1])>.08){let n=l(Math.atan2(e.v[1],e.v[0])-e.yaw);e.yaw+=n*Math.min(1,t*5),e.roll+=(o(-n*1.1,-.8,.8)-e.roll)*Math.min(1,t*4)}e.pitch+=(o(e.v[2]*.35,-.5,.6)+.25-e.pitch)*Math.min(1,t*4);let h=e.v[2]<-.25&&!d;e.open+=((h?.25:1)-e.open)*Math.min(1,t*5),e.beat+=t*(h?4:12.5+3*Math.max(0,e.v[2]))}leader(e,t,n,r){let{world:i}=this,a=e*.4,c=t=>O((i.portrait?.12:.1)+.1*Math.sin(a+t),-.1+.08*Math.sin((a+t)*1.7)+.012*Math.sin(e*5),2.4+.3*Math.sin((a+t)*.8),n,i.lens);this.lead=o(this.lead+(r?t:-t)/1.4);let l=s(0,1,this.lead);if(l<=0)return null;let u=this.list[0],d=c(0),p=c(.05);l>=1&&(u.p=d);let m=f(u.p,d,l);return l>.3&&l<1&&!r&&(u.p=m),N(`morpho`,m,1.5,[Math.atan2(p[1]-d[1],p[0]-d[0]),.45,.4*Math.cos(a)],{flap:[.8,e*12,.5],glow:.55})}figures(e,t){return this.list.filter(e=>e.id||!t).map(t=>N(`morpho`,t.p,t.id?1.7:1.5,[t.yaw,t.pitch,t.roll],{flap:[(t.on?.75:.95)*Math.max(.3,t.open),t.beat,.5],glow:.55,visible:t.id?e:1}))}},ne=e=>{let t=.4+.6*e;return{center:[0,43,.3+7.6*t],size:[7.4*t,7.4*t,4*t]}};function re(e,t,n){let{ground:r}=e;return(i,a,o)=>{let s=r.air(i);if(s<a)for(let e=0;e<3;e+=1){let t=[...i],n=[...i];t[e]+=.5,n[e]-=.5,o[e]+=(r.air(t)-r.air(n))*(a-s)/a*6}let c=Math.max(r.height(i[0],i[1]),B)+.35-i[2];c>0&&(o[2]+=c*9);let l=ne(e.treeAge),u=i.map((e,t)=>(e-l.center[t])/l.size[t]),d=Math.hypot(...u);if(d<1.12)for(let e=0;e<3;e+=1)o[e]+=u[e]/d*(1.12-d)*14;for(let e of t.list){let t=[i[0]-e.x,i[1]-e.y,i[2]-e.z-.45*e.scale],n=Math.hypot(...t),r=.75*e.scale+.15;if(n<r)for(let e=0;e<3;e+=1)o[e]+=t[e]/n*(r-n)*9}let f=i[0]-n[0],p=i[1]-n[1],m=Math.hypot(f,p);m<.65&&(o[0]+=f/m*(.65-m)*14,o[1]+=p/m*(.65-m)*14)}}var H=[-7,-.7,23.5,31],ie=[-9,6,27,38],ae=[-9,7,28,39],oe=(e,t,n)=>{let r=e%t/t;return s(0,n,r)*s(2*n,n,r)},se=class{world;list=[];constructor(e){this.world=e;let{ground:t,portrait:n}=e,r=(e,n)=>t.height(e,n)>B+.05,i=this.add(`capybara`,.92,.42,{area:H,where:r,topSpeed:.42,waterCost:6});for(let e=0;e<2;e+=1)this.add(`capybara`,e?.42:.48,.22,{area:H,where:r,topSpeed:.62,waterCost:9,near:i&&(()=>({x:i.goal?.[0]??i.x,y:i.goal?.[1]??i.y,d:2.6}))});this.add(`capybara`,1,.45,{area:ie,where:(n,i)=>e.random()<.5?t.height(n,i)<B-.5:r(n,i),topSpeed:.5,waterCost:.8},(e,n)=>t.height(e,n)<B-.6);for(let e of n?[1.5,1.4]:[1.5,1.4,1.32])this.add(`ibis`,e,.34,{area:ae,where:()=>!0,wader:!0,topSpeed:.28,waterCost:1})}add(e,t,n,r,i){let{world:a}=this,o={id:this.list.length,shape:e,scale:t,radius:n,legs:.33*t,wader:!1,x:0,y:0,z:0,yaw:A(a,6.28),yawSpeed:0,speed:0,step:A(a,6),stride:0,rest:0,wait:A(a,6),nap:!1,goal:null,path:[],stuck:0,tilt:[0,0],feet:[0,0,0,0],look:0,lookSpeed:0,dip:0,dipped:!1,...r},s=null;for(let e=0;e<8&&!s;e+=1)s=this.findSpot(o,i??o.where);if(s)return[o.x,o.y]=s,this.list.push(o),o}findSpot(e,t){let{world:n}=this,[r,i,a,o]=e.area,s=e.near?.();for(let c=0;c<400;c+=1){let c=A(n,i,r),l=A(n,o,a);if(!n.ground.fits(e,c,l,1.15)||!t(c,l)||s&&Math.hypot(c-s.x,l-s.y)>=s.d||this.list.some(t=>t!==e&&Math.hypot(c-(t.goal?.[0]??t.x),l-(t.goal?.[1]??t.y))<e.radius+t.radius+.35))continue;let[u,d]=M(n,[c,l,n.ground.height(c,l)]).screen;if(Math.abs(u)<.46&&(n.portrait||u>-.06)&&d<.47)return[c,l]}return null}step(e,t,n){for(let r of this.list)this.move(r,e,t,n)}move(e,t,n,r){let{world:i,list:a}=this,{ground:s}=i,c=s.height(e.x,e.y)<B-.42*e.scale;if(e.wait-=n,!e.path.length&&e.wait<0){let t=this.findSpot(e,e.where);t&&(e.goal=t,e.path=s.route(e,...t)??[],e.stuck=0),e.wait=e.near?A(i,9,3):A(i,16,6)}let u=0,d=e.yaw;if(e.path.length){let[t]=e.path,n=t[0]-e.x,r=t[1]-e.y,s=Math.hypot(n,r);if(s<(e.path.length>1?.25:.1))e.path.shift(),e.path.length||(e.wait=A(i,18,7),e.nap=i.random()<.45);else{let t=n/s,i=r/s;for(let n of a){if(n===e)continue;let r=e.x-n.x,a=e.y-n.y,o=Math.hypot(r,a),s=e.radius+n.radius+.55;if(o<s){let e=(s-o)/s*1.7;t+=r/o*e-a/o*e*.6,i+=a/o*e+r/o*e*.6}}d=Math.atan2(i,t);let f=Math.max(.12,Math.cos(o(l(d-e.yaw),-1.5,1.5)));u=e.topSpeed*(c?.8:1)*f*Math.min(1,s/.5+.25)}}let f=o(l(d-e.yaw),-1,1);e.yawSpeed+=(f*2.2-e.yawSpeed)*Math.min(1,n*4),u>0&&(e.yaw+=e.yawSpeed*n),e.speed+=(u-e.speed)*Math.min(1,n*3);let p=e.x+Math.cos(e.yaw)*e.speed*n,m=e.y+Math.sin(e.yaw)*e.speed*n;for(let t of a){if(t===e)continue;let n=p-t.x,r=m-t.y,i=Math.hypot(n,r)||1,a=e.radius+t.radius;i<a&&(p+=n/i*(a-i)*.5,m+=r/i*(a-i)*.5)}s.fits(e,p,m,.72)?(e.x=p,e.y=m):(e.speed*=.5,e.stuck+=n,e.stuck>.6&&(e.path=[],e.wait=.3,e.stuck=0));let h=Math.cos(e.yaw),g=Math.sin(e.yaw),_=B-.42*e.scale,v=(e.wader?.03:.125)*e.scale,y=e.wader?.02:e.legs,b=[[y,v],[y,-v],[-y*1.1,v],[-y*1.1,-v]].map(([t,n])=>{let r=s.height(e.x+h*t-g*n,e.y+g*t+h*n);return e.wader?r:Math.max(r,_)}),x=(b[0]+b[1]+b[2]+b[3])/4,S=e.wader?0:Math.atan2((b[0]+b[1]-b[2]-b[3])/2,y*2.1),C=e.wader?0:Math.atan2((b[0]+b[2]-b[1]-b[3])/2,v*2),w=Math.min(1,n*7);e.z||=x,e.z+=(x-e.z)*w,e.tilt[0]+=(o(S,-.35,.35)-e.tilt[0])*w,e.tilt[1]+=(o(C,-.25,.25)-e.tilt[1])*w,e.feet=b.map((t,n)=>{if(c)return 0;let r=e.z+(n<2?1:-1.1)*y*Math.tan(e.tilt[0])+(n%2?-1:1)*v*Math.tan(e.tilt[1]);return o((t-r)/e.scale,-.12,.12)});let T=e.step;e.step+=e.speed*n/(e.scale*(e.wader?.2:.36))*3.1416*(c?1.4:1),e.stride+=(Math.min(1,e.speed/(e.topSpeed*.5))-e.stride)*Math.min(1,n*5);let E=!e.path.length&&e.speed<.03;e.rest+=((E&&e.nap&&!e.wader&&!c?1:0)-e.rest)*Math.min(1,n*.9);let D=.35*Math.sin(t*.21+e.id*2);if(E){let n=Math.floor(t/5+e.id)%3?r[(e.id+Math.floor(t/9))%Math.max(1,r.length)]:a[(e.id+1+Math.floor(t/7))%a.length];n&&(D=o(l(Math.atan2(n.y-e.y,n.x-e.x)-e.yaw),-.75,.75))}e.lookSpeed+=((D-e.look)*6-5*e.lookSpeed)*n,e.look+=e.lookSpeed*n;let O=E&&!e.rest?oe(t+e.id*3.7,e.wader?7:13,.18):0;if(e.dip+=(O-e.dip)*Math.min(1,n*6),Math.floor(e.step/3.1416)!==Math.floor(T/3.1416)&&e.z<-.09&&e.stride>.2){let t=e.legs*(c?1.6:.2);this.ring(e.x+h*t,e.y+g*t,e.wader?.3:.55)}e.wader&&e.dip>.9&&!e.dipped&&(e.dipped=!0,this.ring(e.x+h*.32*e.scale,e.y+g*.32*e.scale,.4)),e.dip<.3&&(e.dipped=!1)}ring(e,t,n){let{uv:r,z:i}=M(this.world,[e,t,B]);i>1&&this.world.ripples.add(r[0],r[1],this.world.clock,n)}figures(e,t,n){let r=[];for(let i of this.list){let a=i.z<B+.05,o=[i.yaw,i.tilt[0]+(i.wader?-.3*i.dip:0),i.tilt[1]];if(i.z>-.09-.2*i.scale){let e=Math.max(this.world.ground.height(i.x,i.y),B)+.012;r.push(N(`shadow`,[i.x,i.y,e],i.wader?.22:.6*i.scale,o,{visible:t*(.55+.45*n)*(i.wader?.5:1),squash:i.wader?1:.52}))}r.push(N(i.shape,[i.x,i.y,i.z],i.scale,o,{wet:i.y>27||a,look:[i.look*(1-i.dip),i.wader?-1.15*i.dip:-.62*i.dip+.05*Math.sin(e*.6+i.id),0],breath:(i.wader?.0015:.004)*Math.sin(e*1.7+i.id*2),gait:[i.step,i.stride,i.rest],feet:i.feet,visible:t}))}return r}},ce=[0,43,1.1],U=1.4,le=.02,ue=class{walkers;flyers;world;bodies=new Float32Array(32);edgeTree;macaws;toucan;hummingbird;constructor(e,t,n){let r=n.portrait?O(.52,0,7.2,b,n.lens):O(.485,0,5.5,b,n.lens),i=Object.assign(n,{ground:new ee(e.ground,t,[[r[0],r[1],.75],ce])});this.world=i,this.edgeTree=[r[0],r[1],i.ground.height(r[0],r[1])-.1];let a=e=>[this.edgeTree[0]+e[0]*U,this.edgeTree[1]+e[1]*U,this.edgeTree[2]+e[2]*U],o=e.seats.map(e=>({p:a(e),yaw:e[3]})),s=e.flowers.map(e=>({p:a(e),open:e.slice(3)}));this.walkers=new se(i);let c=re(i,this.walkers,this.edgeTree);this.flyers=new te(i,c,this.walkers,[...o.slice(2),...s.slice(5)].map(e=>e.p)),this.macaws=new I(i,c),this.toucan=new L(i,o),this.hummingbird=new z(i,s)}step(e,t){let n=Math.max(1,Math.ceil(t/le));for(let r=0;r<n;r+=1){let r=t/n,i=this.flyers.list.map(e=>({x:e.p[0],y:e.p[1]}));this.walkers.step(e,r,i),this.flyers.step(r),this.macaws.step(r),this.toucan.step(e,r,this.flyers.list),this.hummingbird.step(e,r)}this.placeBodies()}placeBodies(){this.bodies.fill(0);let e=0;for(let t of this.walkers.list)t.shape===`capybara`&&e<4&&(this.bodies.set([t.x,t.y,Math.max(t.z+.35*t.scale,B),.95*t.scale],4*e),e+=1);for(let t of this.macaws.list)this.bodies.set([...t.p,1.2],4*e),e+=1}figures({time:e,dt:t,visible:n,daylight:r,view:i,inside:a}){let o=[],s=this.flyers.leader(e,t,i,a);return s&&o.push(s),n&&(t>0&&this.step(e,t),o.push(...this.flyers.figures(n,s!==null)),o.push(...this.walkers.figures(e,n,r)),o.push(N(`perch`,this.edgeTree,U,[0,0,0],{visible:n})),o.push(this.toucan.figure(e,n)),o.push(...this.macaws.figures(n,r)),r>.05&&o.push(this.hummingbird.figure(e,n*r))),o}},de=class{list=new Float32Array(32).fill(-99);next=0;add(e,t,n,r){this.list.set([e,t,n,r],this.next*4),this.next=(this.next+1)%8}},W=[{age:.12,flowers:0,waiting:.05},{age:.72,flowers:.22,waiting:.9},{age:1,flowers:.5,waiting:.25}],et=9.2,tt=5.5,nt=class{season;next;turn=0;running=null;age=.72;flowers=.22;waiting=.5;grown=0;goal=W[1];constructor(e){this.season=e,this.next=e}get turns(){return this.running!==null}get shown(){return this.turn>.5?this.next:this.season}get weights(){let e=[0,0,0,0];return e[this.season]+=1-this.turn,e[this.next]+=this.turn,e}turnSeason(e){this.turns||(this.next=(this.season+1)%4,e?this.season=this.next:this.running=0)}setAge(e,t){this.goal=W[e],t&&this.take(1)}hour(e){return this.running===null?e:(e+24*s(0,1,this.running/9))%24}take(e){this.age+=(this.goal.age-this.age)*e,this.flowers+=(this.goal.flowers-this.flowers)*e,this.waiting+=(this.goal.waiting-this.waiting)*e}step(e,t){t||this.take(p(1.6,e)),this.running!==null&&(this.running+=e,this.turn=s(0,1,(this.running-.6)/8),this.running>et&&(this.season=this.next,this.turn=0,this.running=null))}grow(e,t){this.grown=t?1:d(this.grown,1,e/tt)}},rt={capybara:0,ibis:1,toucan:2,macaw:3,hummingbird:4,morpho:5,perch:6,shadow:9},it=class{gl;shapes={};tree=null;buffers=[];arrays=[];constructor(e){this.gl=e}uploads(e,t){return[()=>this.addShadow(),...Object.keys(t.shapes).map(n=>()=>{let{vertices:r,indices:i}=e.shapes[n];this.addShape(n,r,i,t.shapes[n].scale)}),()=>this.addTree(e)]}array(){let e=this.gl.createVertexArray();return this.arrays.push(e),this.gl.bindVertexArray(e),e}fill(e,t){let n=this.gl.createBuffer();this.buffers.push(n),this.gl.bindBuffer(e,n),this.gl.bufferData(e,t,this.gl.STATIC_DRAW)}addShape(e,t,n,r){let{gl:i}=this,a=this.array();this.fill(i.ARRAY_BUFFER,t),this.fill(i.ELEMENT_ARRAY_BUFFER,n),[[3,i.SHORT,0],[1,i.SHORT,6],[3,i.BYTE,8],[1,i.BYTE,11],[4,i.UNSIGNED_BYTE,12]].forEach(([e,t,n],r)=>{i.enableVertexAttribArray(r),i.vertexAttribPointer(r,e,t,!0,16,n)}),i.bindVertexArray(null),this.shapes[e]={array:a,indices:n.length,scale:r,kind:rt[e]}}addShadow(){let e=new DataView(new ArrayBuffer(400)),t=[];for(let n=0;n<=24;n+=1){let r=n/24*6.2832,i=n<24?32767:0;e.setInt16(n*16,Math.cos(r)*i,!0),e.setInt16(n*16+2,Math.sin(r)*i,!0),e.setInt8(n*16+10,127),e.setUint8(n*16+15,n<24?0:255),n<24&&t.push(n,(n+1)%24,24)}this.addShape(`shadow`,new Uint8Array(e.buffer),new Uint16Array(t),1)}addTree({tree:e}){let{gl:t}=this,n=this.array();this.fill(t.ARRAY_BUFFER,e.points);for(let e=0;e<3;e+=1)t.enableVertexAttribArray(e),t.vertexAttribPointer(e,4,t.FLOAT,!1,48,e*16);let r=this.array();this.fill(t.ARRAY_BUFFER,e.wood),this.fill(t.ELEMENT_ARRAY_BUFFER,e.woodIndices);for(let e=0;e<2;e+=1)t.enableVertexAttribArray(e),t.vertexAttribPointer(e,4,t.FLOAT,!1,32,e*16);t.bindVertexArray(null),this.tree={points:n,count:e.count,firstGlow:e.firstGlow,wood:r,woodIndices:e.woodIndices.length}}dispose(){for(let e of this.buffers)this.gl.deleteBuffer(e);for(let e of this.arrays)this.gl.deleteVertexArray(e)}},at=class{gl;set;turn;color=new Map;data=new Map;loading=new Map;abort=new AbortController;constructor(e,t,n){this.gl=e,this.set=t,this.turn=n}fetchPlace(e,t){let{color:n,data:r}=this.set,i=r[e===4?`garden`:C[e]],a=e===4?t.map(e=>T[e]):[C[e]];return Promise.allSettled([...a.map(e=>n[e]),i.data,i.near].map(e=>this.picture(e)))}fetched=new Map;picture(e){let t=this.fetched.get(e);return t||(t=i(e,this.abort.signal),this.fetched.set(e,t)),t}async texture(t,n){try{let r=await this.picture(t),i=await e(this.gl,r,n,this.turn);return this.abort.signal.throwIfAborted(),i}finally{this.fetched.delete(t)}}async loadPlace(e,t){let n=e===4?t.map(e=>T[e]):[C[e]];return(await Promise.all([...n.map(e=>this.loadColor(e)),this.loadData(e===4?`garden`:C[e])])).every(Boolean)}once(e,t){let n=this.loading.get(e);return n||(n=t().then(()=>!0,()=>(this.loading.delete(e),!1)),this.loading.set(e,n)),n}loadColor(e){return this.once(e,async()=>{this.color.set(e,await this.texture(this.set.color[e],!0))})}loadData(e){return this.once(`${e}-data`,async()=>{let t=this.set.data[e],[n,r]=await Promise.all([this.texture(t.data,!1),this.texture(t.near,!1)]);this.data.set(e,{data:n,near:r})})}hasPlace(e){return e===4?this.data.has(`garden`)&&T.some(e=>this.color.has(e)):this.data.has(C[e])&&this.color.has(C[e])}hasHour=e=>this.color.has(T[e]);inside=e=>this.color.get(C[e])??null;garden(e){return this.color.get(T[e])??[...T].map(e=>this.color.get(e)).find(Boolean)??null}depth=e=>this.data.get(e===4?`garden`:C[e])??null;dispose(){this.abort.abort();for(let e of this.color.values())this.gl.deleteTexture(e);for(let{data:e,near:t}of this.data.values())this.gl.deleteTexture(e),this.gl.deleteTexture(t)}},G=`#version 300 es
precision highp float;
precision highp int;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

float fbm(vec2 p) {
  return noise(p) * .5 + noise(p * 2.03 + 7.) * .3 + noise(p * 4.1 + 3.) * .2;
}

uniform vec2 res, pointer;
uniform float time, plateMix, still, night, grove, pan;
uniform vec4 ripples[8];
uniform vec4 season; // spring, summer, autumn, winter
// The part of the scene that the screen shows: a 16 by 10 picture, cut to the screen.
vec2 crop() {
  float ar = res.x / res.y;
  return (ar > 1.6 ? vec2(1, 1.6 / ar) : vec2(ar / 1.6, 1)) * .93;
}

vec2 mid() {
  return vec2(pan, .5);
}

const float PARALLAX = .085;
// The plate data, and the film: the picture above, depth and masks below it.
uniform sampler2D plateData, filmPicture;
// The cameras: now, of the plate, and of the film frame.
uniform vec3 cam, rot, plateCam, plateRot, filmCam, filmRot;
uniform float filmShare;
// The part of the scene that the files hold: left edge and width. A phone loads narrow files.
uniform vec2 plateWindow, filmWindow;

// From a point of the scene to a point of the file.
vec2 inPlate(vec2 u) {
  return vec2((u.x - plateWindow.x) / plateWindow.y, u.y);
}

vec2 inFilm(vec2 u) {
  return vec2((u.x - filmWindow.x) / filmWindow.y, u.y);
}

// Where a point of the world stands on the picture of a camera (x, y) and how far away it is (z).
vec3 project(vec3 D, vec3 c, vec3 q) {
  D -= c;
  float cy = cos(q.z), sy = -sin(q.z);
  D.xy = vec2(cy * D.x - sy * D.y, sy * D.x + cy * D.y);
  float cp = cos(q.x), sp = sin(q.x), z = D.y * cp + D.z * sp, v = D.z * cp - D.y * sp;
  return vec3(.5 - D.x / z * .69444, .5 - v / z * 1.11111, z);
}

// The way back: from a point of the picture and its distance to the world.
vec3 unproject(vec2 u, float z, vec3 c, vec3 q) {
  float X = (.5 - u.x) * z / .69444, v = (.5 - u.y) * z / 1.11111, cp = cos(q.x), sp = sin(q.x), Y = z * cp - v * sp, Z = z * sp + v * cp, cy = cos(q.z), sy = -sin(q.z);
  return c + vec3(cy * X + sy * Y, cy * Y - sy * X, Z);
}

// Depth, leaves that sway, water. The lower third of a film frame holds them.
vec4 filmData(vec2 u) {
  u = clamp(inFilm(u), .003, .997);
  float x = textureLod(filmPicture, vec2(u.x * .5, (2. + u.y) / 3.), 0.).r, y = textureLod(filmPicture, vec2(.5 + u.x * .5, (2. + u.y) / 3.), 0.).r;
  return vec4(x * x, smoothstep(.2, .45, y) * smoothstep(.9, .6, y), smoothstep(.7, .95, y), 1);
}

vec4 plateDataAt(vec2 u) {
  vec4 k = textureLod(plateData, inPlate(u), 0.);
  k.r *= k.r;
  return k;
}

vec4 dataAt(vec2 u) {
  return filmShare > .5 ? filmData(u) : plateDataAt(u);
}

vec4 dataUnderPointer(vec2 u) {
  return dataAt(u + pointer * still * (dataAt(u).r - .12) * PARALLAX);
}

// Living things stand a little in front of the ground they touch.
float depthOf(float z) {
  return clamp(z * .92 / 70., 0., 1.) * 2. - 1.;
}
`,K=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0, 1);
}
`,ot=G+`layout(location = 0) in vec3 P;
layout(location = 1) in float head;
layout(location = 2) in vec3 N;
layout(location = 3) in float wing;
layout(location = 4) in vec4 C;
uniform vec3 turn, flap, neck, look;
uniform vec4 at, feet;
uniform vec3 gait;
// kind: 0 capybara, 1 ibis, 2 toucan, 3 macaw, 4 hummingbird, 5 morpho, 6 the tree at the edge, 9 shadow
uniform float size, mirror, breath, kind, squash;
out vec3 vNormal, vWorld, vPlace;
out vec4 vColor;
out vec3 vView;
// A turn by an angle.
mat2 R(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  vec3 p = P * size, n = N;
  vPlace = p;
  if (kind > 5.5 && kind < 6.5 && wing > .5)
    p += vec3(sin(time * 1.3 + p.x * 2. + p.z * 1.5), cos(time * 1.1 + p.y * 2.3), .5 * sin(time * 1.9 + p.x * 4.)) * .012;
  if (kind > 8.5)
    p.y *= squash;
  if (kind < 1.5) {
    bool ib = kind > .5;
    float top = ib ? .31 : .36, w = 1. - smoothstep(top * .30, top, p.z), fr = step(ib ? -.02 : 0., p.x), lf = step(0., p.y), q = gait.x + (ib ? lf * 3.1416 : abs(fr - lf) * 3.1416);
    if (ib && p.x > .13)
      w = 0.;
    p.x += sin(q) * gait.y * w * (ib ? .075 : .085);
    p.z += max(cos(q), 0.) * gait.y * w * (ib ? .05 : .045);
    if (!ib) {
      float ft = fr > .5 ? (lf > .5 ? feet.x : feet.y) : (lf > .5 ? feet.z : feet.w);
      p.z += ft * w;
      p.z = mix(p.z, max(p.z - .205, p.z * .16), gait.z);
      p.y += sign(p.y) * w * gait.z * .05;
      p.z += abs(sin(gait.x)) * gait.y * .010;
    }
  }
  float w = abs(wing);
  if (w > .001 && kind < 5.5) {
    float g = sign(wing), a = g * (flap.x * sin(flap.y - w * flap.z) + flap.x * .18);
    p.yz = R(a) * p.yz;
    n.yz = R(a) * n.yz;
  }
  if (head > .001) {
    p -= neck;
    p.xz = R(-look.y * head) * p.xz;
    n.xz = R(-look.y * head) * n.xz;
    p.xy = R(look.x * head) * p.xy;
    n.xy = R(look.x * head) * n.xy;
    p += neck;
  }
  p += N * breath * (1. - head);
  p.yz = R(turn.z) * p.yz;
  n.yz = R(turn.z) * n.yz;
  p.xz = R(-turn.y) * p.xz;
  n.xz = R(-turn.y) * n.xz;
  p.xy = R(turn.x) * p.xy;
  n.xy = R(turn.x) * n.xy;
  vec3 D = at.xyz + p * at.w;
  vWorld = D;
  vNormal = n;
  vColor = C;
  if (mirror > .5) {
    D.z = -.18 - D.z;
    D.x += .03 * sin(D.z * 9. + time * 1.3);
  }
  vec3 q3 = project(D, cam, rot);
  float z = q3.z;
  vec2 uv = q3.xy - pointer * (1.2 / z - .12) * PARALLAX;
  vec2 s = (uv - mid()) / crop();
  vView = vec3(uv, z);
  gl_Position = vec4(s.x * 2., -s.y * 2., z < .3 ? -2. : depthOf(z), 1);
}
`,st=G+`in vec3 vNormal, vWorld, vPlace;
in vec4 vColor;
in vec3 vView;
uniform vec3 air, key, amb, ldir;
uniform float daylight, mirror, wet, vis, kind, glow;
out vec4 o;
void main() {
  if (kind > 8.5) {
    float a = vColor.a * vColor.a * vis * .62;
    o = vec4(0, 0, 0, a);
    return;
  }
  if (wet > .5 && vWorld.z < -.09)
    discard;
  float alpha = vis;
  if (mirror > .5)
    alpha *= smoothstep(.35, .6, dataUnderPointer(vView.xy).b) * still * .45;
  vec3 E = normalize(cam - vWorld), N = normalize(vNormal);
  bool under = dot(N, E) < 0.;
  if (under)
    N = -N;
  vec3 c = vColor.rgb * vColor.rgb;
  float ao = vColor.a, spec = .10, gl = 18., leaf = 0.;
  if (kind < .5) {
    float f = noise(vec2(vPlace.x * 34. + vPlace.z * 22., (vPlace.y + vPlace.z) * 170.));
    c *= .62 + .76 * f;
    spec = .05;
  } else if (kind < 4.5) {
    float f = noise(vec2(vPlace.x * 70., (vPlace.y * 1.3 + vPlace.z) * 230.));
    c *= .76 + .48 * f;
    spec = .16;
  } else if (kind < 5.5) {
    if (under) {
      c = mix(c * vec3(.7, 1.15, 1.), vec3(.16, .13, .12), .18);
    } else {
      float v = pow(max(dot(N, E), 0.), 1.4);
      c = mix(c * vec3(.5, .45, .85), c * vec3(.75, 1.45, 1.12), v);
      spec = .45;
      gl = 9.;
    }
  } else {
    float w = atan(vPlace.y, vPlace.x), g = noise(vec2(vPlace.x * 31. + vPlace.y * 17., vPlace.z * 13. + vPlace.y * 9.)) * .55 + noise(vec2(vPlace.x * 83. - vPlace.z * 37., vPlace.y * 71. + vPlace.z * 29.)) * .45;
    c *= .55 + .9 * g;
    leaf = step(5.5, kind) * step(kind, 6.5) * smoothstep(1.15, 1.5, vColor.g / max(vColor.r, .01)) * smoothstep(3.2, 3.7, vPlace.z);
  }
  {
    float bk = step(5.5, kind) * step(kind, 6.5) * smoothstep(1.12, .98, vColor.g / max(vColor.r, .01)), e = vPlace.x * .8 + vPlace.y, q = noise(vec2(e * 26. + 1.6 * noise(vPlace.xz * 3.), vPlace.z * 3.1)) * .62 + noise(vec2((vPlace.x - vPlace.y * .7) * 57., vPlace.z * 8.)) * .38, cr = smoothstep(.36, .56, q), hh = cr * .011;
    c *= mix(1., mix(.38, 1.28, cr), bk);
    vec3 dx = dFdx(vWorld), dy = dFdy(vWorld), r1 = cross(dy, N), r2 = cross(N, dx);
    float dt = dot(dx, r1);
    vec3 M = abs(dt) * N - bk * clamp(1. - vView.z * .045, 0., 1.) * sign(dt) * (dFdx(hh) * r1 + dFdy(hh) * r2);
    if (bk > .01 && dot(M, M) > 1e-16)
      N = normalize(M);
  }
  float l = max(dot(N, ldir), 0.), wrap = max(dot(N, ldir) * .6 + .4, 0.), rim = pow(1. - max(dot(N, E), 0.), 3.2);
  vec3 hf = normalize(ldir + E);
  vec3 x = c * (amb * (.55 + .45 * N.z) * mix(.35, 1., ao) + key * mix(l, wrap, .55) * mix(.45, 1., ao)) + key * spec * pow(max(dot(N, hf), 0.), gl) * ao + rim * (amb * .9 + key * .35) * (.12 + c) * ao;
  x += c * leaf * (key * (.55 + .35 * max(-dot(N, ldir), 0.)) + amb * .9) * mix(.5, 1., ao);
  x += c * glow * (1. - daylight) * (under ? .5 : 1.6);
  if (wet > .5)
    x *= mix(.45, 1., smoothstep(-.09, .02, vWorld.z));
  x = mix(x, air * air * .8, (1. - exp(-vView.z * .022)) * grove);
  x = sqrt(max(x, 0.));
  o = vec4(x * alpha, alpha);
}
`,q=`uniform sampler2D plateA, plateB;
vec3 lin(vec3 c) {
  return c * c;
}

vec2 plateUv, filmUv;
vec3 pic(vec2 o, float l) {
  vec3 x = vec3(0);
  if (filmShare < 1.) {
    x = plateMix < 1. ? lin(textureLod(plateA, inPlate(plateUv + o), l).rgb) : vec3(0);
    if (plateMix > 0.)
      x = mix(x, lin(textureLod(plateB, inPlate(plateUv + o), l).rgb), plateMix);
  }
  if (filmShare > 0.) {
    vec2 u = clamp(inFilm(filmUv + o), .002, .998);
    x = mix(x, lin(textureLod(filmPicture, vec2(u.x, min(u.y, .997) * 2. / 3.), 0.).rgb), filmShare);
  }
  return x;
}
`,J=`uniform sampler2D nearData;
float soft(vec2 u) {
  vec2 k = vec2(.007, .011);
  return (filmData(u).r * 2. + filmData(u + k).r + filmData(u - k).r + filmData(u + vec2(k.x, -k.y)).r + filmData(u + vec2(-k.x, k.y)).r) / 6.;
}

vec2 warp(vec2 base, bool f) {
  vec2 u = base;
  for (int i = 0; i < 3; i++) {
    float d = f ? soft(u) : textureLod(nearData, inPlate(u), 0.).r;
    if (!f)
      d *= d;
    float z = 1.2 / clamp(d, .012, 1.6);
    vec3 q = f ? project(unproject(u, z, filmCam, filmRot), cam, rot) : project(unproject(u, z, plateCam, plateRot), cam, rot);
    u += base - (q.xy - pointer * (1.2 / max(q.z, .7) - .12) * PARALLAX);
  }
  return u;
}
`,ct=G+J+`out vec4 o;
void main() {
  o = vec4(0);
  vec2 s = gl_FragCoord.xy / res;
  s.y = 1. - s.y;
  vec2 b = (s - .5) * crop() + mid();
  if (still < .5 && filmShare < .5) {
    gl_FragDepth = 1.;
    return;
  }
  bool f = filmShare > .5;
  vec2 u = warp(b, f);
  float z = 1.2 / max(f ? filmData(u).r : plateDataAt(u).r, .001);
  gl_FragDepth = clamp(z / 70., 0., 1.);
}
`,lt=G+q+`out vec4 o;
void main() {
  vec2 s = gl_FragCoord.xy / vec2(320, 200);
  s.y = 1. - s.y;
  plateUv = filmUv = (s - .5) * crop() + mid();
  vec2 sun = mix(vec2(mix(-.02, .22, night), -.06), vec2(.36, -.12), grove), st = (sun - plateUv) / 16., p = st * hash(gl_FragCoord.xy) * .6;
  vec3 c = vec3(0);
  float w = 1.;
  for (int i = 0; i < 13; i++) {
    p += st * .78;
    c += max(pic(p, 4.) - .16, 0.) * w;
    w *= .9;
  }
  float beam = .35 + .95 * fbm(vec2(atan(plateUv.y - sun.y, plateUv.x - sun.x) * 13., time * .05));
  o = vec4(sqrt(c * .05 * beam), 1);
}
`,ut=G+q+J+`out vec4 o;
uniform sampler2D ray;
uniform float dusk;
void main() {
  vec2 s = gl_FragCoord.xy / res;
  s.y = 1. - s.y;
  vec2 base = (s - .5) * crop() + mid();
  float ar = res.x / res.y;
  plateUv = filmUv = base;
  if (still > 0. && filmShare < 1.)
    plateUv = warp(base, false);
  if (filmShare > 0.)
    filmUv = warp(base, true);
  vec4 g = still > 0. && filmShare < 1. ? plateDataAt(plateUv) * still : vec4(0);
  if (filmShare > 0.)
    g = mix(g, filmData(filmUv), filmShare);
  float d = g.r;
  float gust = .45 + .9 * fbm(vec2(s.x * 1.6 - time * .22, time * .07)), ph = noise(base * 9.) * 6.28;
  vec2 sway = vec2(sin(time * 1.25 + ph + base.y * 9.), .45 * sin(time * 1.7 + ph * 1.3)) * gust * g.g * (.0009 + .0060 * d);
  float wet = g.b * grove, glint = 0.;
  if (wet > .02) {
    vec2 plateUv = base;
    float z = 1. / max(.02, plateUv.y - .62);
    sway += wet * (vec2(fbm(vec2(plateUv.x * 9., plateUv.y * z * 9. - time * .55)), noise(vec2(plateUv.x * 24. + time * .3, plateUv.y * 70. + time * .5))) - .5) * vec2(.0052, .0030);
    for (int i = 0; i < 8; i++) {
      float age = time - ripples[i].z;
      if (age > 0. && age < 4.) {
        vec2 q = (plateUv - ripples[i].xy) * vec2(1.6, 3.6);
        float l = length(q), w = sin((l - age * .17) * 110.) * exp(-abs(l - age * .17) * 26.) * exp(-age * 1.1) * ripples[i].w;
        sway += q / max(l, .01) * w * .010 * wet;
        glint += w * wet;
      }
    }
  }
  plateUv += sway;
  filmUv += sway;
  vec3 color = pic(vec2(0), 0.);
  float leaf = g.g * grove, grey = dot(color, vec3(.3, .6, .1));
  color = mix(color, grey * vec3(1.12, 1., .88), dusk * .42);
  // the planting follows the season
  color = mix(color, grey * vec3(1.9, .92, .32), leaf * season.z * .42);
  color = mix(color, grey * vec3(.92, 1.05, 1.16) * 1.12, (leaf * .75 * smoothstep(.02, .11, d) + grove * .42) * season.w);
  color = mix(color, grey * vec3(1.05, 1.25, .62), leaf * season.x * .25);
  vec3 rays = texture(ray, vec2(s.x, 1. - s.y)).rgb;
  rays *= rays;
  color += rays * (1. - d * .8);
  color += glint * (color * .6 + .02);
  float mist = fbm(vec2(s.x * ar * 1.7 + time * .035, s.y * 3. - time * .02) + pointer * .2);
  color = mix(color, mix(vec3(.36, .38, .28), vec3(.05, .08, .14), night) * (color + .35), smoothstep(.42, .9, mist) * (1. - d * 1.6) * .20 * (1. - .5 * grove));
  for (int k = 0; k < 3; k++) {
    float z = float(k) * .33 + .2;
    vec2 p = (s - .5) * vec2(ar, 1.) * (7. - z * 3.) + vec2(time * .03 * (z + .3) + pointer.x * z * .5, (season.w * grove > .5 ? -.32 : season.x * grove > .5 ? -.12 : .02) * time + pointer.y * z * .4 + z * 9.), id = floor(p), f = fract(p);
    float x = hash(id + z);
    if (x > .6) {
      vec2 c = (vec2(hash(id + 3.1), hash(id + 8.7)) - .5) * .6 + .5 + .1 * vec2(sin(time * .7 + x * 50.), cos(time * .5 + x * 30.));
      float R = .014 + .05 * x * x * .5, dt = smoothstep(R, 0., length(f - c)) * (.55 + .45 * sin(time * (.6 + x) + x * 40.));
      vec3 mc = mix(rays * 6. + color * 1.6 + .03, vec3(1., .42, .12), night * .6 * (1. - grove));
      mc = mix(mc, vec3(.8, .9, 1.) * (color * 2. + .3), season.w * grove);
      mc = mix(mc, vec3(1., .62, .6) * (color * 2. + .25), season.x * grove);
      color += mc * dt * .5 * step(d, z + .22);
    }
  }
  float shade = (res.x < res.y ? smoothstep(.3, .85, s.y) : smoothstep(.70, .0, s.x) * smoothstep(.12, .85, s.y));
  color *= 1. - .72 * shade;
  color *= 1. - .30 * pow(length((s - .5) * vec2(1., .9)) * 1.25, 2.4);
  color = sqrt(max(color, 0.)) + (hash(gl_FragCoord.xy + fract(time * 7.)) - .5) * .016;
  o = vec4(color, 1);
}
`,dt=`#version 300 es
layout(location = 0) in vec4 A;
layout(location = 1) in vec2 B;
uniform float height, daylight;
out vec4 v;
void main() {
  float k = 1. - A.z;
  gl_Position = vec4(A.xy * 2. * vec2(1, -1), 0, 1);
  gl_PointSize = A.z < 1. ? height * (.004 + .016 * B.x * B.x) * smoothstep(0., .12, A.z) * (.4 + .6 * k) : 0.;
  v = vec4(mix(vec3(.70, .86, 1.), vec3(1., .80, .46), step(.45, B.y)) * (.65 + .5 * sin(A.w * 9. + B.y * 40.)), k * k * mix(1., .6, daylight));
}
`,en=`#version 300 es
precision highp float;
in vec4 v;
out vec4 o;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.;
  float l = length(p), a = exp(-l * l * 22.) + .55 * (exp(-abs(p.x) * 26. - abs(p.y) * 3.6) + exp(-abs(p.y) * 26. - abs(p.x) * 3.6)) * smoothstep(1., .3, l) + .16 * exp(-l * l * 5.);
  o = vec4(v.rgb * a * v.a, 0);
}
`,tn=G+`// Place and size; kind, order, chance and reach along the branch; then four numbers of its kind.
layout(location = 0) in vec4 A;
layout(location = 1) in vec4 B;
layout(location = 2) in vec4 C;
uniform vec3 air;
uniform vec4 stir;
uniform float grow, age, done, wait, turn, mirror, daylight, px, part;
uniform ivec2 seasons;
uniform vec4 body[8];
out vec4 vColor;
out vec2 vTurn;
flat out int kind;
flat out float soft;
// How many leaves a season keeps: spring, summer, autumn, winter.
const float KEEP[4] = float[4](.78, 1., .62, .05);
vec3 leafColor(int s, float k) {
  return s == 0 ? mix(vec3(.42, .62, .26), vec3(.80, .90, .52), k) : s == 1 ? mix(vec3(.17, .38, .22), vec3(.56, .72, .32), k) : s == 2 ? mix(vec3(.68, .20, .09), vec3(.96, .68, .24), k) : mix(vec3(.60, .74, .86), vec3(.95, .98, 1.), k);
}

void main() {
  kind = int(B.x + .5);
  float order = B.y, chance = B.z, reach = B.w, scale = mix(.40, 1., age);
  vec3 P = A.xyz * scale, up = normalize(A.xyz - vec3(0, 0, 5.));
  float alpha = 1., pointSize = A.w, light = 1., floating = 0.;
  vec3 c;
  vec2 dir = vec2(cos(C.w), sin(C.w));
  float p = clamp(turn * 3.6 - order * 1.0 - chance * 1.6, 0., 1.), front = grow * 1.12 - reach, seen = smoothstep(0., .05, front), flare = exp(-pow(front / .05, 2.)) * (1. - step(1., grow));
  float fr = clamp(A.z / 10., 0., 1.), wind = time * .9 + A.x * .35 + A.y * .2;
  vec3 swing = vec3(sin(wind) + .4 * sin(wind * 2.3 + 1.), .6 * cos(wind * .8), .2 * sin(wind * 1.7)) * .045 * fr * fr + vec3(sin(time * 2.3 + chance * 50.), cos(time * 2.7 + chance * 70.), 0.) * .012 * float(kind == 1 || kind == 2);
  vec3 lightd = normalize(vec3(.35, .5, .8));
  float shd = .50 + .50 * clamp(dot(up, lightd) * .7 + .45 + .3 * (chance - .5), 0., 1.);
  // Kinds: 0 bark, 1 leaf, 2 flower, 3 firefly, 4 glow in the crown, 5 star dust.
  if (kind == 0) {
    c = mix(vec3(.55, .50, .40), vec3(.60, .76, .82), (1. - daylight) * .7);
    c = mix(c, vec3(.86, .94, 1.), (seasons.x == 3 ? 1. - p : 0.) + (seasons.y == 3 ? p : 0.));
    light = C.z;
  } else if (kind == 1) {
    bool ka = chance < KEEP[seasons.x] * mix(.55, 1., age), kb = chance < KEEP[seasons.y] * mix(.55, 1., age);
    c = mix(leafColor(seasons.x, C.z), leafColor(seasons.y, C.z), smoothstep(0., .4, p));
    light = shd * 1.15;
    float f = clamp((p - .32) / .68, 0., 1.);
    vec3 W = vec3(C.x, C.y, -.38);
    float a0 = time * .012;
    W.xy = mat2(cos(a0), -sin(a0), sin(a0), cos(a0)) * W.xy;
    bool wa = !ka && seasons.x == 2, wb = !kb && seasons.y == 2;
    // ka, kb: the leaf is there in this season, and in the next one.
    if (ka && !kb) {
      c = leafColor(seasons.x, C.z);
      float x = f * f * (3. - 2. * f), y = 1. - (1. - f) * (1. - f);
      P.xy = mix(P.xy, W.xy, x) + sin(3.14 * f) * vec2(sin(time * 1.9 + chance * 40.), cos(time * 1.6 + chance * 60.)) * .7;
      P.z = mix(P.z, W.z, y);
      float rr = length(P.xy);
      if (P.z < 4. && rr < 1.1)
        P.xy *= 1.1 / max(rr, .1);
      if (!wb)
        alpha = 1. - smoothstep(.8, 1., f);
      dir = vec2(cos(C.w + time * 2. * step(.01, f) * step(f, .98)), sin(C.w + time * 2. * step(.01, f) * step(f, .98)));
      swing *= 1. - f;
      light *= 1. + .30 * sin(3.14 * f);
      floating = smoothstep(.8, 1., f) * float(wb);
    } else if (!ka && kb) {
      if (wa) {
        alpha = p < .5 ? 1. - smoothstep(.1, .5, p) : smoothstep(.5, .9, p);
        if (p < .5) {
          P = W;
          swing *= 0.;
          floating = 1.;
        }
        pointSize *= p < .5 ? 1. : smoothstep(.5, 1., p);
      } else
        pointSize *= smoothstep(.2, .9, p);
    } else if (!ka) {
      if (wa || wb) {
        P = W;
        swing *= 0.;
        floating = 1.;
        alpha = (wa ? 1. - smoothstep(0., .6, p) : 0.) + (wb ? smoothstep(.6, 1., p) : 0.);
      } else
        alpha = 0.;
    }
    pointSize *= mix(.8, 1., C.z);
  } else if (kind == 2) {
    float on = (mix(float(seasons.x == 0), float(seasons.y == 0), p) * .8 + done) * (1. - mix(float(seasons.x == 3) + .75 * float(seasons.x == 2), float(seasons.y == 3) + .75 * float(seasons.y == 2), p));
    alpha = step(chance, on);
    c = mix(vec3(1., .46, .28), vec3(1., .86, .74), C.z);
    light = 1.25 * shd;
  } else if (kind == 3) {
    alpha = step(chance, wait);
    c = vec3(1., .72, .34);
    float q = time * (.10 + .10 * chance);
    P = vec3(C.x, C.y, A.z) + vec3(sin(q * 6. + chance * 50.), cos(q * 5. + chance * 70.), .5 * sin(q * 7. + chance * 30.)) * .8;
    swing *= 0.;
    light = (.8 + .6 * sin(time * 2. + chance * 60.)) * mix(.75, .12, daylight);
    seen = grow;
  } else if (kind == 5) {
    float u = fract(order + time * (.006 + .010 * chance)), q = C.x + u * (3.2 + 2. * C.y) + time * .035, rd = (2.2 + 7.5 * sin(min(1., u * 1.25) * 3.1416) * (.55 + .45 * C.y) + C.z);
    P = vec3(cos(q) * rd, sin(q) * rd, mix(-.3, 13.5, pow(u, 1.25)) + .35 * sin(q * 3. + chance * 9.));
    swing *= 0.;
    seen = smoothstep(.25, 1., grow);
    float tw = pow(.5 + .5 * sin(time * (.7 + 1.9 * chance) + chance * 90.), 5.);
    c = chance < .40 ? vec3(1., .80, .45) : chance < .86 ? vec3(.72, .88, 1.) : vec3(1., .66, .60);
    light = (.25 + 1.5 * tw) * smoothstep(0., .08, u) * smoothstep(1., .72, u) * mix(1., .45, daylight);
  } else {
    c = leafColor(seasons.y, .5);
    if (seasons.x != seasons.y)
      c = mix(leafColor(seasons.x, .5), c, p);
    light = (1. - daylight) * .026 * mix(1., .35, (seasons.x == 3 ? 1. - p : 0.) + (seasons.y == 3 ? p : 0.));
  }
  float a = pointer.x * .16;
  P.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * P.xy;
  P += swing;
  vec3 from = vec3(A.x * .15, A.y * .15, A.z * .8) * scale;
  if (kind != 3 && kind != 5)
    P = mix(from, P, smoothstep(0., .10, front));
  vec3 D = vec3(0, 43, .32) + P;
  if (kind == 3 || kind == 5 || floating > .5)
    for (int i = 0; i < 8; i++) {
      // Star dust and leaves on the water make room for the animals.
      vec3 e = D - body[i].xyz;
      if (floating > .5)
        e.z *= .3;
      float l = length(e), R = body[i].w * (1. + .25 * sin(chance * 40.));
      if (l < R)
        D += (floating > .5 ? vec3(normalize(e.xy + 1e-4), 0.) : normalize(e + 1e-4)) * (R - l);
    }
  if (kind == 3 || kind == 5)
    D.z = max(D.z, -.02);
  if (mirror > .5) {
    D.z = -.18 - D.z;
    D.x += .05 * sin(D.z * 3. + time * 1.3) * (-D.z) * .35;
  }
  vec3 q3 = project(D, cam, rot);
  float z = q3.z;
  vec2 uv = q3.xy - pointer * (1.2 / z - .12) * PARALLAX;
  vec2 s = (uv - mid()) / crop();
  vec2 dp = (s - stir.xy) * vec2(res.x / res.y, 1.);
  float nr = exp(-dot(dp, dp) * 26.);
  s += stir.zw * nr * (kind == 1 || kind == 2 ? .12 * fr + .10 * chance : .55 * (.5 + chance));
  light *= 1. + nr * .55 * float(kind != 0);
  if (mirror > .5 || floating > 0.) {
    vec4 k = dataUnderPointer(uv);
    if (mirror > .5) {
      alpha *= smoothstep(.35, .6, k.b) * still * .42;
      if (mod(float(gl_VertexID), 2.) > .5)
        alpha = 0.;
    } else
      alpha *= mix(1., smoothstep(.3, .6, k.b), floating * still);
    pointSize *= 1. - .45 * floating;
  }
  float glow = 1. - daylight;
  float ao = mix(.42, 1., smoothstep(-.2, 1.1, C.z));
  if (kind == 1) {
    c *= mix(ao, mix(.75, 1., ao), glow);
    c = mix(c, c * vec3(.50, .80, .92) + vec3(.0, .03, .05), glow * float(seasons.y != 2) * .8);
  }
  c *= light * mix(1.02, .98, glow);
  if (kind < 3)
    c = mix(c, air, mix(.30, .10, glow) + .45 * smoothstep(24., 42., z));
  c += flare * vec3(.7, 1., .75) * (kind == 0 ? 1. : .22);
  alpha *= seen * part;
  float body = kind >= 3 ? 0. : kind == 0 ? mix(1., .86, glow) : mix(1., .80, glow);
  vColor = vec4(c, alpha);
  soft = body;
  vTurn = dir;
  float ps = pointSize * px / z * (kind == 1 && mirror > .5 ? 1.25 : 1.);
  if (alpha < .004 || z < .5 || abs(s.x) > .6 || abs(s.y) > .7) {
    gl_Position = vec4(2, 2, 2, 1);
    gl_PointSize = 0.;
  } else {
    gl_Position = vec4(s.x * 2., -s.y * 2., depthOf(z), 1);
    gl_PointSize = kind == 5 ? clamp(ps, 2., res.y * .015) : kind == 3 ? clamp(ps, 1.5, res.y * .022) : max(ps, 1.2);
  }
}
`,nn=`#version 300 es
precision highp float;
in vec4 vColor;
in vec2 vTurn;
flat in int kind;
flat in float soft;
out vec4 o;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.;
  float a;
  vec3 c = vColor.rgb;
  if (kind == 1) {
    vec2 q = vec2(p.x * vTurn.x + p.y * vTurn.y, p.y * vTurn.x - p.x * vTurn.y);
    float w = .42 * (1. - q.x * q.x) * (1. - .35 * q.x);
    a = smoothstep(.16, -.06, abs(q.y) - w);
    c *= .80 + .35 * smoothstep(-.2, .3, q.y) - .25 * smoothstep(.07, .0, abs(q.y));
  } else if (kind == 2) {
    float l = length(p), k = atan(p.y, p.x) + vTurn.x * 3.;
    a = smoothstep(.08, -.06, l - (.45 + .5 * abs(cos(k * 2.))));
    c *= 1. - .35 * smoothstep(.25, .0, l);
  } else if (kind == 0) {
    a = smoothstep(1., .4, length(p));
  } else if (kind == 5) {
    float l = length(p);
    a = exp(-l * l * 16.) + .5 * (exp(-abs(p.x) * 24. - abs(p.y) * 4.) + exp(-abs(p.y) * 24. - abs(p.x) * 4.)) * smoothstep(1., .3, l);
  } else {
    float l = length(p);
    a = exp(-l * l * 4.) * smoothstep(1., .7, l);
    if (kind == 3)
      a += smoothstep(.16, .05, l);
  }
  if (kind == 1 || kind == 2) {
    if (a < .12)
      discard;
  }
  a *= vColor.a;
  if (a < .004)
    discard;
  o = vec4(c * a, a * soft);
}
`,rn=G+`layout(location = 0) in vec4 A;
layout(location = 1) in vec4 B;
uniform vec4 stir;
uniform float grow, age, mirror;
out vec3 vNormal, vPlace;
out vec4 vView;
void main() {
  float scale = mix(.40, 1., age), front = grow * 1.12 - A.w;
  vec3 c = A.xyz * scale, P = c + B.xyz * scale * smoothstep(0., .16, front);
  float fr = clamp(A.z / 10., 0., 1.), wind = time * .9 + A.x * .35 + A.y * .2;
  P += vec3(sin(wind) + .4 * sin(wind * 2.3 + 1.), .6 * cos(wind * .8), .2 * sin(wind * 1.7)) * .045 * fr * fr;
  float a = pointer.x * .16;
  mat2 M = mat2(cos(a), -sin(a), sin(a), cos(a));
  P.xy = M * P.xy;
  vNormal = normalize(B.xyz);
  vNormal.xy = M * vNormal.xy;
  vPlace = A.xyz + B.xyz;
  vec3 D = vec3(0, 43, .32) + P;
  if (mirror > .5) {
    D.z = -.18 - D.z;
    D.x += .05 * sin(D.z * 3. + time * 1.3) * (-D.z) * .35;
  }
  vec3 q3 = project(D, cam, rot);
  float z = q3.z;
  vec2 uv = q3.xy - pointer * (1.2 / z - .12) * PARALLAX;
  vec2 s = (uv - mid()) / crop();
  vec2 dp = (s - stir.xy) * vec2(res.x / res.y, 1.);
  s += stir.zw * exp(-dot(dp, dp) * 26.) * .12 * fr;
  vView = vec4(uv, front, z);
  gl_Position = vec4(s.x * 2., -s.y * 2., depthOf(z), 1);
}
`,an=G+`in vec3 vNormal, vPlace;
in vec4 vView;
uniform vec3 air;
uniform float daylight, mirror, turn, grow, part;
uniform ivec2 seasons;
out vec4 o;
void main() {
  if (vView.z < 0.)
    discard;
  float alpha = part;
  if (mirror > .5)
    alpha *= smoothstep(.35, .6, dataUnderPointer(vView.xy).b) * still * .5;
  vec3 N = normalize(vNormal);
  float an = atan(vPlace.y, vPlace.x), g = noise(vec2(an * 5. + vPlace.x * 4. + vPlace.y * 3., vPlace.z * 1.6)) * .6 + noise(vec2(an * 13. + vPlace.x * 9. - vPlace.y * 7., vPlace.z * 3.1)) * .4;
  vec3 ld = normalize(vec3(-.45, .55, .6));
  float l = max(dot(N, ld), 0.), w = 1. - turn, snow = ((seasons.x == 3 ? w : 0.) + (seasons.y == 3 ? turn : 0.)) * smoothstep(.25, .7, N.z + .35 * g);
  float rim = pow(1. - abs(N.y), 3.);
  vec3 c = mix(vec3(.20, .17, .12), vec3(.58, .50, .36), g) * (.42 + 1.05 * l + .35 * rim);
  c = mix(c, vec3(.20, .27, .12), smoothstep(.5, .8, noise(vPlace.xy * 3. + vPlace.z)) * smoothstep(3.5, 0., vPlace.z) * .7);
  vec3 nc = mix(vec3(.05, .10, .12), vec3(.17, .27, .30), g) * (.5 + .8 * l) + rim * vec3(.13, .26, .27);
  float vein = smoothstep(.055, .0, abs(g - .52)) * (.45 + .55 * sin(vPlace.z * 1.4 - time * 1.3 + an));
  nc += max(vein, 0.) * mix(vec3(.24, .62, .46), vec3(.62, .36, .12), (seasons.x == 2 ? w : 0.) + (seasons.y == 2 ? turn : 0.)) * .55;
  c = mix(nc, c, daylight);
  c = mix(c, mix(vec3(.55, .68, .82), vec3(.90, .94, .97), daylight) * (.6 + .5 * l), snow);
  c = mix(c, air, mix(.12, .26, daylight) + .45 * smoothstep(24., 42., vView.w));
  c += exp(-vView.z * 22.) * step(grow, .995) * vec3(.7, 1., .75);
  o = vec4(c * alpha, alpha);
}
`,on=class{gl;dust=new D;buffer;array;constructor(e){this.gl=e,this.buffer=e.createBuffer(),this.array=e.createVertexArray(),e.bindVertexArray(this.array),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferData(e.ARRAY_BUFFER,this.dust.points.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,24,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,24,16),e.bindVertexArray(null)}step(e,t,n,r){this.dust.step(e,t,n,r)}draw(e,t,n){let{gl:r}=this;e.use(),r.uniform1f(e.at(`height`),t),r.uniform1f(e.at(`daylight`),n),r.bindBuffer(r.ARRAY_BUFFER,this.buffer),r.bufferSubData(r.ARRAY_BUFFER,0,this.dust.points),r.bindVertexArray(this.array),r.drawArrays(r.POINTS,0,220)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.array)}},sn=1.5,Y={w:320,h:200},cn=.14,ln=.3,un={capybara:[.24,0,.52],ibis:[.11,0,.44],toucan:[.02,0,.29],macaw:[.13,0,.01],hummingbird:[.01,0,.01]},X=[[.8,.7,.55],[.72,.73,.64],[.6,.42,.4],[.2,.34,.47]],Z=[[.8,.7,.55],[.72,.73,.64],[.66,.44,.4],[.2,.34,.47]],Q=[[1.25,.92,.58],[1.5,1.42,1.18],[1.35,.62,.34],[.2,.34,.52]],dn=[[.5,.46,.38],[.74,.78,.68],[.58,.36,.3],[.075,.125,.19]],er=[.75,1,.75,0],$=3,tr=class e{canvas;gl;programs;options;tree;plates;film;life=null;bare=!1;meshes;trail;ripples=new de;shaftsTexture;shaftsTarget;noArray;parallaxX=new u(7);parallaxY=new u(7);pointerX=new u(16);pointerY=new u(16);pointer=[0,0];clock=0;resolution=1;slowPictures=0;stretch=-1;withoutFilm=!1;filmPart=0;filmShare=0;lastDay=-1;wasBetween=!1;lift=-1;gardenMix=-1;treeShare=-1;warm=!1;ready=!1;arrived=0;static async create(t,r){let i=t.getContext(`webgl2`,{alpha:!1,antialias:!r.phone,powerPreference:`high-performance`});if(!i)throw Error(`no WebGL2`);let a=await n(i,{shafts:[K,lt],scene:[K,ut],depth:[K,ct],foliage:[tn,nn],wood:[rn,an],animals:[ot,st],trail:[dt,en]});return new e(t,i,a,r)}constructor(e,n,i,a){this.canvas=e,this.gl=n,this.programs=i,this.options=a,this.tree=new nt(a.season),this.plates=new at(n,a.set,a.turn),this.film=new r(n,a.set.film,a.onChange),this.meshes=new it(n),this.trail=new on(n),this.noArray=n.createVertexArray(),this.shaftsTexture=n.createTexture(),n.bindTexture(n.TEXTURE_2D,this.shaftsTexture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Y.w,Y.h,0,n.RGBA,n.UNSIGNED_BYTE,null),t(n,!1),this.shaftsTarget=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.shaftsTarget),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.shaftsTexture,0),n.bindFramebuffer(n.FRAMEBUFFER,null),e.addEventListener(`webglcontextlost`,this.lost)}lost=e=>{e.preventDefault(),this.options.onLost()};get share(){return this.filmShare}get treeShown(){return Math.max(0,this.treeShare)*this.tree.grown}get ownHours(){let[e,t]=S(this.options.hour);return[...new Set([e,t])]}async addGarden(e,t){for(let n of this.meshes.uploads(e,a)){if(await t(),this.gl.isContextLost())return;n()}await t();let{portrait:n,frozen:r}=this.options;if(this.life=new ue(a,e.ground,{lens:{aspect:this.aspect,pan:y(4,n)},portrait:n,pointerX:this.pointerX,pointerY:this.pointerY,ripples:this.ripples,clock:this.clock,treeAge:this.tree.age,random:r?m(1):Math.random}),this.ready=r,this.arrived=Number(r),r)for(let e=0;e<150;e+=1)this.life.step(e*.02,.02);this.options.onChange()}async warmUp(e){let{gl:t}=this;if(this.warm||!this.life||!this.meshes.tree||!this.plates.hasPlace(4))return;this.warm=!0;let n={width:64,height:40},r=t.createRenderbuffer(),i=t.createRenderbuffer(),a=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,a);for(let[e,a,o]of[[r,t.RGBA8,t.COLOR_ATTACHMENT0],[i,t.DEPTH_COMPONENT24,t.DEPTH_ATTACHMENT]])t.bindRenderbuffer(t.RENDERBUFFER,e),t.renderbufferStorage(t.RENDERBUFFER,a,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,o,t.RENDERBUFFER,e);t.bindFramebuffer(t.FRAMEBUFFER,null);let[o,s,c]=S(this.options.hour),l=x(4),u={...n,target:a,camera:l,plateCamera:l,filmCamera:l,filmPart:3,filmShare:0,plateA:this.plates.garden(o),plateB:this.plates.garden(s),plateMix:c,depthPlace:4,pan:y(4,this.options.portrait),grove:1,dusk:0,night:0,daylight:1,gardenNight:0,outside:1,hours:[o,s,c],tree:1,arrived:1},d={time:this.clock,dt:.016,visible:1,daylight:1,view:l,inside:!0},f=e=>()=>{let{grown:r}=this.tree;this.tree.grown=1,t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(0,0,n.width,n.height),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clear(t.DEPTH_BUFFER_BIT),e(),t.bindFramebuffer(t.FRAMEBUFFER,null),this.tree.grown=r},p=Object.keys(this.meshes.shapes),m=this.life.figures({...d,dt:0}),h=[()=>this.drawBackground(u),f(()=>this.drawDepth(u)),f(()=>this.drawWood(u,0)),f(()=>this.drawWood(u,1)),f(()=>this.drawFoliage(u,0,`solid`)),f(()=>this.drawFoliage(u,0,`glow`)),...p.map(e=>{let t=m.find(t=>t.shape===e)??{...m[0],shape:e};return f(()=>this.drawFigures(u,[t],0))}),...Array.from({length:6},()=>()=>void this.life?.step(this.clock,.016))];for(let n of h){if(await e(),t.isContextLost())return;n()}t.deleteFramebuffer(a),t.deleteRenderbuffer(r),t.deleteRenderbuffer(i),this.ready=!0}movePointer(e,t){this.pointer=[e,t]}ripple(e,t,n){let r=h(this.aspect);this.ripples.add(e*r[0]+y(this.lastDay,this.options.portrait),t*r[1]+.5,this.clock,n)}get aspect(){return this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight)}measure(e){this.options.frozen||(e>24&&e<400?(this.slowPictures+=1,this.slowPictures>30&&this.resolution>.6&&(this.resolution-=.1,this.slowPictures=0)):this.slowPictures=Math.max(0,this.slowPictures-.3))}canShow(e){let t=Math.min(3,Math.floor(e)),n=e-t;return n===0||n===1?this.plates.hasPlace(t+n):this.plates.hasPlace(t)&&this.plates.hasPlace(t+1)}cueFilm(e,t,n){let{film:r}=this;r.want(e,t,!n),t>.5&&e<3&&r.want(e+1,0,!n),t<.5&&e>0&&r.want(e-1,1,!n)}get complete(){return this.ready}openNextPart(){let e=o(Math.floor(this.lastDay),0,3);if([0,1,2,3].some(e=>this.film.isOpen(e)&&this.film.hasPart(e)&&!this.film.isShown(e)))return!0;let t=[0,1,2,3].sort((t,n)=>Math.abs(t-e)-Math.abs(n-e)).find(e=>this.film.hasPart(e)&&!this.film.isOpen(e));return t!==void 0&&(this.film.want(t,+(t<e),!0),!0)}draw(e){let{gl:t,tree:n,options:r}=this,{day:i,paused:a}=e,l=a||r.frozen?0:e.dt;l&&(this.clock+=l,this.parallaxX.step(this.pointer[0]*2+.22*Math.sin(this.clock*.23),l),this.parallaxY.step(this.pointer[1]*1.2+.16*Math.cos(this.clock*.19),l),this.pointerX.step(this.pointer[0],l),this.pointerY.step(this.pointer[1],l));let u=a||r.frozen||this.lastDay<0;n.step(e.dt,a);let f=Math.min(3,Math.floor(i)),p=i-f,m=p>0&&p<1,h=r.portrait;this.cueFilm(f,p,e.glides),m&&(u||f!==this.stretch||!this.wasBetween)&&(this.withoutFilm=!this.film.isShown(f)),Math.min(p,1-p)<.03&&this.film.isShown(f)&&(this.withoutFilm=!1),m&&!this.withoutFilm&&!this.film.isShown(f)&&(this.withoutFilm=!0),m||(this.withoutFilm=!1),this.stretch=f,this.wasBetween=m;let b=m&&!this.withoutFilm,C=p>.5?f+1:f,T=C===4,{withoutFilm:D}=this,O=f===3&&p>.985,k=f===3?D?Number(T):p:0;this.lift=this.lift<0||u?Number(O):o(this.lift+(O?e.dt/2.2:-e.dt/.7)),this.moveFilmShare(e,b,f,p,T,u);let A=n.hour(r.hour),j=S(A),M=1;f===3&&(M=D?Number(!T):T?this.filmShare:1);let N=c(er[j[0]],er[j[1]],j[2])*(1-M),P=this.platesFor(C,j,l||(u?10:0)),F=x(D?g(f,p):i);D&&T&&(this.lift=1);let I=D?Number(C>=3):s(2.45,2.95,i);this.treeShare=this.treeShare<0||u||D?I:d(this.treeShare,I,e.dt/.25),r.frozen?n.grown=1:(O||n.grown>0&&i>2.45)&&n.grow(e.dt,a),i<2.45&&this.treeShare<.002&&!r.frozen&&(n.grown=0),this.ready&&(this.arrived=Math.min(1,this.arrived+e.dt/.8));let{width:L,height:R}=this.fit(),z={width:L,height:R,target:null,camera:F,plateCamera:x(C),filmCamera:x(this.filmPart+this.film.position(this.filmPart)),filmPart:this.filmPart,filmShare:this.filmShare,...P,depthPlace:C,pan:y(D?C:i,h),grove:s(.3,.8,k),dusk:0,night:f===3?1-N:f===2?s(.3,.9,p):0,daylight:N,gardenNight:M,outside:k,hours:j,tree:this.treeShare,arrived:this.arrived};z.dusk=z.grove*(1-this.filmShare)*((j[0]===2?1-j[2]:0)+(j[1]===2?j[2]:0)),this.drawBackground(z),this.drawLiving(z,l),this.lastDay=i;let B=T&&this.lift>.5?A:_(i);return{clock:w(B)+(T?`, ${v[n.shown].toLowerCase()}`:``),turning:n.turns,dip:D?E(p):0}}moveFilmShare(e,t,n,r,i,a){this.film.isShown(n)&&(t||this.filmShare<.002||!this.film.isShown(this.filmPart))&&(this.filmPart=n);let o=0;if(t&&i)o=1-s(0,1,this.lift)*(1-s(0,.09,1-r));else if(t){let t=e.dt>0&&this.lastDay>=0?Math.abs(e.day-this.lastDay)/e.dt:0;o=Math.max(s(0,.05,Math.min(r,1-r)),s(.15,.35,t))}else n===3&&r===1&&this.film.isShown(3)&&(o=1-s(0,1,this.lift));this.filmShare=this.film.isShown(this.filmPart)?a?o:d(this.filmShare,o,e.dt/(i?ln:cn)):0}platesFor(e,t,n){let{plates:r}=this;if(e===4){let e=r.hasHour(t[0])&&r.hasHour(t[1])?t[2]:0;return this.gardenMix=this.gardenMix<0||this.tree.turns?e:d(this.gardenMix,e,n/.8),{plateA:r.garden(t[0]),plateB:r.garden(t[1]),plateMix:this.gardenMix}}this.gardenMix=-1;let i=r.inside(e);return{plateA:i,plateB:i,plateMix:0}}fit(){let{canvas:e}=this,t=Math.min(window.devicePixelRatio||1,sn)*this.resolution,n=Math.max(1,Math.round(e.clientWidth*t)),r=Math.max(1,Math.round(e.clientHeight*t));return(e.width!==n||e.height!==r)&&(e.width=n,e.height=r),{width:n,height:r}}bind(e,t){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t)}begin(e,t){let{gl:n,options:r}=this,i=this.programs[e].use(),a=e=>i.at(e);n.uniform2f(a(`res`),t.width,t.height),n.uniform2f(a(`pointer`),this.parallaxX.x,this.parallaxY.x),n.uniform1f(a(`time`),this.clock%4e3),n.uniform1f(a(`still`),1),n.uniform1f(a(`pan`),t.pan),n.uniform1f(a(`grove`),t.grove),n.uniform1f(a(`filmShare`),t.filmShare),n.uniform2fv(a(`plateWindow`),r.set.plateWindow),n.uniform2fv(a(`filmWindow`),r.set.filmWindows[t.filmPart]);for(let[e,r,i]of[[`cam`,`rot`,t.camera],[`plateCam`,`plateRot`,t.plateCamera],[`filmCam`,`filmRot`,t.filmCamera]])n.uniform3fv(a(e),i.cam),n.uniform3f(a(r),i.rx,0,i.rz);return n.uniform1i(a(`plateA`),0),n.uniform1i(a(`plateB`),1),n.uniform1i(a(`plateData`),2),n.uniform1i(a(`nearData`),3),n.uniform1i(a(`ray`),4),n.uniform1i(a(`filmPicture`),7),i}drawBackground(e){let{gl:t}=this,n=this.plates.depth(e.depthPlace);this.bind(0,e.plateA),this.bind(1,e.plateB),this.bind(2,n.data),this.bind(3,n.near),this.bind(4,null),this.bind(7,this.film.texture(e.filmPart)),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindVertexArray(this.noArray);for(let n of[`shafts`,`scene`]){let r=this.begin(n,e);t.uniform1f(r.at(`plateMix`),e.plateMix),t.uniform1f(r.at(`night`),e.night),n===`scene`?(t.uniform4fv(r.at(`season`),this.tree.weights),t.uniform1f(r.at(`dusk`),e.dusk),t.uniform4fv(r.at(`ripples`),this.ripples.list),this.bind(4,this.shaftsTexture),t.bindFramebuffer(t.FRAMEBUFFER,e.target),t.viewport(0,0,e.width,e.height)):(t.bindFramebuffer(t.FRAMEBUFFER,this.shaftsTarget),t.viewport(0,0,Y.w,Y.h)),t.drawArrays(t.TRIANGLES,0,3)}}drawLiving(e,t){let{gl:n,tree:r,life:i}=this;if(n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.depthMask(!0),n.clear(n.DEPTH_BUFFER_BIT),i&&this.ready&&this.meshes.tree){i.world.clock=this.clock,i.world.treeAge=r.age,i.world.lens.aspect=this.aspect,i.world.lens.pan=e.pan;let a=s(.02,.25,e.outside),o=this.bare?[]:i.figures({time:this.clock,dt:t,visible:a,daylight:e.daylight,view:e.camera,inside:e.outside<.5}),c=e.tree>.002&&r.grown>0,l=e.grove>.05;c&&l&&(this.drawWood(e,1),this.drawFoliage(e,1,`solid`)),l&&this.drawFigures(e,o.filter(e=>e.wet),1),this.drawDepth(e),n.depthMask(!1),this.drawFigures(e,o.filter(e=>e.shape===`shadow`),0),n.depthMask(!0),c&&(this.drawWood(e,0),this.drawFoliage(e,0,`solid`),this.fallOnWater(t));let[u,d]=e.camera.cam,f=e=>Math.hypot(e.at[0]-u,e.at[1]-d),p=o.filter(e=>e.shape!==`shadow`&&e.visible>.004).sort((e,t)=>f(t)-f(e));this.drawFigures(e,p,0),c&&!this.bare&&(n.depthMask(!1),this.drawFoliage(e,0,`glow`),n.depthMask(!0))}n.disable(n.DEPTH_TEST),t>0&&(n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),this.trail.step(this.pointerX,this.pointerY,this.clock,t),this.trail.draw(this.programs.trail,e.height,e.outside>.5?e.daylight:1-e.night)),n.bindVertexArray(null)}fallOnWater(e){let{tree:t}=this,n=t.turn>.3&&t.next===2||t.season===2;e>0&&n&&Math.random()<e*.5&&this.ripple(-.1+.35*Math.random(),.2+.12*Math.random(),.35)}drawDepth(e){let{gl:t}=this;this.begin(`depth`,e),t.disable(t.BLEND),t.colorMask(!1,!1,!1,!1),t.depthFunc(t.ALWAYS),t.bindVertexArray(this.noArray),t.drawArrays(t.TRIANGLES,0,3),t.colorMask(!0,!0,!0,!0),t.depthFunc(t.LEQUAL)}beginTree(e,t,n){let{gl:r,tree:i}=this,a=this.begin(e,t),l=e=>a.at(e),[u,d,f]=t.hours,p=c(.26,1,s(.04,.5,t.outside)),m=X[u].map((e,n)=>c(c(e,X[d][n],f),X[$][n]*p,t.gardenNight));return r.uniform1f(l(`grove`),1),r.uniform1f(l(`part`),t.tree),r.uniform4f(l(`stir`),this.pointerX.x,this.pointerY.x,o(this.pointerX.v*.05,-.09,.09),o(this.pointerY.v*.05,-.09,.09)),r.uniform1f(l(`grow`),i.grown),r.uniform1f(l(`age`),i.age),r.uniform1f(l(`turn`),i.turn),r.uniform2i(l(`seasons`),i.season,i.next),r.uniform1f(l(`daylight`),t.daylight),r.uniform3fv(l(`air`),m),r.uniform1f(l(`mirror`),n),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),a}drawWood(e,t){let{gl:n}=this,r=this.meshes.tree;this.beginTree(`wood`,e,t),n.bindVertexArray(r.wood),n.drawElements(n.TRIANGLES,r.woodIndices,n.UNSIGNED_INT,0)}drawFoliage(e,t,n){let{gl:r}=this,i=this.meshes.tree,a=this.beginTree(`foliage`,e,t);r.uniform1f(a.at(`done`),this.tree.flowers),r.uniform1f(a.at(`wait`),this.tree.waiting),r.uniform4fv(a.at(`body`),this.life.bodies),r.uniform1f(a.at(`px`),e.width/h(e.width/e.height)[0]*.69444),r.bindVertexArray(i.points),n===`solid`?r.drawArrays(r.POINTS,0,i.firstGlow):r.drawArrays(r.POINTS,i.firstGlow,i.count-i.firstGlow)}drawFigures(e,t,n){if(!t.length)return;let{gl:r}=this,i=this.begin(`animals`,e),a=e=>i.at(e),[o,l,u]=e.hours,d=e=>e[o].map((t,n)=>c(t,e[l][n],u)),f=c(.26,1,s(.04,.5,e.outside)),p=e.outside>0,m=d(Z).map((t,n)=>p?c(t,Z[$][n]*f,e.gardenNight):t),h=p?d(Q).map((t,n)=>c(t,Q[$][n],e.gardenNight)):[c(1.2,.3,e.night),c(1,.4,e.night),c(.7,.55,e.night)],g=p?d(dn).map((t,n)=>c(t,dn[$][n],e.gardenNight)):[c(.5,.09,e.night),c(.5,.13,e.night),c(.4,.19,e.night)];r.uniform3fv(a(`air`),m),r.uniform3fv(a(`key`),h),r.uniform3fv(a(`amb`),g),r.uniform3f(a(`ldir`),.45,.35,.82),r.uniform1f(a(`daylight`),1-e.night),r.uniform1f(a(`mirror`),n),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);for(let n of t){let t=this.meshes.shapes[n.shape];t&&(r.uniform1f(a(`kind`),t.kind),r.uniform1f(a(`size`),t.scale),r.uniform1f(a(`squash`),n.squash),r.uniform4fv(a(`at`),n.at),r.uniform4fv(a(`feet`),n.feet),r.uniform3fv(a(`gait`),n.gait),r.uniform3fv(a(`turn`),n.turn),r.uniform3fv(a(`flap`),n.flap),r.uniform3fv(a(`neck`),un[n.shape]??[0,0,0]),r.uniform3fv(a(`look`),n.look),r.uniform1f(a(`breath`),n.breath),r.uniform1f(a(`wet`),+!!n.wet),r.uniform1f(a(`glow`),n.glow),r.uniform1f(a(`vis`),n.visible*e.arrived),r.bindVertexArray(t.array),r.drawElements(r.TRIANGLES,t.indices,r.UNSIGNED_SHORT,0))}}dispose(){this.canvas.removeEventListener(`webglcontextlost`,this.lost);let{gl:e}=this;this.film.dispose(),this.plates.dispose(),this.meshes.dispose(),this.trail.dispose(),e.deleteTexture(this.shaftsTexture),e.deleteFramebuffer(this.shaftsTarget),e.deleteVertexArray(this.noArray);for(let e of Object.values(this.programs))e.dispose()}};export{tr as Renderer};