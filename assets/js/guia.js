(function(){
"use strict";
var P0=101.325;
function pws(T){var Tk=T+273.15,ln;
  if(T>=0){ln=-5800.2206/Tk+1.3914993-0.048640239*Tk+0.000041764768*Tk*Tk-0.000000014452093*Tk*Tk*Tk+6.5459673*Math.log(Tk);}
  else{ln=-5674.5359/Tk+6.3925247-0.009677843*Tk+0.00000062215701*Tk*Tk+2.0747825e-9*Tk*Tk*Tk-9.484024e-13*Math.pow(Tk,4)+4.1635019*Math.log(Tk);}
  return Math.exp(ln)/1000;}
function Wsat(T,P){P=P||P0;var p=pws(T);return 0.621945*p/(P-p);}
function Wfrom(T,hr,P){P=P||P0;var p=hr*pws(T);return 0.621945*p/(P-p);}
function H(T,W){return 1.006*T+W*(2501+1.86*T);}
function V(T,W,P){P=P||P0;return 0.287042*(T+273.15)*(1+1.607858*W)/P;}
function Tdp(T,W,P){P=P||P0;var pv=P*W/(0.621945+W),lo=-60,hi=110,i,m;
  for(i=0;i<90;i++){m=(lo+hi)/2;if(pws(m)<pv){lo=m;}else{hi=m;}}
  return (lo+hi)/2;}
function Twb(T,W,P){P=P||P0;var lo=-30,hi=T,i,m;
  for(i=0;i<90;i++){m=(lo+hi)/2;if(H(m,Wfrom(m,1.0,P))>H(T,W)){hi=m;}else{lo=m;}}
  return (lo+hi)/2;}
function fmt(x,d){return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace('.',',');}
var NS="http://www.w3.org/2000/svg";
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a){e.setAttribute(k,a[k]);}return e;}
function txt(x,y,s,a){var t=el("text",a||{});t.setAttribute("x",x);t.setAttribute("y",y);t.textContent=s;return t;}

/* ---------------- carta ---------------- */
function drawChart(svg,opt){
  if(!svg)return null;
  opt=opt||{};
  var Wm=opt.Wmax||0.030,Tmin=0,Tmax=50;
  var vb=(svg.getAttribute("viewBox")||"0 0 720 460").split(" ").map(Number);
  var VW=vb[2],VH=vb[3];
  var ml=opt.ml||52,mr=opt.mr||54,mt=opt.mt||20,mb=opt.mb||40;
  var iw=VW-ml-mr,ih=VH-mt-mb;
  function X(T){return ml+(T-Tmin)/(Tmax-Tmin)*iw;}
  function Y(W){return mt+(1-W/Wm)*ih;}
  while(svg.firstChild){svg.removeChild(svg.firstChild);}
  var g=el("g",{});
  var i,t,w,tx,ty,T;
  for(T=0;T<=50;T+=5){
    g.appendChild(el("line",{x1:X(T),y1:mt,x2:X(T),y2:mt+ih,stroke:"#E7EDEE","stroke-width":1}));
    tx=txt(X(T),mt+ih+15,String(T),{"text-anchor":"middle",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"9"});
    g.appendChild(tx);
  }
  for(w=0;w<=Wm+1e-9;w+=0.005){
    g.appendChild(el("line",{x1:ml,y1:Y(w),x2:ml+iw,y2:Y(w),stroke:"#E7EDEE","stroke-width":1}));
    ty=txt(ml-6,Y(w)+3,String(Math.round(w*1000)),{"text-anchor":"end",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"9"});
    g.appendChild(ty);
  }
  /* zona de niebla */
  var ds="",st=false;
  for(t=0;t<=50.01;t+=0.25){var ws1=Wsat(t);if(ws1>Wm)continue;ds+=(st?"L":"M")+X(t).toFixed(1)+" "+Y(ws1).toFixed(1)+" ";st=true;}
  if(ds){g.appendChild(el("path",{d:ds+"L"+X(50)+" "+mt+" L"+X(0)+" "+mt+" Z",fill:"#166A8A",opacity:.05}));}
  /* curvas HR */
  for(var hr=0.1;hr<=1.001;hr+=0.1){
    var d="",started=false,t2;
    for(t2=0;t2<=50.01;t2+=0.5){
      var ww=Wfrom(t2,hr);
      if(ww>Wm+0.001)continue;
      d+=(started?"L":"M")+X(t2).toFixed(1)+" "+Y(ww).toFixed(1)+" ";started=true;
    }
    if(!d)continue;
    var sat=(hr>0.999);
    g.appendChild(el("path",{d:d,fill:"none",stroke:sat?"#166A8A":"#9DB9C2","stroke-width":sat?2.2:1}));
    if(!sat&&hr>0.2){
      var endT=42,lb=txt(X(endT)-2,Y(Wfrom(endT,hr))-3,String(Math.round(hr*100)),{fill:"#7E979F","font-family":"IBM Plex Mono","font-size":"8"});
      g.appendChild(lb);
    }
  }
  /* bulbo humedo */
  for(var tw=5;tw<=35;tw+=5){
    var ws=Wsat(tw),dd="",ok=false,t3;
    for(t3=tw;t3<=50;t3+=0.5){
      var w2=(H(tw,ws)-1.006*t3)/(2501+1.86*t3);
      if(w2<0)break;
      if(w2>Wm)continue;
      dd+=(ok?"L":"M")+X(t3).toFixed(1)+" "+Y(w2).toFixed(1)+" ";ok=true;
    }
    if(ok)g.appendChild(el("path",{d:dd,fill:"none",stroke:"#D9A15B","stroke-width":1,"stroke-dasharray":"4 4",opacity:.85}));
    if(ok&&tw%10===0){g.appendChild(txt(X(tw)-2,Y(ws)-4,String(tw),{fill:"#B98A2F","font-family":"IBM Plex Mono","font-size":"8"}));}
  }
  g.appendChild(el("line",{x1:ml,y1:mt+ih,x2:ml+iw,y2:mt+ih,stroke:"#7E979F"}));
  g.appendChild(el("line",{x1:ml,y1:mt,x2:ml,y2:mt+ih,stroke:"#7E979F"}));
  g.appendChild(txt(ml+iw/2,VH-6,"T bulbo seco (°C)",{"text-anchor":"middle",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"10"}));
  var ay=txt(12,mt+ih/2,"W (g/kg aire seco)",{"text-anchor":"middle",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"10",transform:"rotate(-90 12 "+(mt+ih/2)+")"});
  g.appendChild(ay);
  g.appendChild(txt(ml+iw-6,mt+ih-8,"1 atm",{"text-anchor":"end",fill:"#9DB9C2","font-family":"IBM Plex Mono","font-size":"8"}));
  svg.appendChild(g);
  return {X:X,Y:Y,g:g,ml:ml,mt:mt,iw:iw,ih:ih,Wm:Wm,VW:VW,VH:VH};
}
function dot(g,x,y,color,r){g.appendChild(el("circle",{cx:x,cy:y,r:r||4.2,fill:"#fff",stroke:color,"stroke-width":2.2}));}

/* hero */
(function(){
  var svg=document.getElementById("heroChart");if(!svg)return;
  var c=drawChart(svg,{Wmax:0.032,ml:44,mr:34,mt:16,mb:34});
  if(!c)return;
  var T=30,W=Wfrom(30,0.40);
  c.g.appendChild(el("circle",{cx:c.X(T),cy:c.Y(W),r:5,fill:"#B94A2C",stroke:"#fff","stroke-width":1.5}));
  c.g.appendChild(el("line",{x1:c.X(T),y1:c.Y(W),x2:c.X(T),y2:c.Y(0),stroke:"#B94A2C","stroke-dasharray":"3 3","stroke-width":1}));
  c.g.appendChild(el("line",{x1:c.X(0),y1:c.Y(W),x2:c.X(T),y2:c.Y(W),stroke:"#B94A2C","stroke-dasharray":"3 3","stroke-width":1}));
  c.g.appendChild(txt(c.X(T)+8,c.Y(W)-8,"30 °C · 40 %",{fill:"#B94A2C","font-family":"IBM Plex Mono","font-size":"9"}));
})();

/* mini chart */
(function(){
  var svg=document.getElementById("miniChart");if(!svg)return;
  var ml=8,mr=8,mt=8,mb=10,Wm=0.030,VW=210,VH=120,iw=VW-ml-mr,ih=VH-mt-mb;
  function X(t){return ml+t/50*iw;} function Y(w){return mt+(1-w/Wm)*ih;}
  var hr,t;
  for(hr=0.2;hr<=1.001;hr+=0.2){
    var d="",st=false;
    for(t=0;t<=50;t+=1){var w=Wfrom(t,hr);if(w>Wm)continue;d+=(st?"L":"M")+X(t).toFixed(1)+" "+Y(w).toFixed(1)+" ";st=true;}
    svg.appendChild(el("path",{d:d,fill:"none",stroke:"#2E5C68","stroke-width":.8}));
  }
  svg.appendChild(el("line",{x1:ml,y1:mt+ih,x2:ml+iw,y2:mt+ih,stroke:"#2E5C68","stroke-width":1}));
  [["#pura",30,0.40],["#carta",35,0.32],["#condensador",32,0.65],["#secador",26,0.10],["#cotidiano",30,0.80]].forEach(function(s){
    var a=el("a",{href:s[0]});
    a.appendChild(el("circle",{cx:X(s[1]),cy:Y(Wfrom(s[1],s[2])),r:3.1,fill:"#E4805F"}));
    svg.appendChild(a);
  });
  svg.appendChild(txt(ml+2,mb-1,"0 → 50 °C",{fill:"#5F818A","font-family":"IBM Plex Mono","font-size":"7"}));
})();

/* carta interactiva */
(function(){
  var svg=document.getElementById("psychChart");if(!svg)return;
  var c=drawChart(svg,{Wmax:0.032,ml:52,mr:54,mt:20,mb:40});
  if(!c)return;
  var out=document.getElementById("chartReadout");
  var note=document.getElementById("modeNote");
  var overlay=el("rect",{x:c.ml,y:c.mt,width:c.iw,height:c.ih,fill:"transparent",style:"cursor:crosshair"});
  c.g.appendChild(overlay);
  var cv=el("line",{stroke:"#B94A2C","stroke-width":1,"stroke-dasharray":"3 3",opacity:0});
  var ch=el("line",{stroke:"#B94A2C","stroke-width":1,"stroke-dasharray":"3 3",opacity:0});
  var dp=el("circle",{r:4.6,fill:"#B94A2C",stroke:"#fff","stroke-width":1.5,opacity:0});
  c.g.appendChild(cv);c.g.appendChild(ch);c.g.appendChild(dp);
  var proc=el("g",{});c.g.appendChild(proc);
  function read(T,W){
    var ws=Wsat(T),over=W>ws;
    if(over)W=ws;
    var hr=W/ws*100;
    out.children[0].children[1].textContent=fmt(T,1)+" °C";
    out.children[1].children[1].textContent=fmt(W*1000,1)+" g/kg";
    out.children[2].children[1].textContent=(over?"100+":fmt(hr,0))+" %";
    out.children[3].children[1].textContent=fmt(Tdp(T,W),1)+" °C";
    out.children[4].children[1].textContent=fmt(Twb(T,W),1)+" °C";
    out.children[5].children[1].textContent=fmt(H(T,W),1)+" kJ/kg";
  }
  function mark(T,W){
    cv.setAttribute("x1",c.X(T));cv.setAttribute("x2",c.X(T));cv.setAttribute("y1",c.mt);cv.setAttribute("y2",c.mt+c.ih);cv.setAttribute("opacity",.55);
    ch.setAttribute("x1",c.ml);ch.setAttribute("x2",c.ml+c.iw);ch.setAttribute("y1",c.Y(W));ch.setAttribute("y2",c.Y(W));ch.setAttribute("opacity",.55);
    dp.setAttribute("cx",c.X(T));dp.setAttribute("cy",c.Y(W));dp.setAttribute("opacity",1);
    read(T,W);
  }
  function fromEvent(ev){
    var r=svg.getBoundingClientRect();
    var px=(ev.clientX-r.left)/r.width*c.VW, py=(ev.clientY-r.top)/r.height*c.VH;
    var T=(px-c.ml)/c.iw*50;
    var W=(1-(py-c.mt)/c.ih)*c.Wm;
    T=Math.max(0,Math.min(50,T));W=Math.max(0,Math.min(c.Wm,W));
    if(W>Wsat(T))W=Wsat(T);
    return {T:T,W:W};
  }
  var dragging=false;
  overlay.addEventListener("pointerdown",function(e){dragging=true;overlay.setPointerCapture&&overlay.setPointerCapture(e.pointerId);var p=fromEvent(e);mark(p.T,p.W);note.textContent="Estado fijado a "+fmt(p.T,1)+" °C. Arrastra para moverlo.";e.preventDefault();});
  overlay.addEventListener("pointermove",function(e){if(!dragging)return;var p=fromEvent(e);mark(p.T,p.W);});
  overlay.addEventListener("pointerup",function(){dragging=false;});
  overlay.addEventListener("pointerleave",function(){if(!dragging){cv.setAttribute("opacity",0);ch.setAttribute("opacity",0);dp.setAttribute("opacity",0);}});

  function path(pts,color,close){
    proc.innerHTML="";
    var d=pts.map(function(p,i){return (i?"L":"M")+c.X(p[0]).toFixed(1)+" "+c.Y(p[1]).toFixed(1);}).join(" ");
    proc.appendChild(el("path",{d:d,fill:"none",stroke:color,"stroke-width":2.6,"stroke-linejoin":"round","stroke-linecap":"round"}));
    pts.forEach(function(p){dot(proc,c.X(p[0]),c.Y(p[1]),color,3.2);});
  }
  function adiabatic(T,W){
    var Hs=H(T,W),pts=[],t;
    for(t=T;t>=-2;t-=0.5){var w=(Hs-1.006*t)/(2501+1.86*t);if(w<0)break;if(w>=Wsat(t)){pts.push([t,Wsat(t)]);break;}pts.push([t,w]);}
    return pts;
  }
  var base=[30,Wfrom(30,0.40)];
  var modes={
    libre:function(){proc.innerHTML="";note.textContent="Arrastra sobre la carta o toca un punto: cada estado se traduce a sus cinco propiedades.";mark(30,base[1]);},
    calentar:function(){path([[30,base[1]],[45,base[1]]],"#B94A2C");note.textContent="Calentamiento sensible: W constante, la HR baja y la entalpía sube. Es lo que hace el precalentador del secador.";mark(45,base[1]);},
    enfriar:function(){
      var pts=[[30,base[1]]],td=Tdp(30,base[1]),t;
      pts.push([td,base[1]]);
      for(t=td;t>=8;t-=0.5)pts.push([t,Wsat(t)]);
      path(pts,"#166A8A");
      note.textContent="Enfriar: baja vertical hasta el rocío ("+fmt(td,1)+" °C) y después sigue la curva de saturación. Lo que sobra condensa.";
      mark(8,Wsat(8));
    },
    humidificar:function(){var pts=adiabatic(30,base[1]);path(pts,"#3C7A57");note.textContent="Humidificación adiabática: el agua evaporada enfría el aire por una línea de bulbo húmedo constante (≈20 °C).";mark(pts[pts.length-1][0],pts[pts.length-1][1]);},
    mezcla:function(){
      var W2=Wfrom(38,0.15),Wm=(1*base[1]+0.6*W2)/1.6,Hm=(1*H(30,base[1])+0.6*H(38,W2))/1.6,Tm=(Hm-2501*Wm)/(1.006+1.86*Wm);
      path([[30,base[1]],[38,W2]],"#B98A2F");dot(proc,c.X(Tm),c.Y(Wm),"#0E1F26",5);
      note.textContent="Mezcla de 1 kg/s (30 °C, 40 %) con 0,6 kg/s (38 °C, 15 %): el estado cae sobre la recta, más cerca de la corriente mayoritaria.";
      mark(Tm,Wm);
    },
    vaso:function(){
      var Tair=30,Wair=Wfrom(30,0.80),td=Tdp(Tair,Wair);
      path([[Tair,Wair],[td,Wair],[td,0]],"#166A8A");
      proc.appendChild(el("circle",{cx:c.X(td),cy:c.Y(Wair),r:7,fill:"none",stroke:"#B94A2C","stroke-width":2}));
      note.textContent="Vaso frío: el aire de la sala (30 °C, 80 %) tiene rocío en "+fmt(td,1)+" °C. Cualquier superficie más fría que eso se empaña.";
      mark(td,Wair);
    }
  };
  var btns=document.querySelectorAll("#chartModes .mbtn");
  for(var i=0;i<btns.length;i++){
    (function(b){b.addEventListener("click",function(){
      for(var j=0;j<btns.length;j++)btns[j].classList.remove("on");
      b.classList.add("on");
      (modes[b.getAttribute("data-mode")]||modes.libre)();
    });})(btns[i]);
  }
  modes.libre();
})();

/* calculadora de estado */
(function(){
  var T=document.getElementById("cT"),HR=document.getElementById("cHR"),P=document.getElementById("cP"),out=document.getElementById("calcOut"),note=document.getElementById("calcNote");
  if(!T)return;
  function upd(){
    var t=parseFloat(T.value),hr=parseFloat(HR.value)/100,p=parseFloat(P.value);
    if(isNaN(t)||isNaN(hr)||isNaN(p)||hr<=0||hr>1||p<=1)return;
    var w=Wfrom(t,hr,p),h=H(t,w),vv=V(t,w,p),dp=Tdp(t,w,p),wb=Twb(t,w,p),o=out.children;
    o[0].children[1].textContent=fmt(w*1000,2)+" g/kg";
    o[1].children[1].textContent=fmt(dp,1)+" °C";
    o[2].children[1].textContent=fmt(h,1)+" kJ/kg";
    o[3].children[1].textContent=fmt(vv,3)+" m³/kg";
    o[4].children[1].textContent=fmt(wb,1)+" °C";
    o[5].children[1].textContent=fmt(p*hr*pws(t),2)+" kPa";
    var s="Con "+fmt(t,1)+" °C y "+fmt(hr*100,0)+" % el aire está "+fmt(t-dp,1)+" K por encima de su rocío. Si algo lo enfría por debajo de "+fmt(dp,1)+" °C, empieza a condensar.";
    if(hr>0.98)s="Está prácticamente saturado: cualquier enfriamiento produce niebla o condensado.";
    note.querySelector("p").textContent=s;
  }
  [T,HR,P].forEach(function(i){i.addEventListener("input",upd);});
  upd();
})();

/* simulador del vaso */
(function(){
  var T=document.getElementById("vT"),HR=document.getElementById("vHR"),S=document.getElementById("vS");
  if(!T)return;
  var lT=document.getElementById("vTv"),lH=document.getElementById("vHRv"),lS=document.getElementById("vSv");
  var out=document.getElementById("vOut"),ver=document.getElementById("vVerdict");
  function upd(){
    var t=parseFloat(T.value),hr=parseFloat(HR.value)/100,s=parseFloat(S.value);
    lT.textContent=fmt(t,1);lH.textContent=fmt(hr*100,0);lS.textContent=fmt(s,1);
    var w=Wfrom(t,hr),dp=Tdp(t,w),ws=Wsat(Math.max(s,0.01)),dw=Math.max(0,w-ws);
    var rho=P0/(0.287042*(t+273.15));
    var o=out.children;
    o[0].children[1].textContent=fmt(dp,1)+" °C";
    o[1].children[1].textContent=fmt(w*1000,1)+" g/kg";
    o[2].children[1].textContent=fmt(ws*1000,1)+" g/kg";
    o[3].children[1].textContent=dw>0?fmt(dw*1000,1)+" g/kg":"0";
    o[4].children[1].textContent=(s<dp?fmt(dp-s,1)+" K bajo":"—");
    o[5].children[1].textContent=fmt(dw*rho*1000,1)+" g/m³";
    if(dw>0.00005){
      ver.className="verdict wet";
      ver.textContent="SÍ se empaña. La superficie está "+fmt(dp-s,1)+" K por debajo del rocío ("+fmt(dp,1)+" °C): cada kg de aire seco que la toca deja "+fmt(dw*1000,1)+" g de agua.";
    }else{
      ver.className="verdict dry";
      ver.textContent="No se empaña. La superficie está "+fmt(s-dp,1)+" K por encima del rocío ("+fmt(dp,1)+" °C): el aire que la toca se enfría pero no llega a saturarse.";
    }
  }
  [T,HR,S].forEach(function(i){i.addEventListener("input",upd);});
  upd();
})();

/* simulador de enfriador */
(function(){
  var T=document.getElementById("eT"),HR=document.getElementById("eHR"),Q=document.getElementById("eQ"),O=document.getElementById("eOut");
  if(!T)return;
  var lT=document.getElementById("eTv"),lH=document.getElementById("eHRv"),lQ=document.getElementById("eQv"),lO=document.getElementById("eOutv");
  var out=document.getElementById("eOutRes"),ver=document.getElementById("eVerdict");
  function upd(){
    var t=parseFloat(T.value),hr=parseFloat(HR.value)/100,q=parseFloat(Q.value),to=parseFloat(O.value);
    lT.textContent=fmt(t,1);lH.textContent=fmt(hr*100,0);lQ.textContent=fmt(q,0);lO.textContent=fmt(to,1);
    var w1=Wfrom(t,hr),v1=V(t,w1),mda=q/v1,dp=Tdp(t,w1),w2,cond;
    if(to<dp){w2=Wsat(Math.max(to,0.1));cond=true;}else{w2=w1;cond=false;}
    var agua=mda*(w1-w2),dH=H(t,w1)-H(to,w2),kw=mda/60*dH;
    var o=out.children;
    o[0].children[1].textContent=fmt(mda,1)+" kg/min";
    o[1].children[1].textContent=fmt(w1*1000,1)+" / "+fmt(w2*1000,1)+" g/kg";
    o[2].children[1].textContent=fmt(agua,2)+" kg/min";
    o[3].children[1].textContent=fmt(kw,1)+" kW";
    o[4].children[1].textContent=fmt(dp,1)+" °C";
    o[5].children[1].textContent=cond?"sí":"no";
    if(cond){
      ver.className="verdict wet";
      ver.textContent="Condensa "+fmt(agua*60,1)+" kg/h ("+fmt(agua*60/0.997,0)+" L/h). Sale a "+fmt(to,1)+" °C saturado con "+fmt(w2*1000,1)+" g/kg.";
    }else{
      ver.className="verdict dry";
      ver.textContent="No condensa: la salida está por encima del rocío ("+fmt(dp,1)+" °C). Solo se enfría el aire; para secarlo hay que bajar más la temperatura.";
    }
  }
  [T,HR,Q,O].forEach(function(i){i.addEventListener("input",upd);});
  upd();
})();

/* domo T-v */
(function(){
  var svg=document.getElementById("tvChart");if(!svg)return;
  while(svg.firstChild){svg.removeChild(svg.firstChild);}
  var ml=62,mr=28,mt=18,mb=46,VW=640,VH=380,iw=VW-ml-mr,ih=VH-mt-mb;
  var L0=-3.1,L1=1.1,TMAX=380;
  function X(v){return ml+(Math.log10(v)-L0)/(L1-L0)*iw;}
  function Y(t){return mt+(1-t/TMAX)*ih;}
  var g=el("g",{});
  var t,val;
  /* regiones */
  g.appendChild(el("rect",{x:ml,y:mt,width:iw,height:ih,fill:"#FBFCFB"}));
  g.appendChild(el("rect",{x:ml,y:mt,width:X(0.0031)-ml,height:ih,fill:"#EAF2F5",opacity:.9}));
  g.appendChild(el("rect",{x:X(0.0031),y:mt,width:ml+iw-X(0.0031),height:ih,fill:"#F4F8F3",opacity:.9}));
  for(t=0;t<=360;t+=60){
    g.appendChild(el("line",{x1:ml,y1:Y(t),x2:ml+iw,y2:Y(t),stroke:"#E4EBEC"}));
    g.appendChild(txt(ml-8,Y(t)+3,String(t),{"text-anchor":"end",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"9"}));
  }
  [0.001,0.003,0.01,0.03,0.1,0.3,1,3].forEach(function(v){
    g.appendChild(el("line",{x1:X(v),y1:mt,x2:X(v),y2:mt+ih,stroke:"#E4EBEC"}));
    g.appendChild(txt(X(v),mt+ih+15,String(v),{"text-anchor":"middle",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"9"}));
  });
  /* campana */
  var up=[],dn=[],T2,vg;
  for(T2=0.5;T2<=374;T2+=1.5){
    vg=0.4615*(T2+273.15)/pws(T2);
    if(vg>3)vg=3;
    up.push([X(vg),Y(T2)]);
    dn.push([X(0.001043),Y(T2)]);
  }
  var poly="M"+dn[0][0].toFixed(1)+" "+dn[0][1].toFixed(1);
  for(var i=1;i<dn.length;i++)poly+="L"+dn[i][0].toFixed(1)+" "+dn[i][1].toFixed(1);
  for(var j=up.length-1;j>=0;j--)poly+="L"+up[j][0].toFixed(1)+" "+up[j][1].toFixed(1);
  poly+="Z";
  g.appendChild(el("path",{d:poly,fill:"#CFE4EA",opacity:.55}));
  var dl="",dv="";
  for(var k=0;k<dn.length;k++){dl+=(k?"L":"M")+dn[k][0].toFixed(1)+" "+dn[k][1].toFixed(1)+" ";}
  for(var m2=0;m2<up.length;m2++){dv+=(m2?"L":"M")+up[m2][0].toFixed(1)+" "+up[m2][1].toFixed(1)+" ";}
  g.appendChild(el("path",{d:dl,fill:"none",stroke:"#166A8A","stroke-width":2}));
  g.appendChild(el("path",{d:dv,fill:"none",stroke:"#166A8A","stroke-width":2.4}));
  /* isobara de 0,2 MPa */
  g.appendChild(el("line",{x1:X(0.00104),y1:Y(120.21),x2:X(0.8905),y2:Y(120.21),stroke:"#B94A2C","stroke-width":1.5,"stroke-dasharray":"5 4"}));
  /* puntos */
  var pts=[[100,0.001043,"A",12,14],[120.21,0.6203,"B",10,20],[250,1.1989,"C",-26,-10]];
  pts.forEach(function(q){
    g.appendChild(el("circle",{cx:X(q[1]),cy:Y(q[0]),r:5,fill:"#B94A2C",stroke:"#fff","stroke-width":1.6}));
    g.appendChild(txt(X(q[1])+q[3],Y(q[0])+q[4],q[2],{fill:"#0E1F26","font-family":"IBM Plex Mono","font-size":"11","font-weight":"600"}));
  });
  g.appendChild(el("circle",{cx:X(0.003106),cy:Y(374),r:4,fill:"#0E1F26",stroke:"#fff","stroke-width":1.4}));
  g.appendChild(txt(X(0.0034),Y(374)+14,"crítico",{fill:"#0E1F26","font-family":"IBM Plex Mono","font-size":"8"}));
  g.appendChild(txt(X(0.62)+10,Y(120.21)-8,"120,21 °C",{fill:"#B94A2C","font-family":"IBM Plex Mono","font-size":"8"}));
  g.appendChild(txt(ml+10,mt+16,"líquido",{fill:"#3E6570","font-family":"IBM Plex Mono","font-size":"9"}));
  g.appendChild(txt(ml+iw-72,mt+16,"vapor sobrecalentado",{fill:"#3E6570","font-family":"IBM Plex Mono","font-size":"9"}));
  g.appendChild(txt(X(0.02),Y(210),"mezcla",{fill:"#166A8A","font-family":"IBM Plex Mono","font-size":"9"}));
  g.appendChild(txt(X(0.004),Y(255),"0,2 MPa",{fill:"#B94A2C","font-family":"IBM Plex Mono","font-size":"8"}));
  g.appendChild(txt(ml+iw/2,VH-8,"v (m³/kg, escala log)",{"text-anchor":"middle",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"10"}));
  g.appendChild(txt(14,mt+ih/2,"T (°C)",{"text-anchor":"middle",fill:"#536A73","font-family":"IBM Plex Mono","font-size":"10",transform:"rotate(-90 14 "+(mt+ih/2)+")"}));
  g.appendChild(el("line",{x1:ml,y1:mt+ih,x2:ml+iw,y2:mt+ih,stroke:"#7E979F"}));
  g.appendChild(el("line",{x1:ml,y1:mt,x2:ml,y2:mt+ih,stroke:"#7E979F"}));
  g.appendChild(txt(ml+8,mt+ih-12,"campana truncada: a baja T, v_g supera la ventana",{fill:"#9DB9C2","font-family":"IBM Plex Mono","font-size":"7.5"}));
  svg.appendChild(g);
})();

/* progreso y navegación */
(function(){
  var bar=document.getElementById("progress"),top=document.getElementById("topBtn");
  var links=[];for(var i=0;i<document.querySelectorAll("#nav a").length;i++){links.push(document.querySelectorAll("#nav a")[i]);}
  var secs=links.map(function(a){return document.querySelector(a.getAttribute("href"));});
  function onScroll(){
    var h=document.documentElement;
    var p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);
    if(bar)bar.style.width=(p*100)+"%";
    if(top){if(h.scrollTop>600){top.classList.add("on");}else{top.classList.remove("on");}}
    var idx=0;
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<170)idx=i;});
    links.forEach(function(a,i){a.classList.toggle("active",i===idx);});
  }
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
})();
})();
