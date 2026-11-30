/* A sculpted human head as a signed distance field. Faces +z. */
window.HEAD_GLSL = `
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cap(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
float head(vec3 p){
  vec3 q=vec3(sqrt(p.x*p.x+.0016),p.yz);
  float d=ell(p-vec3(0,.36,-.14),vec3(.70,.76,.86));
  d=smin(d,ell(p-vec3(0,.02,.22),vec3(.56,.72,.56)),.22);
  d=smin(d,ell(p-vec3(0,-.44,.26),vec3(.43,.42,.46)),.22);
  d=smin(d,cap(q,vec3(.0,-.78,.56),vec3(.50,-.36,.02),.13,.14),.20);
  d=smin(d,ell(p-vec3(0,-.76,.62),vec3(.17,.12,.13)),.14);
  d=smin(d,ell(q-vec3(.36,-.13,.50),vec3(.19,.15,.20)),.20);
  d=smin(d,cap(q,vec3(.04,.23,.74),vec3(.40,.24,.55),.055,.06),.14);
  d=smax(d,-ell(q-vec3(.245,.07,.84),vec3(.17,.105,.16)),.14);
  d=smin(d,length(q-vec3(.235,.07,.585))-.145,.03);
  float lid=ell(q-vec3(.235,.105,.60),vec3(.165,.085,.145));d=smin(d,lid,.04);
  d=smin(d,cap(p,vec3(0,.18,.72),vec3(0,-.19,.915),.06,.082),.15);
  d=smin(d,length(p-vec3(0,-.205,.905))-.088,.10);
  d=smin(d,ell(q-vec3(.088,-.232,.80),vec3(.062,.055,.09)),.11);
  d=smax(d,-ell(q-vec3(.045,-.285,.85),vec3(.022,.016,.04)),.03);
  d=smin(d,ell(p-vec3(0,-.47,.66),vec3(.27,.17,.17)),.14);
  float lip=smin(ell(q-vec3(.06,-.43,.765),vec3(.13,.05,.09)),ell(p-vec3(0,-.525,.755),vec3(.15,.062,.10)),.02);
  d=smin(d,lip,.06);
  d=smax(d,-ell(p-vec3(0,-.472,.86),vec3(.145,.007,.07)),.035);
  d=smax(d,-cap(p,vec3(0,-.31,.89),vec3(0,-.385,.89),.015,.022),.05);
  vec3 e=q-vec3(.69,.0,-.08);e.xz=mat2(.94,-.34,.34,.94)*e.xz;
  float ear=ell(e,vec3(.07,.235,.145));ear=smax(ear,-ell(e-vec3(.06,.03,.02),vec3(.06,.15,.08)),.05);
  d=smin(d,ear,.07);
  float nk=cap(p,vec3(0,-.45,-.14),vec3(0,-1.35,-.24),.39,.46);
  nk=smin(nk,cap(q,vec3(.40,-.34,-.2),vec3(.08,-1.22,.14),.09,.07),.16);
  d=smin(d,nk,.16);
  d=smin(d,cap(q,vec3(.10,-1.58,-.26),vec3(1.12,-1.82,-.28),.40,.33),.40);
  d=smin(d,ell(p-vec3(0,-2.15,-.2),vec3(1.0,.75,.48)),.3);
  return d;
}`;
