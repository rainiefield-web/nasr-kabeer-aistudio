// Finished profiles on the outgoing roller table. Dimensions are illustrative.
void inspection(F t){
 camera({0,0,1.75},10.85-.88*s(t),34-9*s(t),24);
 bed(0,0,1.2,2.52,31,.43);
 const F dx=-1.64+3.28*s(t);
 for(int i=-2;i<=2;i++){
   rail(dx,i*.396,1.35,7.8,.36,.30,COATED);
   box(dx,i*.396+.085,1.506,7.8,.027,.013,SHINY);
 }
 // Inspection bridge with line lighting, optics and a transverse measurement head.
 for(F k:{-1.f,1.f}){
   column(0,k*1.48,1.75,3.47,.19);
   for(F b:{-1.f,1.f}){
     box(.43*b,k*1.48,1.82,.09,.10,3.15,BASE);
     box(.43*b,k*1.48,.27,.22,.21,.06,SHINY);
     cube({.43f*b,k*1.20f,2.26f},X*.12,{0,.105f,-.11f*k},{0,.44f*k,.41f},FRAME);
   }
 }
 cab(0,0,3.27,1.24,3.24,.4);
 for(F k:{-1.f,1.f}){
   box(.49*k,0,2.92,.19,3.19,.24,SHINY);
   box(.49*k,0,2.79,.1,2.66,.025,LIGHT);
   tube({.112f*k,0,2.9f},Y,2.8,.056,SILVER);
 }
 const F y=.86*cosf(2*pi*s(t));
 box(0,y,2.78,.46,.48,.28,DARK);
 cab(0,y,2.45,.34,.39,.44,ACTIVE);
 tube({0,y,2.1},Z,.29,.15,SHINY,24);
 tube({0,y,2},Z,.13,.161,BLACK,24);
 tube({0,y,1.94},Z,.06,.104,ICE);
 for(int i=-2;i<=2;i++)box(0,i*.396,1.521,.034,.36,.006,ICE);
 for(int k:{-1,1}){
    box(.75*k,0,1.517,.03,1.95,.01,SILVER);
    box(0,k*1.48,1.72,.48,.25,.47,BASE);
    tube({0,k*1.32f,1.64f},Y,.19,.06,LIGHT);
 }
}
void band(F x,F y,F z,F opening){
  for(F k:{-1.f,1.f}){
    box(x,y+k*(.81+opening),z+.35,.077,.024,.72+2*opening,ICE);
    box(x,y,z+.35+k*(.36+opening),.077,1.65+2*opening,.024,ICE);
  }
  box(x,y,z+.736+opening,.116,.19,.038,SHINY);
}
void pack(F x,F y,F z,bool complete=true){
 for(int k=-2;k<=2;k++)for(int j=0;j<3;j++)
    rail(x,y+k*.31,z+.141+j*.220,7.35,.292,.197,COATED);
 for(int j=0;j<4;j++)box(x,y,z+.027+j*.22,7.39,1.61,.028,SHINY);
 for(F k:{-1.f,1.f})for(F j:{0.f,1.f}){
    box(x,y+k*.785,z+.35+(j-.5)*.62,7.42,.041,.16,SILVER);
    box(x,y+k*.731,z+.35+(j-.5)*.69,7.42,.16,.028,SILVER);
 }
 if(complete)for(F a:{-2.63f,0.f,2.63f})band(x+a,y,z,0);
}
void strapping(F t){
 camera({0,0,1.78},13.25-.48*s(t),26+8*s(t),19);
 const F x=-2.63+2.63*(s(t,.19,.38)+s(t,.52,.71))+1.62*s(t,.86,1);
 for(int k:{-1,1}){
    bed(3.25*k,0,1.2,2.26,14,.43);
    column(0,1.33*k,1.92,3.76,.22);
    box(0,1.21*k,1.96,.138,.096,2.29,SHINY);
    box(0,1.139*k,2.02,.085,.04,2.19,DARK);
 }
 cab(0,0,3.71,.72,3.05,.42);
 box(0,0,.88,.28,2.71,.19,BASE);
 box(0,0,1.06,.12,2.62,.08,SHINY);
 // Steel arch, band reel, powered press foot and three tensioning cycles.
 F press=0;
 for(int i=0;i<3;i++){
   F u=t-i*.335f;
   press+=s(u,.00,.055)-s(u,.118,.18);
   if(u>.052)band(x+(1-i)*2.63,0,1.2,.262f*(1-s(u,.052,.118)));
 }
 pack(x,0,1.2,false);
 F h=2.7f-.724f*press;
 for(F j:{-.42f,.42f})tube({0,j,(3.51f+h)*.5f},Z,3.51f-h,.074,SILVER);
 box(0,0,h,.51,1.37,.107,SHINY);
 cab(0,0,h+.224,.47,.56,.376,ACTIVE);
 tube({0,-1.66,1.84},Y,.57,.195,FRAME);
 tube({0,-1.68,1.84},Y,.38,.621,ICE,45);
 for(F d:{-.2f,.2f})tube({0,-1.68f+d,1.84},Y,.038,.663,FRAME,48);
 tube({0,-1.9,1.84},Y,.092,.165,SILVER);
 for(int i=0;i<5;i++){
   F a=2*pi*i/5-press*1.3-3*t;
   tube({.44f*cosf(a),-1.907f,1.84f+.44f*sinf(a)},Y,.04,.107,DARK);
 }
 cyl({-.49,-1.637,1.49},{-.06,-1.43,.87},.024,ICE);
}
void warehouse(F t){
 camera({0,-.2,3.73},20.4-.66*s(t),29-10*s(t),21+4*s(t));
 // A traveling lift transfers the strapped load to a vacant rack level.
 for(int i=0;i<=5;i++){
  F z=.35+i*1.48;
  for(F k:{1.06f,3.37f})box(0,k,z,8.61,.15,.19,FRAME);
  for(F x:{-4.18f,-2.2f,0.f,2.2f,4.18f}){
   box(x,2.22,z,.15,2.45,.19,SHINY);
   box(x,1.01,z,.143,.064,.151,ACTIVE);
  }
  if(i!=3&&i<5)pack(0,2.22,z+.107);
 }
 for(F k:{1.06f,3.37f})for(F x:{-4.18f,4.18f})column(x,k,3.99,7.92,.155);
 for(int j=0;j<5;j++)for(F x:{-4.18f,4.18f}){
    V start={x,2.22f,1.09f+j*1.48f};
    cube(start,X*.068,{0,2.32f,(j%2?1.48f:-1.48f)},{0,.044f,.086f},SHINY);
 }
 F lift=.87+4.22*s(t,.09,.58)-.19*s(t,.82,.88);
 F y=-1.12+3.34*s(t,.57,.82);
 for(F x:{-3.98f,3.98f}){
   column(x,-1.12,4,7.93,.287);
   box(x,-1.32,4,.158,.106,7.8,ACTIVE);
   cab(x,-1.12,lift-.34,.55,1.05,.63,FRAME);
   box(x,-1.12,lift-.55,.55,2.64,.24,SHINY);
   for(F j:{-.81f,.81f})tube({x,-1.12f+j,lift-.34f},X,.55,.17,BASE);
 }
 box(0,-1.12,7.96,8.61,.4,.31,FRAME);
 box(0,-1.12,lift-.51,8.2,1.91,.26,FRAME);
 F fork=y-3.34*s(t,.88,1);
 for(F x:{-3.f,-1.14f,1.14f,3.f}){
  box(x,-1.12,lift-.31,.33,2.09,.16,SHINY);
  box(x,(fork-1.12)/2,lift-.19,.256,2.12,.086,FRAME);
  box(x,fork,lift-.078,.192,1.96,.14,ACTIVE);
 }
 pack(0,y,t<.82?lift:max(lift,4.90f));
}
