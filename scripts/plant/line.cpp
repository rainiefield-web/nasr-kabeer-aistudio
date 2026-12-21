#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <initializer_list>
using namespace std;
using F=float;
const F pi=M_PI;
const int W=1600,H=900;
struct V{F x,y,z;V operator+(V b) const{return {x+b.x,y+b.y,z+b.z};}V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};} V operator*(F a)const{return{x*a,y*a,z*a};}F dot(V b)const{return x*b.x+y*b.y+z*b.z;}V unit()const{return *this*(1.f/sqrt(dot(*this)+1e-20f));}V cross(V v)const{return{y*v.z-z*v.y,z*v.x-x*v.z,x*v.y-y*v.x};}};
V X{1,0,0},Y{0,1,0},Z{0,0,1},rightv,up,view,center;
F unit;
void camera(V origin,F size,F a,F b){a*=pi/180;b*=pi/180;rightv={cosf(a),sinf(a),0};view={sinf(a)*cosf(b),-cosf(a)*cosf(b),sinf(b)};up=view.cross(rightv);center=origin;unit=W/size;}
V project(V p){p=p-center;return {W*.5f+unit*rightv.dot(p),H*.5f-unit*up.dot(p),unit*view.dot(p)};}
F depth[H*W];unsigned char rgb[H*W*3];int mat[W*H];
enum{GHOST=0,BASE,FRAME,SHINY,SILVER,ACTIVE,HEAT,DARK,LIGHT,FLOW,ICE,BLACK,COATED,STEAM};
int uid;
F clamp1(F x){return max(0.f,min(x,1.f));}
F remap(F t,F a,F b){return clamp1((t-a)/(b-a));}
F s(F t,F a=0,F b=1){F p=remap(t,a,b);return p*p*(3-2*p);}
V shade(V n,int color,V p){
 if (n.dot(view)<0)n=n*-1;
 F spec=1-fabs(view.dot(n)),L=(n.z*.65f-n.y*.24f-n.x*.21f+.43f);
 V reflection=n*(2*view.dot(n))-view;
 F z=reflection.z+reflection.y*.17f+reflection.x*.09f;
 F v=.25f+L*.4f+.16f*s(z,.28,.4)-.39f*s(z,.7,.85)+.54f*(s(z,-.5,-.38)-s(z,-.36,-.22))+.85f*(s(z,.04,.11)-s(z,.12,.16))+.15f*spec+.5f*powf(spec,12);
 v=max(.065f,v);
 switch(color){
 case BASE:return V{25,33,41}*v;case FRAME:return V{57,68,80}*v;
 case SHINY:return V{122,139,155}*v;case SILVER:return V{205,219,229}*v;
 case ACTIVE:return V{244,164,65}*(.26f+v*.75f);case HEAT:return V{255,125,39}+V{0,106,135}*v;
 case DARK:return V{18,23,30}*v;case LIGHT:return {245,248,249};
 case FLOW:return V{232,165,82}*(v+.36f);case ICE:return V{108,174,208}*(.55f+v*.5f);
 case COATED:return V{58,82,110}*(L*.6f+.5f);case STEAM:return {145,165,174};default:return{6,10,13};}}
void tri(V a,V b,V c,V col,int id){
 V e=b-a,f=c-a;F det=e.x*f.y-e.y*f.x;if(fabs(det)<.0001)return;
 int xmin=max(0,(int)ceilf(min({a.x,b.x,c.x}))),xmax=min(W-1,(int)max({a.x,b.x,c.x}));
 int ymin=max(0,(int)ceilf(min({a.y,b.y,c.y}))),ymax=min(H-1,(int)max({a.y,b.y,c.y}));
 F inv=1/det,du=f.y*inv,dv=-e.y*inv;
 for(int y=ymin;y<=ymax;y++){
  F u=((xmin-a.x)*f.y-(y-a.y)*f.x)*inv,v=((y-a.y)*e.x-(xmin-a.x)*e.y)*inv;
  for(int x=xmin,i=y*W+x;x<=xmax;x++,i++,u+=du,v+=dv){
   if(min(u,v)<-.00006f || u+v>1.00006f)continue;
   F z=a.z+e.z*u+f.z*v;if(z<depth[i])continue;
   depth[i]=z;mat[i]=id;auto p=rgb+i*3;
   p[0]=min(255.f,col.x);p[1]=min(255.f,col.y);p[2]=min(255.f,col.z);
  }
 }
}
void poly(V a,V b,V c,V d,int m,int id=0){
 V n=(b-a).cross(d-a).unit();if(!id)id=++uid;
 V col=shade(n,m,a);a=project(a);b=project(b);c=project(c);d=project(d);
 tri(a,b,c,col,id);tri(c,d,a,col,id);
}
void rect(V p,V a,V b,int c){poly(p-a-b,p+a-b,p+a+b,p-a+b,c);}
void cube(V p,V a,V b,V c,int m){
 a=a*.5;b=b*.5;c=c*.5;
 rect(p+(a.dot(view)>0?a:a*-1),b,c,m);rect(p+(b.dot(view)>0?b:b*-1),a,c,m);rect(p+(c.dot(view)>0?c:c*-1),a,b,m);
}
void box(F x,F y,F z,F a,F b,F c,int m=FRAME){cube({x,y,z},X*a,Y*b,Z*c,m);}
void cyl(V a,V b,F r,int m,int q=20,F phase=0,F end=2*pi){
 V w=(b-a).unit(),u=fabs(w.z)>.97?X:w.cross(Z).unit(),v=w.cross(u);
 int id=++uid,face=++uid;V front=w.dot(view)>0?b:a;
 V last=(u*cosf(phase)+v*sinf(phase))*r;V co=shade(w,m,a);
 for(int i=1;i<=q;i++){F t=phase+end*i/q;V d=(u*cosf(t)+v*sinf(t))*r;if((last+d).dot(view)>=0)poly(a+last,a+d,b+d,b+last,m,id);
 tri(project(front),project(front+last),project(front+d),co,face);last=d;}
}
void tube(V p,V dir,F l,F r,int c,int q=16){cyl(p-dir*(l*.5f),p+dir*(l*.5f),r,c,q);}
void roller(F x,F y,F z,F w,F r,F t=0){
 tube({x,y,z},Y,w,r,SHINY,20);tube({x,y,z},Y,w+.19,r*.46,BASE);
 for(int k:{-1,1}){
 F side=y+k*(w*.5+.06);box(x,side,z-.065,r*1.54,.08,r*1.67,FRAME);tube({x,side,z},Y,.13,r*.51,SILVER);
 tube({x,side,z},Y,.16,r*.27,DARK,6);
 }
}
void bed(F x,F y,F z,F w,int n,F step,F t=0){
 F L=step*n;
 for(int k:{-1,1}){F side=y+k*(w*.5+.06);box(x,side,z-.34,L,.11,.26);box(x,side,z-.23,L,.13,.036,SHINY);
 for(int i=0;i<n;i+=4){F a=x-L/2+step*(i+.5);box(a,side,z-.78,.16,.13,.86,BASE);box(a,side,z-1.2,.29,.20,.075);}}
 for(int i=0;i<n;i++)roller(x-L/2+step*(i+.5),y,z-.105,w,.105,t);
}
void rail(F x,F y,F z,F l,F b,F h,int m=SILVER){
 box(x,y,z,l,b,h,m);
 for(F k:{-1.f,1.f}){
  box(x+k*(l/2+.001f),y,z,.002,b*.92,h*.91,BLACK);
  box(x+k*(l/2+.003f),y,z,.002,b*.04,h*.97,SHINY);
  box(x,y+k*b*.501f,z-.19*h,l,.002,.053*h,FRAME);
 }
 box(x,y-.21*b,z+h*.501,l,.033*b,.002,FRAME);
}
void column(F x,F y,F z,F h,F w=.25){
 box(x,y,z,w,w,h);for(int k:{-1,1})box(x,y+k*w*.5,z,w+.055,.026,h,SHINY);
 for(int k:{-1,1}){F a=z+k*h*.5;box(x,y,a,w*1.5,w*1.46,.075,BASE);for(int j:{-1,1})for(int i:{-1,1})tube({x+j*w*.55f,y+i*w*.53f,a},Z,.145,.029,SHINY,6);}
}
void basket(F x,F y,F z,int count){
 for(int k:{-1,1}){
 box(x,y+k*1.08,z+.12,7.6,.11,.24);box(x,y+k*1.08,z+.24,7.62,.12,.035,SHINY);
 for(F u:{-3.55f,-1.37f,1.37f,3.55f}){box(x+u,y+k*1.08,z+.81,.115,.115,1.58);box(x+u,y+k*1.08,z+1.6,.13,.13,.035,SHINY);}
 }
 for(int n=0;n<count;n++){
 for(F u:{-3.f,-1.f,1.f,3.f})box(x+u,y,z+.19+n*.255,.09,2.1,.066,SHINY);
 for(int i=-5;i<=5;i++)rail(x,y+i*.178,z+.317+n*.255,7.28,.162,.19);
 }
}
void stacking(F t){
 camera({0,0,2.03},14.35-t*1.15,48-t*12,21-t*6);
 F y=-1.55+3.1*s(t,.25,.57),zr=1.48+1.06*s(t,.07,.26)-.983*s(t,.585,.80);
 F lift=zr+1.28*s(t,.83,1);
 basket(0,1.55,.38,4);
 bed(0,1.55,.38,2.4,21,.38);
 for(int i=-4;i<=4;i++){F x=i*.706;box(x,-1.55,.64,.13,2.15,1.64,BASE);box(x,-1.55,1.43,.155,2.05,.10,FRAME);}
 for(int j:{-1,1}){
  F x=j*4.12;
  for(int k:{-1,1})column(x,k*3.06,2.1,4.5);
  box(x,0,4.16,.30,6.58,.34,FRAME);box(x,0,4.35,.37,6.58,.07,SHINY);
  box(x,y,4.46,.46,2.33,.16,SHINY);
  for(int k:{-1,1})tube({x,y+k*.87f,4.51f},X,.56,.15,FRAME);
 }
 for(int k:{-1,1}){
  box(0,y+k*.76,4.61,8.42,.21,.265,FRAME);
  box(0,y+k*.76,4.505,8.47,.24,.03,SHINY);
 }
 for(F x:{-3.f,-1.f,1.f,3.f}){
  box(x,y,4.41,.42,1.89,.12);box(x,y,lift+.59,.245,2.26,.165,SHINY);
  for(int k:{-1,1}){
   F ty=y+k*.55;
   cyl({x,ty,lift+.66f},{x,ty,4.32f},.055,SILVER);
   tube({x,ty,4.05f},Z,.75,.11,FRAME);
   for(int h:{-1,1})box(x,ty,4.04+h*.33,.245,.25,.055,SHINY);
   F jy=y+k*(1.062+.135*s(t,.79,.84));
   box(x,jy,lift+.29,.14,.085,.61,ACTIVE);box(x,jy,lift,.115,.136,.07,ACTIVE);
   for(F h:{.09f,.46f})tube({x,jy,lift+h},Y,.12,.029,DARK,8);
  }
  box(x,y,zr+.033,.09,2.1,.066,ACTIVE);
 }
 for(int i=-5;i<=5;i++)rail(0,y+i*.178,zr+.161,7.28,.162,.19);
}


void cab(F x,F y,F z,F a,F b,F h,int color=FRAME){
 box(x,y,z,a,b,h,color);
 for(int k:{-1,1}){
  box(x+k*(a*.5-.048),y,z,.045,b+.03,h+.02,SHINY);
  box(x,y,z+k*(h*.5-.045),a+.01,b+.035,.036,SHINY);
  for(int j:{-1,1})for(int i=-2;i<3;i++)tube({x+j*(a*.5f-.13f),y+k*b*.5f,z+i*h*.18f},Y,.04,.024,SILVER,6);
 }
}
void foundry(F t){
 camera({0,0,2.53},14.1-t,27+11*t,20+4*t);
 // melting and holding vessel, refractory lining exposed at the tap
 cab(-3.38,0,2.5,3.66,3.68,3.5);
 for(int k:{-1,1})for(int j:{-1,1})column(-3.37+1.42*k,1.49*j,.42,1.08);
 for(int i=0;i<7;i++)box(-4.85+i*.493,-1.88,2.49,.09,.14,3.58,FRAME);
 for(int i=0;i<3;i++){
  F x=-4.49+1.11*i;tube({x,-1.99f,2.72f},Y,.5,.31,BASE);tube({x,-2.28f,2.72f},Y,.13,.26,SHINY);tube({x,-2.36f,2.72f},Y,.04,.204,DARK);tube({x,-2.4f,2.72f},Y,.05,.12,ACTIVE);
  tube({x,-2.35f,2.02f},Z,1.16,.06,SHINY);
 }
 tube({-3.42f,-2.35f,1.44f},X,3.04,.087,SHINY);
 for(int i=0;i<3;i++)box(-3.38,0,4.3+i*.12,3.6-i*.355,3.45-i*.31,.12,BASE);
 for(int i:{-1,1}){tube({-4.46f,i*.87f,5.f},Z,1.16,.29,FRAME);tube({-4.46f,i*.87f,5.47f},Z,.14,.33,SHINY);}
 box(-1.51,0,3.54,.12,1,1,DARK);box(-1.4,0,3.54,.18,.82,.74,HEAT);
 box(.59,0,3.22,4.34,.8,.16,SHINY);
 for(int i:{-1,1})box(.59,.39*i,3.42,4.34,.092,.31,FRAME);
 for(int i=0;i<50;i++){
  F u=-1.4+i*.079;F f=.09*sinf(i*.56-t*57)+.05*cosf(i*.85-t*40);
  box(u,0,3.41+f*.15,.082,.68,.22+f*.3,i%9==int(t*28)%9?HEAT:FLOW);
 }
 for(int i=0;i<14;i++){F u=i*.045;box(2.49+u*.41,0,3.486-u,.25,.52,.063,i%6==int(t*50)%6?HEAT:FLOW);}
 for(int j:{-1,1})for(int k:{-1,1})column(2.65+1.43*j,k*2.05,1.29,2.58,.16);
 cab(2.65,0,2.61,3.18,4.3,.27);
 box(2.66,0,2.79,2.94,4,.17,BASE);
 box(2.66,0,2.89,2.8,3.85,.07,FLOW);
 F dip=.48+1.76*s(t,-.09,1.13);
 box(2.65,0,2.49-dip,2.86,4,.24,FRAME);
 tube({2.65f,0,1.175f-dip},Z,2.42,.29,SHINY,32);
 for(int j:{-1,1})for(int i=-1;i<=1;i++){
  F a=2.65+.71*j,b=i*1.28;
  tube({a,b,2.35f},Z,.22,.58,FRAME,36);tube({a,b,2.27f},Z,.05,.56,ACTIVE,36);
  tube({a,b,2.4f-.5f*dip},Z,dip,.43,SILVER,44);
  for(int k=0;k<25;k++){F f=k*pi*2/25;F r=1-fmodf((t*4.4+k*.321),1);
   F l=fmin(.28f,dip-.23f);
   V c={a+.51f*cosf(f),b+.51f*sinf(f),2.22f},d={-.055f*cosf(f),-.055f*sinf(f),-l};
   cyl(c+d*r,c+d*(r+.38f),.009,ICE,4);}
 }
}
void furnace(F t,bool aging){
 camera({0,0,2.2f},15.26-.88*t,38+9*t,19);
 F gx=aging?-4.19:-2.6;bed(0,0,.46,3.35,32,.395);
 for(int j:{-1,1}){
   F y=j*1.94;
   cab(gx,y,1.94,aging?8.86:5.64,.32,3.91);
   for(int i=0;i<12;i++){box(gx-2.63+i*.48,y+j*.17,1.93,.028,.05,3.88,BASE);}
   for(int i=0;i<(aging?8:5);i++)column(gx-(aging?4.29:2.7)+i*1.27,y+j*.24,1.71,4.34,.145);
   box(gx,y*.88,2.11,5.4,.09,3.21,ACTIVE);
   for(int i=0;i<6;i++)box(gx-2.23+i*.9,y*.87,1.96,.045,.1,2.8,HEAT);
   box(.42,y,2.66,.19,.26,5.36,SHINY);
 }
 cab(gx,0,4,aging?9.12:5.9,4.29,.29,FRAME);box(gx,0,3.78,5.5,3.54,.14,HEAT);
 for(int i=-1;i<=1;i++){
  F a=gx+i*1.8;tube({a,0,4.22f},Z,.22,.71,BASE,28);
  tube({a,0,4.5f},Z,.48,.33,SHINY);tube({a,0,4.7f},Z,.17,.46,FRAME);
  for(int j=0;j<12;j++){F r=j*pi/6;box(a+.32*cos(r),.32*sin(r),4.44,.04,.04,.36,FRAME);}
 }
 F u=aging? s(t,.08,.82):1-s(t,.16,.99);
 F d=3.25*(aging?(1-s(t,.78,1.03)):s(t,0,.24));
 cab(.46,0,1.83+d*.74, .23,3.73,3.64-d*.59,BASE);
 for(int i:{-1,1})box(.611,i*1.4,1.82+d*.74,.04,.064,3.64-d*.59,SHINY);
 if(!aging){F x=-2.42+5.81*u;
 for(int i=-1;i<=1;i++){
  F y=i*.92; tube({x,y,.871f},X,4.12,.41,SILVER,60);
  for(int j:{-1,1})tube({x+j*1.56f,y,.87f},X,.016,.413,SHINY,42);
 }
 }else {basket(5.45-9.86*u,0,.47,6);}
}
void preheat(F t){furnace(t,false);}
void ageing(F t){furnace(t,true);}
void press(F t){
 camera({.21,0,1.98},10.64-.91*t,24+9*t,16.5-6*t);
 for(int j:{-1,1}){
  box(-1.81,j*.98,.36,8.35,.42,.44);
  for(int i=0;i<14;i++)tube({-5.52f+i*.57f,j*1.195f,.36f},Y,.042,.062,SHINY,6);
  box(-2.1,j*.99,.67,8.14,.29,.14,SHINY);
 }
 F c=-2.03+2.21*s(t,.03,.95);
 cab(-5.09,0,2.02,1.57,3,3.25);
 for(int k:{-1,1})for(int j:{-1,1}){
  F z=2.06+k*1.24,y=j*1.18;
  if(j<0&&k>0)continue;
  tube({-1.87f,y,z},X,7.23,.121,SHINY);
  tube({1.67f,y,z},X,.24,.23,BASE,8);
  tube({1.81f,y,z},X,.06,.18,SILVER,16);
 }
 // sectioned container. Open the near half along the ram axis.
 for(int k:{-1,1}){
  F z=2+k*.78;
  box(-.81,0,z,3.22,2.09,.43,FRAME);
  box(-.81,0,z-k*.212,3.22,1.77,.044,SILVER);
  for(int j:{-1,1})box(-.81+j*1.39,0,z,.17,2.19,.57,SHINY);
  for(int i=0;i<16;i++)box(-2.23+i*.19,-1.052,z,.016,.025,.31,SHINY);
 }
 box(-.81,.6,2,3.22,.61,1.3,BASE);
 tube({-4.63,0,2},X,3,.84,FRAME,42);
 for(int j=0;j<3;j++)tube({-3.14f-j*.24f,0,2},X,.102,.89,SHINY,42);
 tube({c-2.11f,0,2},X,4.1,.439,SILVER,48);
 tube({c-.105f,0,2},X,.21,.532,SHINY,46);
 // warm hue denotes hot material inside the container
 cyl({c,0,2},{.865f,0,2},.536,ACTIVE,48);
 tube({1.01f,0,2},X,.35,1.32,SHINY,48);
 cab(1.391,0,2,.412,3,3.11);
 for(int j=0;j<3;j++)tube({1.63f+.083f*j,0,2},X,.082f,.93f-.127f*j,j%2?SHINY:BASE,48);
 for(int i=0;i<12;i++)tube({1.896f,.57f*cosf(pi*i/6),2+.57f*sinf(pi*i/6)},X,.085,.043,SILVER,6);
 bed(4.34,0,1.83,1.39,10,.458);
 F l=.29+4.45*s(t,.03,.95);rail(1.88+l/2,0,2,l,.49,.34);
}


void spray(V a,V b,F width,F t,int color,int count=140){
 for(int j=0;j<count;j++){
  F w=fmodf(j*.3647f+t,1.f);
  F d=sqrtf(fmodf(j*.162f,.93f))*width;
  V dir=b-a+V{d*cosf(j*19.f),d*sinf(j*19.f),d*cosf(j*42.f)};
  V p=a+dir*w;rect(p,rightv*(.006f+w*.005f),dir*(.007f+w*.012f)+up*.005f,color);
 }
}
void cooling(F t){
 camera({0,0,1.59f},11.5-t*1.06,37-t*12,22);
 bed(0,0,.92,1.98,32,.426);
 F x=.38+t*4.52;rail((x-7.2)/2,0,1.061,x+7.2,.48,.28);
 for(int k:{-1,1}){
  F y=k*1.31;if(k==1)box(-2.04,y,1.58,3.86,.145,2.83);
  if(k==-1)continue;
  box(.5,1.55,2.9,12.85,.41,.38);
  box(.5,1.55,3.095,12.85,.44,.04,SHINY);
 }
 // cutaway showing water manifolds
 for(int i=0;i<5;i++){
  F a=-3.52+i*.745;tube({a,.015f,2.36f},Y,1.96,.094,SHINY,18);
  for(int j:{-1,1}){
    F y=.94*j;tube({a,y,1.83f},Z,1.1,.08,FRAME);
    tube({a,j*.8f,1.35f},Y,.285,.063,ACTIVE);
    tube({a,j*.283f,2.229f},Z,.224,.077,ACTIVE);
    spray({a,j*.28f,2.129f},{a,j*.075f,1.23f},.186,t*7.89f+i*.09f,ICE,74);
    spray({a,j*.656f,1.35f},{a,j*.228f,1.035f},.14,t*12.91f,ICE,66);
  }
 }
 for(int a:{-4,0})for(int k:{-1,1})column(a,k*1.21,1.6,3.23,.14);
 box(-2,0,3,4.08,2.53,.18);
 for(int i=0;i<9;i++)box(-3.93+i*.48,0,3.16,.044,2.43,.14,SHINY);
 for(int i:{-1,1})column(i*5.18,1.55,1.4,2.8);
 // mobile puller head and jaws
 cab(x+.35,1.55,3.35,1.19,.77,.51);box(x+.35,1.42,2.42,.44,.81,1.69,BASE);box(x+.35,.4,1.66,.6,2.24,.485,FRAME);
 for(int i:{-1,1}){
   box(x+.13,i*.44,1.27,.745,.23,.57,SHINY);
   box(x-.04,i*.286,1.07,.43,.09,.25,ACTIVE);
   tube({x+.12f,i*.381f,1.574f},Z,.46,.126,BASE);
 }
 for(int i:{-1,1})tube({x+.41f*i,1.16f,3.39f},Y,.14,.144,SHINY);
}
void cutoff(F t){
 camera({0,0,1.44},9.99-1.45*t,35-t*14,22+5*t);
 for(int i:{-1,1}){
  bed(i*3.42,0,1.07,2.54,15,.425);
  for(int k:{-1,1})column(.83*i,k*1.42,1.34,2.75,.18);
  box(i*.83,0,2.76,.34,3.22,.22,FRAME);
  F z=1.84-.32*s(t,.1,.23)+.32*s(t,.675,.8);
  box(i*.83,0,z,.32,2.55,.21,SHINY);
  box(i*.83,0,z-.175,.27,2.526,.14,BASE);
  for(int j:{-1,1}){
   tube({i*.83f,.77f*j,2.7f},Z,.75,.15,SHINY);
   tube({i*.83f,.77f*j,z+.54f},Z,1,.075,SILVER);
  }
 }
 for(int j=-4;j<=4;j++){
  F d=.024*s(t,.655,.72)+1.69*s(t,.79,.99);
  rail(-3,j*.266,1.17,6,.232,.2);rail(1.74+d,j*.266,1.17,3.48,.232,.2);
 }
 F y=2.122-4.24*s(t,.255,.699),z=.785;F tilt=t*4.47;
 tube({0,y,z},X,.041,.752,SILVER,82);
 for(int j=0;j<69;j++){
  F a=j*pi*2/69+tilt;
  V v={0,cosf(a),sinf(a)},u={0,-sinf(a),cosf(a)};
  cube(V{0,y,z}+v*.755f,X*.046,v*.046f+u*.04f,u*.027f,SHINY);
 }
 tube({0,y,z},X,.094,.24,ACTIVE,32);tube({0,y,z},X,.176,.15,FRAME,24);
 for(int i=0;i<8;i++)tube({0,y+.188f*cosf(tilt+i*pi/4),z+.188f*sinf(tilt+i*pi/4)},X,.115,.019,BASE,6);
 box(0,y,.287,.187,.52,.835);box(0,y,-.17,.84,.82,.27,SHINY);
 for(int i:{-1,1})box(i*.27,0,-.32,.135,5.39,.09,FRAME);
}
void vertical(F t,bool coat){
 camera({0,0,2.58f},12.49-t,30-12*t,17);
 for(int i:{-1,1}){
  F x=4.05*i;
  column(x,1.1,2.5,5.69);column(x,-1.48,2.5,5.69);
  box(x,-.19,5.27,.31,2.78,.18,FRAME);
 }
 box(0,1.34,2.56,8.39,.11,5.57,BASE);box(0,0,5.23,15,.29,.235,SHINY);
 box(0,0,5.45,15,.42,.23,FRAME);box(0,0,5.10,15,.37,.08,SHINY);
 for(int i=0;i<26;i++)box(-4.13+i*.33,1.24,2.51,.024,.064,5.2,FRAME);
 box(0,-.04,-.062,8.27,3.08,.21);box(0,-1.59,0,8.35,.142,.35,FRAME);
 for(int i=0;i<36;i++)box(-4+i*.228,0,.057,.078,2.6,.044,BASE);
 for(int i=-21;i<=13;i++){
  F x=i*.521+4.15*t;
  tube({x,0,5.03f},Y,.447,.079,FRAME);
  cyl({x,0,5.08f},{x-.093f,0,4.76f},.016,SHINY,7);
  cyl({x-.093f,0,4.76f},{x+.032f,0,4.66f},.017,SHINY,7);
  int c=coat&&x>.49?COATED:SILVER;
  box(x,0,2.51,.312,.25,4.36,c);
  for(int j:{-1,1}){
   box(x+.155*j,-.14,2.52,.042,.097,4.38,c);
   box(x+.09*j,-.129,2.52,.014,.022,4.37,BASE);
  }
  box(x,.126,2.51,.328,.034,4.38,c);
 }
 if(coat){
  for(int j:{-1,1}){
   F x=j*.67f,h=.595*cosf(t*4*pi+j*1.65);
   box(x,-2.64,2.48,.19,.24,5.22,FRAME);
   box(x,-2.77,2.47,.072,.028,5.14,SHINY);
   cab(x,-2.64,h+2.52,.46,.5,.62);
   box(x-.237,-2.45,h+2.51,.071,.072,3.6,SHINY);
   for(int k=-2;k<=2;k++){
    F z=h+2.49+k*.822;
    box(x-.103,-2.41,z,.325,.22,.15);
    tube({x,-1.991f,z},Y,1.15,.086,ACTIVE);
    tube({x,-1.32f,z},Y,.28,.071,SILVER);
    tube({x,-1.193f,z},Y,.053,.09,BASE);
    cyl({x,-2.53f,z},{x-.21f,-2.84f,z-.18f},.024,SHINY,6);
    spray({x,-1.178f,z},{x,-.175f,z},.429,9*t+z,STEAM,320);
   }
  }
 }else{
  for(int i=-3;i<=3;i++){
   F x=i*1.053;
   tube({x,-1.31f,2.48f},Z,4.93,.058,SHINY);
   for(int j=0;j<7;j++){
    F z=.51+j*.7;
    tube({x,-1.19f,z},Y,.238,.054,ACTIVE,10);
    spray({x,-1.061f,z},{x,-.185f,z-.21f},.33f,t*9.3f+j*.2,ICE,83);
   }
  }
  box(0,-1.31,4.96,7.7,.14,.13,SHINY);
 }
}
void wash(F t){vertical(t,false);}
void coat(F t){vertical(t,true);}


void tension(F t){
 camera({.15,0,1.4f},12.64-1.15*t,30-10*t,21);
 bed(0,0,1.12,1.16,21,.396);
 F pull=.18*s(t,.25,.74);
 for(int i:{-1,1}){
  box(0,i*1.1,.24,12.7,.24,.48);
  box(0,i*1.1,.50,12.7,.30,.055,SHINY);
  for(int h=0;h<32;h++)box(-6.2+h*.4,i*1.1,.545,.11,.16,.06,BASE);
  F x=i*(4.97+pull);
  cab(x,0,1.5,1.36,2.44,1.85);
  for(int j:{-1,1}){
   F a=x-i*.99;
   F z=j*(.269+.265*(1-s(t,.04,.21)+s(t,.81,.96)))+1.22;
   box(a,0,z,.59,1.72,.326,SHINY);
   box(a,0,z-j*.159,.594,1.735,.076,ACTIVE);
   for(int k=-3;k<=3;k++)tube({x+i*.73f,k*.303f,1.5f+j*.6f},X,.28,.081,SHINY,6);
  }
  for(int k:{-1,1}){
   box(x,k*1.13,1.88,1.38,.23,1.41,FRAME);
   tube({x-i*.32f,k*1.13f,2.46f},X,1.47,.124,SHINY);
   tube({x-i*1.04f,k*1.13f,2.46f},X,.2,.19,FRAME);
   box(x-i*.94,k*1.13,1.65,.285,.174,1.76,BASE);
  }
 }
 for(int i=-2;i<=2;i++)rail(0,i*.29,1.22,8.46+pull*2,.24,.18);
}
void curing(F t){
 camera({0,0,2.79},13.9-1.35*t,38-t*14,14);
 box(0,0,5.37,17,.41,.28,SHINY);box(0,0,5.18,17,.24,.17,FRAME);
 for(int k:{-1,1}){
  box(0,1.37,2.53,6.35,.24,5.34,BASE);
  column(3.17*k,-1.39,2.64,5.59);
  column(3.17*k,1.39,2.64,5.59);
  box(3.17*k,0,5.5,.21,3.1,.22);
  for(int j=0;j<10;j++){
   box(-2.86+j*.635,1.185,2.57,.051,.05,4.9,HEAT);
   box(-2.85+j*.635,.998,2.57,.235,.02,5.01,ACTIVE);
  }
 }
 box(0,0,.021,6.57,3.1,.12,FRAME);cab(0,0,5.88,6.64,3.3,.52);
 for(int i=-1;i<=1;i++){
   tube({i*2.12f,0,6.28f},Z,.34,.59,BASE,26);tube({i*2.12f,0,6.61f},Z,.44,.32,SHINY,20);
 }
 for(int j=-16;j<11;j++){
  F x=j*.79+6*t;
  tube({x,0,5.083f},Y,.46,.095,FRAME);
  cyl({x,0,5.05f},{x-.093f,0,4.76f},.016,SHINY,7);
  cyl({x-.093f,0,4.76f},{x+.032f,0,4.66f},.017,SHINY,7);
  box(x,0,2.51,.345,.25,4.36,COATED);
  for(int k:{-1,1}){box(x+k*.171,-.134,2.51,.042,.107,4.36,COATED);box(x+k*.141,-.172,2.51,.018,.033,4.36,SHINY);}
 }
 for(int i=0;i<4;i++)box(-2.96+i*.245,-1.484,2.75,.21,.144,5.26,FRAME);
}


#include "scene.hpp"
#include "finish.hpp"
