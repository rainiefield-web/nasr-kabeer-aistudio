void finish(){
 for(int y=0;y<H;y++)for(int x=0,i=y*W;x<W;x++,i++){
  auto c=rgb+i*3;
  if(!mat[i]){ c[0]=11;c[1]=16;c[2]=21;continue;}
  if(x>=26&&x<W-26&&y>=26&&y<H-26){
   F ao=0.f,g=0;
   for(int d:{1,-1,W,-W}){F q=depth[i+d]-depth[i]; if(mat[i+d]!=mat[i]&&q<.8f)g=max(g,q<-9?.52f:.24f);
    for(int r:{3,10,24}){
     F z=depth[i+r*d]-depth[i]; if(z>r*.8f&&z<100)ao+=min(1.f,(z/r-.8f))*(1-z*.01f);
    }}
   F shade=1-.07*ao;
   for(int k=0;k<3;k++)c[k]=min(255.f,c[k]*shade*(1-g)+(191+k*16)*g);
  }
 }
}
int main(int argc,char**argv){
 int n=atoi(argv[1]);int frames=atoi(argv[2]);
 for(int k=0;k<frames;k++){
 F t=argc>3?atof(argv[3]):(k+.5)/frames;
 fill_n(mat,W*H,0);fill_n(depth,W*H,-1e8);uid=0;
 scene(n,t);finish();fwrite(rgb,1,W*H*3,stdout);
 }
}
