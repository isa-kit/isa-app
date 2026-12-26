((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,G,E,F,B={
mKr(){},
mKs(d){},
kKy(d,e,f,g){var x,w,v,u,t,s,r=null,q=A.a([],y.E)
for(x=y.x,w=0;w<6;++w){v=D.b7Q[w]
u=C.h.U(w,3)
t=D.aZ1[u]
s=12+C.h.aj(w,2)
q.push(new E.jj("a"+w,v,t.a,"",A.br(2026,6,6,s,0,0,0,0),A.br(2026,6,6,s,45,0,0,0),A.a([D.b_6[u]],x),C.l,r,r,!1))}x=A.a([],y.i)
for(w=0;w<f;++w)x.push(new E.Hb(w===0?"Rain plan: sets move indoors.":"Elm Street is closed to cars.","",r,r,!1))
v=A.a([],y.k)
if(g)C.a.p(v,D.e6A)
return E.S6("",r,q,60,v,C.yd,"",r,C.bG,r,d,!1,"en","Quillhaven, ZZ",r,G.hV,e,x,D.aZ1,"","",r,F.tX)},
mWM(d,e,f){return $.lU_().ra(d,e,f)},
mFT(d){var x=J.C(d),w=B.kKy(!1,"Maple Row Porchfest",0,J.m(x.h(d,"signs"),!0)),v=J.m(x.h(d,"filterOn"),!0)?D.ar8:F.u9
if(J.m(x.h(d,"mode"),"filter"))return E.kB2(w.z,null,C.hw,w.Q,null,A.br(2026,6,6,12,20,0,0,0),B.jLZ(),B.M8(),v,w.y,F.tX)
return E.l6n(w.z,F.i3,w.Q,null,B.jLZ(),B.M8(),B.jLZ(),v,w.y,F.tX)},
mMq(d){var x,w,v,u,t,s,r=null,q=2026,p=J.C(d),o=A.dp(p.h(d,"sets")),n=A.a([],y.E)
for(x=y.x,w=0;w<o;++w){v=12+w
n.push(new E.jj("c"+w,D.b7Q[w],"p1","",A.br(q,6,6,v,0,0,0,0),A.br(q,6,6,v,45,0,0,0),A.a([D.b_6[C.h.U(w,3)]],x),C.l,r,r,!1))}u=p.h(d,"state")
A:{if("next"===u){x=A.br(q,6,6,11,40,0,0,0)
break A}if("upcoming"===u){x=A.br(q,6,6,9,0,0,0,0)
break A}if("done"===u){x=A.br(q,6,6,23,0,0,0,0)
break A}x=A.br(q,6,6,12,20,0,0,0)
break A}if(J.m(p.h(d,"size"),"small")){x=C.a.gI(n)
v=B.lup(p.h(d,"state"))
t=C.a.gI(n)
s=C.a.gI(n).f
s.toString
s=E.Du(t.e,s,!1,C.hw)
return new A.b1(C.cD,r,1,E.l_L(F.abz,x.b,C.a.gI(n).r,!0,r,200,r,r,o,J.m(p.h(d,"picture"),!0),v,s,r),r)}return E.l4w(n,C.hw,C.h.E(A.dp(p.h(d,"index"))-1,0,o-1),r,!0,x,r,B.M8(),r,r,r,r,r,F.u9,D.bvd,"",r,!0,J.m(p.h(d,"picture"),!0),0,0,F.m7)},
mJp(d){if(J.m(J.d(d,"button"),"zoom"))return new A.c0(new B.jvm(),null)
return new A.c0(new B.jvn(d),null)},
lup(d){var x
A:{if("next"===d){x=G.mB
break A}if("upcoming"===d){x=G.uj
break A}if("done"===d){x=G.kF
break A}x=G.h1
break A}return x},
iuS:function iuS(d){this.a=null
this.b=d},
iuT:function iuT(){},
jvm:function jvm(){},
jvn:function jvn(d){this.a=d},
cjO:function cjO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
itk:function itk(d){this.a=d},
itl:function itl(){},
bep:function bep(d,e,f){this.c=d
this.d=e
this.a=f},
cfW:function cfW(){this.d=$
this.c=this.a=null},
cr2:function cr2(d,e,f){this.c=d
this.d=e
this.a=f},
cr3:function cr3(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g}},D
J=c[1]
A=c[0]
C=c[2]
H=c[15]
G=c[26]
E=c[14]
F=c[25]
B=a.updateHolder(c[12],B)
D=c[18]
B.iuS.prototype={
ra(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null,n="count",m=J.C(f),l=J.m(m.h(f,"shade"),"dark")
A:{if("screen"===e){m=new B.cr2(J.m(m.h(f,"size"),"computer"),l,o)
break A}if("ground"===e){m=p.drx(f)
break A}x="pin"===e
if(x&&J.m(m.h(f,"kind"),"sign")){m=A.aW(new B.cjO(A.aM(m.h(f,"sign")),J.m(m.h(f,"picked"),!0),J.m(m.h(f,"faded"),!0),o),o,o,o)
break A}if("mapbutton"===e){m=B.mJp(f)
break A}if("filter"===e){m=B.mFT(f)
break A}if("card"===e){m=B.mMq(f)
break A}if(x){w=A.q(m.h(f,"label"))
if(w==null)w="12 Elm Street"
v=B.lup(m.h(f,"state"))
u=Math.max(1,A.dp(m.h(f,n)))
t=A.dp(m.h(f,n))
s=J.m(m.h(f,"picked"),!0)
r=J.m(m.h(f,"faded"),!0)
q=J.m(m.h(f,"stage"),!0)
v=A.aW(E.l89(!1,J.m(m.h(f,"kind"),"dot"),o,!1,!r,!1,q,s,o,w,G.hV,o,o,o,o,o,u,t>0,v),o,o,o)
m=v
break A}if("chip"===e){m=new A.b1(C.aK,o,o,J.m(m.h(f,"shows"),"demo")?new A.c0(new B.iuT(),o):new E.aVz(A.dp(m.h(f,n)),J.m(m.h(f,"on"),!0),B.M8(),o),o)
break A}if("dock"===e){m=new A.b1(C.d8,o,o,p.dfW(f),o)
break A}if("topbar"===e){w=A.aM(m.h(f,"name"))
v=A.dp(m.h(f,"notices"))
m=new A.b1(C.cD,o,o,E.kAc(B.kKy(J.m(m.h(f,"demo"),!0),w,v,!1),!1,!1,!1,!1,A.dp(m.h(f,"notices")),o,B.M8(),B.M8(),B.M8(),o,o),o)
break A}if("keychip"===e){m=new B.bep(J.m(m.h(f,"open"),!0),J.m(m.h(f,"filterOn"),!0),o)
break A}m=C.a2
break A}w=A.z(d)
if(w!==p.a){p.a=w
p.b.P(0)}v=p.b
u=v.h(0,l)
if(u==null){u=l?C.aG:C.c4
w=w.eME(u,A.a([l?G.KM:G.KN],y.q))
v.i(0,l,w)}else w=u
return new A.fU(w,A.b_(!1,C.U,!0,o,m,C.q,o,0,o,o,o,o,o,C.eC),o)},
drx(d){var x,w=J.d(d,"layout")
A:{if(2===w){x=D.j50
break A}if(3===w){x=D.j51
break A}x=D.j52
break A}return x},
dfW(d){var x,w=J.C(d),v=J.m(w.h(d,"tab"),"list")?F.rL:F.n7,u=A.dp(w.h(d,"listCount")),t=J.m(w.h(d,"filterOn"),!0)?D.ar8:F.u9,s=w.h(d,"time")
A:{if("now"===s){x=D.kyT
break A}if("range"===s){x=new E.oC(F.qs,A.br(2026,6,6,0,0,0,0,0),A.br(2026,6,6,13,0,0,0,0),A.br(2026,6,6,14,30,0,0,0))
break A}x=F.m7
break A}return E.kAl(v,!0,null,J.m(w.h(d,"filterOpen"),!0),!1,!1,B.M8(),B.jLZ(),B.M8(),t,u,J.m(w.h(d,"wide"),!0),null,x,null)}}
B.cjO.prototype={
G(d){var x=null,w=this.d,v=w?1.2:1,u=A.M(8),t=this.e,s=A.a([new A.cZ(0,C.b7,C.aj.C(t?0.1:0.22),C.O,3)],y.c)
if(w)s.push(new A.cZ(3,C.b7,H.dX(d).at,C.O,0))
return A.U8(C.X,new A.df(new A.Q(x,x,x,u,s,x,x,C.v),C.bz,new E.S4(C.a.fb(F.b5U,new B.itk(this),new B.itl()),30,t,x),x),x,v,!0)}}
B.bep.prototype={
Z(){return new B.cfW()}}
B.cfW.prototype={
gbbr(){var x=this.d
return x===$?this.d=this.bQC():x},
bQC(){var x=null,w=B.kKy(!1,"Maple Row Porchfest",0,!1),v=A.br(2026,6,6,12,20,0,0,0),u=this.a,t=u.c
return E.a00(F.n7,!0,x,F.i3,!1,!1,w,x,!1,x,x,!1,t,!1,!0,!0,F.tO,1,v,!1,x,x,x,u.d?D.ar8:F.u9,"",x,x,F.pT,x,F.m7,!1)},
b7(d){var x,w=this
w.bd(d)
x=w.a
if(d.c!==x.c||d.d!==x.d){w.gbbr().D()
w.d=w.bQC()}},
D(){this.gbbr().D()
this.al()},
G(d){var x=null
return new A.b1(C.X,x,x,E.lB_(this.gbbr(),H.dX(d),x,B.M8()),x)}}
B.cr2.prototype={
G(d){var x=this.c,w=x?16:38
x=x?8:28
return A.bU(C.eD,null,null,new B.cr3(w,x,(this.d?G.KM:G.KN).c,null),C.aH)}}
B.cr3.prototype={
aq(d,e){var x,w=new A.a4(0,0,0+e.a,0+e.b),v=this.b,u=A.cB(w,new A.b9(v,v))
v=this.c
x=A.cB(w.dv(-10),new A.b9(v,v))
$.aa()
v=A.a3()
v.r=C.dH.gv(0)
d.a8x(u,x,v)
v=A.a3()
v.r=this.d.gv(0)
d.c1(x,v)},
bq(d){return d.b!==this.b||d.c!==this.c||!d.d.A(0,this.d)}}
var z=a.updateTypes(["I(ot)","ot()","~()","~(ah?)","t(a7,h,Y<h,ah>)"])
B.iuT.prototype={
$1(d){return E.kQr(H.dX(d),null)},
$S:11}
B.jvm.prototype={
$1(d){return new A.b1(C.cD,null,null,E.kOk(H.dX(d),2,0,B.M8(),B.M8(),1),null)},
$S:4062}
B.jvn.prototype={
$1(d){var x,w=null,v=J.d(this.a,"locate")
A:{if("on"===v){x=F.a3y
break A}if("away"===v){x=F.a3x
break A}x=F.amN
break A}return A.aW(E.l67(H.dX(d).a===C.aG?F.amM:F.amL,w,w,B.M8(),x,!0),w,w,w)},
$S:4063}
B.itk.prototype={
$1(d){return d.b===this.a.c},
$S:z+0}
B.itl.prototype={
$0(){return G.nB},
$S:z+1};(function installTearOffs(){var x=a._static_0,w=a._static_1,v=a.installStaticTearOff
x(B,"M8","mKr",2)
w(B,"jLZ","mKs",3)
v(B,"mXJ",3,null,["$3"],["mWM"],4,0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.iuS,A.ah)
w(A.w3,[B.iuT,B.jvm,B.jvn,B.itk])
w(A.af,[B.cjO,B.cr2])
x(B.itl,A.DL)
x(B.bep,A.al)
x(B.cfW,A.am)
x(B.cr3,A.DU)})()
A.Iv(b.typeUniverse,JSON.parse('{"bep":{"al":[],"t":[]},"cjO":{"af":[],"t":[]},"cfW":{"am":["bep"]},"cr2":{"af":[],"t":[]},"cr3":{"b0":[]}}'))
var y={E:A.as("O<jj>"),c:A.as("O<cZ>"),k:A.as("O<nH>"),i:A.as("O<Hb>"),x:A.as("O<h>"),q:A.as("O<mR<@>>")};(function constants(){var x=a.makeConstList
D.bW3=B.mXJ()
D.bvd=new E.hh("p1","12 Elm Street","12 Elm Street","North End","","",!1,null,null,null)
D.j3u=new E.hh("p2","40 Oak Avenue","40 Oak Avenue","Mill Pond","","",!1,null,null,null)
D.j3t=new E.hh("p3","7 Birch Lane","7 Birch Lane","North End","","",!1,null,null,null)
D.aZ1=x([D.bvd,D.j3u,D.j3t],A.as("O<hh>"))
D.b_6=x(["Folk","Jazz","Rock"],y.x)
D.cDd=new E.nH("f1","info","Information","","","","",C.l,null,null,null,null,null,!1)
D.cDc=new E.nH("f2","restroom","Restroom","","","","",C.l,null,null,null,null,null,!1)
D.cDb=new E.nH("f3","water","Water","","","","",C.l,null,null,null,null,null,!1)
D.cDa=new E.nH("f4","firstaid","First aid","","","","",C.l,null,null,null,null,null,!1)
D.e6A=x([D.cDd,D.cDc,D.cDb,D.cDa],y.k)
D.b7Q=x(["The Porch Lights","Maple Duo","Low Tide","Paper Kites","Rye Field","Night Owls"],y.x)
D.iFj={Jazz:0}
D.k4Z=new A.bd(D.iFj,1,A.as("bd<h>"))
D.ar8=new E.Of(D.k4Z,F.TV,C.qk,F.atI,C.ab,F.TT,!1)
D.iP8=new A.r(60,40)
D.j50=new E.aiT(1.6,D.iP8,null,null)
D.iQ4=new A.r(-80,-60)
D.j51=new E.aiT(2.2,D.iQ4,null,null)
D.j52=new E.aiT(1,C.O,null,null)
D.kyT=new E.oC(F.rU,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"nJv","lU_",()=>new B.iuS(A.o(A.as("I"),A.as("HX"))))})()};
(a=>{a["i0EtSoZbY/1x//8szTXNJ/lh7I8="]=a.current})($__dart_deferred_initializers__);