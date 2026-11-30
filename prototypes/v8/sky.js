/* One sky, drawn from a single number: 0 deep night, 1 morning. */
window.sky=(cv,getP)=>{const gl=cv.getContext("webgl2",{antialias:false});if(!gl)return;const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
gl.attachShader(p,mk(gl.VERTEX_SHADER,"#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}"));
gl.attachShader(p,mk(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec2 R;uniform float T,P;out vec4 O;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*n(p);p=p*2.03+7.1;w*=.5;}return a;}
void main(){vec2 u=gl_FragCoord.xy/R;float a=R.x/R.y;vec2 q=vec2((u.x-.5)*a,u.y);
float dawn=smoothstep(0.,.62,P),day=smoothstep(.5,1.,P);
float hy=-.06-.10*q.x*q.x*.6;float e=max(0.,u.y-hy);
vec3 top=mix(vec3(.027,.031,.063),vec3(.13,.19,.40),dawn);top=mix(top,vec3(.80,.87,.94),day);
vec3 mid=mix(vec3(.052,.052,.112),vec3(.55,.42,.56),dawn);mid=mix(mid,vec3(.90,.93,.96),day);
vec3 low=mix(vec3(.36,.145,.085),vec3(1.,.50,.27),dawn);low=mix(low,vec3(.988,.90,.83),day);
float reach=mix(.20,.50,dawn);
vec3 c=mix(mid,top,smoothstep(0.,.95,e));c=mix(c,low,exp(-e*e/(reach*reach))*mix(.95,1.,dawn)*(1.-.35*smoothstep(.3,1.2,abs(q.x))));
float cl=fb(vec2(q.x*1.1+T*.008,u.y*5.+T*.004)+fb(q*1.6)*.8);
float band=smoothstep(.46,.78,cl)*smoothstep(1.05,.1,u.y);
c=mix(c,mix(vec3(.13,.07,.095),mix(vec3(1.,.70,.50),vec3(1.),day),dawn),band*mix(.34,.36,dawn));
vec2 sp=vec2(0.,mix(-.22,.40,smoothstep(.1,1.,P)));float sd=length(q-sp);
c+=vec3(1.,.55,.28)*exp(-sd*sd*mix(16.,7.,dawn))*mix(.16,.42,dawn)*(1.-day*.75);
c=mix(c,vec3(1.,.95,.87),smoothstep(.115,.108,sd)*smoothstep(.22,.45,P)*(1.-day*.6));
vec2 g=gl_FragCoord.xy/(R.y/260.);vec2 id=floor(g);float r=h(id);vec2 o=fract(g)-.5-(vec2(h(id+3.),h(id+9.))-.5)*.6;
c+=vec3(.86,.9,1.)*step(.985,r)*smoothstep(.17,.0,length(o))*(.45+.55*sin(T*(.5+r*1.2)+r*900.))*smoothstep(.25,.8,u.y)*(1.-dawn)*.8;
c=mix(c,vec3(.945,.957,.969),smoothstep(.86,1.,P));
c+=(h(gl_FragCoord.xy+fract(T))-.5)*.018;O=vec4(c,1);}`));
gl.linkProgram(p);gl.useProgram(p);gl.bindVertexArray(gl.createVertexArray());const U=["R","T","P"].map(k=>gl.getUniformLocation(p,k));let vis=false,raf=0;
const d=ms=>{raf=0;const k=Math.min(1.25,devicePixelRatio||1),w=cv.clientWidth*k|0,H=cv.clientHeight*k|0;if(cv.width!==w||cv.height!==H){cv.width=w;cv.height=H}gl.viewport(0,0,w,H);gl.uniform2f(U[0],w,H);gl.uniform1f(U[1],RMO?20:ms/1000%600);gl.uniform1f(U[2],getP());gl.drawArrays(gl.TRIANGLES,0,3);if(vis&&!document.hidden&&!RMO)raf=requestAnimationFrame(d)};
const go=()=>{if(!raf&&vis)raf=requestAnimationFrame(d)};new IntersectionObserver(([e])=>{vis=e.isIntersecting;go()}).observe(cv);document.addEventListener("visibilitychange",go);addEventListener("resize",go);if(RMO)addEventListener("scroll",go,{passive:true})};
