import{n,a,i,s,o,t}from"/events/evelone-shashlik/chunk-p7bya4yk.js";var jh="187";var Qh=0,Xa=1,eu=2;var Oi=1,tu=2,As=3,pi=0,$t=1,pn=2,Bi=0,mr=1,zi=2,qa=3,Ya=4,nu=5;var ws=100,iu=101,su=102,ru=103,ou=104,au=200,lu=201,cu=202,hu=203,uu=204,du=205,fu=206,pu=207,mu=208,gu=209,_u=210,xu=211,yu=212,vu=213,Su=214,Mu=0,bu=1,Tu=2,$a=3,Au=4,wu=5,Eu=6,Ru=7,Cu=0,Iu=1,Pu=2,Ln=0,Za=1,Ka=2,Ja=3,gr=4,ja=5,Qa=6,el=7;var _r=301,Es=302,xo=303,yo=304,$n=1000,Rs=1001,vo=1002,bn=1003,So=1004;var ki=1005;var Zt=1006,Cs=1007;var Tn=1008;var An=1009,Lu=1010,Du=1011,xr=1012,tl=1013,mi=1014,Zn=1015,Dn=1016,nl=1017,il=1018,Gi=1020,Nu=35902,Fu=35899,Uu=1021,Ou=1022,Kn=1023,Is=1026,gi=1027,Bu=1028,sl=1029,Hi=1030,rl=1031;var ol=1033,Mo=33776,bo=33777,To=33778,Ao=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,wo=37490,gl=37491,_l=37808,xl=37809,yl=37810,vl=37811,Sl=37812,Ml=37813,bl=37814,Tl=37815,Al=37816,wl=37817,El=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Nl=36283,Fl=36284,Eo=36285,Ul=36286;var Ol=2300,Ro=2301;var Bl=0,yr=1,Ps=2;var zl=0,zu=1,Wi="",wn="srgb",ln="srgb-linear",kl="linear",Tt="srgb";var ku=512,Gu=513,Hu=514,Gl=515,Wu=516,Vu=517,Hl=518,Wl=519;var Vl="300 es",Xl=2000;function Sp(e){for(let r=e.length-1;r>=0;--r)if(e[r]>=65535)return!0;return!1}function Mp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ss(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Xu(){let e=Ss("canvas");return e.style.display="block",e}var nh={},Ms=null;function ur(...e){let r="THREE."+e.shift();if(Ms)Ms("log",r,...e);else console.log(r,...e)}function qu(e){let r=e[0];if(typeof r==="string"&&r.startsWith("TSL:")){let l=e[1];if(l&&l.isStackTrace)e[0]+=" "+l.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=qu(e);let r="THREE."+e.shift();if(Ms)Ms("warn",r,...e);else{let l=e[0];if(l&&l.isStackTrace)console.warn(l.getError(r));else console.warn(r,...e)}}function Je(...e){e=qu(e);let r="THREE."+e.shift();if(Ms)Ms("error",r,...e);else{let l=e[0];if(l&&l.isStackTrace)console.error(l.getError(r));else console.error(r,...e)}}function Di(...e){let r=e.join(" ");if(r in nh)return;nh[r]=!0,He(...e)}function Yu(e,r,l){return new Promise(function(c,h){function u(){switch(e.clientWaitSync(r,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:h();break;case e.TIMEOUT_EXPIRED:setTimeout(u,l);break;default:c()}}setTimeout(u,l)})}var $u={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Jn{addEventListener(e,r){if(this._listeners===void 0)this._listeners={};let l=this._listeners;if(l[e]===void 0)l[e]=[];if(l[e].indexOf(r)===-1)l[e].push(r)}hasEventListener(e,r){let l=this._listeners;if(l===void 0)return!1;return l[e]!==void 0&&l[e].indexOf(r)!==-1}removeEventListener(e,r){let l=this._listeners;if(l===void 0)return;let c=l[e];if(c!==void 0){let h=c.indexOf(r);if(h!==-1)c.splice(h,1)}}dispatchEvent(e){let r=this._listeners;if(r===void 0)return;let l=r[e.type];if(l!==void 0){e.target=this;let c=l.slice(0);for(let h=0,u=c.length;h<u;h++)c[h].call(this,e);e.target=null}}}var qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,ar=Math.PI/180,Ni=180/Math.PI;function En(){let e=Math.random()*4294967295|0,r=Math.random()*4294967295|0,l=Math.random()*4294967295|0,c=Math.random()*4294967295|0;return(qt[e&255]+qt[e>>8&255]+qt[e>>16&255]+qt[e>>24&255]+"-"+qt[r&255]+qt[r>>8&255]+"-"+qt[r>>16&15|64]+qt[r>>24&255]+"-"+qt[l&63|128]+qt[l>>8&255]+"-"+qt[l>>16&255]+qt[l>>24&255]+qt[c&255]+qt[c>>8&255]+qt[c>>16&255]+qt[c>>24&255]).toLowerCase()}function ut(e,r,l){return Math.max(r,Math.min(l,e))}function ql(e,r){return(e%r+r)%r}function bp(e,r,l,c,h){return c+(e-r)*(h-c)/(l-r)}function Tp(e,r,l){if(e!==r)return(l-e)/(r-e);else return 0}function lr(e,r,l){return(1-l)*e+l*r}function Ap(e,r,l,c){return lr(e,r,1-Math.exp(-l*c))}function wp(e,r=1){return r-Math.abs(ql(e,r*2)-r)}function Ep(e,r,l){if(e<=r)return 0;if(e>=l)return 1;return e=(e-r)/(l-r),e*e*(3-2*e)}function Rp(e,r,l){if(e<=r)return 0;if(e>=l)return 1;return e=(e-r)/(l-r),e*e*e*(e*(e*6-15)+10)}function Cp(e,r){return e+Math.floor(Math.random()*(r-e+1))}function Ip(e,r){return e+Math.random()*(r-e)}function Pp(e){return e*(0.5-Math.random())}function Lp(e){if(e!==void 0)ih=e;let r=ih+=1831565813;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}function Dp(e){return e*ar}function Np(e){return e*Ni}function Fp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Up(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Yl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Op(e,r,l,c,h){let{cos:u,sin:d}=Math,f=u(l/2),p=d(l/2),m=u((r+c)/2),g=d((r+c)/2),x=u((r-c)/2),_=d((r-c)/2),y=u((c-r)/2),S=d((c-r)/2);switch(h){case"XYX":e.set(f*g,p*x,p*_,f*m);break;case"YZY":e.set(p*_,f*g,p*x,f*m);break;case"ZXZ":e.set(p*x,p*_,f*g,f*m);break;case"XZX":e.set(f*g,p*S,p*y,f*m);break;case"YXY":e.set(p*y,f*g,p*S,f*m);break;case"ZYZ":e.set(p*S,p*y,f*g,f*m);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+h)}}function Co(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $l(e,r){if(r.constructor===Float32Array)return e;let l=Co(r);if(l===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/l,-1)}function Zl(e,r){if(r.constructor===Float32Array)return e;let l=Co(r);if(l===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*l)}var Io={DEG2RAD:ar,RAD2DEG:Ni,generateUUID:En,clamp:ut,euclideanModulo:ql,mapLinear:bp,inverseLerp:Tp,lerp:lr,damp:Ap,pingpong:wp,smoothstep:Ep,smootherstep:Rp,randInt:Cp,randFloat:Ip,randFloatSpread:Pp,seededRandom:Lp,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Fp,ceilPowerOfTwo:Up,floorPowerOfTwo:Yl,setQuaternionFromProperEuler:Op,normalize:Zl,denormalize:$l};class me{static{this.prototype.isVector2=!0}constructor(e=0,r=0){this.x=e,this.y=r}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,r){return this.x=e,this.y=r,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,r){switch(e){case 0:this.x=r;break;case 1:this.y=r;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,r){return this.x=e.x+r.x,this.y=e.y+r.y,this}addScaledVector(e,r){return this.x+=e.x*r,this.y+=e.y*r,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,r){return this.x=e.x-r.x,this.y=e.y-r.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let r=this.x,l=this.y,c=e.elements;return this.x=c[0]*r+c[3]*l+c[6],this.y=c[1]*r+c[4]*l+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,r){return this.x=ut(this.x,e.x,r.x),this.y=ut(this.y,e.y,r.y),this}clampScalar(e,r){return this.x=ut(this.x,e,r),this.y=ut(this.y,e,r),this}clampLength(e,r){let l=this.length();return this.divideScalar(l||1).multiplyScalar(ut(l,e,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let r=Math.sqrt(this.lengthSq()*e.lengthSq());if(r===0)return Math.PI/2;let l=this.dot(e)/r;return Math.acos(ut(l,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let r=this.x-e.x,l=this.y-e.y;return r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,r){return this.x+=(e.x-this.x)*r,this.y+=(e.y-this.y)*r,this}lerpVectors(e,r,l){return this.x=e.x+(r.x-e.x)*l,this.y=e.y+(r.y-e.y)*l,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}fromBufferAttribute(e,r){return this.x=e.getX(r),this.y=e.getY(r),this}rotateAround(e,r){let l=Math.cos(r),c=Math.sin(r),h=this.x-e.x,u=this.y-e.y;return this.x=h*l-u*c+e.x,this.y=h*c+u*l+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mn{constructor(e=0,r=0,l=0,c=1){this.isQuaternion=!0,this._x=e,this._y=r,this._z=l,this._w=c}static slerpFlat(e,r,l,c,h,u,d){let f=l[c+0],p=l[c+1],m=l[c+2],g=l[c+3],x=h[u+0],_=h[u+1],y=h[u+2],S=h[u+3];if(g!==S||f!==x||p!==_||m!==y){let A=f*x+p*_+m*y+g*S;if(A<0)x=-x,_=-_,y=-y,S=-S,A=-A;let v=1-d;if(A<0.9995){let M=Math.acos(A),w=Math.sin(M);v=Math.sin(v*M)/w,d=Math.sin(d*M)/w,f=f*v+x*d,p=p*v+_*d,m=m*v+y*d,g=g*v+S*d}else{f=f*v+x*d,p=p*v+_*d,m=m*v+y*d,g=g*v+S*d;let M=1/Math.sqrt(f*f+p*p+m*m+g*g);f*=M,p*=M,m*=M,g*=M}}e[r]=f,e[r+1]=p,e[r+2]=m,e[r+3]=g}static multiplyQuaternionsFlat(e,r,l,c,h,u){let d=l[c],f=l[c+1],p=l[c+2],m=l[c+3],g=h[u],x=h[u+1],_=h[u+2],y=h[u+3];return e[r]=d*y+m*g+f*_-p*x,e[r+1]=f*y+m*x+p*g-d*_,e[r+2]=p*y+m*_+d*x-f*g,e[r+3]=m*y-d*g-f*x-p*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,r,l,c){return this._x=e,this._y=r,this._z=l,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,r=!0){let{_x:l,_y:c,_z:h,_order:u}=e,{cos:d,sin:f}=Math,p=d(l/2),m=d(c/2),g=d(h/2),x=f(l/2),_=f(c/2),y=f(h/2);switch(u){case"XYZ":this._x=x*m*g+p*_*y,this._y=p*_*g-x*m*y,this._z=p*m*y+x*_*g,this._w=p*m*g-x*_*y;break;case"YXZ":this._x=x*m*g+p*_*y,this._y=p*_*g-x*m*y,this._z=p*m*y-x*_*g,this._w=p*m*g+x*_*y;break;case"ZXY":this._x=x*m*g-p*_*y,this._y=p*_*g+x*m*y,this._z=p*m*y+x*_*g,this._w=p*m*g-x*_*y;break;case"ZYX":this._x=x*m*g-p*_*y,this._y=p*_*g+x*m*y,this._z=p*m*y-x*_*g,this._w=p*m*g+x*_*y;break;case"YZX":this._x=x*m*g+p*_*y,this._y=p*_*g+x*m*y,this._z=p*m*y-x*_*g,this._w=p*m*g-x*_*y;break;case"XZY":this._x=x*m*g-p*_*y,this._y=p*_*g-x*m*y,this._z=p*m*y+x*_*g,this._w=p*m*g+x*_*y;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+u)}if(r===!0)this._onChangeCallback();return this}setFromAxisAngle(e,r){let l=r/2,c=Math.sin(l);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(l),this._onChangeCallback(),this}setFromRotationMatrix(e){let r=e.elements,l=r[0],c=r[4],h=r[8],u=r[1],d=r[5],f=r[9],p=r[2],m=r[6],g=r[10],x=l+d+g;if(x>0){let _=0.5/Math.sqrt(x+1);this._w=0.25/_,this._x=(m-f)*_,this._y=(h-p)*_,this._z=(u-c)*_}else if(l>d&&l>g){let _=2*Math.sqrt(1+l-d-g);this._w=(m-f)/_,this._x=0.25*_,this._y=(c+u)/_,this._z=(h+p)/_}else if(d>g){let _=2*Math.sqrt(1+d-l-g);this._w=(h-p)/_,this._x=(c+u)/_,this._y=0.25*_,this._z=(f+m)/_}else{let _=2*Math.sqrt(1+g-l-d);this._w=(u-c)/_,this._x=(h+p)/_,this._y=(f+m)/_,this._z=0.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,r){let l=e.dot(r)+1;if(l<0.00000001)if(l=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=l;else this._x=0,this._y=-e.z,this._z=e.y,this._w=l;else this._x=e.y*r.z-e.z*r.y,this._y=e.z*r.x-e.x*r.z,this._z=e.x*r.y-e.y*r.x,this._w=l;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,r){let l=this.angleTo(e);if(l===0)return this;let c=Math.min(1,r/l);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,r){let{_x:l,_y:c,_z:h,_w:u}=e,{_x:d,_y:f,_z:p,_w:m}=r;return this._x=l*m+u*d+c*p-h*f,this._y=c*m+u*f+h*d-l*p,this._z=h*m+u*p+l*f-c*d,this._w=u*m-l*d-c*f-h*p,this._onChangeCallback(),this}slerp(e,r){let{_x:l,_y:c,_z:h,_w:u}=e,d=this.dot(e);if(d<0)l=-l,c=-c,h=-h,u=-u,d=-d;let f=1-r;if(d<0.9995){let p=Math.acos(d),m=Math.sin(p);f=Math.sin(f*p)/m,r=Math.sin(r*p)/m,this._x=this._x*f+l*r,this._y=this._y*f+c*r,this._z=this._z*f+h*r,this._w=this._w*f+u*r,this._onChangeCallback()}else this._x=this._x*f+l*r,this._y=this._y*f+c*r,this._z=this._z*f+h*r,this._w=this._w*f+u*r,this.normalize();return this}slerpQuaternions(e,r,l){return this.copy(e).slerp(r,l)}random(){let e=2*Math.PI*Math.random(),r=2*Math.PI*Math.random(),l=Math.random(),c=Math.sqrt(1-l),h=Math.sqrt(l);return this.set(c*Math.sin(e),c*Math.cos(e),h*Math.sin(r),h*Math.cos(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,r=0){return this._x=e[r],this._y=e[r+1],this._z=e[r+2],this._w=e[r+3],this._onChangeCallback(),this}toArray(e=[],r=0){return e[r]=this._x,e[r+1]=this._y,e[r+2]=this._z,e[r+3]=this._w,e}fromBufferAttribute(e,r){return this._x=e.getX(r),this._y=e.getY(r),this._z=e.getZ(r),this._w=e.getW(r),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,r=0,l=0){this.x=e,this.y=r,this.z=l}set(e,r,l){if(l===void 0)l=this.z;return this.x=e,this.y=r,this.z=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,r){switch(e){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,r){return this.x=e.x+r.x,this.y=e.y+r.y,this.z=e.z+r.z,this}addScaledVector(e,r){return this.x+=e.x*r,this.y+=e.y*r,this.z+=e.z*r,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,r){return this.x=e.x-r.x,this.y=e.y-r.y,this.z=e.z-r.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,r){return this.x=e.x*r.x,this.y=e.y*r.y,this.z=e.z*r.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,r){return this.applyQuaternion(sh.setFromAxisAngle(e,r))}applyMatrix3(e){let r=this.x,l=this.y,c=this.z,h=e.elements;return this.x=h[0]*r+h[3]*l+h[6]*c,this.y=h[1]*r+h[4]*l+h[7]*c,this.z=h[2]*r+h[5]*l+h[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let r=this.x,l=this.y,c=this.z,h=e.elements,u=1/(h[3]*r+h[7]*l+h[11]*c+h[15]);return this.x=(h[0]*r+h[4]*l+h[8]*c+h[12])*u,this.y=(h[1]*r+h[5]*l+h[9]*c+h[13])*u,this.z=(h[2]*r+h[6]*l+h[10]*c+h[14])*u,this}applyQuaternion(e){let r=this.x,l=this.y,c=this.z,{x:h,y:u,z:d,w:f}=e,p=2*(u*c-d*l),m=2*(d*r-h*c),g=2*(h*l-u*r);return this.x=r+f*p+u*g-d*m,this.y=l+f*m+d*p-h*g,this.z=c+f*g+h*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let r=this.x,l=this.y,c=this.z,h=e.elements;return this.x=h[0]*r+h[4]*l+h[8]*c,this.y=h[1]*r+h[5]*l+h[9]*c,this.z=h[2]*r+h[6]*l+h[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,r){return this.x=ut(this.x,e.x,r.x),this.y=ut(this.y,e.y,r.y),this.z=ut(this.z,e.z,r.z),this}clampScalar(e,r){return this.x=ut(this.x,e,r),this.y=ut(this.y,e,r),this.z=ut(this.z,e,r),this}clampLength(e,r){let l=this.length();return this.divideScalar(l||1).multiplyScalar(ut(l,e,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,r){return this.x+=(e.x-this.x)*r,this.y+=(e.y-this.y)*r,this.z+=(e.z-this.z)*r,this}lerpVectors(e,r,l){return this.x=e.x+(r.x-e.x)*l,this.y=e.y+(r.y-e.y)*l,this.z=e.z+(r.z-e.z)*l,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,r){let{x:l,y:c,z:h}=e,{x:u,y:d,z:f}=r;return this.x=c*f-h*d,this.y=h*u-l*f,this.z=l*d-c*u,this}projectOnVector(e){let r=e.lengthSq();if(r===0)return this.set(0,0,0);let l=e.dot(this)/r;return this.copy(e).multiplyScalar(l)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let r=Math.sqrt(this.lengthSq()*e.lengthSq());if(r===0)return Math.PI/2;let l=this.dot(e)/r;return Math.acos(ut(l,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let r=this.x-e.x,l=this.y-e.y,c=this.z-e.z;return r*r+l*l+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,r,l){let c=Math.sin(r)*e;return this.x=c*Math.sin(l),this.y=Math.cos(r)*e,this.z=c*Math.cos(l),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,r,l){return this.x=e*Math.sin(r),this.y=l,this.z=e*Math.cos(r),this}setFromMatrixPosition(e){let r=e.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(e){let r=this.setFromMatrixColumn(e,0).length(),l=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=r,this.y=l,this.z=c,this}setFromMatrixColumn(e,r){return this.fromArray(e.elements,r*4)}setFromMatrix3Column(e,r){return this.fromArray(e.elements,r*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this.z=e[r+2],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e[r+2]=this.z,e}fromBufferAttribute(e,r){return this.x=e.getX(r),this.y=e.getY(r),this.z=e.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,r=Math.random()*2-1,l=Math.sqrt(1-r*r);return this.x=l*Math.cos(e),this.y=r,this.z=l*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var da=new U,sh=new mn;class tt{static{this.prototype.isMatrix3=!0}constructor(e,r,l,c,h,u,d,f,p){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,r,l,c,h,u,d,f,p)}set(e,r,l,c,h,u,d,f,p){let m=this.elements;return m[0]=e,m[1]=c,m[2]=d,m[3]=r,m[4]=h,m[5]=f,m[6]=l,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let r=this.elements,l=e.elements;return r[0]=l[0],r[1]=l[1],r[2]=l[2],r[3]=l[3],r[4]=l[4],r[5]=l[5],r[6]=l[6],r[7]=l[7],r[8]=l[8],this}extractBasis(e,r,l){return e.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),l.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let r=e.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,r){let l=e.elements,c=r.elements,h=this.elements,u=l[0],d=l[3],f=l[6],p=l[1],m=l[4],g=l[7],x=l[2],_=l[5],y=l[8],S=c[0],A=c[3],v=c[6],M=c[1],w=c[4],C=c[7],R=c[2],P=c[5],D=c[8];return h[0]=u*S+d*M+f*R,h[3]=u*A+d*w+f*P,h[6]=u*v+d*C+f*D,h[1]=p*S+m*M+g*R,h[4]=p*A+m*w+g*P,h[7]=p*v+m*C+g*D,h[2]=x*S+_*M+y*R,h[5]=x*A+_*w+y*P,h[8]=x*v+_*C+y*D,this}multiplyScalar(e){let r=this.elements;return r[0]*=e,r[3]*=e,r[6]*=e,r[1]*=e,r[4]*=e,r[7]*=e,r[2]*=e,r[5]*=e,r[8]*=e,this}determinant(){let e=this.elements,r=e[0],l=e[1],c=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8];return r*u*m-r*d*p-l*h*m+l*d*f+c*h*p-c*u*f}invert(){let e=this.elements,r=e[0],l=e[1],c=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],g=m*u-d*p,x=d*f-m*h,_=p*h-u*f,y=r*g+l*x+c*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=g*S,e[1]=(c*p-m*l)*S,e[2]=(d*l-c*u)*S,e[3]=x*S,e[4]=(m*r-c*f)*S,e[5]=(c*h-d*r)*S,e[6]=_*S,e[7]=(l*f-p*r)*S,e[8]=(u*r-l*h)*S,this}transpose(){let e,r=this.elements;return e=r[1],r[1]=r[3],r[3]=e,e=r[2],r[2]=r[6],r[6]=e,e=r[5],r[5]=r[7],r[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let r=this.elements;return e[0]=r[0],e[1]=r[3],e[2]=r[6],e[3]=r[1],e[4]=r[4],e[5]=r[7],e[6]=r[2],e[7]=r[5],e[8]=r[8],this}setUvTransform(e,r,l,c,h,u,d){let f=Math.cos(h),p=Math.sin(h);return this.set(l*f,l*p,-l*(f*u+p*d)+u+e,-c*p,c*f,-c*(-p*u+f*d)+d+r,0,0,1),this}scale(e,r){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(e,r)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-e)),this}translate(e,r){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(e,r)),this}makeTranslation(e,r){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,r,0,0,1);return this}makeRotation(e){let r=Math.cos(e),l=Math.sin(e);return this.set(r,-l,0,l,r,0,0,0,1),this}makeScale(e,r){return this.set(e,0,0,0,r,0,0,0,1),this}equals(e){let r=this.elements,l=e.elements;for(let c=0;c<9;c++)if(r[c]!==l[c])return!1;return!0}fromArray(e,r=0){for(let l=0;l<9;l++)this.elements[l]=e[l+r];return this}toArray(e=[],r=0){let l=this.elements;return e[r]=l[0],e[r+1]=l[1],e[r+2]=l[2],e[r+3]=l[3],e[r+4]=l[4],e[r+5]=l[5],e[r+6]=l[6],e[r+7]=l[7],e[r+8]=l[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var fa=new tt,rh=new tt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oh=new tt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Bp(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(h,u,d){if(this.enabled===!1||u===d||!u||!d)return h;if(this.spaces[u].transfer==="srgb")h.r=Yn(h.r),h.g=Yn(h.g),h.b=Yn(h.b);if(this.spaces[u].primaries!==this.spaces[d].primaries)h.applyMatrix3(this.spaces[u].toXYZ),h.applyMatrix3(this.spaces[d].fromXYZ);if(this.spaces[d].transfer==="srgb")h.r=vs(h.r),h.g=vs(h.g),h.b=vs(h.b);return h},workingToColorSpace:function(h,u){return this.convert(h,this.workingColorSpace,u)},colorSpaceToWorking:function(h,u){return this.convert(h,u,this.workingColorSpace)},getPrimaries:function(h){return this.spaces[h].primaries},getTransfer:function(h){if(h==="")return"linear";return this.spaces[h].transfer},getToneMappingMode:function(h){return this.spaces[h].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(h,u=this.workingColorSpace){return h.fromArray(this.spaces[u].luminanceCoefficients)},define:function(h){Object.assign(this.spaces,h)},_getMatrix:function(h,u,d){return h.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(h){return this.spaces[h].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(h=this.workingColorSpace){return this.spaces[h].workingColorSpaceConfig.unpackColorSpace}},r=[0.64,0.33,0.3,0.6,0.15,0.06],l=[0.2126,0.7152,0.0722],c=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:r,whitePoint:c,transfer:"linear",toXYZ:rh,fromXYZ:oh,luminanceCoefficients:l,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:r,whitePoint:c,transfer:"srgb",toXYZ:rh,fromXYZ:oh,luminanceCoefficients:l,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ht=Bp();function Yn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function vs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var ns;class Kl{static getDataURL(e,r="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let l;if(e instanceof HTMLCanvasElement)l=e;else{if(ns===void 0)ns=Ss("canvas");ns.width=e.width,ns.height=e.height;let c=ns.getContext("2d");if(e instanceof ImageData)c.putImageData(e,0,0);else c.drawImage(e,0,0,e.width,e.height);l=ns}return l.toDataURL(r)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let r=Ss("canvas");r.width=e.width,r.height=e.height;let l=r.getContext("2d");l.drawImage(e,0,0,e.width,e.height);let c=l.getImageData(0,0,e.width,e.height),h=c.data;for(let u=0;u<h.length;u++)h[u]=Yn(h[u]/255)*255;return l.putImageData(c,0,0),r}else if(e.data){let r=e.data.slice(0);for(let l=0;l<r.length;l++)if(r instanceof Uint8Array||r instanceof Uint8ClampedArray)r[l]=Math.floor(Yn(r[l]/255)*255);else r[l]=Yn(r[l]);return{data:r,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var zp=0;class vr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let r=this.data;if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)e.set(r.videoWidth,r.videoHeight,0);else if(typeof VideoFrame<"u"&&r instanceof VideoFrame)e.set(r.displayWidth,r.displayHeight,0);else if(r!==null)e.set(r.width||0,r.height||0,r.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let r=e===void 0||typeof e==="string";if(!r&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let l={uuid:this.uuid,url:""},c=this.data;if(c!==null){let h;if(Array.isArray(c)){h=[];for(let u=0,d=c.length;u<d;u++)if(c[u].isDataTexture)h.push(pa(c[u].image));else h.push(pa(c[u]))}else h=pa(c);l.url=h}if(!r)e.images[this.uuid]=l;return l}}function pa(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Kl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return He("Texture: Unable to serialize Texture."),{}}var kp=0,ma=new U;class Ft extends Jn{constructor(e=Ft.DEFAULT_IMAGE,r=Ft.DEFAULT_MAPPING,l=1001,c=1001,h=1006,u=1008,d=1023,f=1009,p=Ft.DEFAULT_ANISOTROPY,m=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=En(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=l,this.wrapT=c,this.magFilter=h,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,r){this.updateRanges.push({start:e,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let r in e){let l=e[r];if(l===void 0){He(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let c=this[r];if(c===void 0){He(`Texture.setValues(): property '${r}' does not exist.`);continue}if(c&&l&&(c.isVector2&&l.isVector2))c.copy(l);else if(c&&l&&(c.isVector3&&l.isVector3))c.copy(l);else if(c&&l&&(c.isMatrix3&&l.isMatrix3))c.copy(l);else this[r]=l}}toJSON(e){let r=e===void 0||typeof e==="string";if(!r&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let l={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)l.userData=this.userData;if(!r)e.textures[this.uuid]=l;return l}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=300;Ft.DEFAULT_ANISOTROPY=1;class Mt{static{this.prototype.isVector4=!0}constructor(e=0,r=0,l=0,c=1){this.x=e,this.y=r,this.z=l,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,r,l,c){return this.x=e,this.y=r,this.z=l,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,r){switch(e){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,r){return this.x=e.x+r.x,this.y=e.y+r.y,this.z=e.z+r.z,this.w=e.w+r.w,this}addScaledVector(e,r){return this.x+=e.x*r,this.y+=e.y*r,this.z+=e.z*r,this.w+=e.w*r,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,r){return this.x=e.x-r.x,this.y=e.y-r.y,this.z=e.z-r.z,this.w=e.w-r.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let r=this.x,l=this.y,c=this.z,h=this.w,u=e.elements;return this.x=u[0]*r+u[4]*l+u[8]*c+u[12]*h,this.y=u[1]*r+u[5]*l+u[9]*c+u[13]*h,this.z=u[2]*r+u[6]*l+u[10]*c+u[14]*h,this.w=u[3]*r+u[7]*l+u[11]*c+u[15]*h,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let r=Math.sqrt(1-e.w*e.w);if(r<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/r,this.y=e.y/r,this.z=e.z/r;return this}setAxisAngleFromRotationMatrix(e){let r,l,c,h,u=0.01,d=0.1,f=e.elements,p=f[0],m=f[4],g=f[8],x=f[1],_=f[5],y=f[9],S=f[2],A=f[6],v=f[10];if(Math.abs(m-x)<0.01&&Math.abs(g-S)<0.01&&Math.abs(y-A)<0.01){if(Math.abs(m+x)<0.1&&Math.abs(g+S)<0.1&&Math.abs(y+A)<0.1&&Math.abs(p+_+v-3)<0.1)return this.set(1,0,0,0),this;r=Math.PI;let w=(p+1)/2,C=(_+1)/2,R=(v+1)/2,P=(m+x)/4,D=(g+S)/4,b=(y+A)/4;if(w>C&&w>R)if(w<0.01)l=0,c=0.707106781,h=0.707106781;else l=Math.sqrt(w),c=P/l,h=D/l;else if(C>R)if(C<0.01)l=0.707106781,c=0,h=0.707106781;else c=Math.sqrt(C),l=P/c,h=b/c;else if(R<0.01)l=0.707106781,c=0.707106781,h=0;else h=Math.sqrt(R),l=D/h,c=b/h;return this.set(l,c,h,r),this}let M=Math.sqrt((A-y)*(A-y)+(g-S)*(g-S)+(x-m)*(x-m));if(Math.abs(M)<0.001)M=1;return this.x=(A-y)/M,this.y=(g-S)/M,this.z=(x-m)/M,this.w=Math.acos((p+_+v-1)/2),this}setFromMatrixPosition(e){let r=e.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,r){return this.x=ut(this.x,e.x,r.x),this.y=ut(this.y,e.y,r.y),this.z=ut(this.z,e.z,r.z),this.w=ut(this.w,e.w,r.w),this}clampScalar(e,r){return this.x=ut(this.x,e,r),this.y=ut(this.y,e,r),this.z=ut(this.z,e,r),this.w=ut(this.w,e,r),this}clampLength(e,r){let l=this.length();return this.divideScalar(l||1).multiplyScalar(ut(l,e,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,r){return this.x+=(e.x-this.x)*r,this.y+=(e.y-this.y)*r,this.z+=(e.z-this.z)*r,this.w+=(e.w-this.w)*r,this}lerpVectors(e,r,l){return this.x=e.x+(r.x-e.x)*l,this.y=e.y+(r.y-e.y)*l,this.z=e.z+(r.z-e.z)*l,this.w=e.w+(r.w-e.w)*l,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this.z=e[r+2],this.w=e[r+3],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e[r+2]=this.z,e[r+3]=this.w,e}fromBufferAttribute(e,r){return this.x=e.getX(r),this.y=e.getY(r),this.z=e.getZ(r),this.w=e.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jl extends Jn{constructor(e=1,r=1,l={}){super();l=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},l),this.isRenderTarget=!0,this.width=e,this.height=r,this.depth=l.depth,this.scissor=new Mt(0,0,e,r),this.scissorTest=!1,this.viewport=new Mt(0,0,e,r),this.textures=[];let c=l.count;for(let h=0;h<c;h++)this.textures[h]=new Ft({width:e,height:r,depth:l.depth}),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(l),this.depthBuffer=l.depthBuffer,this.stencilBuffer=l.stencilBuffer,this.resolveColorBuffer=l.resolveColorBuffer,this.resolveDepthBuffer=l.resolveDepthBuffer,this.resolveStencilBuffer=l.resolveStencilBuffer,this.storeMultisampledColorBuffer=l.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=l.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=l.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=l.depthTexture,this.samples=l.samples,this.multiview=l.multiview,this.useArrayDepthTexture=l.useArrayDepthTexture}_setTextureOptions(e={}){let r={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)r.mapping=e.mapping;if(e.wrapS!==void 0)r.wrapS=e.wrapS;if(e.wrapT!==void 0)r.wrapT=e.wrapT;if(e.wrapR!==void 0)r.wrapR=e.wrapR;if(e.magFilter!==void 0)r.magFilter=e.magFilter;if(e.minFilter!==void 0)r.minFilter=e.minFilter;if(e.format!==void 0)r.format=e.format;if(e.type!==void 0)r.type=e.type;if(e.anisotropy!==void 0)r.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)r.colorSpace=e.colorSpace;if(e.flipY!==void 0)r.flipY=e.flipY;if(e.generateMipmaps!==void 0)r.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)r.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)r.internalFormat=e.internalFormat;for(let l=0;l<this.textures.length;l++)this.textures[l].setValues(r)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,r,l=1){if(this.width!==e||this.height!==r||this.depth!==l){this.width=e,this.height=r,this.depth=l;for(let c=0,h=this.textures.length;c<h;c++)if(this.textures[c].image.width=e,this.textures[c].image.height=r,this.textures[c].image.depth=l,this.textures[c].isData3DTexture!==!0)this.textures[c].isArrayTexture=this.textures[c].image.depth>1;this.dispose()}this.viewport.set(0,0,e,r),this.scissor.set(0,0,e,r)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++){this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;let c=Object.assign({},e.textures[r].image);this.textures[r].source=new vr(c)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let r=e.depthTexture.clone();r.renderTarget=null,this.depthTexture=r}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends Jl{constructor(e=1,r=1,l={}){super(e,r,l);this.isWebGLRenderTarget=!0}}class Po extends Ft{constructor(e=null,r=1,l=1,c=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:r,height:l,depth:c},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jl extends Ft{constructor(e=null,r=1,l=1,c=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:r,height:l,depth:c},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class et{static{this.prototype.isMatrix4=!0}constructor(e,r,l,c,h,u,d,f,p,m,g,x,_,y,S,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,r,l,c,h,u,d,f,p,m,g,x,_,y,S,A)}set(e,r,l,c,h,u,d,f,p,m,g,x,_,y,S,A){let v=this.elements;return v[0]=e,v[4]=r,v[8]=l,v[12]=c,v[1]=h,v[5]=u,v[9]=d,v[13]=f,v[2]=p,v[6]=m,v[10]=g,v[14]=x,v[3]=_,v[7]=y,v[11]=S,v[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){let r=this.elements,l=e.elements;return r[0]=l[0],r[1]=l[1],r[2]=l[2],r[3]=l[3],r[4]=l[4],r[5]=l[5],r[6]=l[6],r[7]=l[7],r[8]=l[8],r[9]=l[9],r[10]=l[10],r[11]=l[11],r[12]=l[12],r[13]=l[13],r[14]=l[14],r[15]=l[15],this}copyPosition(e){let r=this.elements,l=e.elements;return r[12]=l[12],r[13]=l[13],r[14]=l[14],this}setFromMatrix3(e){let r=e.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(e,r,l){if(this.determinantAffine()===0)return e.set(1,0,0),r.set(0,1,0),l.set(0,0,1),this;return e.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),l.setFromMatrixColumn(this,2),this}makeBasis(e,r,l){return this.set(e.x,r.x,l.x,0,e.y,r.y,l.y,0,e.z,r.z,l.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let r=this.elements,l=e.elements,c=1/is.setFromMatrixColumn(e,0).length(),h=1/is.setFromMatrixColumn(e,1).length(),u=1/is.setFromMatrixColumn(e,2).length();return r[0]=l[0]*c,r[1]=l[1]*c,r[2]=l[2]*c,r[3]=0,r[4]=l[4]*h,r[5]=l[5]*h,r[6]=l[6]*h,r[7]=0,r[8]=l[8]*u,r[9]=l[9]*u,r[10]=l[10]*u,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(e){let r=this.elements,{x:l,y:c,z:h}=e,u=Math.cos(l),d=Math.sin(l),f=Math.cos(c),p=Math.sin(c),m=Math.cos(h),g=Math.sin(h);if(e.order==="XYZ"){let x=u*m,_=u*g,y=d*m,S=d*g;r[0]=f*m,r[4]=-f*g,r[8]=p,r[1]=_+y*p,r[5]=x-S*p,r[9]=-d*f,r[2]=S-x*p,r[6]=y+_*p,r[10]=u*f}else if(e.order==="YXZ"){let x=f*m,_=f*g,y=p*m,S=p*g;r[0]=x+S*d,r[4]=y*d-_,r[8]=u*p,r[1]=u*g,r[5]=u*m,r[9]=-d,r[2]=_*d-y,r[6]=S+x*d,r[10]=u*f}else if(e.order==="ZXY"){let x=f*m,_=f*g,y=p*m,S=p*g;r[0]=x-S*d,r[4]=-u*g,r[8]=y+_*d,r[1]=_+y*d,r[5]=u*m,r[9]=S-x*d,r[2]=-u*p,r[6]=d,r[10]=u*f}else if(e.order==="ZYX"){let x=u*m,_=u*g,y=d*m,S=d*g;r[0]=f*m,r[4]=y*p-_,r[8]=x*p+S,r[1]=f*g,r[5]=S*p+x,r[9]=_*p-y,r[2]=-p,r[6]=d*f,r[10]=u*f}else if(e.order==="YZX"){let x=u*f,_=u*p,y=d*f,S=d*p;r[0]=f*m,r[4]=S-x*g,r[8]=y*g+_,r[1]=g,r[5]=u*m,r[9]=-d*m,r[2]=-p*m,r[6]=_*g+y,r[10]=x-S*g}else if(e.order==="XZY"){let x=u*f,_=u*p,y=d*f,S=d*p;r[0]=f*m,r[4]=-g,r[8]=p*m,r[1]=x*g+S,r[5]=u*m,r[9]=_*g-y,r[2]=y*g-_,r[6]=d*m,r[10]=S*g+x}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Hp)}lookAt(e,r,l){let c=this.elements;if(rn.subVectors(e,r),rn.lengthSq()===0)rn.z=1;if(rn.normalize(),oi.crossVectors(l,rn),oi.lengthSq()===0){if(Math.abs(l.z)===1)rn.x+=0.0001;else rn.z+=0.0001;rn.normalize(),oi.crossVectors(l,rn)}return oi.normalize(),zr.crossVectors(rn,oi),c[0]=oi.x,c[4]=zr.x,c[8]=rn.x,c[1]=oi.y,c[5]=zr.y,c[9]=rn.y,c[2]=oi.z,c[6]=zr.z,c[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,r){let l=e.elements,c=r.elements,h=this.elements,u=l[0],d=l[4],f=l[8],p=l[12],m=l[1],g=l[5],x=l[9],_=l[13],y=l[2],S=l[6],A=l[10],v=l[14],M=l[3],w=l[7],C=l[11],R=l[15],P=c[0],D=c[4],b=c[8],I=c[12],F=c[1],W=c[5],B=c[9],q=c[13],se=c[2],N=c[6],Q=c[10],ee=c[14],V=c[3],fe=c[7],J=c[11],ne=c[15];return h[0]=u*P+d*F+f*se+p*V,h[4]=u*D+d*W+f*N+p*fe,h[8]=u*b+d*B+f*Q+p*J,h[12]=u*I+d*q+f*ee+p*ne,h[1]=m*P+g*F+x*se+_*V,h[5]=m*D+g*W+x*N+_*fe,h[9]=m*b+g*B+x*Q+_*J,h[13]=m*I+g*q+x*ee+_*ne,h[2]=y*P+S*F+A*se+v*V,h[6]=y*D+S*W+A*N+v*fe,h[10]=y*b+S*B+A*Q+v*J,h[14]=y*I+S*q+A*ee+v*ne,h[3]=M*P+w*F+C*se+R*V,h[7]=M*D+w*W+C*N+R*fe,h[11]=M*b+w*B+C*Q+R*J,h[15]=M*I+w*q+C*ee+R*ne,this}multiplyScalar(e){let r=this.elements;return r[0]*=e,r[4]*=e,r[8]*=e,r[12]*=e,r[1]*=e,r[5]*=e,r[9]*=e,r[13]*=e,r[2]*=e,r[6]*=e,r[10]*=e,r[14]*=e,r[3]*=e,r[7]*=e,r[11]*=e,r[15]*=e,this}determinant(){let e=this.elements,r=e[0],l=e[4],c=e[8],h=e[12],u=e[1],d=e[5],f=e[9],p=e[13],m=e[2],g=e[6],x=e[10],_=e[14],y=e[3],S=e[7],A=e[11],v=e[15],M=f*_-p*x,w=d*_-p*g,C=d*x-f*g,R=u*_-p*m,P=u*x-f*m,D=u*g-d*m;return r*(S*M-A*w+v*C)-l*(y*M-A*R+v*P)+c*(y*w-S*R+v*D)-h*(y*C-S*P+A*D)}determinantAffine(){let e=this.elements,r=e[0],l=e[4],c=e[8],h=e[1],u=e[5],d=e[9],f=e[2],p=e[6],m=e[10];return r*(u*m-d*p)-l*(h*m-d*f)+c*(h*p-u*f)}transpose(){let e=this.elements,r;return r=e[1],e[1]=e[4],e[4]=r,r=e[2],e[2]=e[8],e[8]=r,r=e[6],e[6]=e[9],e[9]=r,r=e[3],e[3]=e[12],e[12]=r,r=e[7],e[7]=e[13],e[13]=r,r=e[11],e[11]=e[14],e[14]=r,this}setPosition(e,r,l){let c=this.elements;if(e.isVector3)c[12]=e.x,c[13]=e.y,c[14]=e.z;else c[12]=e,c[13]=r,c[14]=l;return this}invert(){let e=this.elements,r=e[0],l=e[1],c=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],g=e[9],x=e[10],_=e[11],y=e[12],S=e[13],A=e[14],v=e[15],M=r*d-l*u,w=r*f-c*u,C=r*p-h*u,R=l*f-c*d,P=l*p-h*d,D=c*p-h*f,b=m*S-g*y,I=m*A-x*y,F=m*v-_*y,W=g*A-x*S,B=g*v-_*S,q=x*v-_*A,se=M*q-w*B+C*W+R*F-P*I+D*b;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/se;return e[0]=(d*q-f*B+p*W)*N,e[1]=(c*B-l*q-h*W)*N,e[2]=(S*D-A*P+v*R)*N,e[3]=(x*P-g*D-_*R)*N,e[4]=(f*F-u*q-p*I)*N,e[5]=(r*q-c*F+h*I)*N,e[6]=(A*C-y*D-v*w)*N,e[7]=(m*D-x*C+_*w)*N,e[8]=(u*B-d*F+p*b)*N,e[9]=(l*F-r*B-h*b)*N,e[10]=(y*P-S*C+v*M)*N,e[11]=(g*C-m*P-_*M)*N,e[12]=(d*I-u*W-f*b)*N,e[13]=(r*W-l*I+c*b)*N,e[14]=(S*w-y*R-A*M)*N,e[15]=(m*R-g*w+x*M)*N,this}scale(e){let r=this.elements,{x:l,y:c,z:h}=e;return r[0]*=l,r[4]*=c,r[8]*=h,r[1]*=l,r[5]*=c,r[9]*=h,r[2]*=l,r[6]*=c,r[10]*=h,r[3]*=l,r[7]*=c,r[11]*=h,this}getMaxScaleOnAxis(){let e=this.elements,r=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],l=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(r,l,c))}makeTranslation(e,r,l){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,r,0,0,1,l,0,0,0,1);return this}makeRotationX(e){let r=Math.cos(e),l=Math.sin(e);return this.set(1,0,0,0,0,r,-l,0,0,l,r,0,0,0,0,1),this}makeRotationY(e){let r=Math.cos(e),l=Math.sin(e);return this.set(r,0,l,0,0,1,0,0,-l,0,r,0,0,0,0,1),this}makeRotationZ(e){let r=Math.cos(e),l=Math.sin(e);return this.set(r,-l,0,0,l,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,r){let l=Math.cos(r),c=Math.sin(r),h=1-l,{x:u,y:d,z:f}=e,p=h*u,m=h*d;return this.set(p*u+l,p*d-c*f,p*f+c*d,0,p*d+c*f,m*d+l,m*f-c*u,0,p*f-c*d,m*f+c*u,h*f*f+l,0,0,0,0,1),this}makeScale(e,r,l){return this.set(e,0,0,0,0,r,0,0,0,0,l,0,0,0,0,1),this}makeShear(e,r,l,c,h,u){return this.set(1,l,h,0,e,1,u,0,r,c,1,0,0,0,0,1),this}compose(e,r,l){let c=this.elements,{_x:h,_y:u,_z:d,_w:f}=r,p=h+h,m=u+u,g=d+d,x=h*p,_=h*m,y=h*g,S=u*m,A=u*g,v=d*g,M=f*p,w=f*m,C=f*g,{x:R,y:P,z:D}=l;return c[0]=(1-(S+v))*R,c[1]=(_+C)*R,c[2]=(y-w)*R,c[3]=0,c[4]=(_-C)*P,c[5]=(1-(x+v))*P,c[6]=(A+M)*P,c[7]=0,c[8]=(y+w)*D,c[9]=(A-M)*D,c[10]=(1-(x+S))*D,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,r,l){let c=this.elements;e.x=c[12],e.y=c[13],e.z=c[14];let h=this.determinantAffine();if(h===0)return l.set(1,1,1),r.identity(),this;let u=is.set(c[0],c[1],c[2]).length(),d=is.set(c[4],c[5],c[6]).length(),f=is.set(c[8],c[9],c[10]).length();if(h<0)u=-u;vn.copy(this);let p=1/u,m=1/d,g=1/f;return vn.elements[0]*=p,vn.elements[1]*=p,vn.elements[2]*=p,vn.elements[4]*=m,vn.elements[5]*=m,vn.elements[6]*=m,vn.elements[8]*=g,vn.elements[9]*=g,vn.elements[10]*=g,r.setFromRotationMatrix(vn),l.x=u,l.y=d,l.z=f,this}makePerspective(e,r,l,c,h,u,d=2000,f=!1){let p=this.elements,m=2*h/(r-e),g=2*h/(l-c),x=(r+e)/(r-e),_=(l+c)/(l-c),y,S;if(f)y=h/(u-h),S=u*h/(u-h);else if(d===2000)y=-(u+h)/(u-h),S=-2*u*h/(u-h);else if(d===2001)y=-u/(u-h),S=-u*h/(u-h);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=S,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,r,l,c,h,u,d=2000,f=!1){let p=this.elements,m=2/(r-e),g=2/(l-c),x=-(r+e)/(r-e),_=-(l+c)/(l-c),y,S;if(f)y=1/(u-h),S=u/(u-h);else if(d===2000)y=-2/(u-h),S=-(u+h)/(u-h);else if(d===2001)y=-1/(u-h),S=-h/(u-h);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=g,p[9]=0,p[13]=_,p[2]=0,p[6]=0,p[10]=y,p[14]=S,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){let r=this.elements,l=e.elements;for(let c=0;c<16;c++)if(r[c]!==l[c])return!1;return!0}fromArray(e,r=0){for(let l=0;l<16;l++)this.elements[l]=e[l+r];return this}toArray(e=[],r=0){let l=this.elements;return e[r]=l[0],e[r+1]=l[1],e[r+2]=l[2],e[r+3]=l[3],e[r+4]=l[4],e[r+5]=l[5],e[r+6]=l[6],e[r+7]=l[7],e[r+8]=l[8],e[r+9]=l[9],e[r+10]=l[10],e[r+11]=l[11],e[r+12]=l[12],e[r+13]=l[13],e[r+14]=l[14],e[r+15]=l[15],e}}var is=new U,vn=new et,Gp=new U(0,0,0),Hp=new U(1,1,1),oi=new U,zr=new U,rn=new U,ah=new et,lh=new mn;class Pn{constructor(e=0,r=0,l=0,c=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=r,this._z=l,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,r,l,c=this._order){return this._x=e,this._y=r,this._z=l,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,r=this._order,l=!0){let c=e.elements,h=c[0],u=c[4],d=c[8],f=c[1],p=c[5],m=c[9],g=c[2],x=c[6],_=c[10];switch(r){case"XYZ":if(this._y=Math.asin(ut(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(-m,_),this._z=Math.atan2(-u,h);else this._x=Math.atan2(x,p),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ut(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(d,_),this._z=Math.atan2(f,p);else this._y=Math.atan2(-g,h),this._z=0;break;case"ZXY":if(this._x=Math.asin(ut(x,-1,1)),Math.abs(x)<0.9999999)this._y=Math.atan2(-g,_),this._z=Math.atan2(-u,p);else this._y=0,this._z=Math.atan2(f,h);break;case"ZYX":if(this._y=Math.asin(-ut(g,-1,1)),Math.abs(g)<0.9999999)this._x=Math.atan2(x,_),this._z=Math.atan2(f,h);else this._x=0,this._z=Math.atan2(-u,p);break;case"YZX":if(this._z=Math.asin(ut(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(-m,p),this._y=Math.atan2(-g,h);else this._x=0,this._y=Math.atan2(d,_);break;case"XZY":if(this._z=Math.asin(-ut(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(x,p),this._y=Math.atan2(d,h);else this._x=Math.atan2(-m,_),this._y=0;break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}if(this._order=r,l===!0)this._onChangeCallback();return this}setFromQuaternion(e,r,l){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,r,l)}setFromVector3(e,r=this._order){return this.set(e.x,e.y,e.z,r)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],r=0){return e[r]=this._x,e[r+1]=this._y,e[r+2]=this._z,e[r+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Sr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Wp=0,ch=new U,ss=new mn,Gn=new et,kr=new U,$s=new U,Vp=new U,Xp=new mn,hh=new U(1,0,0),uh=new U(0,1,0),dh=new U(0,0,1),fh={type:"added"},qp={type:"removed"},rs={type:"childadded",child:null},ga={type:"childremoved",child:null};class vt extends Jn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();let e=new U,r=new Pn,l=new mn,c=new U(1,1,1);function h(){l.setFromEuler(r,!1)}function u(){r.setFromQuaternion(l,void 0,!1)}r._onChange(h),l._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:l},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new et},normalMatrix:{value:new tt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,r){this.quaternion.setFromAxisAngle(e,r)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,r){return ss.setFromAxisAngle(e,r),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,r){return ss.setFromAxisAngle(e,r),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,r){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(r)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,r,l){if(e.isVector3)kr.copy(e);else kr.set(e,r,l);let c=this.parent;if(this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Gn.lookAt($s,kr,this.up);else Gn.lookAt(kr,$s,this.up);if(this.quaternion.setFromRotationMatrix(Gn),c)Gn.extractRotation(c.matrixWorld),ss.setFromRotationMatrix(Gn),this.quaternion.premultiply(ss.invert())}add(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}if(e===this)return Je("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),rs.child=e,this.dispatchEvent(rs),rs.child=null;else Je("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let l=0;l<arguments.length;l++)this.remove(arguments[l]);return this}let r=this.children.indexOf(e);if(r!==-1)e.parent=null,this.children.splice(r,1),e.dispatchEvent(qp),ga.child=e,this.dispatchEvent(ga),ga.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,r){if(this[e]===r)return this;for(let l=0,c=this.children.length;l<c;l++){let u=this.children[l].getObjectByProperty(e,r);if(u!==void 0)return u}return}getObjectsByProperty(e,r,l=[]){if(this[e]===r)l.push(this);let c=this.children;for(let h=0,u=c.length;h<u;h++)c[h].getObjectsByProperty(e,r,l);return l}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return e.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let r=this.children;for(let l=0,c=r.length;l<c;l++)r[l].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let r=this.children;for(let l=0,c=r.length;l<c;l++)r[l].traverseVisible(e)}traverseAncestors(e){let r=this.parent;if(r!==null)e(r),r.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:r,y:l,z:c}=e,h=this.matrix.elements;h[12]+=r-h[0]*r-h[4]*l-h[8]*c,h[13]+=l-h[1]*r-h[5]*l-h[9]*c,h[14]+=c-h[2]*r-h[6]*l-h[10]*c}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let r=this.children;for(let l=0,c=r.length;l<c;l++)r[l].updateMatrixWorld(e)}updateWorldMatrix(e,r,l=!1){let c=this.parent;if(e===!0&&c!==null)c.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||l){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,l=!0}if(r===!0){let h=this.children;for(let u=0,d=h.length;u<d;u++)h[u].updateWorldMatrix(!1,!0,l)}}toJSON(e){let r=e===void 0||typeof e==="string",l={};if(r)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},l.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let c={};if(c.uuid=this.uuid,c.type=this.type,c.name=this.name,c.castShadow=this.castShadow,c.receiveShadow=this.receiveShadow,c.visible=this.visible,c.frustumCulled=this.frustumCulled,c.renderOrder=this.renderOrder,c.static=this.static,c.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)c.userData=this.userData;if(c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.pivot!==null)c.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)c.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)c.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)c.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map((d)=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map((d)=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)c.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)c.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)c.boundingBox=this.boundingBox.toJSON()}function h(d,f){if(d[f.uuid]===void 0)d[f.uuid]=f.toJSON(e);return f.uuid}if(this.isScene){if(this.background){if(this.background.isColor)c.background=this.background.toJSON();else if(this.background.isTexture)c.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)c.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){c.geometry=h(e.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let f=d.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){let g=f[p];h(e.shapes,g)}else h(e.shapes,f)}}if(this.isSkinnedMesh){if(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)h(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(h(e.materials,this.material[f]));c.material=d}else c.material=h(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){let f=this.animations[d];c.animations.push(h(e.animations,f))}}if(r){let d=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),g=u(e.shapes),x=u(e.skeletons),_=u(e.animations),y=u(e.nodes);if(d.length>0)l.geometries=d;if(f.length>0)l.materials=f;if(p.length>0)l.textures=p;if(m.length>0)l.images=m;if(g.length>0)l.shapes=g;if(x.length>0)l.skeletons=x;if(_.length>0)l.animations=_;if(y.length>0)l.nodes=y}return l.object=c,l;function u(d){let f=[];for(let p in d){let m=d[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,r=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),r===!0)for(let l=0;l<e.children.length;l++){let c=e.children[l];this.add(c.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vt.DEFAULT_UP=new U(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nt extends vt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Yp={type:"move"};class Mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let r=this._hand;if(r)for(let l of e.hand.values())this._getHandJoint(r,l)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,r,l){let c=null,h=null,u=null,d=this._targetRay,f=this._grip,p=this._hand;if(e&&r.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(let S of e.hand.values()){let A=r.getJointPose(S,l),v=this._getHandJoint(p,S);if(A!==null)v.matrix.fromArray(A.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=A.radius;v.visible=A!==null}let m=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],x=m.position.distanceTo(g.position),_=0.02,y=0.005;if(p.inputState.pinching&&x>_+y)p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!p.inputState.pinching&&x<=_-y)p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(f!==null&&e.gripSpace){if(h=r.getPose(e.gripSpace,l),h!==null){if(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,h.linearVelocity)f.hasLinearVelocity=!0,f.linearVelocity.copy(h.linearVelocity);else f.hasLinearVelocity=!1;if(h.angularVelocity)f.hasAngularVelocity=!0,f.angularVelocity.copy(h.angularVelocity);else f.hasAngularVelocity=!1;if(f.eventsEnabled)f.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(d!==null){if(c=r.getPose(e.targetRaySpace,l),c===null&&h!==null)c=h;if(c!==null){if(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity)d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity);else d.hasLinearVelocity=!1;if(c.angularVelocity)d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity);else d.hasAngularVelocity=!1;this.dispatchEvent(Yp)}}}if(d!==null)d.visible=c!==null;if(f!==null)f.visible=h!==null;if(p!==null)p.visible=u!==null;return this}_getHandJoint(e,r){if(e.joints[r.jointName]===void 0){let l=new Nt;l.matrixAutoUpdate=!1,l.visible=!1,e.joints[r.jointName]=l,e.add(l)}return e.joints[r.jointName]}}var Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function _a(e,r,l){if(l<0)l+=1;if(l>1)l-=1;if(l<0.16666666666666666)return e+(r-e)*6*l;if(l<0.5)return r;if(l<0.6666666666666666)return e+(r-e)*6*(0.6666666666666666-l);return e}class Ke{constructor(e,r,l){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,r,l)}set(e,r,l){if(r===void 0&&l===void 0){let c=e;if(c&&c.isColor)this.copy(c);else if(typeof c==="number")this.setHex(c);else if(typeof c==="string")this.setStyle(c)}else this.setRGB(e,r,l);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,r="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,r),this}setRGB(e,r,l,c=ht.workingColorSpace){return this.r=e,this.g=r,this.b=l,ht.colorSpaceToWorking(this,c),this}setHSL(e,r,l,c=ht.workingColorSpace){if(e=ql(e,1),r=ut(r,0,1),l=ut(l,0,1),r===0)this.r=this.g=this.b=l;else{let h=l<=0.5?l*(1+r):l+r-l*r,u=2*l-h;this.r=_a(u,h,e+0.3333333333333333),this.g=_a(u,h,e),this.b=_a(u,h,e-0.3333333333333333)}return ht.colorSpaceToWorking(this,c),this}setStyle(e,r="srgb"){function l(h){if(h===void 0)return;if(parseFloat(h)<1)He("Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let h,u=c[1],d=c[2];switch(u){case"rgb":case"rgba":if(h=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return l(h[4]),this.setRGB(Math.min(255,parseInt(h[1],10))/255,Math.min(255,parseInt(h[2],10))/255,Math.min(255,parseInt(h[3],10))/255,r);if(h=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return l(h[4]),this.setRGB(Math.min(100,parseFloat(h[1]))/100,Math.min(100,parseFloat(h[2]))/100,Math.min(100,parseFloat(h[3]))/100,r);break;case"hsl":case"hsla":if(h=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return l(h[4]),this.setHSL(parseFloat(h[1])/360,parseFloat(h[2])/100,parseFloat(h[3])/100,r);break;default:He("Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){let h=c[1],u=h.length;if(u===3)return this.setRGB(parseInt(h.charAt(0),16)/15,parseInt(h.charAt(1),16)/15,parseInt(h.charAt(2),16)/15,r);else if(u===6)return this.setHex(parseInt(h,16),r);else He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,r);return this}setColorName(e,r="srgb"){let l=Zu[e.toLowerCase()];if(l!==void 0)this.setHex(l,r);else He("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(Yt.copy(this),e),Math.round(ut(Yt.r*255,0,255))*65536+Math.round(ut(Yt.g*255,0,255))*256+Math.round(ut(Yt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,r=ht.workingColorSpace){ht.workingToColorSpace(Yt.copy(this),r);let{r:l,g:c,b:h}=Yt,u=Math.max(l,c,h),d=Math.min(l,c,h),f,p,m=(d+u)/2;if(d===u)f=0,p=0;else{let g=u-d;switch(p=m<=0.5?g/(u+d):g/(2-u-d),u){case l:f=(c-h)/g+(c<h?6:0);break;case c:f=(h-l)/g+2;break;case h:f=(l-c)/g+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,r=ht.workingColorSpace){return ht.workingToColorSpace(Yt.copy(this),r),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e="srgb"){ht.workingToColorSpace(Yt.copy(this),e);let{r,g:l,b:c}=Yt;if(e!=="srgb")return`color(${e} ${r.toFixed(3)} ${l.toFixed(3)} ${c.toFixed(3)})`;return`rgb(${Math.round(r*255)},${Math.round(l*255)},${Math.round(c*255)})`}offsetHSL(e,r,l){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+r,ai.l+l)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,r){return this.r=e.r+r.r,this.g=e.g+r.g,this.b=e.b+r.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,r){return this.r+=(e.r-this.r)*r,this.g+=(e.g-this.g)*r,this.b+=(e.b-this.b)*r,this}lerpColors(e,r,l){return this.r=e.r+(r.r-e.r)*l,this.g=e.g+(r.g-e.g)*l,this.b=e.b+(r.b-e.b)*l,this}lerpHSL(e,r){this.getHSL(ai),e.getHSL(Gr);let l=lr(ai.h,Gr.h,r),c=lr(ai.s,Gr.s,r),h=lr(ai.l,Gr.l,r);return this.setHSL(l,c,h),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let r=this.r,l=this.g,c=this.b,h=e.elements;return this.r=h[0]*r+h[3]*l+h[6]*c,this.g=h[1]*r+h[4]*l+h[7]*c,this.b=h[2]*r+h[5]*l+h[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,r=0){return this.r=e[r],this.g=e[r+1],this.b=e[r+2],this}toArray(e=[],r=0){return e[r]=this.r,e[r+1]=this.g,e[r+2]=this.b,e}fromBufferAttribute(e,r){return this.r=e.getX(r),this.g=e.getY(r),this.b=e.getZ(r),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Yt=new Ke;Ke.NAMES=Zu;class Ls extends vt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,r){return super.copy(e,r),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let r=super.toJSON(e);if(this.fog!==null)r.object.fog=this.fog.toJSON();return r.object.backgroundBlurriness=this.backgroundBlurriness,r.object.backgroundIntensity=this.backgroundIntensity,r.object.backgroundRotation=this.backgroundRotation.toArray(),r.object.environmentIntensity=this.environmentIntensity,r.object.environmentRotation=this.environmentRotation.toArray(),r}}var Sn=new U,Hn=new U,xa=new U,Wn=new U,os=new U,as=new U,ph=new U,ya=new U,va=new U,Sa=new U,Ma=new Mt,ba=new Mt,Ta=new Mt;class an{constructor(e=new U,r=new U,l=new U){this.a=e,this.b=r,this.c=l}static getNormal(e,r,l,c){c.subVectors(l,r),Sn.subVectors(e,r),c.cross(Sn);let h=c.lengthSq();if(h>0)return c.multiplyScalar(1/Math.sqrt(h));return c.set(0,0,0)}static getBarycoord(e,r,l,c,h){Sn.subVectors(c,r),Hn.subVectors(l,r),xa.subVectors(e,r);let u=Sn.dot(Sn),d=Sn.dot(Hn),f=Sn.dot(xa),p=Hn.dot(Hn),m=Hn.dot(xa),g=u*p-d*d;if(g===0)return h.set(0,0,0),null;let x=1/g,_=(p*f-d*m)*x,y=(u*m-d*f)*x;return h.set(1-_-y,y,_)}static containsPoint(e,r,l,c){if(this.getBarycoord(e,r,l,c,Wn)===null)return!1;return Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,r,l,c,h,u,d,f){if(this.getBarycoord(e,r,l,c,Wn)===null){if(f.x=0,f.y=0,"z"in f)f.z=0;if("w"in f)f.w=0;return null}return f.setScalar(0),f.addScaledVector(h,Wn.x),f.addScaledVector(u,Wn.y),f.addScaledVector(d,Wn.z),f}static getInterpolatedAttribute(e,r,l,c,h,u){return Ma.setScalar(0),ba.setScalar(0),Ta.setScalar(0),Ma.fromBufferAttribute(e,r),ba.fromBufferAttribute(e,l),Ta.fromBufferAttribute(e,c),u.setScalar(0),u.addScaledVector(Ma,h.x),u.addScaledVector(ba,h.y),u.addScaledVector(Ta,h.z),u}static isFrontFacing(e,r,l,c){return Sn.subVectors(l,r),Hn.subVectors(e,r),Sn.cross(Hn).dot(c)<0}set(e,r,l){return this.a.copy(e),this.b.copy(r),this.c.copy(l),this}setFromPointsAndIndices(e,r,l,c){return this.a.copy(e[r]),this.b.copy(e[l]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,r,l,c){return this.a.fromBufferAttribute(e,r),this.b.fromBufferAttribute(e,l),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,r){return an.getBarycoord(e,this.a,this.b,this.c,r)}getInterpolation(e,r,l,c,h){return an.getInterpolation(e,this.a,this.b,this.c,r,l,c,h)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,r){let l=this.a,c=this.b,h=this.c,u,d;os.subVectors(c,l),as.subVectors(h,l),ya.subVectors(e,l);let f=os.dot(ya),p=as.dot(ya);if(f<=0&&p<=0)return r.copy(l);va.subVectors(e,c);let m=os.dot(va),g=as.dot(va);if(m>=0&&g<=m)return r.copy(c);let x=f*g-m*p;if(x<=0&&f>=0&&m<=0&&f-m>0)return u=f/(f-m),r.copy(l).addScaledVector(os,u);Sa.subVectors(e,h);let _=os.dot(Sa),y=as.dot(Sa);if(y>=0&&_<=y)return r.copy(h);let S=_*p-f*y;if(S<=0&&p>=0&&y<=0)return d=p/(p-y),r.copy(l).addScaledVector(as,d);let A=m*y-_*g;if(A<=0&&g-m>=0&&_-y>=0)return ph.subVectors(h,c),d=(g-m)/(g-m+(_-y)),r.copy(c).addScaledVector(ph,d);let v=1/(A+S+x);return u=S*v,d=x*v,r.copy(l).addScaledVector(os,u).addScaledVector(as,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class tn{constructor(e=new U(1/0,1/0,1/0),r=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=r}set(e,r){return this.min.copy(e),this.max.copy(r),this}setFromArray(e){this.makeEmpty();for(let r=0,l=e.length;r<l;r+=3)this.expandByPoint(Mn.fromArray(e,r));return this}setFromBufferAttribute(e){this.makeEmpty();for(let r=0,l=e.count;r<l;r++)this.expandByPoint(Mn.fromBufferAttribute(e,r));return this}setFromPoints(e){this.makeEmpty();for(let r=0,l=e.length;r<l;r++)this.expandByPoint(e[r]);return this}setFromCenterAndSize(e,r){let l=Mn.copy(r).multiplyScalar(0.5);return this.min.copy(e).sub(l),this.max.copy(e).add(l),this}setFromObject(e,r=!1){return this.makeEmpty(),this.expandByObject(e,r)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,r=!1){e.updateWorldMatrix(!1,!1);let l=e.geometry;if(l!==void 0){let h=l.getAttribute("position");if(r===!0&&h!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=h.count;u<d;u++){if(e.isMesh===!0)e.getVertexPosition(u,Mn);else Mn.fromBufferAttribute(h,u);Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Hr.copy(e.boundingBox)}else{if(l.boundingBox===null)l.computeBoundingBox();Hr.copy(l.boundingBox)}Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}}let c=e.children;for(let h=0,u=c.length;h<u;h++)this.expandByObject(c[h],r);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,r){return r.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let r,l;if(e.normal.x>0)r=e.normal.x*this.min.x,l=e.normal.x*this.max.x;else r=e.normal.x*this.max.x,l=e.normal.x*this.min.x;if(e.normal.y>0)r+=e.normal.y*this.min.y,l+=e.normal.y*this.max.y;else r+=e.normal.y*this.max.y,l+=e.normal.y*this.min.y;if(e.normal.z>0)r+=e.normal.z*this.min.z,l+=e.normal.z*this.max.z;else r+=e.normal.z*this.max.z,l+=e.normal.z*this.min.z;return r<=-e.constant&&l>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Wr.subVectors(this.max,Zs),ls.subVectors(e.a,Zs),cs.subVectors(e.b,Zs),hs.subVectors(e.c,Zs),li.subVectors(cs,ls),ci.subVectors(hs,cs),Ri.subVectors(ls,hs);let r=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];if(!Aa(r,ls,cs,hs,Wr))return!1;if(r=[1,0,0,0,1,0,0,0,1],!Aa(r,ls,cs,hs,Wr))return!1;return Vr.crossVectors(li,ci),r=[Vr.x,Vr.y,Vr.z],Aa(r,ls,cs,hs,Wr)}clampPoint(e,r){return r.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Mn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Vn=[new U,new U,new U,new U,new U,new U,new U,new U],Mn=new U,Hr=new tn,ls=new U,cs=new U,hs=new U,li=new U,ci=new U,Ri=new U,Zs=new U,Wr=new U,Vr=new U,Ci=new U;function Aa(e,r,l,c,h){for(let u=0,d=e.length-3;u<=d;u+=3){Ci.fromArray(e,u);let f=h.x*Math.abs(Ci.x)+h.y*Math.abs(Ci.y)+h.z*Math.abs(Ci.z),p=r.dot(Ci),m=l.dot(Ci),g=c.dot(Ci);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>f)return!1}return!0}var Dt=new U,Xr=new me,$p=0;class Ut extends Jn{constructor(e,r,l=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=e,this.itemSize=r,this.count=e!==void 0?e.length/r:0,this.normalized=l,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Co(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,r){this.updateRanges.push({start:e,count:r})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,r,l){e*=this.itemSize,l*=r.itemSize;for(let c=0,h=this.itemSize;c<h;c++)this.array[e+c]=r.array[l+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let r=0,l=this.count;r<l;r++)Xr.fromBufferAttribute(this,r),Xr.applyMatrix3(e),this.setXY(r,Xr.x,Xr.y);else if(this.itemSize===3)for(let r=0,l=this.count;r<l;r++)Dt.fromBufferAttribute(this,r),Dt.applyMatrix3(e),this.setXYZ(r,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let r=0,l=this.count;r<l;r++)Dt.fromBufferAttribute(this,r),Dt.applyMatrix4(e),this.setXYZ(r,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let r=0,l=this.count;r<l;r++)Dt.fromBufferAttribute(this,r),Dt.applyNormalMatrix(e),this.setXYZ(r,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let r=0,l=this.count;r<l;r++)Dt.fromBufferAttribute(this,r),Dt.transformDirection(e),this.setXYZ(r,Dt.x,Dt.y,Dt.z);return this}set(e,r=0){return this.array.set(e,r),this}getComponent(e,r){let l=this.array[e*this.itemSize+r];if(this.normalized)l=this._denormalize(l);return l}setComponent(e,r,l){if(this.normalized)l=this._normalize(l);return this.array[e*this.itemSize+r]=l,this}getX(e){let r=this.array[e*this.itemSize];if(this.normalized)r=this._denormalize(r);return r}setX(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize]=r,this}getY(e){let r=this.array[e*this.itemSize+1];if(this.normalized)r=this._denormalize(r);return r}setY(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+1]=r,this}getZ(e){let r=this.array[e*this.itemSize+2];if(this.normalized)r=this._denormalize(r);return r}setZ(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+2]=r,this}getW(e){let r=this.array[e*this.itemSize+3];if(this.normalized)r=this._denormalize(r);return r}setW(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+3]=r,this}setXY(e,r,l){if(e*=this.itemSize,this.normalized)r=this._normalize(r),l=this._normalize(l);return this.array[e+0]=r,this.array[e+1]=l,this}setXYZ(e,r,l,c){if(e*=this.itemSize,this.normalized)r=this._normalize(r),l=this._normalize(l),c=this._normalize(c);return this.array[e+0]=r,this.array[e+1]=l,this.array[e+2]=c,this}setXYZW(e,r,l,c,h){if(e*=this.itemSize,this.normalized)r=this._normalize(r),l=this._normalize(l),c=this._normalize(c),h=this._normalize(h);return this.array[e+0]=r,this.array[e+1]=l,this.array[e+2]=c,this.array[e+3]=h,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let r=this._normalizationScale;return r!==void 0?Math.max(e/r,-1):$l(e,this.array)}_normalize(e){let r=this._normalizationScale;return r!==void 0?Math.round(e*r):Zl(e,this.array)}}class Lo extends Ut{constructor(e,r,l){super(new Uint16Array(e),r,l)}}class Do extends Ut{constructor(e,r,l){super(new Uint32Array(e),r,l)}}class Ct extends Ut{constructor(e,r,l){super(new Float32Array(e),r,l)}}var Zp=new tn,Ks=new U,wa=new U;class cn{constructor(e=new U,r=-1){this.isSphere=!0,this.center=e,this.radius=r}set(e,r){return this.center.copy(e),this.radius=r,this}setFromPoints(e,r){let l=this.center;if(r!==void 0)l.copy(r);else Zp.setFromPoints(e).getCenter(l);let c=0;for(let h=0,u=e.length;h<u;h++)c=Math.max(c,l.distanceToSquared(e[h]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let r=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=r*r}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,r){let l=this.center.distanceToSquared(e);if(r.copy(e),l>this.radius*this.radius)r.sub(this.center).normalize(),r.multiplyScalar(this.radius).add(this.center);return r}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let r=Ks.lengthSq();if(r>this.radius*this.radius){let l=Math.sqrt(r),c=(l-this.radius)*0.5;this.center.addScaledVector(Ks,c/l),this.radius+=c}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(wa)),this.expandByPoint(Ks.copy(e.center).sub(wa));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Kp=0,dn=new et,Ea=new vt,us=new U,on=new tn,Js=new tn,Gt=new U;class Pt extends Jn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Sp(e))?Do:Lo)(e,1);else this.index=e;return this}setIndirect(e,r=0){return this.indirect=e,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,r){return this.attributes[e]=r,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,r,l=0){this.groups.push({start:e,count:r,materialIndex:l})}clearGroups(){this.groups=[]}setDrawRange(e,r){this.drawRange.start=e,this.drawRange.count=r}applyMatrix4(e){let r=this.attributes.position;if(r!==void 0)r.applyMatrix4(e),r.needsUpdate=!0;let l=this.attributes.normal;if(l!==void 0){let h=new tt().getNormalMatrix(e);l.applyNormalMatrix(h),l.needsUpdate=!0}let c=this.attributes.tangent;if(c!==void 0)c.transformDirection(e),c.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,r,l){return dn.makeTranslation(e,r,l),this.applyMatrix4(dn),this}scale(e,r,l){return dn.makeScale(e,r,l),this.applyMatrix4(dn),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let r=this.getAttribute("position");if(r===void 0){let l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];l.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ct(l,3))}else{let l=Math.min(e.length,r.count);for(let c=0;c<l;c++){let h=e[c];r.setXYZ(c,h.x,h.y,h.z||0)}if(e.length>r.count)He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");r.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new tn;let e=this.attributes.position,r=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),r)for(let l=0,c=r.length;l<c;l++){let h=r[l];if(on.setFromBufferAttribute(h),this.morphTargetsRelative)Gt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Gt);else this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new cn;let e=this.attributes.position,r=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let l=this.boundingSphere.center;if(on.setFromBufferAttribute(e),r)for(let h=0,u=r.length;h<u;h++){let d=r[h];if(Js.setFromBufferAttribute(d),this.morphTargetsRelative)Gt.addVectors(on.min,Js.min),on.expandByPoint(Gt),Gt.addVectors(on.max,Js.max),on.expandByPoint(Gt);else on.expandByPoint(Js.min),on.expandByPoint(Js.max)}on.getCenter(l);let c=0;for(let h=0,u=e.count;h<u;h++)Gt.fromBufferAttribute(e,h),c=Math.max(c,l.distanceToSquared(Gt));if(r)for(let h=0,u=r.length;h<u;h++){let d=r[h],f=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++){if(Gt.fromBufferAttribute(d,p),f)us.fromBufferAttribute(e,p),Gt.add(us);c=Math.max(c,l.distanceToSquared(Gt))}}if(this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius))Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,r=this.attributes;if(e===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:l,normal:c,uv:h}=r,u=this.getAttribute("tangent");if(u===void 0||u.count!==l.count)u=new Ut(new Float32Array(4*l.count),4),this.setAttribute("tangent",u);let d=[],f=[],p=new Uint8Array(l.count);for(let I=0;I<l.count;I++)d[I]=new U,f[I]=new U;let m=new U,g=new U,x=new U,_=new me,y=new me,S=new me,A=new U,v=new U;function M(I,F,W){p[I]=p[F]=p[W]=1,m.fromBufferAttribute(l,I),g.fromBufferAttribute(l,F),x.fromBufferAttribute(l,W),_.fromBufferAttribute(h,I),y.fromBufferAttribute(h,F),S.fromBufferAttribute(h,W),g.sub(m),x.sub(m),y.sub(_),S.sub(_);let B=1/(y.x*S.y-S.x*y.y);if(!isFinite(B))return;A.copy(g).multiplyScalar(S.y).addScaledVector(x,-y.y).multiplyScalar(B),v.copy(x).multiplyScalar(y.x).addScaledVector(g,-S.x).multiplyScalar(B),d[I].add(A),d[F].add(A),d[W].add(A),f[I].add(v),f[F].add(v),f[W].add(v)}let w=this.groups;if(w.length===0)w=[{start:0,count:e.count}];for(let I=0,F=w.length;I<F;++I){let W=w[I],{start:B,count:q}=W;for(let se=B,N=B+q;se<N;se+=3)M(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let C=new U,R=new U,P=new U,D=new U;function b(I){P.fromBufferAttribute(c,I),D.copy(P);let F=d[I];C.copy(F),C.sub(P.multiplyScalar(P.dot(F))).normalize(),R.crossVectors(D,F);let B=R.dot(f[I])<0?-1:1;u.setXYZW(I,C.x,C.y,C.z,B)}for(let I=0,F=l.count;I<F;++I)if(p[I])b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,r=this.getAttribute("position");if(r!==void 0){let l=this.getAttribute("normal");if(l===void 0||l.count!==r.count)l=new Ut(new Float32Array(r.count*3),3),this.setAttribute("normal",l);else for(let x=0,_=l.count;x<_;x++)l.setXYZ(x,0,0,0);let c=new U,h=new U,u=new U,d=new U,f=new U,p=new U,m=new U,g=new U;if(e)for(let x=0,_=e.count;x<_;x+=3){let y=e.getX(x+0),S=e.getX(x+1),A=e.getX(x+2);c.fromBufferAttribute(r,y),h.fromBufferAttribute(r,S),u.fromBufferAttribute(r,A),m.subVectors(u,h),g.subVectors(c,h),m.cross(g),d.fromBufferAttribute(l,y),f.fromBufferAttribute(l,S),p.fromBufferAttribute(l,A),d.add(m),f.add(m),p.add(m),l.setXYZ(y,d.x,d.y,d.z),l.setXYZ(S,f.x,f.y,f.z),l.setXYZ(A,p.x,p.y,p.z)}else for(let x=0,_=r.count;x<_;x+=3)c.fromBufferAttribute(r,x+0),h.fromBufferAttribute(r,x+1),u.fromBufferAttribute(r,x+2),m.subVectors(u,h),g.subVectors(c,h),m.cross(g),l.setXYZ(x+0,m.x,m.y,m.z),l.setXYZ(x+1,m.x,m.y,m.z),l.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),l.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let r=0,l=e.count;r<l;r++)Gt.fromBufferAttribute(e,r),Gt.normalize(),e.setXYZ(r,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(d,f){let{array:p,itemSize:m,normalized:g}=d,x=new p.constructor(f.length*m),_=0,y=0;for(let S=0,A=f.length;S<A;S++){if(d.isInterleavedBufferAttribute)_=f[S]*d.data.stride+d.offset;else _=f[S]*m;for(let v=0;v<m;v++)x[y++]=p[_++]}return new Ut(x,m,g)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Pt,l=this.index.array,c=this.attributes;for(let d in c){let f=c[d],p=e(f,l);r.setAttribute(d,p)}let h=this.morphAttributes;for(let d in h){let f=[],p=h[d];for(let m=0,g=p.length;m<g;m++){let x=p[m],_=e(x,l);f.push(_)}r.morphAttributes[d]=f}r.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let d=0,f=u.length;d<f;d++){let p=u[d];r.addGroup(p.start,p.count,p.materialIndex)}return r}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let p in f)if(f[p]!==void 0)e[p]=f[p];return e}e.data={attributes:{}};let r=this.index;if(r!==null)e.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)};let l=this.attributes;for(let f in l){let p=l[f];e.data.attributes[f]=p.toJSON(e.data)}let c={},h=!1;for(let f in this.morphAttributes){let p=this.morphAttributes[f],m=[];for(let g=0,x=p.length;g<x;g++){let _=p[g];m.push(_.toJSON(e.data))}if(m.length>0)c[f]=m,h=!0}if(h)e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;if(u.length>0)e.data.groups=JSON.parse(JSON.stringify(u));let d=this.boundingSphere;if(d!==null)e.data.boundingSphere=d.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=e.name;let l=e.index;if(l!==null)this.setIndex(l.clone());let c=e.attributes;for(let p in c){let m=c[p];this.setAttribute(p,m.clone(r))}let h=e.morphAttributes;for(let p in h){let m=[],g=h[p];for(let x=0,_=g.length;x<_;x++)m.push(g[x].clone(r));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let p=0,m=u.length;p<m;p++){let g=u[p];this.addGroup(g.start,g.count,g.materialIndex)}let d=e.boundingBox;if(d!==null)this.boundingBox=d.clone();let f=e.boundingSphere;if(f!==null)this.boundingSphere=f.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ds{constructor(e,r){this.isInterleavedBuffer=!0,this.array=e,this.stride=r,this.count=e!==void 0?e.length/r:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,r){this.updateRanges.push({start:e,count:r})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,r,l){e*=this.stride,l*=r.stride;for(let c=0,h=this.stride;c<h;c++)this.array[e+c]=r.array[l+c];return this}set(e,r=0){return this.array.set(e,r),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let r=mh(this.array);if(e.arrayBuffers[r]===void 0)e.arrayBuffers[r]=this.array.slice(0).buffer;let l=new this.array.constructor(e.arrayBuffers[r]),c=new this.constructor(l,this.stride);return c.setUsage(this.usage),c}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let r=mh(this.array);if(e.arrayBuffers[r]===void 0)e.arrayBuffers[r]=Array.from(new Uint32Array(this.array.slice(0).buffer));let l={uuid:this.uuid,buffer:r,type:this.array.constructor.name,stride:this.stride};return l.usage=this.usage,l}}function mh(e){if(e.buffer._uuid===void 0)e.buffer._uuid=En();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var jt=new U;class di{constructor(e,r,l,c=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=r,this.offset=l,this.normalized=c,this._normalizationScale=e!==void 0?Co(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let r=0,l=this.data.count;r<l;r++)jt.fromBufferAttribute(this,r),jt.applyMatrix4(e),this.setXYZ(r,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let r=0,l=this.count;r<l;r++)jt.fromBufferAttribute(this,r),jt.applyNormalMatrix(e),this.setXYZ(r,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let r=0,l=this.count;r<l;r++)jt.fromBufferAttribute(this,r),jt.transformDirection(e),this.setXYZ(r,jt.x,jt.y,jt.z);return this}getComponent(e,r){let l=this.array[e*this.data.stride+this.offset+r];if(this.normalized)l=this._denormalize(l);return l}setComponent(e,r,l){if(this.normalized)l=this._normalize(l);return this.data.array[e*this.data.stride+this.offset+r]=l,this}setX(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset]=r,this}setY(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+1]=r,this}setZ(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+2]=r,this}setW(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+3]=r,this}getX(e){let r=this.data.array[e*this.data.stride+this.offset];if(this.normalized)r=this._denormalize(r);return r}getY(e){let r=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)r=this._denormalize(r);return r}getZ(e){let r=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)r=this._denormalize(r);return r}getW(e){let r=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)r=this._denormalize(r);return r}setXY(e,r,l){if(e=e*this.data.stride+this.offset,this.normalized)r=this._normalize(r),l=this._normalize(l);return this.data.array[e+0]=r,this.data.array[e+1]=l,this}setXYZ(e,r,l,c){if(e=e*this.data.stride+this.offset,this.normalized)r=this._normalize(r),l=this._normalize(l),c=this._normalize(c);return this.data.array[e+0]=r,this.data.array[e+1]=l,this.data.array[e+2]=c,this}setXYZW(e,r,l,c,h){if(e=e*this.data.stride+this.offset,this.normalized)r=this._normalize(r),l=this._normalize(l),c=this._normalize(c),h=this._normalize(h);return this.data.array[e+0]=r,this.data.array[e+1]=l,this.data.array[e+2]=c,this.data.array[e+3]=h,this}clone(e){if(e===void 0){ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let l=0;l<this.count;l++){let c=l*this.data.stride+this.offset;for(let h=0;h<this.itemSize;h++)r.push(this.data.array[c+h])}return new Ut(new this.array.constructor(r),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new di(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let l=0;l<this.count;l++){let c=l*this.data.stride+this.offset;for(let h=0;h<this.itemSize;h++)r.push(this.data.array[c+h])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let r=this._normalizationScale;return r!==void 0?Math.max(e/r,-1):$l(e,this.data.array)}_normalize(e){let r=this._normalizationScale;return r!==void 0?Math.round(e*r):Zl(e,this.data.array)}}var Ra=new U,Jp=new U,jp=new tt;class fn{constructor(e=new U(1,0,0),r=0){this.isPlane=!0,this.normal=e,this.constant=r}set(e,r){return this.normal.copy(e),this.constant=r,this}setComponents(e,r,l,c){return this.normal.set(e,r,l),this.constant=c,this}setFromNormalAndCoplanarPoint(e,r){return this.normal.copy(e),this.constant=-r.dot(this.normal),this}setFromCoplanarPoints(e,r,l){let c=Ra.subVectors(l,r).cross(Jp.subVectors(e,r)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,r){return r.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,r,l=!0){let c=e.delta(Ra),h=this.normal.dot(c);if(h===0){if(this.distanceToPoint(e.start)===0)return r.copy(e.start);return null}let u=-(e.start.dot(this.normal)+this.constant)/h;if(l===!0&&(u<0||u>1))return null;return r.copy(e.start).addScaledVector(c,u)}intersectsLine(e){let r=this.distanceToPoint(e.start),l=this.distanceToPoint(e.end);return r<0&&l>0||l<0&&r>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,r){let l=r||jp.getNormalMatrix(e),c=this.coplanarPoint(Ra).applyMatrix4(e),h=this.normal.applyMatrix3(l).normalize();return this.constant=-c.dot(h),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Qp=0;class Qt extends Jn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=En(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let r in e){let l=e[r];if(l===void 0){He(`Material: parameter '${r}' has value of undefined.`);continue}let c=this[r];if(c===void 0){He(`Material: '${r}' is not a property of THREE.${this.type}.`);continue}if(c&&c.isColor)c.set(l);else if(c&&c.isVector2&&(l&&l.isVector2)||c&&c.isEuler&&(l&&l.isEuler)||c&&c.isVector3&&(l&&l.isVector3))c.copy(l);else this[r]=l}}toJSON(e){let r=e===void 0||typeof e==="string";if(r)e={textures:{},images:{}};let l={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(l.uuid=this.uuid,l.type=this.type,l.blending=this.blending,l.side=this.side,l.shadowSide=this.shadowSide,l.vertexColors=this.vertexColors,l.opacity=this.opacity,l.transparent=this.transparent,l.blendSrc=this.blendSrc,l.blendDst=this.blendDst,l.blendEquation=this.blendEquation,l.blendSrcAlpha=this.blendSrcAlpha,l.blendDstAlpha=this.blendDstAlpha,l.blendEquationAlpha=this.blendEquationAlpha,l.blendColor=this.blendColor.getHex(),l.blendAlpha=this.blendAlpha,l.depthFunc=this.depthFunc,l.depthTest=this.depthTest,l.depthWrite=this.depthWrite,l.colorWrite=this.colorWrite,l.clipIntersection=this.clipIntersection,l.clipShadows=this.clipShadows,l.stencilWriteMask=this.stencilWriteMask,l.stencilFunc=this.stencilFunc,l.stencilRef=this.stencilRef,l.stencilFuncMask=this.stencilFuncMask,l.stencilFail=this.stencilFail,l.stencilZFail=this.stencilZFail,l.stencilZPass=this.stencilZPass,l.stencilWrite=this.stencilWrite,l.polygonOffset=this.polygonOffset,l.polygonOffsetFactor=this.polygonOffsetFactor,l.polygonOffsetUnits=this.polygonOffsetUnits,l.dithering=this.dithering,l.alphaTest=this.alphaTest,l.alphaHash=this.alphaHash,l.alphaToCoverage=this.alphaToCoverage,l.premultipliedAlpha=this.premultipliedAlpha,l.forceSinglePass=this.forceSinglePass,l.allowOverride=this.allowOverride,l.visible=this.visible,l.toneMapped=this.toneMapped,l.name=this.name,this.color&&this.color.isColor)l.color=this.color.getHex();if(this.roughness!==void 0)l.roughness=this.roughness;if(this.metalness!==void 0)l.metalness=this.metalness;if(this.sheen!==void 0)l.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)l.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)l.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)l.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)l.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)l.specular=this.specular.getHex();if(this.specularIntensity!==void 0)l.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)l.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)l.shininess=this.shininess;if(this.clearcoat!==void 0)l.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)l.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)l.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)l.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)l.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)l.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)l.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,l.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)l.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)l.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)l.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)l.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)l.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)l.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)l.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)l.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)l.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)l.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)l.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)l.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)l.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)l.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)l.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)l.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)l.lightMap=this.lightMap.toJSON(e).uuid,l.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)l.aoMap=this.aoMap.toJSON(e).uuid,l.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)l.bumpMap=this.bumpMap.toJSON(e).uuid,l.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)l.normalMap=this.normalMap.toJSON(e).uuid,l.normalMapType=this.normalMapType,l.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)l.displacementMap=this.displacementMap.toJSON(e).uuid,l.displacementScale=this.displacementScale,l.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)l.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)l.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)l.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)l.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)l.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)l.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(l.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)l.combine=this.combine}if(this.envMapRotation!==void 0)l.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)l.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)l.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)l.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)l.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)l.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)l.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)l.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)l.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)l.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)l.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)l.size=this.size;if(this.sizeAttenuation!==void 0)l.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)l.clippingPlanes=this.clippingPlanes.map((h)=>h.toJSON());if(this.rotation!==void 0)l.rotation=this.rotation;if(this.depthPacking!==void 0)l.depthPacking=this.depthPacking;if(this.linewidth!==void 0)l.linewidth=this.linewidth;if(this.linecap!==void 0)l.linecap=this.linecap;if(this.linejoin!==void 0)l.linejoin=this.linejoin;if(this.dashSize!==void 0)l.dashSize=this.dashSize;if(this.gapSize!==void 0)l.gapSize=this.gapSize;if(this.scale!==void 0)l.scale=this.scale;if(this.wireframe!==void 0)l.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)l.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)l.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)l.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)l.flatShading=this.flatShading;if(this.fog!==void 0)l.fog=this.fog;if(Object.keys(this.userData).length>0)l.userData=this.userData;function c(h){let u=[];for(let d in h){let f=h[d];delete f.metadata,u.push(f)}return u}if(r){let h=c(e.textures),u=c(e.images);if(h.length>0)l.textures=h;if(u.length>0)l.images=u}return l}fromJSON(e,r){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ke().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((l)=>new fn().fromJSON(l));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=r[e.map]||null;if(e.matcap!==void 0)this.matcap=r[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=r[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=r[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=r[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let l=e.normalScale;if(Array.isArray(l)===!1)l=[l,l];this.normalScale=new me().fromArray(l)}if(e.displacementMap!==void 0)this.displacementMap=r[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=r[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=r[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=r[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=r[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=r[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=r[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=r[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=r[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=r[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=r[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=r[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=r[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=r[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=r[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=r[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=r[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=r[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=r[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=r[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=r[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=r[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let r=e.clippingPlanes,l=null;if(r!==null){let c=r.length;l=Array(c);for(let h=0;h!==c;++h)l[h]=r[h].clone()}return this.clippingPlanes=l,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Vi extends Qt{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var ds,js=new U,fs=new U,ps=new U,ms=new me,Qs=new me,Ku=new et,qr=new U,er=new U,Yr=new U,gh=new me,Ca=new me,_h=new me;class Ns extends vt{constructor(e=new Vi){super();if(this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Pt;let r=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),l=new Ds(r,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new di(l,3,0,!1)),ds.setAttribute("uv",new di(l,2,3,!1))}this.geometry=ds,this.material=e,this.center=new me(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,r){if(e.camera===null)Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(fs.setFromMatrixScale(this.matrixWorld),Ku.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)fs.multiplyScalar(-ps.z);let l=this.material.rotation,c,h;if(l!==0)h=Math.cos(l),c=Math.sin(l);let u=this.center;$r(qr.set(-0.5,-0.5,0),ps,u,fs,c,h),$r(er.set(0.5,-0.5,0),ps,u,fs,c,h),$r(Yr.set(0.5,0.5,0),ps,u,fs,c,h),gh.set(0,0),Ca.set(1,0),_h.set(1,1);let d=e.ray.intersectTriangle(qr,er,Yr,!1,js);if(d===null){if($r(er.set(-0.5,0.5,0),ps,u,fs,c,h),Ca.set(0,1),d=e.ray.intersectTriangle(qr,Yr,er,!1,js),d===null)return}let f=e.ray.origin.distanceTo(js);if(f<e.near||f>e.far)return;r.push({distance:f,point:js.clone(),uv:an.getInterpolation(js,qr,er,Yr,gh,Ca,_h,new me),face:null,object:this})}copy(e,r){if(super.copy(e,r),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let r=super.toJSON(e);return r.object.center=this.center.toArray(),r}}function $r(e,r,l,c,h,u){if(ms.subVectors(e,l).addScalar(0.5).multiply(c),h!==void 0)Qs.x=u*ms.x-h*ms.y,Qs.y=h*ms.x+u*ms.y;else Qs.copy(ms);e.copy(r),e.x+=Qs.x,e.y+=Qs.y,e.applyMatrix4(Ku)}var Xn=new U,Ia=new U,Zr=new U,Kr=new U;class Xi{constructor(e=new U,r=new U(0,0,-1)){this.origin=e,this.direction=r}set(e,r){return this.origin.copy(e),this.direction.copy(r),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,r){return r.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,r){r.subVectors(e,this.origin);let l=r.dot(this.direction);if(l<0)return r.copy(this.origin);return r.copy(this.origin).addScaledVector(this.direction,l)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=Xn.subVectors(e,this.origin).dot(this.direction);if(r<0)return this.origin.distanceToSquared(e);return Xn.copy(this.origin).addScaledVector(this.direction,r),Xn.distanceToSquared(e)}distanceSqToSegment(e,r,l,c){Ia.copy(e).add(r).multiplyScalar(0.5),Zr.copy(r).sub(e).normalize(),Kr.copy(this.origin).sub(Ia);let h=e.distanceTo(r)*0.5,u=-this.direction.dot(Zr),d=Kr.dot(this.direction),f=-Kr.dot(Zr),p=Kr.lengthSq(),m=Math.abs(1-u*u),g,x,_,y;if(m>0)if(g=u*f-d,x=u*d-f,y=h*m,g>=0)if(x>=-y)if(x<=y){let S=1/m;g*=S,x*=S,_=g*(g+u*x+2*d)+x*(u*g+x+2*f)+p}else x=h,g=Math.max(0,-(u*x+d)),_=-g*g+x*(x+2*f)+p;else x=-h,g=Math.max(0,-(u*x+d)),_=-g*g+x*(x+2*f)+p;else if(x<=-y)g=Math.max(0,-(-u*h+d)),x=g>0?-h:Math.min(Math.max(-h,-f),h),_=-g*g+x*(x+2*f)+p;else if(x<=y)g=0,x=Math.min(Math.max(-h,-f),h),_=x*(x+2*f)+p;else g=Math.max(0,-(u*h+d)),x=g>0?h:Math.min(Math.max(-h,-f),h),_=-g*g+x*(x+2*f)+p;else x=u>0?-h:h,g=Math.max(0,-(u*x+d)),_=-g*g+x*(x+2*f)+p;if(l)l.copy(this.origin).addScaledVector(this.direction,g);if(c)c.copy(Ia).addScaledVector(Zr,x);return _}intersectSphere(e,r){if(e.radius<0)return null;Xn.subVectors(e.center,this.origin);let l=Xn.dot(this.direction),c=Xn.dot(Xn)-l*l,h=e.radius*e.radius;if(c>h)return null;let u=Math.sqrt(h-c),d=l-u,f=l+u;if(f<0)return null;if(d<0)return this.at(f,r);return this.at(d,r)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let r=e.normal.dot(this.direction);if(r===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let l=-(this.origin.dot(e.normal)+e.constant)/r;return l>=0?l:null}intersectPlane(e,r){let l=this.distanceToPlane(e);if(l===null)return null;return this.at(l,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);if(r===0)return!0;if(e.normal.dot(this.direction)*r<0)return!0;return!1}intersectBox(e,r){let l,c,h,u,d,f,p=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,x=this.origin;if(p>=0)l=(e.min.x-x.x)*p,c=(e.max.x-x.x)*p;else l=(e.max.x-x.x)*p,c=(e.min.x-x.x)*p;if(m>=0)h=(e.min.y-x.y)*m,u=(e.max.y-x.y)*m;else h=(e.max.y-x.y)*m,u=(e.min.y-x.y)*m;if(l>u||h>c)return null;if(h>l||isNaN(l))l=h;if(u<c||isNaN(c))c=u;if(g>=0)d=(e.min.z-x.z)*g,f=(e.max.z-x.z)*g;else d=(e.max.z-x.z)*g,f=(e.min.z-x.z)*g;if(l>f||d>c)return null;if(d>l||l!==l)l=d;if(f<c||c!==c)c=f;if(c<0)return null;return this.at(l>=0?l:c,r)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,r,l,c,h){let u=this.origin,d=this.direction,{x:f,y:p,z:m}=d,g=e.x-u.x,x=e.y-u.y,_=e.z-u.z,y=r.x-u.x,S=r.y-u.y,A=r.z-u.z,v=l.x-u.x,M=l.y-u.y,w=l.z-u.z,C=Math.abs(f),R=Math.abs(p),P=Math.abs(m),D,b,I,F,W,B,q,se,N,Q,ee,V;if(C>=R&&C>=P)if(I=f,B=g,N=y,V=v,f>=0)D=p,b=m,F=x,W=_,q=S,se=A,Q=M,ee=w;else D=m,b=p,F=_,W=x,q=A,se=S,Q=w,ee=M;else if(R>=P)if(I=p,B=x,N=S,V=M,p>=0)D=m,b=f,F=_,W=g,q=A,se=y,Q=w,ee=v;else D=f,b=m,F=g,W=_,q=y,se=A,Q=v,ee=w;else if(I=m,B=_,N=A,V=w,m>=0)D=f,b=p,F=g,W=x,q=y,se=S,Q=v,ee=M;else D=p,b=f,F=x,W=g,q=S,se=y,Q=M,ee=v;if(I===0)return null;let fe=D/I,J=b/I,ne=1/I,de=F-fe*B,Ie=W-J*B,ie=q-fe*N,ce=se-J*N,Se=Q-fe*V,Ue=ee-J*V,ke=Se*ce-Ue*ie,Ee=de*Ue-Ie*Se,st=ie*Ie-ce*de;if(c){if(ke<0||Ee<0||st<0)return null}else if((ke<0||Ee<0||st<0)&&(ke>0||Ee>0||st>0))return null;let Qe=ke+Ee+st;if(Qe===0)return null;let qe=ne*(ke*B+Ee*N+st*V);if(Qe>0?qe<0:qe>0)return null;return this.at(qe/Qe,h)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn extends Qt{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xh=new et,Ii=new Xi,Jr=new cn,yh=new U,jr=new U,Qr=new U,eo=new U,Pa=new U,to=new U,vh=new U,no=new U;class dt extends vt{constructor(e=new Pt,r=new hn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=r,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,r){if(super.copy(e,r),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let r=this.geometry.morphAttributes,l=Object.keys(r);if(l.length>0){let c=r[l[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=c.length;h<u;h++){let d=c[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}getVertexPosition(e,r){let l=this.geometry,c=l.attributes.position,h=l.morphAttributes.position,u=l.morphTargetsRelative;r.fromBufferAttribute(c,e);let d=this.morphTargetInfluences;if(h&&d){to.set(0,0,0);for(let f=0,p=h.length;f<p;f++){let m=d[f],g=h[f];if(m===0)continue;if(Pa.fromBufferAttribute(g,e),u)to.addScaledVector(Pa,m);else to.addScaledVector(Pa.sub(r),m)}r.add(to)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,r){let l=this.geometry,c=this.material,h=this.matrixWorld;if(c===void 0)return;if(l.boundingSphere===null)l.computeBoundingSphere();if(Jr.copy(l.boundingSphere),Jr.applyMatrix4(h),Ii.copy(e.ray).recast(e.near),Jr.containsPoint(Ii.origin)===!1){if(Ii.intersectSphere(Jr,yh)===null)return;if(Ii.origin.distanceToSquared(yh)>(e.far-e.near)**2)return}if(xh.copy(h).invert(),Ii.copy(e.ray).applyMatrix4(xh),l.boundingBox!==null){if(Ii.intersectsBox(l.boundingBox)===!1)return}this._computeIntersections(e,r,Ii)}_computeIntersections(e,r,l){let c,h=this.geometry,u=this.material,d=h.index,f=h.attributes.position,p=h.attributes.uv,m=h.attributes.uv1,g=h.attributes.normal,{groups:x,drawRange:_}=h;if(d!==null)if(Array.isArray(u))for(let y=0,S=x.length;y<S;y++){let A=x[y],v=u[A.materialIndex],M=Math.max(A.start,_.start),w=Math.min(d.count,Math.min(A.start+A.count,_.start+_.count));for(let C=M,R=w;C<R;C+=3){let P=d.getX(C),D=d.getX(C+1),b=d.getX(C+2);if(c=io(this,v,e,l,p,m,g,P,D,b),c)c.faceIndex=Math.floor(C/3),c.face.materialIndex=A.materialIndex,r.push(c)}}else{let y=Math.max(0,_.start),S=Math.min(d.count,_.start+_.count);for(let A=y,v=S;A<v;A+=3){let M=d.getX(A),w=d.getX(A+1),C=d.getX(A+2);if(c=io(this,u,e,l,p,m,g,M,w,C),c)c.faceIndex=Math.floor(A/3),r.push(c)}}else if(f!==void 0)if(Array.isArray(u))for(let y=0,S=x.length;y<S;y++){let A=x[y],v=u[A.materialIndex],M=Math.max(A.start,_.start),w=Math.min(f.count,Math.min(A.start+A.count,_.start+_.count));for(let C=M,R=w;C<R;C+=3){let P=C,D=C+1,b=C+2;if(c=io(this,v,e,l,p,m,g,P,D,b),c)c.faceIndex=Math.floor(C/3),c.face.materialIndex=A.materialIndex,r.push(c)}}else{let y=Math.max(0,_.start),S=Math.min(f.count,_.start+_.count);for(let A=y,v=S;A<v;A+=3){let M=A,w=A+1,C=A+2;if(c=io(this,u,e,l,p,m,g,M,w,C),c)c.faceIndex=Math.floor(A/3),r.push(c)}}}}function em(e,r,l,c,h,u,d,f){let p;if(r.side===1)p=c.intersectTriangle(d,u,h,!0,f);else p=c.intersectTriangle(h,u,d,r.side===0,f);if(p===null)return null;no.copy(f),no.applyMatrix4(e.matrixWorld);let m=l.ray.origin.distanceTo(no);if(m<l.near||m>l.far)return null;return{distance:m,point:no.clone(),object:e}}function io(e,r,l,c,h,u,d,f,p,m){e.getVertexPosition(f,jr),e.getVertexPosition(p,Qr),e.getVertexPosition(m,eo);let g=em(e,r,l,c,jr,Qr,eo,vh);if(g){let x=new U;if(an.getBarycoord(vh,jr,Qr,eo,x),h)g.uv=an.getInterpolatedAttribute(h,f,p,m,x,new me);if(u)g.uv1=an.getInterpolatedAttribute(u,f,p,m,x,new me);if(d){if(g.normal=an.getInterpolatedAttribute(d,f,p,m,x,new U),g.normal.dot(c.direction)>0)g.normal.multiplyScalar(-1)}let _={a:f,b:p,c:m,normal:new U,materialIndex:0};an.getNormal(jr,Qr,eo,_.normal),g.face=_,g.barycoord=x}return g}var tr=new Mt,Sh=new Mt,Mh=new Mt,tm=new Mt,bh=new et,so=new U,La=new cn,Th=new et,Da=new Xi;class No extends dt{constructor(e,r){super(e,r);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new tn;this.boundingBox.makeEmpty();let r=e.getAttribute("position");for(let l=0;l<r.count;l++)this.getVertexPosition(l,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new cn;this.boundingSphere.makeEmpty();let r=e.getAttribute("position");for(let l=0;l<r.count;l++)this.getVertexPosition(l,so),this.boundingSphere.expandByPoint(so)}copy(e,r){return super.copy(e,r),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,r){let l=this.material,c=this.matrixWorld;if(l===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(La.copy(this.boundingSphere),La.applyMatrix4(c),e.ray.intersectsSphere(La)===!1)return;if(Th.copy(c).invert(),Da.copy(e.ray).applyMatrix4(Th),this.boundingBox!==null){if(Da.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,r,Da)}getVertexPosition(e,r){return super.getVertexPosition(e,r),this.applyBoneTransform(e,r),r}bind(e,r){if(this.skeleton=e,r===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),r=this.matrixWorld;this.bindMatrix.copy(r),this.bindMatrixInverse.copy(r).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,r=this.geometry.attributes.skinWeight;for(let l=0,c=r.count;l<c;l++){e.fromBufferAttribute(r,l);let h=1/e.manhattanLength();if(h!==1/0)e.multiplyScalar(h);else e.set(1,0,0,0);r.setXYZW(l,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,r){let l=this.skeleton,c=this.geometry;if(Sh.fromBufferAttribute(c.attributes.skinIndex,e),Mh.fromBufferAttribute(c.attributes.skinWeight,e),r.isVector4)tr.copy(r),r.set(0,0,0,0);else tr.set(r.x,r.y,r.z,1),r.set(0,0,0);tr.applyMatrix4(this.bindMatrix);for(let h=0;h<4;h++){let u=Mh.getComponent(h);if(u!==0){let d=Sh.getComponent(h);bh.multiplyMatrices(l.bones[d].matrixWorld,l.boneInverses[d]),r.addScaledVector(tm.copy(tr).applyMatrix4(bh),u)}}if(r.isVector4)r.w=tr.w;return r.applyMatrix4(this.bindMatrixInverse)}}class br extends vt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Tr extends Ft{constructor(e=null,r=1,l=1,c,h,u,d,f,p=1003,m=1003,g,x){super(null,u,d,f,p,m,c,h,g,x);this.isDataTexture=!0,this.image={data:e,width:r,height:l},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ah=new et,nm=new et;class Ar{constructor(e=[],r=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=r,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,r=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),r.length===0)this.calculateInverses();else if(e.length!==r.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let l=0,c=this.bones.length;l<c;l++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,r=this.bones.length;e<r;e++){let l=new et;if(this.bones[e])l.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(l)}}pose(){for(let e=0,r=this.bones.length;e<r;e++){let l=this.bones[e];if(l)l.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,r=this.bones.length;e<r;e++){let l=this.bones[e];if(l){if(l.parent&&l.parent.isBone)l.matrix.copy(l.parent.matrixWorld).invert(),l.matrix.multiply(l.matrixWorld);else l.matrix.copy(l.matrixWorld);l.matrix.decompose(l.position,l.quaternion,l.scale)}}}update(){let e=this.bones,r=this.boneInverses,l=this.boneMatrices,c=this.boneTexture;for(let h=0,u=e.length;h<u;h++){let d=e[h]?e[h].matrixWorld:nm;Ah.multiplyMatrices(d,r[h]),Ah.toArray(l,h*16)}if(c!==null)c.needsUpdate=!0}clone(){return new Ar(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let r=new Float32Array(e*e*4);r.set(this.boneMatrices);let l=new Tr(r,e,e,1023,1015);return l.needsUpdate=!0,this.boneMatrices=r,this.boneTexture=l,this}getBoneByName(e){for(let r=0,l=this.bones.length;r<l;r++){let c=this.bones[r];if(c.name===e)return c}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,r){this.uuid=e.uuid;for(let l=0,c=e.bones.length;l<c;l++){let h=e.bones[l],u=r[h];if(u===void 0)He("Skeleton: No bone found with UUID:",h),u=new br;this.bones.push(u),this.boneInverses.push(new et().fromArray(e.boneInverses[l]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let r=this.bones,l=this.boneInverses;for(let c=0,h=r.length;c<h;c++){let u=r[c];e.bones.push(u.uuid);let d=l[c];e.boneInverses.push(d.toArray())}return e}}class fi extends Ut{constructor(e,r,l,c=1){super(e,r,l);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=c}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var gs=new et,wh=new et,ro=[],Eh=new tn,im=new et,nr=new dt,ir=new cn;class Fs extends dt{constructor(e,r,l){super(e,r);this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(l*16),16),this.instanceColor=null,this.morphTexture=null,this.count=l,this.boundingBox=null,this.boundingSphere=null;for(let c=0;c<l;c++)this.setMatrixAt(c,im)}computeBoundingBox(){let e=this.geometry,r=this.count;if(this.boundingBox===null)this.boundingBox=new tn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let l=0;l<r;l++)this.getMatrixAt(l,gs),Eh.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,r=this.count;if(this.boundingSphere===null)this.boundingSphere=new cn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let l=0;l<r;l++)this.getMatrixAt(l,gs),ir.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(ir)}copy(e,r){return super.copy(e,r),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,r){if(this.instanceColor===null)return r.setRGB(1,1,1);else return r.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,r){return r.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,r){let l=r.morphTargetInfluences,c=this.morphTexture.source.data.data,h=l.length+1,u=e*h+1;for(let d=0;d<l.length;d++)l[d]=c[u+d]}raycast(e,r){let l=this.matrixWorld,c=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ir.copy(this.boundingSphere),ir.applyMatrix4(l),e.ray.intersectsSphere(ir)===!1)return;for(let h=0;h<c;h++){this.getMatrixAt(h,gs),wh.multiplyMatrices(l,gs),nr.matrixWorld=wh,nr.raycast(e,ro);for(let u=0,d=ro.length;u<d;u++){let f=ro[u];f.instanceId=h,f.object=this,r.push(f)}ro.length=0}}setColorAt(e,r){if(this.instanceColor===null)this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return r.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,r){return r.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,r){let l=r.morphTargetInfluences,c=l.length+1;if(this.morphTexture===null)this.morphTexture=new Tr(new Float32Array(c*this.count),c,this.count,1028,1015);let h=this.morphTexture.source.data.data,u=0;for(let p=0;p<l.length;p++)u+=l[p];let d=this.geometry.morphTargetsRelative?1:1-u,f=c*e;return h[f]=d,h.set(l,f+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Pi=new cn,sm=new me(0.5,0.5),oo=new U;class Fi{constructor(e=new fn,r=new fn,l=new fn,c=new fn,h=new fn,u=new fn){this.planes=[e,r,l,c,h,u]}set(e,r,l,c,h,u){let d=this.planes;return d[0].copy(e),d[1].copy(r),d[2].copy(l),d[3].copy(c),d[4].copy(h),d[5].copy(u),this}copy(e){let r=this.planes;for(let l=0;l<6;l++)r[l].copy(e.planes[l]);return this}setFromProjectionMatrix(e,r=2000,l=!1){let c=this.planes,h=e.elements,u=h[0],d=h[1],f=h[2],p=h[3],m=h[4],g=h[5],x=h[6],_=h[7],y=h[8],S=h[9],A=h[10],v=h[11],M=h[12],w=h[13],C=h[14],R=h[15];if(c[0].setComponents(p-u,_-m,v-y,R-M).normalize(),c[1].setComponents(p+u,_+m,v+y,R+M).normalize(),c[2].setComponents(p+d,_+g,v+S,R+w).normalize(),c[3].setComponents(p-d,_-g,v-S,R-w).normalize(),l)c[4].setComponents(f,x,A,C).normalize(),c[5].setComponents(p-f,_-x,v-A,R-C).normalize();else if(c[4].setComponents(p-f,_-x,v-A,R-C).normalize(),r===2000)c[5].setComponents(p+f,_+x,v+A,R+C).normalize();else if(r===2001)c[5].setComponents(f,x,A,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+r);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let r=e.geometry;if(r.boundingSphere===null)r.computeBoundingSphere();Pi.copy(r.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let r=sm.distanceTo(e.center);return Pi.radius=0.7071067811865476+r,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let r=this.planes,l=e.center,c=-e.radius;for(let h=0;h<6;h++)if(r[h].distanceToPoint(l)<c)return!1;return!0}intersectsBox(e){let r=this.planes;for(let l=0;l<6;l++){let c=r[l];if(oo.x=c.normal.x>0?e.max.x:e.min.x,oo.y=c.normal.y>0?e.max.y:e.min.y,oo.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let r=this.planes;for(let l=0;l<6;l++)if(r[l].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Rh=new et;class Fo{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let r=e.cameras,l=this._frustums;for(let c=0;c<r.length;c++){let h=r[c];if(Rh.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),l[c]===void 0)l[c]=new Fi;l[c].setFromProjectionMatrix(Rh,h.coordinateSystem,h.reversedDepth)}return this._count=r.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let r=this._frustums;for(let l=0;l<this._count;l++)if(r[l].intersectsObject(e))return!0;return!1}intersectsSprite(e){let r=this._frustums;for(let l=0;l<this._count;l++)if(r[l].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let r=this._frustums;for(let l=0;l<this._count;l++)if(r[l].intersectsSphere(e))return!0;return!1}intersectsBox(e){let r=this._frustums;for(let l=0;l<this._count;l++)if(r[l].intersectsBox(e))return!0;return!1}containsPoint(e){let r=this._frustums;for(let l=0;l<this._count;l++)if(r[l].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let r=this._frustums,l=e._frustums;for(let c=0;c<e._count;c++){if(r[c]===void 0)r[c]=new Fi;r[c].copy(l[c])}return this._count=e._count,this}clone(){return new Fo().copy(this)}}class wr extends Qt{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var go=new U,_o=new U,Ch=new et,sr=new Xi,ao=new cn,Na=new U,Ih=new U;class Us extends vt{constructor(e=new Pt,r=new wr){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=r,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,r){if(super.copy(e,r),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let r=e.attributes.position,l=[0];for(let c=1,h=r.count;c<h;c++)go.fromBufferAttribute(r,c-1),_o.fromBufferAttribute(r,c),l[c]=l[c-1],l[c]+=go.distanceTo(_o);e.setAttribute("lineDistance",new Ct(l,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,r){let l=this.geometry,c=this.matrixWorld,h=e.params.Line.threshold,u=l.drawRange;if(l.boundingSphere===null)l.computeBoundingSphere();if(ao.copy(l.boundingSphere),ao.applyMatrix4(c),ao.radius+=h,e.ray.intersectsSphere(ao)===!1)return;Ch.copy(c).invert(),sr.copy(e.ray).applyMatrix4(Ch);let d=h/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,m=l.index,x=l.attributes.position;if(m!==null){let _=Math.max(0,u.start),y=Math.min(m.count,u.start+u.count);for(let S=_,A=y-1;S<A;S+=p){let v=m.getX(S),M=m.getX(S+1),w=lo(this,e,sr,f,v,M,S);if(w)r.push(w)}if(this.isLineLoop){let S=m.getX(y-1),A=m.getX(_),v=lo(this,e,sr,f,S,A,y-1);if(v)r.push(v)}}else{let _=Math.max(0,u.start),y=Math.min(x.count,u.start+u.count);for(let S=_,A=y-1;S<A;S+=p){let v=lo(this,e,sr,f,S,S+1,S);if(v)r.push(v)}if(this.isLineLoop){let S=lo(this,e,sr,f,y-1,_,y-1);if(S)r.push(S)}}}updateMorphTargets(){let r=this.geometry.morphAttributes,l=Object.keys(r);if(l.length>0){let c=r[l[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=c.length;h<u;h++){let d=c[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}}function lo(e,r,l,c,h,u,d){let f=e.geometry.attributes.position;if(go.fromBufferAttribute(f,h),_o.fromBufferAttribute(f,u),l.distanceSqToSegment(go,_o,Na,Ih)>c)return;Na.applyMatrix4(e.matrixWorld);let m=r.ray.origin.distanceTo(Na);if(m<r.near||m>r.far)return;return{distance:m,point:Ih.clone().applyMatrix4(e.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:e}}var Ph=new U,Lh=new U;class Uo extends Us{constructor(e,r){super(e,r);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let r=e.attributes.position,l=[];for(let c=0,h=r.count;c<h;c+=2)Ph.fromBufferAttribute(r,c),Lh.fromBufferAttribute(r,c+1),l[c]=c===0?0:l[c-1],l[c+1]=l[c]+Ph.distanceTo(Lh);e.setAttribute("lineDistance",new Ct(l,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oo extends Us{constructor(e,r){super(e,r);this.isLineLoop=!0,this.type="LineLoop"}}class qi extends Qt{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Dh=new et,ka=new Xi,co=new cn,ho=new U;class Os extends vt{constructor(e=new Pt,r=new qi){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=r,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,r){if(super.copy(e,r),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,r){let l=this.geometry,c=this.matrixWorld,h=e.params.Points.threshold,u=l.drawRange;if(l.boundingSphere===null)l.computeBoundingSphere();if(co.copy(l.boundingSphere),co.applyMatrix4(c),co.radius+=h,e.ray.intersectsSphere(co)===!1)return;Dh.copy(c).invert(),ka.copy(e.ray).applyMatrix4(Dh);let d=h/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=l.index,g=l.attributes.position;if(p!==null){let x=Math.max(0,u.start),_=Math.min(p.count,u.start+u.count);for(let y=x,S=_;y<S;y++){let A=p.getX(y);ho.fromBufferAttribute(g,A),Nh(ho,A,f,c,e,r,this)}}else{let x=Math.max(0,u.start),_=Math.min(g.count,u.start+u.count);for(let y=x,S=_;y<S;y++)ho.fromBufferAttribute(g,y),Nh(ho,y,f,c,e,r,this)}}updateMorphTargets(){let r=this.geometry.morphAttributes,l=Object.keys(r);if(l.length>0){let c=r[l[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=c.length;h<u;h++){let d=c[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}}function Nh(e,r,l,c,h,u,d){let f=ka.distanceSqToPoint(e);if(f<l){let p=new U;ka.closestPointToPoint(e,p),p.applyMatrix4(c);let m=h.ray.origin.distanceTo(p);if(m<h.near||m>h.far)return;u.push({distance:m,distanceToRay:Math.sqrt(f),point:p,index:r,face:null,faceIndex:null,barycoord:null,object:d})}}class Bo extends Ft{constructor(e=[],r=301,l,c,h,u,d,f,p,m){super(e,r,l,c,h,u,d,f,p,m);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _i extends Ft{constructor(e,r,l=1014,c,h,u,d=1003,f=1003,p,m=1026,g=1){if(m!==1026&&m!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:e,height:r,depth:g};super(x,c,h,u,d,f,m,l,p);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let r=super.toJSON(e);return r.compareFunction=this.compareFunction,r}}class zo extends _i{constructor(e,r=1014,l=301,c,h,u=1003,d=1003,f,p=1026){let m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,r,l,c,h,u,d,f,p);this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ko extends Ft{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nn extends Pt{constructor(e=1,r=1,l=1,c=1,h=1,u=1){super();this.type="BoxGeometry",this.parameters={width:e,height:r,depth:l,widthSegments:c,heightSegments:h,depthSegments:u};let d=this;c=Math.floor(c),h=Math.floor(h),u=Math.floor(u);let f=[],p=[],m=[],g=[],x=0,_=0;y("z","y","x",-1,-1,l,r,e,u,h,0),y("z","y","x",1,-1,l,r,-e,u,h,1),y("x","z","y",1,1,e,l,r,c,u,2),y("x","z","y",1,-1,e,l,-r,c,u,3),y("x","y","z",1,-1,e,r,l,c,h,4),y("x","y","z",-1,-1,e,r,-l,c,h,5),this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(g,2));function y(S,A,v,M,w,C,R,P,D,b,I){let F=C/D,W=R/b,B=C/2,q=R/2,se=P/2,N=D+1,Q=b+1,ee=0,V=0,fe=new U;for(let J=0;J<Q;J++){let ne=J*W-q;for(let de=0;de<N;de++){let Ie=de*F-B;fe[S]=Ie*M,fe[A]=ne*w,fe[v]=se,p.push(fe.x,fe.y,fe.z),fe[S]=0,fe[A]=0,fe[v]=P>0?1:-1,m.push(fe.x,fe.y,fe.z),g.push(de/D),g.push(1-J/b),ee+=1}}for(let J=0;J<b;J++)for(let ne=0;ne<D;ne++){let de=x+ne+N*J,Ie=x+ne+N*(J+1),ie=x+(ne+1)+N*(J+1),ce=x+(ne+1)+N*J;f.push(de,Ie,ce),f.push(Ie,ie,ce),V+=6}d.addGroup(_,V,I),_+=V,x+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xi extends Pt{constructor(e=1,r=1,l=1,c=32,h=1,u=!1,d=0,f=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:r,height:l,radialSegments:c,heightSegments:h,openEnded:u,thetaStart:d,thetaLength:f};let p=this;c=Math.floor(c),h=Math.floor(h);let m=[],g=[],x=[],_=[],y=0,S=[],A=l/2,v=0;if(M(),u===!1){if(e>0)w(!0);if(r>0)w(!1)}this.setIndex(m),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(_,2));function M(){let C=new U,R=new U,P=0,D=(r-e)/l;for(let b=0;b<=h;b++){let I=[],F=b/h,W=F*(r-e)+e;for(let B=0;B<=c;B++){let q=B/c,se=q*f+d,N=Math.sin(se),Q=Math.cos(se);R.x=W*N,R.y=-F*l+A,R.z=W*Q,g.push(R.x,R.y,R.z),C.set(N,D,Q).normalize(),x.push(C.x,C.y,C.z),_.push(q,1-F),I.push(y++)}S.push(I)}for(let b=0;b<c;b++)for(let I=0;I<h;I++){let F=S[I][b],W=S[I+1][b],B=S[I+1][b+1],q=S[I][b+1];if(e>0||I!==0)m.push(F,W,q),P+=3;if(r>0||I!==h-1)m.push(W,B,q),P+=3}p.addGroup(v,P,0),v+=P}function w(C){let R=y,P=new me,D=new U,b=0,I=C===!0?e:r,F=C===!0?1:-1;for(let B=1;B<=c;B++)g.push(0,A*F,0),x.push(0,F,0),_.push(0.5,0.5),y++;let W=y;for(let B=0;B<=c;B++){let se=B/c*f+d,N=Math.cos(se),Q=Math.sin(se);D.x=I*Q,D.y=A*F,D.z=I*N,g.push(D.x,D.y,D.z),x.push(0,F,0),P.x=N*0.5+0.5,P.y=Q*0.5*F+0.5,_.push(P.x,P.y),y++}for(let B=0;B<c;B++){let q=R+B,se=W+B;if(C===!0)m.push(se,se+1,q);else m.push(se+1,se,q);b+=3}p.addGroup(v,b,C===!0?1:2),v+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Er extends xi{constructor(e=1,r=1,l=32,c=1,h=!1,u=0,d=Math.PI*2){super(0,e,r,l,c,h,u,d);this.type="ConeGeometry",this.parameters={radius:e,height:r,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Er(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,r){let l=this.getUtoTmapping(e);return this.getPoint(l,r)}getPoints(e=5){let r=[];for(let l=0;l<=e;l++)r.push(this.getPoint(l/e));return r}getSpacedPoints(e=5){let r=[];for(let l=0;l<=e;l++)r.push(this.getPointAt(l/e));return r}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let r=[],l,c=this.getPoint(0),h=0;r.push(0);for(let u=1;u<=e;u++)l=this.getPoint(u/e),h+=l.distanceTo(c),r.push(h),c=l;return this.cacheArcLengths=r,r}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,r=null){let l=this.getLengths(),c=0,h=l.length,u;if(r)u=r;else u=e*l[h-1];let d=0,f=h-1,p;while(d<=f)if(c=Math.floor(d+(f-d)/2),p=l[c]-u,p<0)d=c+1;else if(p>0)f=c-1;else{f=c;break}if(c=f,l[c]===u)return c/(h-1);let m=l[c],x=l[c+1]-m,_=(u-m)/x;return(c+_)/(h-1)}getTangent(e,r){let c=e-0.0001,h=e+0.0001;if(c<0)c=0;if(h>1)h=1;let u=this.getPoint(c),d=this.getPoint(h),f=r||(u.isVector2?new me:new U);return f.copy(d).sub(u).normalize(),f}getTangentAt(e,r){let l=this.getUtoTmapping(e);return this.getTangent(l,r)}computeFrenetFrames(e,r=!1){let l=new U,c=[],h=[],u=[],d=new U,f=new et;for(let _=0;_<=e;_++){let y=_/e;c[_]=this.getTangentAt(y,new U)}h[0]=new U,u[0]=new U;let p=Number.MAX_VALUE,m=Math.abs(c[0].x),g=Math.abs(c[0].y),x=Math.abs(c[0].z);if(m<=p)p=m,l.set(1,0,0);if(g<=p)p=g,l.set(0,1,0);if(x<=p)l.set(0,0,1);d.crossVectors(c[0],l).normalize(),h[0].crossVectors(c[0],d),u[0].crossVectors(c[0],h[0]);for(let _=1;_<=e;_++){if(h[_]=h[_-1].clone(),u[_]=u[_-1].clone(),d.crossVectors(c[_-1],c[_]),d.length()>Number.EPSILON){d.normalize();let y=Math.acos(ut(c[_-1].dot(c[_]),-1,1));h[_].applyMatrix4(f.makeRotationAxis(d,y))}u[_].crossVectors(c[_],h[_])}if(r===!0){let _=Math.acos(ut(h[0].dot(h[e]),-1,1));if(_/=e,c[0].dot(d.crossVectors(h[0],h[e]))>0)_=-_;for(let y=1;y<=e;y++)h[y].applyMatrix4(f.makeRotationAxis(c[y],_*y)),u[y].crossVectors(c[y],h[y])}return{tangents:c,normals:h,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Rr extends _n{constructor(e=0,r=0,l=1,c=1,h=0,u=Math.PI*2,d=!1,f=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=r,this.xRadius=l,this.yRadius=c,this.aStartAngle=h,this.aEndAngle=u,this.aClockwise=d,this.aRotation=f}getPoint(e,r=new me){let l=r,c=Math.PI*2,h=this.aEndAngle-this.aStartAngle,u=Math.abs(h)<Number.EPSILON;while(h<0)h+=c;while(h>c)h-=c;if(h<Number.EPSILON)if(u)h=0;else h=c;if(this.aClockwise===!0&&!u)if(h===c)h=-c;else h=h-c;let d=this.aStartAngle+e*h,f=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){let m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=f-this.aX,_=p-this.aY;f=x*m-_*g+this.aX,p=x*g+_*m+this.aY}return l.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ql extends Rr{constructor(e,r,l,c,h,u){super(e,r,l,l,c,h,u);this.isArcCurve=!0,this.type="ArcCurve"}}function ec(){let e=0,r=0,l=0,c=0;function h(u,d,f,p){e=u,r=f,l=-3*u+3*d-2*f-p,c=2*u-2*d+f+p}return{initCatmullRom:function(u,d,f,p,m){h(d,f,m*(f-u),m*(p-d))},initNonuniformCatmullRom:function(u,d,f,p,m,g,x){let _=(d-u)/m-(f-u)/(m+g)+(f-d)/g,y=(f-d)/g-(p-d)/(g+x)+(p-f)/x;_*=g,y*=g,h(d,f,_,y)},calc:function(u){let d=u*u,f=d*u;return e+r*u+l*d+c*f}}}var Fh=new U,Uh=new U,Fa=new ec,Ua=new ec,Oa=new ec;class tc extends _n{constructor(e=[],r=!1,l="centripetal",c=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=r,this.curveType=l,this.tension=c}getPoint(e,r=new U){let l=r,c=this.points,h=c.length,u=(h-(this.closed?0:1))*e,d=Math.floor(u),f=u-d;if(this.closed)d+=d>0?0:(Math.floor(Math.abs(d)/h)+1)*h;else if(f===0&&d===h-1)d=h-2,f=1;let p,m;if(this.closed||d>0)p=c[(d-1)%h];else Uh.subVectors(c[0],c[1]).add(c[0]),p=Uh;let g=c[d%h],x=c[(d+1)%h];if(this.closed||d+2<h)m=c[(d+2)%h];else Fh.subVectors(c[h-1],c[h-2]).add(c[h-1]),m=Fh;if(this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?0.5:0.25,y=Math.pow(p.distanceToSquared(g),_),S=Math.pow(g.distanceToSquared(x),_),A=Math.pow(x.distanceToSquared(m),_);if(S<0.0001)S=1;if(y<0.0001)y=S;if(A<0.0001)A=S;Fa.initNonuniformCatmullRom(p.x,g.x,x.x,m.x,y,S,A),Ua.initNonuniformCatmullRom(p.y,g.y,x.y,m.y,y,S,A),Oa.initNonuniformCatmullRom(p.z,g.z,x.z,m.z,y,S,A)}else if(this.curveType==="catmullrom")Fa.initCatmullRom(p.x,g.x,x.x,m.x,this.tension),Ua.initCatmullRom(p.y,g.y,x.y,m.y,this.tension),Oa.initCatmullRom(p.z,g.z,x.z,m.z,this.tension);return l.set(Fa.calc(f),Ua.calc(f),Oa.calc(f)),l}copy(e){super.copy(e),this.points=[];for(let r=0,l=e.points.length;r<l;r++){let c=e.points[r];this.points.push(c.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let r=0,l=this.points.length;r<l;r++){let c=this.points[r];e.points.push(c.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let r=0,l=e.points.length;r<l;r++){let c=e.points[r];this.points.push(new U().fromArray(c))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Oh(e,r,l,c,h){let u=(c-r)*0.5,d=(h-l)*0.5,f=e*e,p=e*f;return(2*l-2*c+u+d)*p+(-3*l+3*c-2*u-d)*f+u*e+l}function rm(e,r){let l=1-e;return l*l*r}function om(e,r){return 2*(1-e)*e*r}function am(e,r){return e*e*r}function cr(e,r,l,c){return rm(e,r)+om(e,l)+am(e,c)}function lm(e,r){let l=1-e;return l*l*l*r}function cm(e,r){let l=1-e;return 3*l*l*e*r}function hm(e,r){return 3*(1-e)*e*e*r}function um(e,r){return e*e*e*r}function hr(e,r,l,c,h){return lm(e,r)+cm(e,l)+hm(e,c)+um(e,h)}class Go extends _n{constructor(e=new me,r=new me,l=new me,c=new me){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=r,this.v2=l,this.v3=c}getPoint(e,r=new me){let l=r,c=this.v0,h=this.v1,u=this.v2,d=this.v3;return l.set(hr(e,c.x,h.x,u.x,d.x),hr(e,c.y,h.y,u.y,d.y)),l}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nc extends _n{constructor(e=new U,r=new U,l=new U,c=new U){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=r,this.v2=l,this.v3=c}getPoint(e,r=new U){let l=r,c=this.v0,h=this.v1,u=this.v2,d=this.v3;return l.set(hr(e,c.x,h.x,u.x,d.x),hr(e,c.y,h.y,u.y,d.y),hr(e,c.z,h.z,u.z,d.z)),l}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ho extends _n{constructor(e=new me,r=new me){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=r}getPoint(e,r=new me){let l=r;if(e===1)l.copy(this.v2);else l.copy(this.v2).sub(this.v1),l.multiplyScalar(e).add(this.v1);return l}getPointAt(e,r){return this.getPoint(e,r)}getTangent(e,r=new me){return r.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,r){return this.getTangent(e,r)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ic extends _n{constructor(e=new U,r=new U){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=r}getPoint(e,r=new U){let l=r;if(e===1)l.copy(this.v2);else l.copy(this.v2).sub(this.v1),l.multiplyScalar(e).add(this.v1);return l}getPointAt(e,r){return this.getPoint(e,r)}getTangent(e,r=new U){return r.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,r){return this.getTangent(e,r)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wo extends _n{constructor(e=new me,r=new me,l=new me){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=r,this.v2=l}getPoint(e,r=new me){let l=r,c=this.v0,h=this.v1,u=this.v2;return l.set(cr(e,c.x,h.x,u.x),cr(e,c.y,h.y,u.y)),l}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sc extends _n{constructor(e=new U,r=new U,l=new U){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=r,this.v2=l}getPoint(e,r=new U){let l=r,c=this.v0,h=this.v1,u=this.v2;return l.set(cr(e,c.x,h.x,u.x),cr(e,c.y,h.y,u.y),cr(e,c.z,h.z,u.z)),l}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vo extends _n{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,r=new me){let l=r,c=this.points,h=(c.length-1)*e,u=Math.floor(h),d=h-u,f=c[u===0?u:u-1],p=c[u],m=c[u>c.length-2?c.length-1:u+1],g=c[u>c.length-3?c.length-1:u+2];return l.set(Oh(d,f.x,p.x,m.x,g.x),Oh(d,f.y,p.y,m.y,g.y)),l}copy(e){super.copy(e),this.points=[];for(let r=0,l=e.points.length;r<l;r++){let c=e.points[r];this.points.push(c.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let r=0,l=this.points.length;r<l;r++){let c=this.points[r];e.points.push(c.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let r=0,l=e.points.length;r<l;r++){let c=e.points[r];this.points.push(new me().fromArray(c))}return this}}var Ga=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:tc,CubicBezierCurve:Go,CubicBezierCurve3:nc,EllipseCurve:Rr,LineCurve:Ho,LineCurve3:ic,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:sc,SplineCurve:Vo});class rc extends _n{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),r=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(r)){let l=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[l](r,e))}return this}getPoint(e,r){let l=e*this.getLength(),c=this.getCurveLengths(),h=0;while(h<c.length){if(c[h]>=l){let u=c[h]-l,d=this.curves[h],f=d.getLength(),p=f===0?0:1-u/f;return d.getPointAt(p,r)}h++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],r=0;for(let l=0,c=this.curves.length;l<c;l++)r+=this.curves[l].getLength(),e.push(r);return this.cacheLengths=e,e}getSpacedPoints(e=40){let r=[];for(let l=0;l<=e;l++)r.push(this.getPoint(l/e));if(this.autoClose)r.push(r[0]);return r}getPoints(e=12){let r=[],l;for(let c=0,h=this.curves;c<h.length;c++){let u=h[c],d=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,f=u.getPoints(d);for(let p=0;p<f.length;p++){let m=f[p];if(l&&l.equals(m))continue;r.push(m),l=m}}if(this.autoClose&&r.length>1&&!r[r.length-1].equals(r[0]))r.push(r[0]);return r}copy(e){super.copy(e),this.curves=[];for(let r=0,l=e.curves.length;r<l;r++){let c=e.curves[r];this.curves.push(c.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let r=0,l=this.curves.length;r<l;r++){let c=this.curves[r];e.curves.push(c.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let r=0,l=e.curves.length;r<l;r++){let c=e.curves[r];this.curves.push(new Ga[c.type]().fromJSON(c))}return this.cacheLengths=null,this}}class bs extends rc{constructor(e){super();if(this.type="Path",this.currentPoint=new me,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let r=1,l=e.length;r<l;r++)this.lineTo(e[r].x,e[r].y);return this}moveTo(e,r){return this.currentPoint.set(e,r),this}lineTo(e,r){let l=new Ho(this.currentPoint.clone(),new me(e,r));return this.curves.push(l),this.currentPoint.set(e,r),this}quadraticCurveTo(e,r,l,c){let h=new Wo(this.currentPoint.clone(),new me(e,r),new me(l,c));return this.curves.push(h),this.currentPoint.set(l,c),this}bezierCurveTo(e,r,l,c,h,u){let d=new Go(this.currentPoint.clone(),new me(e,r),new me(l,c),new me(h,u));return this.curves.push(d),this.currentPoint.set(h,u),this}splineThru(e){let r=[this.currentPoint.clone()].concat(e),l=new Vo(r);return this.curves.push(l),this.currentPoint.copy(e[e.length-1]),this}arc(e,r,l,c,h,u){let d=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+d,r+f,l,c,h,u),this}absarc(e,r,l,c,h,u){return this.absellipse(e,r,l,l,c,h,u),this}ellipse(e,r,l,c,h,u,d,f){let p=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+p,r+m,l,c,h,u,d,f),this}absellipse(e,r,l,c,h,u,d,f){let p=new Rr(e,r,l,c,h,u,d,f);if(this.curves.length>0){let g=p.getPoint(0);if(!g.equals(this.currentPoint))this.lineTo(g.x,g.y)}this.curves.push(p);let m=p.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yi extends bs{constructor(e){super(e);this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){let r=[];for(let l=0,c=this.holes.length;l<c;l++)r[l]=this.holes[l].getPoints(e);return r}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let r=0,l=e.holes.length;r<l;r++){let c=e.holes[r];this.holes.push(c.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let r=0,l=this.holes.length;r<l;r++){let c=this.holes[r];e.holes.push(c.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let r=0,l=e.holes.length;r<l;r++){let c=e.holes[r];this.holes.push(new bs().fromJSON(c))}return this}}function dm(e,r,l=2){let c=r&&r.length,h=c?r[0]*l:e.length,u=Ju(e,0,h,l,!0),d=[];if(!u||u.next===u.prev)return d;let f,p,m;if(c)u=_m(e,r,u,l);if(e.length>80*l){f=e[0],p=e[1];let g=f,x=p;for(let _=l;_<h;_+=l){let y=e[_],S=e[_+1];if(y<f)f=y;if(S<p)p=S;if(y>g)g=y;if(S>x)x=S}m=Math.max(g-f,x-p),m=m!==0?32767/m:0}return dr(u,d,l,f,p,m,0),d}function Ju(e,r,l,c,h){let u;if(h===Rm(e,r,l,c)>0)for(let d=r;d<l;d+=c)u=Bh(d/c|0,e[d],e[d+1],u);else for(let d=l-c;d>=r;d-=c)u=Bh(d/c|0,e[d],e[d+1],u);if(u&&Ts(u,u.next))pr(u),u=u.next;return u}function Ui(e,r){if(!e)return e;if(!r)r=e;let l=e,c;do if(c=!1,!l.steiner&&(Ts(l,l.next)||Et(l.prev,l,l.next)===0)){if(pr(l),l=r=l.prev,l===l.next)break;c=!0}else l=l.next;while(c||l!==r);return r}function dr(e,r,l,c,h,u,d){if(!e)return;if(!d&&u)Mm(e,c,h,u);let f=e;while(e.prev!==e.next){let p=e.prev,m=e.next;if(u?pm(e,c,h,u):fm(e)){r.push(p.i,e.i,m.i),pr(e),e=m.next,f=m.next;continue}if(e=m,e===f){if(!d)dr(Ui(e),r,l,c,h,u,1);else if(d===1)e=mm(Ui(e),r),dr(e,r,l,c,h,u,2);else if(d===2)gm(e,r,l,c,h,u);break}}}function fm(e){let r=e.prev,l=e,c=e.next;if(Et(r,l,c)>=0)return!1;let h=r.x,u=l.x,d=c.x,f=r.y,p=l.y,m=c.y,g=Math.min(h,u,d),x=Math.min(f,p,m),_=Math.max(h,u,d),y=Math.max(f,p,m),S=c.next;while(S!==r){if(S.x>=g&&S.x<=_&&S.y>=x&&S.y<=y&&rr(h,f,u,p,d,m,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function pm(e,r,l,c){let h=e.prev,u=e,d=e.next;if(Et(h,u,d)>=0)return!1;let f=h.x,p=u.x,m=d.x,g=h.y,x=u.y,_=d.y,y=Math.min(f,p,m),S=Math.min(g,x,_),A=Math.max(f,p,m),v=Math.max(g,x,_),M=Ha(y,S,r,l,c),w=Ha(A,v,r,l,c),{prevZ:C,nextZ:R}=e;while(C&&C.z>=M&&R&&R.z<=w){if(C.x>=y&&C.x<=A&&C.y>=S&&C.y<=v&&C!==h&&C!==d&&rr(f,g,p,x,m,_,C.x,C.y)&&Et(C.prev,C,C.next)>=0)return!1;if(C=C.prevZ,R.x>=y&&R.x<=A&&R.y>=S&&R.y<=v&&R!==h&&R!==d&&rr(f,g,p,x,m,_,R.x,R.y)&&Et(R.prev,R,R.next)>=0)return!1;R=R.nextZ}while(C&&C.z>=M){if(C.x>=y&&C.x<=A&&C.y>=S&&C.y<=v&&C!==h&&C!==d&&rr(f,g,p,x,m,_,C.x,C.y)&&Et(C.prev,C,C.next)>=0)return!1;C=C.prevZ}while(R&&R.z<=w){if(R.x>=y&&R.x<=A&&R.y>=S&&R.y<=v&&R!==h&&R!==d&&rr(f,g,p,x,m,_,R.x,R.y)&&Et(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function mm(e,r){let l=e;do{let c=l.prev,h=l.next.next;if(!Ts(c,h)&&Qu(c,l,l.next,h)&&fr(c,h)&&fr(h,c))r.push(c.i,l.i,h.i),pr(l),pr(l.next),l=e=h;l=l.next}while(l!==e);return Ui(l)}function gm(e,r,l,c,h,u){let d=e;do{let f=d.next.next;while(f!==d.prev){if(d.i!==f.i&&Am(d,f)){let p=ed(d,f);d=Ui(d,d.next),p=Ui(p,p.next),dr(d,r,l,c,h,u,0),dr(p,r,l,c,h,u,0);return}f=f.next}d=d.next}while(d!==e)}function _m(e,r,l,c){let h=[];for(let u=0,d=r.length;u<d;u++){let f=r[u]*c,p=u<d-1?r[u+1]*c:e.length,m=Ju(e,f,p,c,!1);if(m===m.next)m.steiner=!0;h.push(Tm(m))}h.sort(xm);for(let u=0;u<h.length;u++)l=ym(h[u],l);return l}function xm(e,r){let l=e.x-r.x;if(l===0){if(l=e.y-r.y,l===0){let c=(e.next.y-e.y)/(e.next.x-e.x),h=(r.next.y-r.y)/(r.next.x-r.x);l=c-h}}return l}function ym(e,r){let l=vm(e,r);if(!l)return r;let c=ed(l,e);return Ui(c,c.next),Ui(l,l.next)}function vm(e,r){let l=r,{x:c,y:h}=e,u=-1/0,d;if(Ts(e,l))return l;do{if(Ts(e,l.next))return l.next;else if(h<=l.y&&h>=l.next.y&&l.next.y!==l.y){let x=l.x+(h-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(x<=c&&x>u){if(u=x,d=l.x<l.next.x?l:l.next,x===c)return d}}l=l.next}while(l!==r);if(!d)return null;let f=d,p=d.x,m=d.y,g=1/0;l=d;do{if(c>=l.x&&l.x>=p&&c!==l.x&&ju(h<m?c:u,h,p,m,h<m?u:c,h,l.x,l.y)){let x=Math.abs(h-l.y)/(c-l.x);if(fr(l,e)&&(x<g||x===g&&(l.x>d.x||l.x===d.x&&Sm(d,l))))d=l,g=x}l=l.next}while(l!==f);return d}function Sm(e,r){return Et(e.prev,e,r.prev)<0&&Et(r.next,e,e.next)<0}function Mm(e,r,l,c){let h=e;do{if(h.z===0)h.z=Ha(h.x,h.y,r,l,c);h.prevZ=h.prev,h.nextZ=h.next,h=h.next}while(h!==e);h.prevZ.nextZ=null,h.prevZ=null,bm(h)}function bm(e){let r,l=1;do{let c=e,h;e=null;let u=null;r=0;while(c){r++;let d=c,f=0;for(let m=0;m<l;m++)if(f++,d=d.nextZ,!d)break;let p=l;while(f>0||p>0&&d){if(f!==0&&(p===0||!d||c.z<=d.z))h=c,c=c.nextZ,f--;else h=d,d=d.nextZ,p--;if(u)u.nextZ=h;else e=h;h.prevZ=u,u=h}c=d}u.nextZ=null,l*=2}while(r>1);return e}function Ha(e,r,l,c,h){return e=(e-l)*h|0,r=(r-c)*h|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e|r<<1}function Tm(e){let r=e,l=e;do{if(r.x<l.x||r.x===l.x&&r.y<l.y)l=r;r=r.next}while(r!==e);return l}function ju(e,r,l,c,h,u,d,f){return(h-d)*(r-f)>=(e-d)*(u-f)&&(e-d)*(c-f)>=(l-d)*(r-f)&&(l-d)*(u-f)>=(h-d)*(c-f)}function rr(e,r,l,c,h,u,d,f){return!(e===d&&r===f)&&ju(e,r,l,c,h,u,d,f)}function Am(e,r){return e.next.i!==r.i&&e.prev.i!==r.i&&!wm(e,r)&&(fr(e,r)&&fr(r,e)&&Em(e,r)&&(Et(e.prev,e,r.prev)||Et(e,r.prev,r))||Ts(e,r)&&Et(e.prev,e,e.next)>0&&Et(r.prev,r,r.next)>0)}function Et(e,r,l){return(r.y-e.y)*(l.x-r.x)-(r.x-e.x)*(l.y-r.y)}function Ts(e,r){return e.x===r.x&&e.y===r.y}function Qu(e,r,l,c){let h=fo(Et(e,r,l)),u=fo(Et(e,r,c)),d=fo(Et(l,c,e)),f=fo(Et(l,c,r));if(h!==u&&d!==f)return!0;if(h===0&&uo(e,l,r))return!0;if(u===0&&uo(e,c,r))return!0;if(d===0&&uo(l,e,c))return!0;if(f===0&&uo(l,r,c))return!0;return!1}function uo(e,r,l){return r.x<=Math.max(e.x,l.x)&&r.x>=Math.min(e.x,l.x)&&r.y<=Math.max(e.y,l.y)&&r.y>=Math.min(e.y,l.y)}function fo(e){return e>0?1:e<0?-1:0}function wm(e,r){let l=e;do{if(l.i!==e.i&&l.next.i!==e.i&&l.i!==r.i&&l.next.i!==r.i&&Qu(l,l.next,e,r))return!0;l=l.next}while(l!==e);return!1}function fr(e,r){return Et(e.prev,e,e.next)<0?Et(e,r,e.next)>=0&&Et(e,e.prev,r)>=0:Et(e,r,e.prev)<0||Et(e,e.next,r)<0}function Em(e,r){let l=e,c=!1,h=(e.x+r.x)/2,u=(e.y+r.y)/2;do{if(l.y>u!==l.next.y>u&&l.next.y!==l.y&&h<(l.next.x-l.x)*(u-l.y)/(l.next.y-l.y)+l.x)c=!c;l=l.next}while(l!==e);return c}function ed(e,r){let l=Wa(e.i,e.x,e.y),c=Wa(r.i,r.x,r.y),h=e.next,u=r.prev;return e.next=r,r.prev=e,l.next=h,h.prev=l,c.next=l,l.prev=c,u.next=c,c.prev=u,c}function Bh(e,r,l,c){let h=Wa(e,r,l);if(!c)h.prev=h,h.next=h;else h.next=c.next,h.prev=c,c.next.prev=h,c.next=h;return h}function pr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Wa(e,r,l){return{i:e,x:r,y:l,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(e,r,l,c){let h=0;for(let u=r,d=l-c;u<l;u+=c)h+=(e[d]-e[u])*(e[u+1]+e[d+1]),d=u;return h}class td{static triangulate(e,r,l=2){return dm(e,r,l)}}class Li{static area(e){let r=e.length,l=0;for(let c=r-1,h=0;h<r;c=h++)l+=e[c].x*e[h].y-e[h].x*e[c].y;return l*0.5}static isClockWise(e){return Li.area(e)<0}static triangulateShape(e,r){let l=[],c=[],h=[];zh(e),kh(l,e);let u=e.length;r.forEach(zh);for(let f=0;f<r.length;f++)c.push(u),u+=r[f].length,kh(l,r[f]);let d=td.triangulate(l,c);for(let f=0;f<d.length;f+=3)h.push(d.slice(f,f+3));return h}}function zh(e){let r=e.length;if(r>2&&e[r-1].equals(e[0]))e.pop()}function kh(e,r){for(let l=0;l<r.length;l++)e.push(r[l].x),e.push(r[l].y)}class $i extends Pt{constructor(e=new Yi([new me(0.5,0.5),new me(-0.5,0.5),new me(-0.5,-0.5),new me(0.5,-0.5)]),r={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:r},e=Array.isArray(e)?e:[e];let l=this,c=[],h=[];for(let d=0,f=e.length;d<f;d++){let p=e[d];u(p)}this.setAttribute("position",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2)),this.computeVertexNormals();function u(d){let f=[],p=r.curveSegments!==void 0?r.curveSegments:12,m=r.steps!==void 0?r.steps:1,g=r.depth!==void 0?r.depth:1,x=r.bevelEnabled!==void 0?r.bevelEnabled:!0,_=r.bevelThickness!==void 0?r.bevelThickness:0.2,y=r.bevelSize!==void 0?r.bevelSize:_-0.1,S=r.bevelOffset!==void 0?r.bevelOffset:0,A=r.bevelSegments!==void 0?r.bevelSegments:3,v=r.extrudePath,M=r.UVGenerator!==void 0?r.UVGenerator:Cm,w,C=!1,R,P,D,b;if(v){w=v.getSpacedPoints(m),C=!0,x=!1;let ae=v.isCatmullRomCurve3?v.closed:!1;R=v.computeFrenetFrames(m,ae),P=new U,D=new U,b=new U}if(!x)A=0,_=0,y=0,S=0;let I=d.extractPoints(p),{shape:F,holes:W}=I;if(!Li.isClockWise(F)){F=F.reverse();for(let ae=0,ge=W.length;ae<ge;ae++){let pe=W[ae];if(Li.isClockWise(pe))W[ae]=pe.reverse()}}function q(ae){let Ne=ae[0];for(let Re=1;Re<=ae.length;Re++){let Ye=Re%ae.length,Ve=ae[Ye],ot=Ve.x-Ne.x,lt=Ve.y-Ne.y,gt=ot*ot+lt*lt,k=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Ne.x),Math.abs(Ne.y)),It=0.000000000000000000010000000000000001*k*k;if(gt<=It){ae.splice(Ye,1),Re--;continue}Ne=Ve}}q(F),W.forEach(q);let se=W.length,N=F;for(let ae=0;ae<se;ae++){let ge=W[ae];F=F.concat(ge)}function Q(ae,ge,pe){if(!ge)Je("ExtrudeGeometry: vec does not exist");return ae.clone().addScaledVector(ge,pe)}let ee=F.length;function V(ae,ge,pe){let Ne,Re,Ye,Ve=ae.x-ge.x,ot=ae.y-ge.y,lt=pe.x-ae.x,gt=pe.y-ae.y,k=Ve*Ve+ot*ot,It=Ve*gt-ot*lt;if(Math.abs(It)>Number.EPSILON){let nt=Math.sqrt(k),G=Math.sqrt(lt*lt+gt*gt),Z=ge.x-ot/nt,xe=ge.y+Ve/nt,he=pe.x-gt/G,Fe=pe.y+lt/G,je=((he-Z)*gt-(Fe-xe)*lt)/(Ve*gt-ot*lt);Ne=Z+Ve*je-ae.x,Re=xe+ot*je-ae.y;let L=Ne*Ne+Re*Re;if(L<=2)return new me(Ne,Re);else Ye=Math.sqrt(L/2)}else{let nt=!1;if(Ve>Number.EPSILON){if(lt>Number.EPSILON)nt=!0}else if(Ve<-Number.EPSILON){if(lt<-Number.EPSILON)nt=!0}else if(Math.sign(ot)===Math.sign(gt))nt=!0;if(nt)Ne=-ot,Re=Ve,Ye=Math.sqrt(k);else Ne=Ve,Re=ot,Ye=Math.sqrt(k/2)}return new me(Ne/Ye,Re/Ye)}let fe=[];for(let ae=0,ge=N.length,pe=ge-1,Ne=ae+1;ae<ge;ae++,pe++,Ne++){if(pe===ge)pe=0;if(Ne===ge)Ne=0;fe[ae]=V(N[ae],N[pe],N[Ne])}let J=[],ne,de=fe.concat();for(let ae=0,ge=se;ae<ge;ae++){let pe=W[ae];ne=[];for(let Ne=0,Re=pe.length,Ye=Re-1,Ve=Ne+1;Ne<Re;Ne++,Ye++,Ve++){if(Ye===Re)Ye=0;if(Ve===Re)Ve=0;ne[Ne]=V(pe[Ne],pe[Ye],pe[Ve])}J.push(ne),de=de.concat(ne)}let Ie;if(A===0)Ie=Li.triangulateShape(N,W);else{let ae=[],ge=[];for(let pe=0;pe<A;pe++){let Ne=pe/A,Re=_*Math.cos(Ne*Math.PI/2),Ye=y*Math.sin(Ne*Math.PI/2)+S;for(let Ve=0,ot=N.length;Ve<ot;Ve++){let lt=Q(N[Ve],fe[Ve],Ye);if(Ee(lt.x,lt.y,-Re),Ne===0)ae.push(lt)}for(let Ve=0,ot=se;Ve<ot;Ve++){let lt=W[Ve];ne=J[Ve];let gt=[];for(let k=0,It=lt.length;k<It;k++){let nt=Q(lt[k],ne[k],Ye);if(Ee(nt.x,nt.y,-Re),Ne===0)gt.push(nt)}if(Ne===0)ge.push(gt)}}Ie=Li.triangulateShape(ae,ge)}let ie=Ie.length,ce=y+S;for(let ae=0;ae<ee;ae++){let ge=x?Q(F[ae],de[ae],ce):F[ae];if(!C)Ee(ge.x,ge.y,0);else D.copy(R.normals[0]).multiplyScalar(ge.x),P.copy(R.binormals[0]).multiplyScalar(ge.y),b.copy(w[0]).add(D).add(P),Ee(b.x,b.y,b.z)}for(let ae=1;ae<=m;ae++)for(let ge=0;ge<ee;ge++){let pe=x?Q(F[ge],de[ge],ce):F[ge];if(!C)Ee(pe.x,pe.y,g/m*ae);else D.copy(R.normals[ae]).multiplyScalar(pe.x),P.copy(R.binormals[ae]).multiplyScalar(pe.y),b.copy(w[ae]).add(D).add(P),Ee(b.x,b.y,b.z)}for(let ae=A-1;ae>=0;ae--){let ge=ae/A,pe=_*Math.cos(ge*Math.PI/2),Ne=y*Math.sin(ge*Math.PI/2)+S;for(let Re=0,Ye=N.length;Re<Ye;Re++){let Ve=Q(N[Re],fe[Re],Ne);Ee(Ve.x,Ve.y,g+pe)}for(let Re=0,Ye=W.length;Re<Ye;Re++){let Ve=W[Re];ne=J[Re];for(let ot=0,lt=Ve.length;ot<lt;ot++){let gt=Q(Ve[ot],ne[ot],Ne);if(!C)Ee(gt.x,gt.y,g+pe);else Ee(gt.x,gt.y+w[m-1].y,w[m-1].x+pe)}}}Se(),Ue();function Se(){let ae=c.length/3;if(x){let ge=0,pe=ee*ge;for(let Ne=0;Ne<ie;Ne++){let Re=Ie[Ne];st(Re[2]+pe,Re[1]+pe,Re[0]+pe)}ge=m+A*2,pe=ee*ge;for(let Ne=0;Ne<ie;Ne++){let Re=Ie[Ne];st(Re[0]+pe,Re[1]+pe,Re[2]+pe)}}else{for(let ge=0;ge<ie;ge++){let pe=Ie[ge];st(pe[2],pe[1],pe[0])}for(let ge=0;ge<ie;ge++){let pe=Ie[ge];st(pe[0]+ee*m,pe[1]+ee*m,pe[2]+ee*m)}}l.addGroup(ae,c.length/3-ae,0)}function Ue(){let ae=c.length/3,ge=0;ke(N,ge),ge+=N.length;for(let pe=0,Ne=W.length;pe<Ne;pe++){let Re=W[pe];ke(Re,ge),ge+=Re.length}l.addGroup(ae,c.length/3-ae,1)}function ke(ae,ge){let pe=ae.length;while(--pe>=0){let Ne=pe,Re=pe-1;if(Re<0)Re=ae.length-1;for(let Ye=0,Ve=m+A*2;Ye<Ve;Ye++){let ot=ee*Ye,lt=ee*(Ye+1),gt=ge+Ne+ot,k=ge+Re+ot,It=ge+Re+lt,nt=ge+Ne+lt;Qe(gt,k,It,nt)}}}function Ee(ae,ge,pe){f.push(ae),f.push(ge),f.push(pe)}function st(ae,ge,pe){qe(ae),qe(ge),qe(pe);let Ne=c.length/3,Re=M.generateTopUV(l,c,Ne-3,Ne-2,Ne-1);rt(Re[0]),rt(Re[1]),rt(Re[2])}function Qe(ae,ge,pe,Ne){qe(ae),qe(ge),qe(Ne),qe(ge),qe(pe),qe(Ne);let Re=c.length/3,Ye=M.generateSideWallUV(l,c,Re-6,Re-3,Re-2,Re-1);rt(Ye[0]),rt(Ye[1]),rt(Ye[3]),rt(Ye[1]),rt(Ye[2]),rt(Ye[3])}function qe(ae){c.push(f[ae*3+0]),c.push(f[ae*3+1]),c.push(f[ae*3+2])}function rt(ae){h.push(ae.x),h.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),r=this.parameters.shapes,l=this.parameters.options;return Im(r,l,e)}static fromJSON(e,r){let l=[];for(let h=0,u=e.shapes.length;h<u;h++){let d=r[e.shapes[h]];l.push(d)}let c=e.options.extrudePath;if(c!==void 0)e.options.extrudePath=new Ga[c.type]().fromJSON(c);return new $i(l,e.options)}}var Cm={generateTopUV:function(e,r,l,c,h){let u=r[l*3],d=r[l*3+1],f=r[c*3],p=r[c*3+1],m=r[h*3],g=r[h*3+1];return[new me(u,d),new me(f,p),new me(m,g)]},generateSideWallUV:function(e,r,l,c,h,u){let d=r[l*3],f=r[l*3+1],p=r[l*3+2],m=r[c*3],g=r[c*3+1],x=r[c*3+2],_=r[h*3],y=r[h*3+1],S=r[h*3+2],A=r[u*3],v=r[u*3+1],M=r[u*3+2];if(Math.abs(f-g)<Math.abs(d-m))return[new me(d,1-p),new me(m,1-x),new me(_,1-S),new me(A,1-M)];else return[new me(f,1-p),new me(g,1-x),new me(y,1-S),new me(v,1-M)]}};function Im(e,r,l){if(l.shapes=[],Array.isArray(e))for(let c=0,h=e.length;c<h;c++){let u=e[c];l.shapes.push(u.uuid)}else l.shapes.push(e.uuid);if(l.options=Object.assign({},r),r.extrudePath!==void 0)l.options.extrudePath=r.extrudePath.toJSON();return l}class jn extends Pt{constructor(e=1,r=1,l=1,c=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:r,widthSegments:l,heightSegments:c};let h=e/2,u=r/2,d=Math.floor(l),f=Math.floor(c),p=d+1,m=f+1,g=e/d,x=r/f,_=[],y=[],S=[],A=[];for(let v=0;v<m;v++){let M=v*x-u;for(let w=0;w<p;w++){let C=w*g-h;y.push(C,-M,0),S.push(0,0,1),A.push(w/d),A.push(1-v/f)}}for(let v=0;v<f;v++)for(let M=0;M<d;M++){let w=M+p*v,C=M+p*(v+1),R=M+1+p*(v+1),P=M+1+p*v;_.push(w,C,P),_.push(C,R,P)}this.setIndex(_),this.setAttribute("position",new Ct(y,3)),this.setAttribute("normal",new Ct(S,3)),this.setAttribute("uv",new Ct(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zi extends Pt{constructor(e=1,r=0.4,l=12,c=48,h=Math.PI*2,u=0,d=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:r,radialSegments:l,tubularSegments:c,arc:h,thetaStart:u,thetaLength:d},l=Math.floor(l),c=Math.floor(c);let f=[],p=[],m=[],g=[],x=new U,_=new U,y=new U;for(let S=0;S<=l;S++){let A=u+S/l*d;for(let v=0;v<=c;v++){let M=v/c*h;_.x=(e+r*Math.cos(A))*Math.cos(M),_.y=(e+r*Math.cos(A))*Math.sin(M),_.z=r*Math.sin(A),p.push(_.x,_.y,_.z),x.x=e*Math.cos(M),x.y=e*Math.sin(M),y.subVectors(_,x).normalize(),m.push(y.x,y.y,y.z),g.push(v/c),g.push(S/l)}}for(let S=1;S<=l;S++)for(let A=1;A<=c;A++){let v=(c+1)*S+A-1,M=(c+1)*(S-1)+A-1,w=(c+1)*(S-1)+A,C=(c+1)*S+A;f.push(v,M,C),f.push(M,w,C)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ki(e){let r={};for(let l in e){r[l]={};for(let c in e[l]){let h=e[l][c];if(Gh(h))if(h.isRenderTargetTexture)He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),r[l][c]=null;else r[l][c]=h.clone();else if(Array.isArray(h))if(Gh(h[0])){let u=[];for(let d=0,f=h.length;d<f;d++)u[d]=h[d].clone();r[l][c]=u}else r[l][c]=h.slice();else r[l][c]=h}}return r}function Kt(e){let r={};for(let l=0;l<e.length;l++){let c=Ki(e[l]);for(let h in c)r[h]=c[h]}return r}function Gh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Pm(e){let r=[];for(let l=0;l<e.length;l++)r.push(e[l].clone());return r}function oc(e){let r=e.getRenderTarget();if(r===null)return e.outputColorSpace;if(r.isXRRenderTarget===!0)return r.texture.colorSpace;return ht.workingColorSpace}var nd={clone:Ki,merge:Kt},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Qt{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let r=super.toJSON(e);r.glslVersion=this.glslVersion,r.uniforms={};for(let c in this.uniforms){let u=this.uniforms[c].value;if(u&&u.isTexture)r.uniforms[c]={type:"t",value:u.toJSON(e).uuid};else if(u&&u.isColor)r.uniforms[c]={type:"c",value:u.getHex()};else if(u&&u.isVector2)r.uniforms[c]={type:"v2",value:u.toArray()};else if(u&&u.isVector3)r.uniforms[c]={type:"v3",value:u.toArray()};else if(u&&u.isVector4)r.uniforms[c]={type:"v4",value:u.toArray()};else if(u&&u.isMatrix3)r.uniforms[c]={type:"m3",value:u.toArray()};else if(u&&u.isMatrix4)r.uniforms[c]={type:"m4",value:u.toArray()};else r.uniforms[c]={value:u}}if(Object.keys(this.defines).length>0)r.defines=this.defines;r.vertexShader=this.vertexShader,r.fragmentShader=this.fragmentShader,r.lights=this.lights,r.clipping=this.clipping;let l={};for(let c in this.extensions)if(this.extensions[c]===!0)l[c]=!0;if(Object.keys(l).length>0)r.extensions=l;return r}fromJSON(e,r){if(super.fromJSON(e,r),e.uniforms!==void 0)for(let l in e.uniforms){let c=e.uniforms[l];switch(this.uniforms[l]={},c.type){case"t":this.uniforms[l].value=r[c.value]||null;break;case"c":this.uniforms[l].value=new Ke().setHex(c.value);break;case"v2":this.uniforms[l].value=new me().fromArray(c.value);break;case"v3":this.uniforms[l].value=new U().fromArray(c.value);break;case"v4":this.uniforms[l].value=new Mt().fromArray(c.value);break;case"m3":this.uniforms[l].value=new tt().fromArray(c.value);break;case"m4":this.uniforms[l].value=new et().fromArray(c.value);break;default:this.uniforms[l].value=c.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let l in e.extensions)this.extensions[l]=e.extensions[l];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ac extends Qn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class en extends Qt{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sn extends en{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(r){this.ior=(1+0.4*r)/(1-0.4*r)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xo extends Qt{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lc extends Qt{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cc extends Qt{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ui(e,r){if(!e||e.constructor===r)return e;if(typeof r.BYTES_PER_ELEMENT==="number")return new r(e);return Array.prototype.slice.call(e)}function or(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Nm(e){function r(h,u){return e[h]-e[u]}let l=e.length,c=Array(l);for(let h=0;h!==l;++h)c[h]=h;return c.sort(r),c}function Hh(e,r,l){let c=e.length,h=new e.constructor(c);for(let u=0,d=0;d!==c;++u){let f=l[u]*r;for(let p=0;p!==r;++p)h[d++]=e[f+p]}return h}function Fm(e,r,l,c){let h=1,u=e[0];while(u!==void 0&&u[c]===void 0)u=e[h++];if(u===void 0)return;let d=u[c];if(d===void 0)return;if(Array.isArray(d))do{if(d=u[c],d!==void 0)r.push(u.time),l.push(...d);u=e[h++]}while(u!==void 0);else if(d.toArray!==void 0)do{if(d=u[c],d!==void 0)r.push(u.time),d.toArray(l,l.length);u=e[h++]}while(u!==void 0);else do{if(d=u[c],d!==void 0)r.push(u.time),l.push(d);u=e[h++]}while(u!==void 0)}class ei{constructor(e,r,l,c){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=c!==void 0?c:new r.constructor(l),this.sampleValues=r,this.valueSize=l,this.settings=null,this.DefaultSettings_={}}evaluate(e){let r=this.parameterPositions,l=this._cachedIndex,c=r[l],h=r[l-1];n:{e:{let u;t:{i:if(!(e<c)){for(let d=l+2;;){if(c===void 0){if(e<h)break i;return l=r.length,this._cachedIndex=l,this.copySampleValue_(l-1)}if(l===d)break;if(h=c,c=r[++l],e<c)break e}u=r.length;break t}if(!(e>=h)){let d=r[1];if(e<d)l=2,h=d;for(let f=l-2;;){if(h===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===f)break;if(c=h,h=r[--l-1],e>=h)break e}u=l,l=0;break t}break n}while(l<u){let d=l+u>>>1;if(e<r[d])u=d;else l=d+1}if(c=r[l],h=r[l-1],h===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(c===void 0)return l=r.length,this._cachedIndex=l,this.copySampleValue_(l-1)}this._cachedIndex=l,this.intervalChanged_(l,h,c)}return this.interpolate_(l,h,e,c)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let r=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=e*c;for(let u=0;u!==c;++u)r[u]=l[h+u];return r}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class hc extends ei{constructor(e,r,l,c){super(e,r,l,c);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,r,l){let c=this.parameterPositions,h=e-2,u=e+1,d=c[h],f=c[u];if(d===void 0)switch(this.getSettings_().endingStart){case 2401:h=e,d=2*r-l;break;case 2402:h=c.length-2,d=r+c[h]-c[h+1];break;default:h=e,d=l}if(f===void 0)switch(this.getSettings_().endingEnd){case 2401:u=e,f=2*l-r;break;case 2402:u=1,f=l+c[1]-c[0];break;default:u=e-1,f=r}let p=(l-r)*0.5,m=this.valueSize;this._weightPrev=p/(r-d),this._weightNext=p/(f-l),this._offsetPrev=h*m,this._offsetNext=u*m}interpolate_(e,r,l,c){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=this._offsetPrev,g=this._offsetNext,x=this._weightPrev,_=this._weightNext,y=(l-r)/(c-r),S=y*y,A=S*y,v=-x*A+2*x*S-x*y,M=(1+x)*A+(-1.5-2*x)*S+(-0.5+x)*y+1,w=(-1-_)*A+(1.5+_)*S+0.5*y,C=_*A-_*S;for(let R=0;R!==d;++R)h[R]=v*u[m+R]+M*u[p+R]+w*u[f+R]+C*u[g+R];return h}}class uc extends ei{constructor(e,r,l,c){super(e,r,l,c)}interpolate_(e,r,l,c){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=(l-r)/(c-r),g=1-m;for(let x=0;x!==d;++x)h[x]=u[p+x]*g+u[f+x]*m;return h}}class dc extends ei{constructor(e,r,l,c){super(e,r,l,c)}interpolate_(e){return this.copySampleValue_(e-1)}}class fc extends ei{interpolate_(e,r,l,c){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=this.inTangents,g=this.outTangents;if(!m||!g){let y=(l-r)/(c-r),S=1-y;for(let A=0;A!==d;++A)h[A]=u[p+A]*S+u[f+A]*y;return h}let x=d*2,_=e-1;for(let y=0;y!==d;++y){let S=u[p+y],A=u[f+y],v=_*x+y*2,M=g[v],w=g[v+1],C=e*x+y*2,R=m[C],P=m[C+1],D=Om(l,r,M,R,c);h[y]=id(D,S,w,P,A)}return h}}function id(e,r,l,c,h){let u=1-e;return u*u*u*r+3*u*u*e*l+3*u*e*e*c+e*e*e*h}function Um(e,r,l,c,h){let u=1-e;return 3*u*u*(l-r)+6*u*e*(c-l)+3*e*e*(h-c)}function Om(e,r,l,c,h){let u=(e-r)/(h-r);for(let d=0;d<8;d++){let f=id(u,r,l,c,h)-e;if(Math.abs(f)<0.0000000001)break;let p=Um(u,r,l,c,h);if(Math.abs(p)<0.0000000001)break;u=Math.max(0,Math.min(1,u-f/p))}return u}class un{constructor(e,r,l,c){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(r===void 0||r.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ui(r,this.TimeBufferType),this.values=ui(l,this.ValueBufferType),this.setInterpolation(c||this.DefaultInterpolation)}static toJSON(e){let r=e.constructor,l;if(r.toJSON!==this.toJSON)l=r.toJSON(e);else{l={name:e.name,times:ui(e.times,Array),values:ui(e.values,Array)};let c=e.getInterpolation();if(c!==e.DefaultInterpolation)l.interpolation=c;if(or(e.settings))l.settings={inTangents:ui(e.settings.inTangents,Array),outTangents:ui(e.settings.outTangents,Array)}}return l.type=e.ValueTypeName,l}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let r=new fc(this.times,this.values,this.getValueSize(),e);if(this.settings)r.inTangents=this.settings.inTangents,r.outTangents=this.settings.outTangents;return r}setInterpolation(e){let r;switch(e){case 2300:r=this.InterpolantFactoryMethodDiscrete;break;case 2301:r=this.InterpolantFactoryMethodLinear;break;case 2302:r=this.InterpolantFactoryMethodSmooth;break;case 2303:r=this.InterpolantFactoryMethodBezier;break}if(r===void 0){let l="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(l);return He("KeyframeTrack:",l),this}return this.createInterpolant=r,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let r=this.times;for(let l=0,c=r.length;l!==c;++l)r[l]+=e;if(or(this.settings))Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let r=this.times;for(let l=0,c=r.length;l!==c;++l)r[l]*=e;if(or(this.settings))Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e)}return this}trim(e,r){let l=this.times,c=l.length,h=0,u=c-1;while(h!==c&&l[h]<e)++h;while(u!==-1&&l[u]>r)--u;if(++u,h!==0||u!==c){if(h>=u)u=Math.max(u,1),h=u-1;let d=this.getValueSize();this.times=l.slice(h,u),this.values=this.values.slice(h*d,u*d)}return this}validate(){let e=!0,r=this.getValueSize();if(r-Math.floor(r)!==0)Je("KeyframeTrack: Invalid value size in track.",this),e=!1;let l=this.times,c=this.values,h=l.length;if(h===0)Je("KeyframeTrack: Track is empty.",this),e=!1;let u=null;for(let d=0;d!==h;d++){let f=l[d];if(typeof f==="number"&&isNaN(f)){Je("KeyframeTrack: Time is not a valid number.",this,d,f),e=!1;break}if(u!==null&&u>f){Je("KeyframeTrack: Out of order keys.",this,d,f,u),e=!1;break}u=f}if(c!==void 0){if(Mp(c))for(let d=0,f=c.length;d!==f;++d){let p=c[d];if(isNaN(p)){Je("KeyframeTrack: Value is not a valid number.",this,d,p),e=!1;break}}}return e}optimize(){let e=this.times.slice(),r=this.values.slice(),l=this.getValueSize(),c=this.getInterpolation()===2302,h=e.length-1,u=1;for(let d=1;d<h;++d){let f=!1,p=e[d],m=e[d+1];if(p!==m&&(d!==1||p!==e[0]))if(!c){let g=d*l,x=g-l,_=g+l;for(let y=0;y!==l;++y){let S=r[g+y];if(S!==r[x+y]||S!==r[_+y]){f=!0;break}}}else f=!0;if(f){if(d!==u){e[u]=e[d];let g=d*l,x=u*l;for(let _=0;_!==l;++_)r[x+_]=r[g+_]}++u}}if(h>0){e[u]=e[h];for(let d=h*l,f=u*l,p=0;p!==l;++p)r[f+p]=r[d+p];++u}if(u!==e.length)this.times=e.slice(0,u),this.values=r.slice(0,u*l);else this.times=e,this.values=r;return this}clone(){let e=this.times.slice(),r=this.values.slice(),c=new this.constructor(this.name,e,r);if(c.createInterpolant=this.createInterpolant,or(this.settings))c.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return c}}function Wh(e,r){for(let l=0,c=e.length;l!==c;l+=2)e[l]+=r}function Vh(e,r){for(let l=0,c=e.length;l!==c;l+=2)e[l]*=r}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=2301;class yi extends un{constructor(e,r,l){super(e,r,l)}}yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=2300;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;class qo extends un{constructor(e,r,l,c){super(e,r,l,c)}}qo.prototype.ValueTypeName="color";class vi extends un{constructor(e,r,l,c){super(e,r,l,c)}}vi.prototype.ValueTypeName="number";class pc extends ei{constructor(e,r,l,c){super(e,r,l,c)}interpolate_(e,r,l,c){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=(l-r)/(c-r),p=e*d;for(let m=p+d;p!==m;p+=4)mn.slerpFlat(h,0,u,p-d,u,p,f);return h}}class Si extends un{constructor(e,r,l,c){super(e,r,l,c)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}}Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;class Mi extends un{constructor(e,r,l){super(e,r,l)}}Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=2300;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ji extends un{constructor(e,r,l,c){super(e,r,l,c)}}Ji.prototype.ValueTypeName="vector";class Yo{constructor(e="",r=-1,l=[],c=2500){if(this.name=e,this.tracks=l,this.duration=r,this.blendMode=c,this.uuid=En(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let r=[],l=e.tracks,c=1/(e.fps||1);for(let u=0,d=l.length;u!==d;++u)r.push(zm(l[u]).scale(c));let h=new this(e.name,e.duration,r,e.blendMode);return h.uuid=e.uuid,h.userData=JSON.parse(e.userData||"{}"),h}static toJSON(e){let r=[],l=e.tracks,c={name:e.name,duration:e.duration,tracks:r,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let h=0,u=l.length;h!==u;++h)r.push(un.toJSON(l[h]));return c}static CreateFromMorphTargetSequence(e,r,l,c){let h=r.length,u=[];for(let d=0;d<h;d++){let f=[],p=[];f.push((d+h-1)%h,d,(d+1)%h),p.push(0,1,0);let m=Nm(f);if(f=Hh(f,1,m),p=Hh(p,1,m),!c&&f[0]===0)f.push(h),p.push(p[0]);u.push(new vi(".morphTargetInfluences["+r[d].name+"]",f,p).scale(1/l))}return new this(e,-1,u)}static findByName(e,r){let l=e;if(!Array.isArray(e)){let c=e;l=c.geometry&&c.geometry.animations||c.animations}for(let c=0;c<l.length;c++)if(l[c].name===r)return l[c];return null}static CreateClipsFromMorphTargetSequences(e,r,l){let c={},h=/^([\w-]*?)([\d]+)$/;for(let d=0,f=e.length;d<f;d++){let p=e[d],m=p.name.match(h);if(m&&m.length>1){let g=m[1],x=c[g];if(!x)c[g]=x=[];x.push(p)}}let u=[];for(let d in c)u.push(this.CreateFromMorphTargetSequence(d,c[d],r,l));return u}resetDuration(){let e=this.tracks,r=0;for(let l=0,c=e.length;l!==c;++l){let h=this.tracks[l];r=Math.max(r,h.times[h.times.length-1])}return this.duration=r,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let r=0;r<this.tracks.length;r++)e=e&&this.tracks[r].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let l=0;l<this.tracks.length;l++)e.push(this.tracks[l].clone());let r=new this.constructor(this.name,this.duration,e,this.blendMode);return r.userData=JSON.parse(JSON.stringify(this.userData)),r}toJSON(){return this.constructor.toJSON(this)}}function Bm(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return qo;case"quaternion":return Si;case"bool":case"boolean":return yi;case"string":return Mi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function zm(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let r=Bm(e.type);if(e.times===void 0){let c=[],h=[];Fm(e.keys,c,h,"value"),e.times=c,e.values=h}let l;if(r.parse!==void 0)l=r.parse(e);else l=new r(e.name,e.times,e.values,e.interpolation);if(or(e.settings))l.settings={inTangents:ui(e.settings.inTangents,Float32Array),outTangents:ui(e.settings.outTangents,Float32Array)};return l}var In={enabled:!1,files:{},add:function(e,r){if(this.enabled===!1)return;if(Xh(e))return;this.files[e]=r},get:function(e){if(this.enabled===!1)return;if(Xh(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Xh(e){try{let r=e.slice(e.indexOf(":")+1);return new URL(r).protocol==="blob:"}catch(r){return!1}}class mc{constructor(e,r,l){let c=this,h=!1,u=0,d=0,f=void 0,p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=r,this.onError=l,this._abortController=null,this.itemStart=function(m){if(d++,h===!1){if(c.onStart!==void 0)c.onStart(m,u,d)}h=!0},this.itemEnd=function(m){if(u++,c.onProgress!==void 0)c.onProgress(m,u,d);if(u===d){if(h=!1,c.onLoad!==void 0)c.onLoad()}},this.itemError=function(m){if(c.onError!==void 0)c.onError(m)},this.resolveURL=function(m){if(m=m.normalize("NFC"),f)return f(m);return m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,g){return p.push(m,g),this},this.removeHandler=function(m){let g=p.indexOf(m);if(g!==-1)p.splice(g,2);return this},this.getHandler=function(m){for(let g=0,x=p.length;g<x;g+=2){let _=p[g],y=p[g+1];if(_.global)_.lastIndex=0;if(_.test(m))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var sd=new mc;class ti{constructor(e){if(this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,r){let l=this;return new Promise(function(c,h){l.load(e,c,r,h)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn={};class rd extends Error{constructor(e,r){super(e);this.response=r}}class Cr extends ti{constructor(e){super(e);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,r,l,c){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let h=In.get(`file:${e}`);if(h!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(r)r(h);this.manager.itemEnd(e)},0);return}if(qn[e]!==void 0){qn[e].push({onLoad:r,onProgress:l,onError:c});return}qn[e]=[],qn[e].push({onLoad:r,onProgress:l,onError:c});let u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),d=this.mimeType,f=this.responseType;fetch(u).then((p)=>{if(p.status===200||p.status===0){if(p.status===0)He("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||p.body===void 0||p.body.getReader===void 0)return p;let m=qn[e],g=p.body.getReader(),x=p.headers.get("X-File-Size")||p.headers.get("Content-Length"),_=x?parseInt(x):0,y=_!==0,S=0,A=new ReadableStream({start(v){M();function M(){g.read().then(({done:w,value:C})=>{if(w)v.close();else{S+=C.byteLength;let R=new ProgressEvent("progress",{lengthComputable:y,loaded:S,total:_});for(let P=0,D=m.length;P<D;P++){let b=m[P];if(b.onProgress)b.onProgress(R)}v.enqueue(C),M()}},(w)=>{v.error(w)})}}});return new Response(A)}else throw new rd(`fetch for "${p.url}" responded with ${p.status}: ${p.statusText}`,p)}).then((p)=>{switch(f){case"arraybuffer":return p.arrayBuffer();case"blob":return p.blob();case"document":return p.text().then((m)=>new DOMParser().parseFromString(m,d));case"json":return p.json();default:if(d==="")return p.text();else{let g=/charset="?([^;"\s]*)"?/i.exec(d),x=g&&g[1]?g[1].toLowerCase():void 0,_=new TextDecoder(x);return p.arrayBuffer().then((y)=>_.decode(y))}}}).then((p)=>{In.add(`file:${e}`,p);let m=qn[e];delete qn[e];for(let g=0,x=m.length;g<x;g++){let _=m[g];if(_.onLoad)_.onLoad(p)}}).catch((p)=>{let m=qn[e];if(m===void 0)throw this.manager.itemError(e),p;delete qn[e];for(let g=0,x=m.length;g<x;g++){let _=m[g];if(_.onError)_.onError(p)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var _s=new WeakMap;class gc extends ti{constructor(e){super(e)}load(e,r,l,c){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let h=this,u=In.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)h.manager.itemStart(e),setTimeout(function(){if(r)r(u);h.manager.itemEnd(e)},0);else{let g=_s.get(u);if(g===void 0)g=[],_s.set(u,g);g.push({onLoad:r,onError:c})}return u}let d=Ss("img");function f(){if(m(),r)r(this);let g=_s.get(this)||[];for(let x=0;x<g.length;x++){let _=g[x];if(_.onLoad)_.onLoad(this)}_s.delete(this),h.manager.itemEnd(e)}function p(g){if(m(),c)c(g);In.remove(`image:${e}`);let x=_s.get(this)||[];for(let _=0;_<x.length;_++){let y=x[_];if(y.onError)y.onError(g)}_s.delete(this),h.manager.itemError(e),h.manager.itemEnd(e)}function m(){d.removeEventListener("load",f,!1),d.removeEventListener("error",p,!1)}if(d.addEventListener("load",f,!1),d.addEventListener("error",p,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)d.crossOrigin=this.crossOrigin}return In.add(`image:${e}`,d),h.manager.itemStart(e),d.fetchPriority=this.priority,d.src=e,d}}class Bs extends ti{constructor(e){super(e)}load(e,r,l,c){let h=new Ft,u=new gc(this.manager);return u.setPriority(this.priority),u.setCache(this.cache),u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(d){if(h.image=d,h.needsUpdate=!0,r!==void 0)r(h)},l,c),h}}class zs extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,r=1){super();this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=r}copy(e,r){return super.copy(e,r),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let r=super.toJSON(e);return r.object.color=this.color.getHex(),r.object.intensity=this.intensity,r}}class $o extends zs{constructor(e,r,l){super(e,l);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(r)}copy(e,r){return super.copy(e,r),this.groundColor.copy(e.groundColor),this}toJSON(e){let r=super.toJSON(e);return r.object.groundColor=this.groundColor.getHex(),r}}var Ba=new et,qh=new U,Yh=new U;class Ir{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let r=this.camera;qh.setFromMatrixPosition(e.matrixWorld),r.position.copy(qh),Yh.setFromMatrixPosition(e.target.matrixWorld),r.lookAt(Yh),r.updateMatrixWorld(),this._updateMatrix(r,this.matrix,this._frustum)}_updateMatrix(e,r,l,c){Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),l.setFromProjectionMatrix(Ba,e.coordinateSystem,e.reversedDepth);let h=this._frameExtents,u=c?c.z/h.x:1,d=c?c.w/h.y:1,f=c?c.x/h.x:0,p=c?c.y/h.y:0;if(e.coordinateSystem===2001||e.reversedDepth)r.set(0.5*u,0,0,0.5*u+f,0,0.5*d,0,0.5*d+p,0,0,1,0,0,0,0,1);else r.set(0.5*u,0,0,0.5*u+f,0,0.5*d,0,0.5*d+p,0,0,0.5,0.5,0,0,0,1);r.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var po=new U,mo=new mn,Cn=new U;class Zo extends vt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,r){return super.copy(e,r),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(po,mo,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,r,l=!1){if(super.updateWorldMatrix(e,r,l),this.matrixWorld.decompose(po,mo,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(po,mo,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var hi=new U,$h=new me,Zh=new me;class Ht extends Zo{constructor(e=50,r=1,l=0.1,c=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=l,this.far=c,this.focus=10,this.aspect=r,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,r){return super.copy(e,r),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let r=0.5*this.getFilmHeight()/e;this.fov=Ni*2*Math.atan(r),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ni*2*Math.atan(Math.tan(ar*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,r,l){hi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),r.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),l.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,r){return this.getViewBounds(e,$h,Zh),r.subVectors(Zh,$h)}setViewOffset(e,r,l,c,h,u){if(this.aspect=e/r,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=r,this.view.offsetX=l,this.view.offsetY=c,this.view.width=h,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,r=e*Math.tan(ar*0.5*this.fov)/this.zoom,l=2*r,c=this.aspect*l,h=-0.5*c,u=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:f,fullHeight:p}=u;h+=u.offsetX*c/f,r-=u.offsetY*l/p,c*=u.width/f,l*=u.height/p}let d=this.filmOffset;if(d!==0)h+=e*d/this.getFilmWidth();this.projectionMatrix.makePerspective(h,h+c,r,r-l,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let r=super.toJSON(e);if(r.object.fov=this.fov,r.object.zoom=this.zoom,r.object.near=this.near,r.object.far=this.far,r.object.focus=this.focus,r.object.aspect=this.aspect,this.view!==null)r.object.view=Object.assign({},this.view);return r.object.filmGauge=this.filmGauge,r.object.filmOffset=this.filmOffset,r}}class od extends Ir{constructor(){super(new Ht(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let r=this.camera,l=Ni*2*e.angle*this.focus,c=this.mapSize.width/this.mapSize.height*this.aspect,h=e.distance||r.far;if(l!==r.fov||c!==r.aspect||h!==r.far)r.fov=l,r.aspect=c,r.far=h,r.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ko extends zs{constructor(e,r,l=0,c=Math.PI/3,h=0,u=2){super(e,r);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=l,this.angle=c,this.penumbra=h,this.decay=u,this.map=null,this.shadow=new od}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,r){return super.copy(e,r),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let r=super.toJSON(e);if(r.object.distance=this.distance,r.object.angle=this.angle,r.object.decay=this.decay,r.object.penumbra=this.penumbra,r.object.target=this.target.uuid,this.map&&this.map.isTexture)r.object.map=this.map.toJSON(e).uuid;return r.object.shadow=this.shadow.toJSON(),r}}class ad extends Ir{constructor(){super(new Ht(90,1,0.5,500));this.isPointLightShadow=!0}}class ni extends zs{constructor(e,r,l=0,c=2){super(e,r);this.isPointLight=!0,this.type="PointLight",this.distance=l,this.decay=c,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,r){return super.copy(e,r),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let r=super.toJSON(e);return r.object.distance=this.distance,r.object.decay=this.decay,r.object.shadow=this.shadow.toJSON(),r}}class ks extends Zo{constructor(e=-1,r=1,l=1,c=-1,h=0.1,u=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=r,this.top=l,this.bottom=c,this.near=h,this.far=u,this.updateProjectionMatrix()}copy(e,r){return super.copy(e,r),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,r,l,c,h,u){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=r,this.view.offsetX=l,this.view.offsetY=c,this.view.width=h,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),r=(this.top-this.bottom)/(2*this.zoom),l=(this.right+this.left)/2,c=(this.top+this.bottom)/2,h=l-e,u=l+e,d=c+r,f=c-r;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;h+=p*this.view.offsetX,u=h+p*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(h,u,d,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let r=super.toJSON(e);if(r.object.zoom=this.zoom,r.object.left=this.left,r.object.right=this.right,r.object.top=this.top,r.object.bottom=this.bottom,r.object.near=this.near,r.object.far=this.far,this.view!==null)r.object.view=Object.assign({},this.view);return r}}class ld extends Ir{constructor(){super(new ks(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Gs extends zs{constructor(e,r){super(e,r);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new ld}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let r=super.toJSON(e);return r.object.shadow=this.shadow.toJSON(),r.object.target=this.target.uuid,r}}class bi{static extractUrlBase(e){let r=e.lastIndexOf("/");if(r===-1)return"./";return e.slice(0,r+1)}static resolveURL(e,r){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(r)&&/^\//.test(e))r=r.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return r+e}}var za=new WeakMap;class Jo extends ti{constructor(e){super(e);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")He("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")He("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,r,l,c){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let h=this,u=In.get(`image-bitmap:${e}`);if(u!==void 0){if(h.manager.itemStart(e),u.then){u.then((p)=>{if(za.has(u)===!0){if(c)c(za.get(u));h.manager.itemError(e),h.manager.itemEnd(e)}else{if(r)r(p);h.manager.itemEnd(e)}});return}setTimeout(function(){if(r)r(u);h.manager.itemEnd(e)},0);return}let d={};d.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",d.headers=this.requestHeader,d.priority=this.priority,d.cache=this.cache,d.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let f=fetch(e,d).then(function(p){return p.blob()}).then(function(p){return createImageBitmap(p,Object.assign({},h.options,{colorSpaceConversion:"none"}))}).then(function(p){if(In.add(`image-bitmap:${e}`,p),r)r(p);return h.manager.itemEnd(e),p}).catch(function(p){if(c)c(p);za.set(f,p),In.remove(`image-bitmap:${e}`),h.manager.itemError(e),h.manager.itemEnd(e)});In.add(`image-bitmap:${e}`,f),h.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var xs=-90,ys=1;class Pr extends vt{constructor(e,r,l){super();this.type="CubeCamera",this.renderTarget=l,this.coordinateSystem=null,this.activeMipmapLevel=0;let c=new Ht(xs,ys,e,r);c.layers=this.layers,this.add(c);let h=new Ht(xs,ys,e,r);h.layers=this.layers,this.add(h);let u=new Ht(xs,ys,e,r);u.layers=this.layers,this.add(u);let d=new Ht(xs,ys,e,r);d.layers=this.layers,this.add(d);let f=new Ht(xs,ys,e,r);f.layers=this.layers,this.add(f);let p=new Ht(xs,ys,e,r);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,r=this.children.concat(),[l,c,h,u,d,f]=r;for(let p of r)this.remove(p);if(e===2000)l.up.set(0,1,0),l.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),h.up.set(0,0,-1),h.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===2001)l.up.set(0,-1,0),l.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),h.up.set(0,0,1),h.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of r)this.add(p),p.updateMatrixWorld()}update(e,r){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:l,activeMipmapLevel:c}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[h,u,d,f,p,m]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=l.texture.mipmapsAutoUpdate;l.texture.mipmapsAutoUpdate=!1;let A=!1;if(e.isWebGLRenderer===!0)A=e.state.buffers.depth.getReversed();else A=e.reversedDepthBuffer;if(e.setRenderTarget(l,0,c),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,h),e.setRenderTarget(l,1,c),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,u),e.setRenderTarget(l,2,c),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,d),e.setRenderTarget(l,3,c),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,f),e.setRenderTarget(l,4,c),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,p),l.texture.mipmapsAutoUpdate=S,e.setRenderTarget(l,5,c),A&&e.autoClear===!1)e.clearDepth();e.render(r,m),e.setRenderTarget(g,x,_),e.xr.enabled=y,l.texture.needsPMREMUpdate=!0}}class _c extends Ht{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var xc="\\[\\]\\.:\\/",km=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",Gm="[^"+xc.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",yc),Wm=/(WCOD+)?/.source.replace("WCOD",Gm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),qm=new RegExp("^"+Hm+Wm+Vm+Xm+"$"),Ym=["material","materials","bones","map"];class cd{constructor(e,r,l){let c=l||yt.parseTrackName(r);this._targetGroup=e,this._bindings=e.subscribe_(r,c)}getValue(e,r){this.bind();let l=this._targetGroup.nCachedObjects_,c=this._bindings[l];if(c!==void 0)c.getValue(e,r)}setValue(e,r){let l=this._bindings;for(let c=this._targetGroup.nCachedObjects_,h=l.length;c!==h;++c)l[c].setValue(e,r)}bind(){let e=this._bindings;for(let r=this._targetGroup.nCachedObjects_,l=e.length;r!==l;++r)e[r].bind()}unbind(){let e=this._bindings;for(let r=this._targetGroup.nCachedObjects_,l=e.length;r!==l;++r)e[r].unbind()}}class yt{constructor(e,r,l){this.path=r,this.parsedPath=l||yt.parseTrackName(r),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,r,l){if(!(e&&e.isAnimationObjectGroup))return new yt(e,r,l);else return new yt.Composite(e,r,l)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(km,"")}static parseTrackName(e){let r=qm.exec(e);if(r===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let l={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},c=l.nodeName&&l.nodeName.lastIndexOf(".");if(c!==void 0&&c!==-1){let h=l.nodeName.substring(c+1);if(Ym.indexOf(h)!==-1)l.nodeName=l.nodeName.substring(0,c),l.objectName=h}if(l.propertyName===null||l.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return l}static findNode(e,r){if(r===void 0||r===""||r==="."||r===-1||r===e.name||r===e.uuid)return e;if(e.skeleton){let l=e.skeleton.getBoneByName(r);if(l!==void 0)return l}if(e.children){let l=function(h){for(let u=0;u<h.length;u++){let d=h[u];if(d.name===r||d.uuid===r)return d;let f=l(d.children);if(f)return f}return null},c=l(e.children);if(c)return c}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,r){e[r]=this.targetObject[this.propertyName]}_getValue_array(e,r){let l=this.resolvedProperty;for(let c=0,h=l.length;c!==h;++c)e[r++]=l[c]}_getValue_arrayElement(e,r){e[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,r){this.resolvedProperty.toArray(e,r)}_setValue_direct(e,r){this.targetObject[this.propertyName]=e[r]}_setValue_direct_setNeedsUpdate(e,r){this.targetObject[this.propertyName]=e[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,r){this.targetObject[this.propertyName]=e[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,r){let l=this.resolvedProperty;for(let c=0,h=l.length;c!==h;++c)l[c]=e[r++]}_setValue_array_setNeedsUpdate(e,r){let l=this.resolvedProperty;for(let c=0,h=l.length;c!==h;++c)l[c]=e[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,r){let l=this.resolvedProperty;for(let c=0,h=l.length;c!==h;++c)l[c]=e[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,r){this.resolvedProperty[this.propertyIndex]=e[r]}_setValue_arrayElement_setNeedsUpdate(e,r){this.resolvedProperty[this.propertyIndex]=e[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,r){this.resolvedProperty[this.propertyIndex]=e[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,r){this.resolvedProperty.fromArray(e,r)}_setValue_fromArray_setNeedsUpdate(e,r){this.resolvedProperty.fromArray(e,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,r){this.resolvedProperty.fromArray(e,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,r){this.bind(),this.getValue(e,r)}_setValue_unbound(e,r){this.bind(),this.setValue(e,r)}bind(){let e=this.node,r=this.parsedPath,{objectName:l,propertyName:c,propertyIndex:h}=r;if(!e)e=yt.findNode(this.rootNode,r.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(l){let p=r.objectIndex;switch(l){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===p){p=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[l]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[l]}if(p!==void 0){if(e[p]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}let u=e[c];if(u===void 0){let p=r.nodeName;Je("PropertyBinding: Trying to update property for track: "+p+"."+c+" but it wasn't found.",e);return}let d=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)d=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)d=this.Versioning.MatrixWorldNeedsUpdate;let f=this.BindingType.Direct;if(h!==void 0){if(c==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[h]!==void 0)h=e.morphTargetDictionary[h]}f=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=h}else if(u.fromArray!==void 0&&u.toArray!==void 0)f=this.BindingType.HasFromToArray,this.resolvedProperty=u;else if(Array.isArray(u))f=this.BindingType.EntireArray,this.resolvedProperty=u;else this.propertyName=c;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=cd;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);var Kh=new et;class jo{constructor(e,r,l=0,c=1/0){this.ray=new Xi(e,r),this.near=l,this.far=c,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,r){this.ray.set(e,r)}setFromCamera(e,r){if(r.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(r.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(r).sub(this.ray.origin).normalize(),this.camera=r;else if(r.isOrthographicCamera)this.ray.origin.set(e.x,e.y,r.projectionMatrix.elements[14]).unproject(r),this.ray.direction.set(0,0,-1).transformDirection(r.matrixWorld),this.camera=r;else Je("Raycaster: Unsupported camera type: "+r.type)}setFromXRController(e){return Kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(e,r=!0,l=[]){return Va(e,this,l,r),l.sort(Jh),l}intersectObjects(e,r=!0,l=[]){for(let c=0,h=e.length;c<h;c++)Va(e[c],this,l,r);return l.sort(Jh),l}}function Jh(e,r){return e.distance-r.distance}function Va(e,r,l,c){let h=!0;if(e.layers.test(r.layers)){if(e.raycast(r,l)===!1)h=!1}if(h===!0&&c===!0){let u=e.children;for(let d=0,f=u.length;d<f;d++)Va(u[d],r,l,!0)}}class hd{static{this.prototype.isMatrix2=!0}constructor(e,r,l,c){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,r,l,c)}identity(){return this.set(1,0,0,1),this}fromArray(e,r=0){for(let l=0;l<4;l++)this.elements[l]=e[l+r];return this}set(e,r,l,c){let h=this.elements;return h[0]=e,h[2]=r,h[1]=l,h[3]=c,this}}function vc(e,r,l,c){let h=$m(c);switch(l){case 1021:return e*r;case 1028:return e*r/h.components*h.byteLength;case 1029:return e*r/h.components*h.byteLength;case 1030:return e*r*2/h.components*h.byteLength;case 1031:return e*r*2/h.components*h.byteLength;case 1022:return e*r*3/h.components*h.byteLength;case 1023:return e*r*4/h.components*h.byteLength;case 1033:return e*r*4/h.components*h.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(r,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(r,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((r+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((r+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((r+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((r+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((r+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((r+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((r+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((r+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((r+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((r+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((r+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((r+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((r+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(r/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(r/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(r/4)*16}throw Error(`Unable to determine texture byte length for ${l} format.`)}function $m(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)He("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Ld(){let e=null,r=!1,l=null,c=null;function h(u,d){c=e.requestAnimationFrame(h),l(u,d)}return{start:function(){if(r===!0)return;if(l===null)return;if(e===null)return;c=e.requestAnimationFrame(h),r=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(c);r=!1},setAnimationLoop:function(u){l=u},setContext:function(u){e=u}}}function Zm(e){let r=new WeakMap;function l(f,p){let{array:m,usage:g}=f,x=m.byteLength,_=e.createBuffer();e.bindBuffer(p,_),e.bufferData(p,m,g),f.onUploadCallback();let y;if(m instanceof Float32Array)y=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=e.HALF_FLOAT;else if(m instanceof Uint16Array)if(f.isFloat16BufferAttribute)y=e.HALF_FLOAT;else y=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=e.SHORT;else if(m instanceof Uint32Array)y=e.UNSIGNED_INT;else if(m instanceof Int32Array)y=e.INT;else if(m instanceof Int8Array)y=e.BYTE;else if(m instanceof Uint8Array)y=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:x}}function c(f,p,m){let{array:g,updateRanges:x}=p;if(e.bindBuffer(m,f),x.length===0)e.bufferSubData(m,0,g);else{x.sort((y,S)=>y.start-S.start);let _=0;for(let y=1;y<x.length;y++){let S=x[_],A=x[y];if(A.start<=S.start+S.count+1)S.count=Math.max(S.count,A.start+A.count-S.start);else++_,x[_]=A}x.length=_+1;for(let y=0,S=x.length;y<S;y++){let A=x[y];e.bufferSubData(m,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function h(f){if(f.isInterleavedBufferAttribute)f=f.data;return r.get(f)}function u(f){if(f.isInterleavedBufferAttribute)f=f.data;let p=r.get(f);if(p)e.deleteBuffer(p.buffer),r.delete(f)}function d(f,p){if(f.isInterleavedBufferAttribute)f=f.data;if(f.isGLBufferAttribute){let g=r.get(f);if(!g||g.version<f.version)r.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let m=r.get(f);if(m===void 0)r.set(f,l(f,p));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(m.buffer,f,p),m.version=f.version}}return{get:h,remove:u,update:d}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$g=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,r0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,N0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,V0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`;var $0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,__=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:Km,alphahash_pars_fragment:Jm,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:_g,color_vertex:xg,common:yg,defaultnormal_vertex:vg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Mg,emissivemap_fragment:bg,emissivemap_pars_fragment:Tg,colorspace_fragment:Ag,colorspace_pars_fragment:wg,envmap_fragment:Eg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Fg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:kg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:$g,lights_fragment_maps:Zg,lights_fragment_end:Kg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:M0,opaque_fragment:b0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:w0,dithering_fragment:E0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:U0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:G0,tonemapping_pars_fragment:H0,transmission_fragment:W0,transmission_pars_fragment:V0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:Z0,background_frag:K0,backgroundCube_vert:J0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:e_,depth_vert:t_,depth_frag:n_,distance_vert:i_,distance_frag:s_,equirect_vert:r_,equirect_frag:o_,linedashed_vert:a_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:d_,meshmatcap_vert:f_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:__,meshphong_frag:x_,meshphysical_vert:y_,meshphysical_frag:v_,meshtoon_vert:S_,meshtoon_frag:M_,points_vert:b_,points_frag:T_,shadow_vert:A_,shadow_frag:w_,sprite_vert:E_,sprite_frag:R_},Ce={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new me(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Fn={basic:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Kt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Kt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Kt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Kt([Ce.points,Ce.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Kt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Kt([Ce.common,Ce.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Kt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Kt([Ce.sprite,Ce.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Kt([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Kt([Ce.lights,Ce.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Fn.physical={uniforms:Kt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Qo={r:0,b:0,g:0},C_=new et,Dd=new tt;Dd.set(-1,0,0,0,1,0,0,0,1);function I_(e,r,l,c,h,u){let d=new Ke(0),f=h===!0?0:1,p,m,g=null,x=0,_=null;function y(w){let C=w.isScene===!0?w.background:null;if(C&&C.isTexture){let R=w.backgroundBlurriness>0;C=r.get(C,R)}return C}function S(w){let C=!1,R=y(w);if(R===null)v(d,f);else if(R&&R.isColor)v(R,1),C=!0;let P=e.xr.getEnvironmentBlendMode();if(P==="additive")l.buffers.color.setClear(0,0,0,1,u);else if(P==="alpha-blend")l.buffers.color.setClear(0,0,0,0,u);if(e.autoClear||C)l.buffers.depth.setTest(!0),l.buffers.depth.setMask(!0),l.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function A(w,C){let R=y(C);if(R&&R.isCubeTexture){if(m===void 0)m=new dt(new nn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ki(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(m);if(m.material.uniforms.envMap.value=R,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(C.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)m.material.uniforms.backgroundRotation.value.premultiply(Dd);if(m.material.toneMapped=ht.getTransfer(R.colorSpace)!==Tt,g!==R||x!==R.version||_!==e.toneMapping)m.material.needsUpdate=!0,g=R,x=R.version,_=e.toneMapping;m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null)}else if(R&&R.isTexture){if(p===void 0)p=new dt(new jn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ki(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(p);if(p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.toneMapped=ht.getTransfer(R.colorSpace)!==Tt,R.matrixAutoUpdate===!0)R.updateMatrix();if(p.material.uniforms.uvTransform.value.copy(R.matrix),g!==R||x!==R.version||_!==e.toneMapping)p.material.needsUpdate=!0,g=R,x=R.version,_=e.toneMapping;p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)}}function v(w,C){w.getRGB(Qo,oc(e)),l.buffers.color.setClear(Qo.r,Qo.g,Qo.b,C,u)}function M(){if(m!==void 0)m.geometry.dispose(),m.material.dispose(),m=void 0;if(p!==void 0)p.geometry.dispose(),p.material.dispose(),p=void 0}return{getClearColor:function(){return d},setClearColor:function(w,C=1){d.set(w),f=C,v(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(w){f=w,v(d,f)},render:S,addToRenderList:A,dispose:M}}function P_(e,r){let l=e.getParameter(e.MAX_VERTEX_ATTRIBS),c={},h=_(null),u=h,d=!1;function f(B,q,se,N,Q){let ee=!1,V=x(B,N,se,q);if(u!==V)u=V,m(u.object);if(ee=y(B,N,se,Q),ee)S(B,N,se,Q);if(Q!==null)r.update(Q,e.ELEMENT_ARRAY_BUFFER);if(ee||d){if(d=!1,R(B,q,se,N),Q!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r.get(Q).buffer)}}function p(){return e.createVertexArray()}function m(B){return e.bindVertexArray(B)}function g(B){return e.deleteVertexArray(B)}function x(B,q,se,N){let Q=N.wireframe===!0,ee=c[q.id];if(ee===void 0)ee={},c[q.id]=ee;let V=B.isInstancedMesh===!0?B.id:0,fe=ee[V];if(fe===void 0)fe={},ee[V]=fe;let J=fe[se.id];if(J===void 0)J={},fe[se.id]=J;let ne=J[Q];if(ne===void 0)ne=_(p()),J[Q]=ne;return ne}function _(B){let q=[],se=[],N=[];for(let Q=0;Q<l;Q++)q[Q]=0,se[Q]=0,N[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:se,attributeDivisors:N,object:B,attributes:{},index:null}}function y(B,q,se,N){let Q=u.attributes,ee=q.attributes,V=0,fe=se.getAttributes();for(let J in fe)if(fe[J].location>=0){let de=Q[J],Ie=ee[J];if(Ie===void 0){if(J==="instanceMatrix"&&B.instanceMatrix)Ie=B.instanceMatrix;if(J==="instanceColor"&&B.instanceColor)Ie=B.instanceColor}if(de===void 0)return!0;if(de.attribute!==Ie)return!0;if(Ie&&de.data!==Ie.data)return!0;V++}if(u.attributesNum!==V)return!0;if(u.index!==N)return!0;return!1}function S(B,q,se,N){let Q={},ee=q.attributes,V=0,fe=se.getAttributes();for(let J in fe)if(fe[J].location>=0){let de=ee[J];if(de===void 0){if(J==="instanceMatrix"&&B.instanceMatrix)de=B.instanceMatrix;if(J==="instanceColor"&&B.instanceColor)de=B.instanceColor}let Ie={};if(Ie.attribute=de,de&&de.data)Ie.data=de.data;Q[J]=Ie,V++}u.attributes=Q,u.attributesNum=V,u.index=N}function A(){let B=u.newAttributes;for(let q=0,se=B.length;q<se;q++)B[q]=0}function v(B){M(B,0)}function M(B,q){let se=u.newAttributes,N=u.enabledAttributes,Q=u.attributeDivisors;if(se[B]=1,N[B]===0)e.enableVertexAttribArray(B),N[B]=1;if(Q[B]!==q)e.vertexAttribDivisor(B,q),Q[B]=q}function w(){let B=u.newAttributes,q=u.enabledAttributes;for(let se=0,N=q.length;se<N;se++)if(q[se]!==B[se])e.disableVertexAttribArray(se),q[se]=0}function C(B,q,se,N,Q,ee,V){if(V===!0)e.vertexAttribIPointer(B,q,se,Q,ee);else e.vertexAttribPointer(B,q,se,N,Q,ee)}function R(B,q,se,N){A();let Q=N.attributes,ee=se.getAttributes(),V=q.defaultAttributeValues;for(let fe in ee){let J=ee[fe];if(J.location>=0){let ne=Q[fe];if(ne===void 0){if(fe==="instanceMatrix"&&B.instanceMatrix)ne=B.instanceMatrix;if(fe==="instanceColor"&&B.instanceColor)ne=B.instanceColor}if(ne!==void 0){let de=ne.normalized,Ie=ne.itemSize,ie=r.get(ne);if(ie===void 0)continue;let{buffer:ce,type:Se,bytesPerElement:Ue}=ie,ke=Se===e.INT||Se===e.UNSIGNED_INT||ne.gpuType===tl;if(ne.isInterleavedBufferAttribute){let Ee=ne.data,st=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Qe=ne.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let qe=0;qe<J.locationSize;qe++)M(J.location+qe,Ee.meshPerAttribute);if(B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Ee.meshPerAttribute*Ee.count}else for(let qe=0;qe<J.locationSize;qe++)v(J.location+qe);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let qe=0;qe<J.locationSize;qe++)C(J.location+qe,Ie/J.locationSize,Se,de,st*Ue,(Qe+Ie/J.locationSize*qe)*Ue,ke)}else{if(ne.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)M(J.location+Ee,ne.meshPerAttribute);if(B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=ne.meshPerAttribute*ne.count}else for(let Ee=0;Ee<J.locationSize;Ee++)v(J.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Ee=0;Ee<J.locationSize;Ee++)C(J.location+Ee,Ie/J.locationSize,Se,de,Ie*Ue,Ie/J.locationSize*Ee*Ue,ke)}}else if(V!==void 0){let de=V[fe];if(de!==void 0)switch(de.length){case 2:e.vertexAttrib2fv(J.location,de);break;case 3:e.vertexAttrib3fv(J.location,de);break;case 4:e.vertexAttrib4fv(J.location,de);break;default:e.vertexAttrib1fv(J.location,de)}}}}w()}function P(){F();for(let B in c){let q=c[B];for(let se in q){let N=q[se];for(let Q in N){let ee=N[Q];for(let V in ee)g(ee[V].object),delete ee[V];delete N[Q]}}delete c[B]}}function D(B){if(c[B.id]===void 0)return;let q=c[B.id];for(let se in q){let N=q[se];for(let Q in N){let ee=N[Q];for(let V in ee)g(ee[V].object),delete ee[V];delete N[Q]}}delete c[B.id]}function b(B){for(let q in c){let se=c[q];for(let N in se){let Q=se[N];if(Q[B.id]===void 0)continue;let ee=Q[B.id];for(let V in ee)g(ee[V].object),delete ee[V];delete Q[B.id]}}}function I(B){for(let q in c){let se=c[q],N=B.isInstancedMesh===!0?B.id:0,Q=se[N];if(Q===void 0)continue;for(let ee in Q){let V=Q[ee];for(let fe in V)g(V[fe].object),delete V[fe];delete Q[ee]}if(delete se[N],Object.keys(se).length===0)delete c[q]}}function F(){if(W(),d=!0,u===h)return;u=h,m(u.object)}function W(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:f,reset:F,resetDefaultState:W,dispose:P,releaseStatesOfGeometry:D,releaseStatesOfObject:I,releaseStatesOfProgram:b,initAttributes:A,enableAttribute:v,disableUnusedAttributes:w}}function L_(e,r,l){let c;function h(p){c=p}function u(p,m){e.drawArrays(c,p,m),l.update(m,c,1)}function d(p,m,g){if(g===0)return;e.drawArraysInstanced(c,p,m,g),l.update(m,c,g)}function f(p,m,g){if(g===0)return;r.get("WEBGL_multi_draw").multiDrawArraysWEBGL(c,p,0,m,0,g);let _=0;for(let y=0;y<g;y++)_+=m[y];l.update(_,c,1)}this.setMode=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function D_(e,r,l,c){let h;function u(){if(h!==void 0)return h;if(r.has("EXT_texture_filter_anisotropic")===!0){let b=r.get("EXT_texture_filter_anisotropic");h=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else h=0;return h}function d(b){if(b!==Kn&&c.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function f(b){let I=b===Dn&&(r.has("EXT_color_buffer_half_float")||r.has("EXT_color_buffer_float"));if(b!==An&&b!==Zn&&!I&&c.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function p(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let m=l.precision!==void 0?l.precision:"highp",g=p(m);if(g!==m)He("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g;let x=l.reversedDepthBuffer===!0&&r.has("EXT_clip_control"),_=l.logarithmicDepthBuffer===!0&&x===!1;if(l.reversedDepthBuffer===!0&&x===!1)He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(l.logarithmicDepthBuffer===!0&&x===!0)He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),M=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),D=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:v,maxAttributes:M,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:R,maxSamples:P,samples:D}}function N_(e){let r=this,l=null,c=0,h=!1,u=!1,d=new fn,f=new tt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,_){let y=x.length!==0||_||c!==0||h;return h=_,c=x.length,y},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(x,_){l=g(x,_,0)},this.setState=function(x,_,y){let{clippingPlanes:S,clipIntersection:A,clipShadows:v}=x,M=e.get(x);if(!h||S===null||S.length===0||u&&!v)if(u)g(null);else m();else{let w=u?0:c,C=w*4,R=M.clippingState||null;p.value=R,R=g(S,_,C,y);for(let P=0;P!==C;++P)R[P]=l[P];M.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function m(){if(p.value!==l)p.value=l,p.needsUpdate=c>0;r.numPlanes=c,r.numIntersection=0}function g(x,_,y,S){let A=x!==null?x.length:0,v=null;if(A!==0){if(v=p.value,S!==!0||v===null){let M=y+A*4,w=_.matrixWorldInverse;if(f.getNormalMatrix(w),v===null||v.length<M)v=new Float32Array(M);for(let C=0,R=y;C!==A;++C,R+=4)d.copy(x[C]).applyMatrix4(w,f),d.normal.toArray(v,R),v[R+3]=d.constant}p.value=v,p.needsUpdate=!0}return r.numPlanes=A,r.numIntersection=0,v}}class ta extends gn{constructor(e=1,r={}){super(e,e,r);this.isWebGLCubeRenderTarget=!0;let l={width:e,height:e,depth:1},c=[l,l,l,l,l,l];this.texture=new Bo(c),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,r){this.texture.type=r.type,this.texture.colorSpace=r.colorSpace,this.texture.generateMipmaps=r.generateMipmaps,this.texture.minFilter=r.minFilter,this.texture.magFilter=r.magFilter;let l={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},c=new nn(5,5,5),h=new Qn({name:"CubemapFromEquirect",uniforms:Ki(l.uniforms),vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,side:$t,blending:Bi});h.uniforms.tEquirect.value=r;let u=new dt(c,h),d=r.minFilter;if(r.minFilter===Tn)r.minFilter=Zt;return new Pr(1,10,this).update(e,u),r.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,r=!0,l=!0,c=!0){let h=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(r,l,c);e.setRenderTarget(h)}}var ud=256,F_=3,U_=20,Nd=256,Fd=16,O_=3,B_=new U,z_=new Ke;class Hs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new dt(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,r=0,l=0.1,c=100,h={}){let{size:u=256,position:d=B_}=h,f=this._renderer;this._setSize(u);let p=this._allocateTarget(),m=this._getSourceTarget(!0);if(r>0)m.texture.mipmapsAutoUpdate=!1;let{autoClear:g,autoClearColor:x,autoClearDepth:_,autoClearStencil:y}=f,S=e.background;if(f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,S===null)e.background=f.getClearColor(z_);let A=new Pr(l,c,m);if(A.position.copy(d),A.update(f,e),f.autoClear=g,f.autoClearColor=x,f.autoClearDepth=_,f.autoClearStencil=y,e.background=S,r>0)m.texture.mipmapsAutoUpdate=!0,this._blur(p,r);return this._applyPMREM(p),p}fromEquirectangular(e,r=null){return this._fromTexture(e,r)}fromCubemap(e,r=null){return this._fromTexture(e,r)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,r){return r>0?1-Math.sqrt(1-e/r):0}_setSize(e){this._cubeSize=Math.max(ud,Yl(e))}_fromTexture(e,r){if(e.mapping===_r||e.mapping===Es)this._setSize(e.image.length===0?ud:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let l=r||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(l),l}_allocateTarget(){let e=this._cubeSize,r=dd(e,!1,!1),l=Math.log2(e)-F_;for(let c=0;c<=l;c++)r.texture.mipmaps.push({width:e>>c,height:e>>c});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(e=!1){let r=this._cubeSize,l=this._sourceTarget;if(l===null||l.width!==r||e&&l.depthBuffer===!1){if(l!==null)l.dispose();this._sourceTarget=dd(r,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,r,l){let c=this._boxMesh,h=this._cubeCamera;c.material=l,h.renderTarget=e,h.activeMipmapLevel=r;let u=e.width>>r;e.viewport.set(0,0,u,u),h.update(this._renderer,c),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let r;if(e.mapping===_r||e.mapping===Es){if(this._cubemapMaterial===null)this._cubemapMaterial=pd();r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=fd();r=this._equirectMaterial}r.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,r)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=k_(),this._integrationMaterial=G_();let r=this._cubeSize,l=e.texture.mipmaps.length-1,c=this._ggxMaterial.uniforms;c.envMap.value=this._sourceTarget.texture;let h=this._integrationMaterial.uniforms;h.envMap.value=this._sourceTarget.texture,h.sourceLod.value=Math.log2(r/Fd);for(let u=0;u<=l;u++){let d=Hs.lodToRoughness(u,l);if(u>l-O_)h.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{let f=d>0?Math.log2(r)+0.5*Math.log2(6/(Nd*Math.pow(d,4)))+0.5:0;c.roughness.value=d,c.lodBias.value=f,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,r){if(this._blurMaterial===null)this._blurMaterial=H_();let l=this._blurMaterial,c=l.uniforms,h=this._sourceTarget;c.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,c.envMap.value=h.texture,this._renderCube(e,0,l),c.envMap.value=e.texture,this._renderCube(h,0,l)}}function dd(e,r,l){return new ta(e,{minFilter:Tn,generateMipmaps:r,type:Dn,colorSpace:ln,depthBuffer:l})}function Fr(e,r,l){return new Qn({name:e,uniforms:r,vertexShader:ct.cube_vert,fragmentShader:l,side:$t,blending:Bi,depthTest:!1,depthWrite:!1})}function k_(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G_(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H_(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fd(){return Fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pd(){return Fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W_(e){let r=new WeakMap,l=new WeakMap,c=null;function h(_,y=!1){if(_===null||_===void 0)return null;if(y)return d(_);return u(_)}function u(_){if(_&&_.isTexture){let y=_.mapping;if(y===xo||y===yo)if(r.has(_)){let S=r.get(_).texture;return f(S,_.mapping)}else{let S=_.image;if(S&&S.height>0){let A=new ta(S.height);return A.fromEquirectangularTexture(e,_),r.set(_,A),_.addEventListener("dispose",m),f(A.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){let y=_.mapping,S=y===xo||y===yo,A=y===_r||y===Es;if(S||A){let v=l.get(_),M=v!==void 0?v.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M){if(c===null)c=new Hs(e);return v=S?c.fromEquirectangular(_,v):c.fromCubemap(_,v),v.texture.pmremVersion=_.pmremVersion,l.set(_,v),v.texture}else if(v!==void 0)return v.texture;else{let w=_.image;if(S&&w&&w.height>0||A&&w&&p(w)){if(c===null)c=new Hs(e);return v=S?c.fromEquirectangular(_):c.fromCubemap(_),v.texture.pmremVersion=_.pmremVersion,l.set(_,v),_.addEventListener("dispose",g),v.texture}else return null}}}return _}function f(_,y){if(y===xo)_.mapping=_r;else if(y===yo)_.mapping=Es;return _}function p(_){let y=0,S=6;for(let A=0;A<S;A++)if(_[A]!==void 0)y++;return y===S}function m(_){let y=_.target;y.removeEventListener("dispose",m);let S=r.get(y);if(S!==void 0)r.delete(y),S.dispose()}function g(_){let y=_.target;y.removeEventListener("dispose",g);let S=l.get(y);if(S!==void 0)l.delete(y),S.dispose()}function x(){if(r=new WeakMap,l=new WeakMap,c!==null)c.dispose(),c=null}return{get:h,dispose:x}}function V_(e){let r={};function l(c){if(r[c]!==void 0)return r[c];let h=e.getExtension(c);return r[c]=h,h}return{has:function(c){return l(c)!==null},init:function(){l("EXT_color_buffer_float"),l("WEBGL_clip_cull_distance"),l("OES_texture_float_linear"),l("EXT_color_buffer_half_float"),l("WEBGL_multisampled_render_to_texture"),l("WEBGL_render_shared_exponent")},get:function(c){let h=l(c);if(h===null)Di("WebGLRenderer: "+c+" extension not supported.");return h}}}function X_(e,r,l,c){let h={},u=new WeakMap,d=new FinalizationRegistry((S)=>delete h[S]);function f(S){p(S.target)}function p(S){if(S.index!==null)r.remove(S.index);for(let v in S.attributes)r.remove(S.attributes[v]);S.removeEventListener("dispose",f),delete h[S.id],d.unregister(S);let A=u.get(S);if(A)r.remove(A),u.delete(S);if(c.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0)delete S._maxInstanceCount;l.memory.geometries--}function m(S,A){if(h[A.id]!==void 0)return A;return A.addEventListener("dispose",f),h[A.id]=new WeakRef(A),d.register(A,A.id,A),l.memory.geometries++,A}function g(S){let A=S.attributes;for(let v in A)r.update(A[v],e.ARRAY_BUFFER)}function x(S){let A=S.index,v=S.attributes.position,M=0;if(v===void 0)return;let w=A!==null?A.array.length:v.array.length/3-1,R=new(v.count>=65535?Do:Lo)(Math.ceil(w/3)*6,1),P=R.array;if(A!==null){let b=A.array;M=A.version;for(let I=0,F=0;I<w;I+=3){let W=b[I+0],B=b[I+1],q=b[I+2];P[F++]=W,P[F++]=B,P[F++]=B,P[F++]=q,P[F++]=q,P[F++]=W}}else{M=v.version;for(let b=0,I=0;b<w;b+=3){let F=b+0,W=b+1,B=b+2;P[I++]=F,P[I++]=W,P[I++]=W,P[I++]=B,P[I++]=B,P[I++]=F}}R.version=M;let D=u.get(S);if(D)r.remove(D);u.set(S,R)}function _(S){let A=u.get(S);if(A){let v=S.index;if(v!==null){if(A.version<v.version)x(S)}}else x(S);return u.get(S)}function y(){for(let S in h){let A=h[S].deref();if(A!==void 0)p(A)}}return{get:m,update:g,getWireframeAttribute:_,dispose:y}}function q_(e,r,l){let c;function h(x){c=x}let u,d;function f(x){u=x.type,d=x.bytesPerElement}function p(x,_){e.drawElements(c,_,u,x*d),l.update(_,c,1)}function m(x,_,y){if(y===0)return;e.drawElementsInstanced(c,_,u,x*d,y),l.update(_,c,y)}function g(x,_,y){if(y===0)return;r.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c,_,0,u,x,0,y);let A=0;for(let v=0;v<y;v++)A+=_[v];l.update(A,c,1)}this.setMode=h,this.setIndex=f,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function Y_(e){let r={geometries:0,textures:0},l={frame:0,calls:0,triangles:0,points:0,lines:0};function c(u,d,f){switch(l.calls++,d){case e.TRIANGLES:l.triangles+=f*(u/3);break;case e.LINES:l.lines+=f*(u/2);break;case e.LINE_STRIP:l.lines+=f*(u-1);break;case e.LINE_LOOP:l.lines+=f*u;break;case e.POINTS:l.points+=f*u;break;default:Je("WebGLInfo: Unknown draw mode:",d);break}}function h(){l.calls=0,l.triangles=0,l.points=0,l.lines=0}return{memory:r,render:l,programs:null,autoReset:!0,reset:h,update:c}}function $_(e,r,l){let c=new WeakMap,h=new Mt;function u(d,f,p){let m=d.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,x=g!==void 0?g.length:0,_=c.get(f);if(_===void 0||_.count!==x){let F=function(){b.dispose(),c.delete(f),f.removeEventListener("dispose",F)};if(_!==void 0)_.texture.dispose();let y=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,A=f.morphAttributes.color!==void 0,v=f.morphAttributes.position||[],M=f.morphAttributes.normal||[],w=f.morphAttributes.color||[],C=0;if(y===!0)C=1;if(S===!0)C=2;if(A===!0)C=3;let R=f.attributes.position.count*C,P=1;if(R>r.maxTextureSize)P=Math.ceil(R/r.maxTextureSize),R=r.maxTextureSize;let D=new Float32Array(R*P*4*x),b=new Po(D,R,P,x);b.type=Zn,b.needsUpdate=!0;let I=C*4;for(let W=0;W<x;W++){let B=v[W],q=M[W],se=w[W],N=R*P*4*W;for(let Q=0;Q<B.count;Q++){let ee=Q*I;if(y===!0)h.fromBufferAttribute(B,Q),D[N+ee+0]=h.x,D[N+ee+1]=h.y,D[N+ee+2]=h.z,D[N+ee+3]=0;if(S===!0)h.fromBufferAttribute(q,Q),D[N+ee+4]=h.x,D[N+ee+5]=h.y,D[N+ee+6]=h.z,D[N+ee+7]=0;if(A===!0)h.fromBufferAttribute(se,Q),D[N+ee+8]=h.x,D[N+ee+9]=h.y,D[N+ee+10]=h.z,D[N+ee+11]=se.itemSize===4?h.w:1}}_={count:x,texture:b,size:new me(R,P)},c.set(f,_),f.addEventListener("dispose",F)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",d.morphTexture,l);else{let y=0;for(let A=0;A<m.length;A++)y+=m[A];let S=f.morphTargetsRelative?1:1-y;p.getUniforms().setValue(e,"morphTargetBaseInfluence",S),p.getUniforms().setValue(e,"morphTargetInfluences",m)}p.getUniforms().setValue(e,"morphTargetsTexture",_.texture,l),p.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:u}}function Z_(e,r,l,c,h){let u=new WeakMap;function d(m){let g=h.render.frame,x=m.geometry,_=r.get(m,x);if(u.get(_)!==g)r.update(_),u.set(_,g);if(m.isInstancedMesh){if(m.hasEventListener("dispose",p)===!1)m.addEventListener("dispose",p);if(u.get(m)!==g){if(l.update(m.instanceMatrix,e.ARRAY_BUFFER),m.instanceColor!==null)l.update(m.instanceColor,e.ARRAY_BUFFER);u.set(m,g)}}if(m.isSkinnedMesh){let y=m.skeleton;if(u.get(y)!==g)y.update(),u.set(y,g)}return _}function f(){u=new WeakMap}function p(m){let g=m.target;if(g.removeEventListener("dispose",p),c.releaseStatesOfObject(g),l.remove(g.instanceMatrix),g.instanceColor!==null)l.remove(g.instanceColor)}return{update:d,dispose:f}}var K_={[Za]:"LINEAR_TONE_MAPPING",[Ka]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[gr]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[ja]:"CUSTOM_TONE_MAPPING"};function J_(e,r,l,c,h,u){let d=new gn(r,l,{type:e,depthBuffer:h,stencilBuffer:u,samples:c?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,m=null,g=new Pt;g.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let x=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new dt(g,x),y=new ks(-1,1,1,-1,0,1),S=null,A=null,v=!1,M,w=null,C=[],R=!1;this.setSize=function(P,D){if(d.setSize(P,D),f!==null)f.setSize(P,D);if(p!==null)p.setSize(P,D);for(let b=0;b<C.length;b++){let I=C[b];if(I.setSize)I.setSize(P,D)}},this.setEffects=function(P){C=P,R=C.length>0&&C[0].isRenderPass===!0;let{width:D,height:b}=d;if(C.length>0&&f===null)f=new gn(D,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),p=new gn(D,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1});let I=h===!0&&C.some((F)=>F.needsDepthTexture===!0);if(I!==(d.depthTexture!==null)){if(I===!0&&m===null){if(m=new _i(D,b),u===!0)m.format=gi,m.type=Gi}d.dispose(),d.depthTexture=I?m:null,d.resolveDepthBuffer=I,d.storeMultisampledDepthBuffer=I}for(let F=0;F<C.length;F++){let W=C[F];if(W.setSize)W.setSize(D,b);if(I&&W.needsDepthTexture===!0&&W.setDepthTexture)W.setDepthTexture(m)}},this.begin=function(P,D){if(v)return!1;if(P.toneMapping===Ln&&C.length===0)return!1;if(w=D,D!==null){let{width:b,height:I}=D;if(d.width!==b||d.height!==I)this.setSize(b,I)}if(R===!1)P.setRenderTarget(d);return M=P.toneMapping,P.toneMapping=Ln,!0},this.hasRenderPass=function(){return R},this.end=function(P,D){P.toneMapping=M,v=!0;let b=d,I=f;for(let F=0;F<C.length;F++){let W=C[F];if(W.enabled===!1)continue;if(W.render(P,I,b,D),W.needsSwap!==!1)b=I,I=I===f?p:f}if(S!==P.outputColorSpace||A!==P.toneMapping){if(S=P.outputColorSpace,A=P.toneMapping,x.defines={},ht.getTransfer(S)===Tt)x.defines.SRGB_TRANSFER="";let F=K_[A];if(F)x.defines[F]="";x.needsUpdate=!0}x.uniforms.tDiffuse.value=b.texture,P.setRenderTarget(w),P.render(_,y),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){if(d.dispose(),f!==null)f.dispose();if(p!==null)p.dispose();g.dispose(),x.dispose()}}var Ud=new Ft,Od=new _i(1,1),Bd=new zo(1),zd=new Po,kd=new jl,Gd=new Bo,md=[],gd=[],_d=new Float32Array(16),xd=new Float32Array(9),yd=new Float32Array(4);function Ws(e,r,l){let c=e[0];if(c<=0||c>0)return e;let h=r*l,u=md[h];if(u===void 0)u=new Float32Array(h),md[h]=u;if(r!==0){c.toArray(u,0);for(let d=1,f=0;d!==r;++d)f+=l,e[d].toArray(u,f)}return u}function Ot(e,r){if(e.length!==r.length)return!1;for(let l=0,c=e.length;l<c;l++)if(e[l]!==r[l])return!1;return!0}function Bt(e,r){for(let l=0,c=r.length;l<c;l++)e[l]=r[l]}function na(e,r){let l=gd[r];if(l===void 0)l=new Int32Array(r),gd[r]=l;for(let c=0;c!==r;++c)l[c]=e.allocateTextureUnit();return l}function j_(e,r){let l=this.cache;if(l[0]===r)return;e.uniform1f(this.addr,r),l[0]=r}function Q_(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y)e.uniform2f(this.addr,r.x,r.y),l[0]=r.x,l[1]=r.y}else{if(Ot(l,r))return;e.uniform2fv(this.addr,r),Bt(l,r)}}function ex(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y||l[2]!==r.z)e.uniform3f(this.addr,r.x,r.y,r.z),l[0]=r.x,l[1]=r.y,l[2]=r.z}else if(r.r!==void 0){if(l[0]!==r.r||l[1]!==r.g||l[2]!==r.b)e.uniform3f(this.addr,r.r,r.g,r.b),l[0]=r.r,l[1]=r.g,l[2]=r.b}else{if(Ot(l,r))return;e.uniform3fv(this.addr,r),Bt(l,r)}}function tx(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y||l[2]!==r.z||l[3]!==r.w)e.uniform4f(this.addr,r.x,r.y,r.z,r.w),l[0]=r.x,l[1]=r.y,l[2]=r.z,l[3]=r.w}else{if(Ot(l,r))return;e.uniform4fv(this.addr,r),Bt(l,r)}}function nx(e,r){let l=this.cache,c=r.elements;if(c===void 0){if(Ot(l,r))return;e.uniformMatrix2fv(this.addr,!1,r),Bt(l,r)}else{if(Ot(l,c))return;yd.set(c),e.uniformMatrix2fv(this.addr,!1,yd),Bt(l,c)}}function ix(e,r){let l=this.cache,c=r.elements;if(c===void 0){if(Ot(l,r))return;e.uniformMatrix3fv(this.addr,!1,r),Bt(l,r)}else{if(Ot(l,c))return;xd.set(c),e.uniformMatrix3fv(this.addr,!1,xd),Bt(l,c)}}function sx(e,r){let l=this.cache,c=r.elements;if(c===void 0){if(Ot(l,r))return;e.uniformMatrix4fv(this.addr,!1,r),Bt(l,r)}else{if(Ot(l,c))return;_d.set(c),e.uniformMatrix4fv(this.addr,!1,_d),Bt(l,c)}}function rx(e,r){let l=this.cache;if(l[0]===r)return;e.uniform1i(this.addr,r),l[0]=r}function ox(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y)e.uniform2i(this.addr,r.x,r.y),l[0]=r.x,l[1]=r.y}else{if(Ot(l,r))return;e.uniform2iv(this.addr,r),Bt(l,r)}}function ax(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y||l[2]!==r.z)e.uniform3i(this.addr,r.x,r.y,r.z),l[0]=r.x,l[1]=r.y,l[2]=r.z}else{if(Ot(l,r))return;e.uniform3iv(this.addr,r),Bt(l,r)}}function lx(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y||l[2]!==r.z||l[3]!==r.w)e.uniform4i(this.addr,r.x,r.y,r.z,r.w),l[0]=r.x,l[1]=r.y,l[2]=r.z,l[3]=r.w}else{if(Ot(l,r))return;e.uniform4iv(this.addr,r),Bt(l,r)}}function cx(e,r){let l=this.cache;if(l[0]===r)return;e.uniform1ui(this.addr,r),l[0]=r}function hx(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y)e.uniform2ui(this.addr,r.x,r.y),l[0]=r.x,l[1]=r.y}else{if(Ot(l,r))return;e.uniform2uiv(this.addr,r),Bt(l,r)}}function ux(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y||l[2]!==r.z)e.uniform3ui(this.addr,r.x,r.y,r.z),l[0]=r.x,l[1]=r.y,l[2]=r.z}else{if(Ot(l,r))return;e.uniform3uiv(this.addr,r),Bt(l,r)}}function dx(e,r){let l=this.cache;if(r.x!==void 0){if(l[0]!==r.x||l[1]!==r.y||l[2]!==r.z||l[3]!==r.w)e.uniform4ui(this.addr,r.x,r.y,r.z,r.w),l[0]=r.x,l[1]=r.y,l[2]=r.z,l[3]=r.w}else{if(Ot(l,r))return;e.uniform4uiv(this.addr,r),Bt(l,r)}}function ia(e){if(e.version===0)e.compareFunction=Wl,e.needsUpdate=!0;return e}function fx(e,r,l){let c=this.cache,h=l.allocateTextureUnit();if(c[0]!==h)e.uniform1i(this.addr,h),c[0]=h;let u;if(this.type===e.SAMPLER_2D_SHADOW)u=ia(Od);else u=Ud;l.setTexture2D(r||u,h)}function px(e,r,l){let c=this.cache,h=l.allocateTextureUnit();if(c[0]!==h)e.uniform1i(this.addr,h),c[0]=h;l.setTexture3D(r||kd,h)}function mx(e,r,l){let c=this.cache,h=l.allocateTextureUnit();if(c[0]!==h)e.uniform1i(this.addr,h),c[0]=h;let u;if(this.type===e.SAMPLER_CUBE_SHADOW)u=ia(Bd);else u=Gd;l.setTextureCube(r||u,h)}function gx(e,r,l){let c=this.cache,h=l.allocateTextureUnit();if(c[0]!==h)e.uniform1i(this.addr,h),c[0]=h;l.setTexture2DArray(r||zd,h)}function _x(e){switch(e){case 5126:return j_;case 35664:return Q_;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(e,r){e.uniform1fv(this.addr,r)}function yx(e,r){let l=Ws(r,this.size,2);e.uniform2fv(this.addr,l)}function vx(e,r){let l=Ws(r,this.size,3);e.uniform3fv(this.addr,l)}function Sx(e,r){let l=Ws(r,this.size,4);e.uniform4fv(this.addr,l)}function Mx(e,r){let l=Ws(r,this.size,4);e.uniformMatrix2fv(this.addr,!1,l)}function bx(e,r){let l=Ws(r,this.size,9);e.uniformMatrix3fv(this.addr,!1,l)}function Tx(e,r){let l=Ws(r,this.size,16);e.uniformMatrix4fv(this.addr,!1,l)}function Ax(e,r){e.uniform1iv(this.addr,r)}function wx(e,r){e.uniform2iv(this.addr,r)}function Ex(e,r){e.uniform3iv(this.addr,r)}function Rx(e,r){e.uniform4iv(this.addr,r)}function Cx(e,r){e.uniform1uiv(this.addr,r)}function Ix(e,r){e.uniform2uiv(this.addr,r)}function Px(e,r){e.uniform3uiv(this.addr,r)}function Lx(e,r){e.uniform4uiv(this.addr,r)}function Dx(e,r,l){let c=this.cache,h=r.length,u=na(l,h);if(!Ot(c,u))e.uniform1iv(this.addr,u),Bt(c,u);let d;if(this.type===e.SAMPLER_2D_SHADOW)d=ia(Od);else d=Ud;for(let f=0;f!==h;++f)l.setTexture2D(r[f]||d,u[f])}function Nx(e,r,l){let c=this.cache,h=r.length,u=na(l,h);if(!Ot(c,u))e.uniform1iv(this.addr,u),Bt(c,u);for(let d=0;d!==h;++d)l.setTexture3D(r[d]||kd,u[d])}function Fx(e,r,l){let c=this.cache,h=r.length,u=na(l,h);if(!Ot(c,u))e.uniform1iv(this.addr,u),Bt(c,u);let d;if(this.type===e.SAMPLER_CUBE_SHADOW)d=ia(Bd);else d=Gd;for(let f=0;f!==h;++f)l.setTextureCube(r[f]||d,u[f])}function Ux(e,r,l){let c=this.cache,h=r.length,u=na(l,h);if(!Ot(c,u))e.uniform1iv(this.addr,u),Bt(c,u);for(let d=0;d!==h;++d)l.setTexture2DArray(r[d]||zd,u[d])}function Ox(e){switch(e){case 5126:return xx;case 35664:return yx;case 35665:return vx;case 35666:return Sx;case 35674:return Mx;case 35675:return bx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Ix;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ux}}class Hd{constructor(e,r,l){this.id=e,this.addr=l,this.cache=[],this.type=r.type,this.setValue=_x(r.type)}}class Wd{constructor(e,r,l){this.id=e,this.addr=l,this.cache=[],this.type=r.type,this.size=r.size,this.setValue=Ox(r.type)}}class Vd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,r,l){let c=this.seq;for(let h=0,u=c.length;h!==u;++h){let d=c[h];d.setValue(e,r[d.id],l)}}}var Sc=/(\w+)(\])?(\[|\.)?/g;function vd(e,r){e.seq.push(r),e.map[r.id]=r}function Bx(e,r,l){let c=e.name,h=c.length;Sc.lastIndex=0;while(!0){let u=Sc.exec(c),d=Sc.lastIndex,f=u[1],p=u[2]==="]",m=u[3];if(p)f=f|0;if(m===void 0||m==="["&&d+2===h){vd(l,m===void 0?new Hd(f,e,r):new Wd(f,e,r));break}else{let x=l.map[f];if(x===void 0)x=new Vd(f),vd(l,x);l=x}}}class Nr{constructor(e,r){this.seq=[],this.map={};let l=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let u=0;u<l;++u){let d=e.getActiveUniform(r,u),f=e.getUniformLocation(r,d.name);Bx(d,f,this)}let c=[],h=[];for(let u of this.seq)if(u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW)c.push(u);else h.push(u);if(c.length>0)this.seq=c.concat(h)}setValue(e,r,l,c){let h=this.map[r];if(h!==void 0)h.setValue(e,l,c)}setOptional(e,r,l){let c=r[l];if(c!==void 0)this.setValue(e,l,c)}static upload(e,r,l,c){for(let h=0,u=r.length;h!==u;++h){let d=r[h],f=l[d.id];if(f.needsUpdate!==!1)d.setValue(e,f.value,c)}}static seqWithValue(e,r){let l=[];for(let c=0,h=e.length;c!==h;++c){let u=e[c];if(u.id in r)l.push(u)}return l}}function Sd(e,r,l){let c=e.createShader(r);return e.shaderSource(c,l),e.compileShader(c),c}var zx=37297,kx=0;function Gx(e,r){let l=e.split(`
`),c=[],h=Math.max(r-6,0),u=Math.min(r+6,l.length);for(let d=h;d<u;d++){let f=d+1;c.push(`${f===r?">":" "} ${f}: ${l[d]}`)}return c.join(`
`)}var Md=new tt;function Hx(e){ht._getMatrix(Md,ht.workingColorSpace,e);let r=`mat3( ${Md.elements.map((l)=>l.toFixed(4))} )`;switch(ht.getTransfer(e)){case kl:return[r,"LinearTransferOETF"];case Tt:return[r,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[r,"LinearTransferOETF"]}}function bd(e,r,l){let c=e.getShaderParameter(r,e.COMPILE_STATUS),u=(e.getShaderInfoLog(r)||"").trim();if(c&&u==="")return"";let d=/ERROR: 0:(\d+)/.exec(u);if(d){let f=parseInt(d[1]);return l.toUpperCase()+`

`+u+`

`+Gx(e.getShaderSource(r),f)}else return u}function Wx(e,r){let l=Hx(r);return[`vec4 ${e}( vec4 value ) {`,`	return ${l[1]}( vec4( ${l[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vx={[Za]:"Linear",[Ka]:"Reinhard",[Ja]:"Cineon",[gr]:"ACESFilmic",[Qa]:"AgX",[el]:"Neutral",[ja]:"Custom"};function Xx(e,r){let l=Vx[r];if(l===void 0)return He("WebGLProgram: Unsupported toneMapping:",r),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+l+"ToneMapping( color ); }"}var ea=new U;function qx(){ht.getLuminanceCoefficients(ea);let e=ea.x.toFixed(4),r=ea.y.toFixed(4),l=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${r}, ${l} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Yx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function $x(e){let r=[];for(let l in e){let c=e[l];if(c===!1)continue;r.push("#define "+l+" "+c)}return r.join(`
`)}function Zx(e,r){let l={},c=e.getProgramParameter(r,e.ACTIVE_ATTRIBUTES);for(let h=0;h<c;h++){let u=e.getActiveAttrib(r,h),d=u.name,f=1;if(u.type===e.FLOAT_MAT2)f=2;if(u.type===e.FLOAT_MAT3)f=3;if(u.type===e.FLOAT_MAT4)f=4;l[d]={type:u.type,location:e.getAttribLocation(r,d),locationSize:f}}return l}function Dr(e){return e!==""}function Td(e,r){let l=r.numSpotLightShadows+r.numSpotLightMaps-r.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,r.numSunLights).replace(/NUM_DIR_LIGHTS/g,r.numDirLights).replace(/NUM_SPOT_LIGHTS/g,r.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,r.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,l).replace(/NUM_RECT_AREA_LIGHTS/g,r.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,r.numPointLights).replace(/NUM_HEMI_LIGHTS/g,r.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,r.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,r.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,r.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,r.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,r.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,r.numLightProbeGrids)}function Ad(e,r){return e.replace(/NUM_CLIPPING_PLANES/g,r.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,r.numClippingPlanes-r.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(e){return e.replace(Kx,Jx)}function Jx(e,r){let l=ct[r];if(l===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+r+">");return bc(l)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(e){return e.replace(jx,Qx)}function Qx(e,r,l,c){let h="";for(let u=parseInt(r);u<parseInt(l);u++)h+=c.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return h}function Ed(e){let r=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")r+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")r+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")r+=`
#define LOW_PRECISION`;return r}var ey={[Oi]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function ty(e){return ey[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[Es]:"ENVMAP_MODE_REFRACTION"};function iy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return ny[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[Cu]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function ry(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return sy[e.combine]||"ENVMAP_BLENDING_NONE"}function oy(e,r,l,c){let h=e.getContext(),{defines:u,vertexShader:d,fragmentShader:f}=l,p=ty(l),m=l.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=iy(l),x=ry(l),_=Yx(l),y=$x(u),S=h.createProgram(),A,v,M=l.glslVersion?"#version "+l.glslVersion+`
`:"";if(l.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,y].filter(Dr).join(`
`),A.length>0)A+=`
`;if(v=["#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,y].filter(Dr).join(`
`),v.length>0)v+=`
`}else A=[Ed(l),"#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,y,l.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",l.batching?"#define USE_BATCHING":"",l.batchingColor?"#define USE_BATCHING_COLOR":"",l.instancing?"#define USE_INSTANCING":"",l.instancingColor?"#define USE_INSTANCING_COLOR":"",l.instancingMorph?"#define USE_INSTANCING_MORPH":"",l.useFog&&l.fog?"#define USE_FOG":"",l.useFog&&l.fogExp2?"#define FOG_EXP2":"",l.map?"#define USE_MAP":"",l.envMap?"#define USE_ENVMAP":"",l.envMap?"#define "+g:"",l.lightMap?"#define USE_LIGHTMAP":"",l.aoMap?"#define USE_AOMAP":"",l.bumpMap?"#define USE_BUMPMAP":"",l.normalMap?"#define USE_NORMALMAP":"",l.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",l.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",l.displacementMap?"#define USE_DISPLACEMENTMAP":"",l.emissiveMap?"#define USE_EMISSIVEMAP":"",l.anisotropy?"#define USE_ANISOTROPY":"",l.anisotropyMap?"#define USE_ANISOTROPYMAP":"",l.clearcoatMap?"#define USE_CLEARCOATMAP":"",l.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",l.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",l.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",l.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",l.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",l.specularMap?"#define USE_SPECULARMAP":"",l.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",l.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",l.roughnessMap?"#define USE_ROUGHNESSMAP":"",l.metalnessMap?"#define USE_METALNESSMAP":"",l.alphaMap?"#define USE_ALPHAMAP":"",l.alphaHash?"#define USE_ALPHAHASH":"",l.transmission?"#define USE_TRANSMISSION":"",l.transmissionMap?"#define USE_TRANSMISSIONMAP":"",l.thicknessMap?"#define USE_THICKNESSMAP":"",l.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",l.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",l.mapUv?"#define MAP_UV "+l.mapUv:"",l.alphaMapUv?"#define ALPHAMAP_UV "+l.alphaMapUv:"",l.lightMapUv?"#define LIGHTMAP_UV "+l.lightMapUv:"",l.aoMapUv?"#define AOMAP_UV "+l.aoMapUv:"",l.emissiveMapUv?"#define EMISSIVEMAP_UV "+l.emissiveMapUv:"",l.bumpMapUv?"#define BUMPMAP_UV "+l.bumpMapUv:"",l.normalMapUv?"#define NORMALMAP_UV "+l.normalMapUv:"",l.displacementMapUv?"#define DISPLACEMENTMAP_UV "+l.displacementMapUv:"",l.metalnessMapUv?"#define METALNESSMAP_UV "+l.metalnessMapUv:"",l.roughnessMapUv?"#define ROUGHNESSMAP_UV "+l.roughnessMapUv:"",l.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+l.anisotropyMapUv:"",l.clearcoatMapUv?"#define CLEARCOATMAP_UV "+l.clearcoatMapUv:"",l.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+l.clearcoatNormalMapUv:"",l.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+l.clearcoatRoughnessMapUv:"",l.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+l.diffuseRoughnessMapUv:"",l.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+l.iridescenceMapUv:"",l.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+l.iridescenceThicknessMapUv:"",l.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+l.sheenColorMapUv:"",l.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+l.sheenRoughnessMapUv:"",l.specularMapUv?"#define SPECULARMAP_UV "+l.specularMapUv:"",l.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+l.specularColorMapUv:"",l.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+l.specularIntensityMapUv:"",l.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+l.transmissionMapUv:"",l.thicknessMapUv?"#define THICKNESSMAP_UV "+l.thicknessMapUv:"",l.vertexTangents&&l.flatShading===!1?"#define USE_TANGENT":"",l.vertexNormals?"#define HAS_NORMAL":"",l.vertexColors?"#define USE_COLOR":"",l.vertexAlphas?"#define USE_COLOR_ALPHA":"",l.vertexUv1s?"#define USE_UV1":"",l.vertexUv2s?"#define USE_UV2":"",l.vertexUv3s?"#define USE_UV3":"",l.pointsUvs?"#define USE_POINTS_UV":"",l.flatShading?"#define FLAT_SHADED":"",l.skinning?"#define USE_SKINNING":"",l.morphTargets?"#define USE_MORPHTARGETS":"",l.morphNormals&&l.flatShading===!1?"#define USE_MORPHNORMALS":"",l.morphColors?"#define USE_MORPHCOLORS":"",l.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+l.morphTextureStride:"",l.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+l.morphTargetsCount:"",l.doubleSided?"#define DOUBLE_SIDED":"",l.flipSided?"#define FLIP_SIDED":"",l.shadowMapEnabled?"#define USE_SHADOWMAP":"",l.shadowMapEnabled?"#define "+p:"",l.sizeAttenuation?"#define USE_SIZEATTENUATION":"",l.numLightProbes>0?"#define USE_LIGHT_PROBES":"",l.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",l.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),v=[Ed(l),"#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,y,l.useFog&&l.fog?"#define USE_FOG":"",l.useFog&&l.fogExp2?"#define FOG_EXP2":"",l.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",l.map?"#define USE_MAP":"",l.matcap?"#define USE_MATCAP":"",l.envMap?"#define USE_ENVMAP":"",l.envMap?"#define "+m:"",l.envMap?"#define "+g:"",l.envMap?"#define "+x:"",l.envMapPMREM?"#define ENVMAP_MAX_LOD "+l.envMapMaxLod+".0":"",l.envMapPMREM?"#define ENVMAP_SIZE "+l.envMapSize+".0":"",l.lightMap?"#define USE_LIGHTMAP":"",l.aoMap?"#define USE_AOMAP":"",l.bumpMap?"#define USE_BUMPMAP":"",l.normalMap?"#define USE_NORMALMAP":"",l.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",l.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",l.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",l.emissiveMap?"#define USE_EMISSIVEMAP":"",l.anisotropy?"#define USE_ANISOTROPY":"",l.anisotropyMap?"#define USE_ANISOTROPYMAP":"",l.clearcoat?"#define USE_CLEARCOAT":"",l.clearcoatMap?"#define USE_CLEARCOATMAP":"",l.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",l.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",l.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",l.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",l.dispersion?"#define USE_DISPERSION":"",l.retroreflection?"#define USE_RETROREFLECTION":"",l.iridescence?"#define USE_IRIDESCENCE":"",l.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",l.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",l.specularMap?"#define USE_SPECULARMAP":"",l.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",l.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",l.roughnessMap?"#define USE_ROUGHNESSMAP":"",l.metalnessMap?"#define USE_METALNESSMAP":"",l.alphaMap?"#define USE_ALPHAMAP":"",l.alphaTest?"#define USE_ALPHATEST":"",l.alphaHash?"#define USE_ALPHAHASH":"",l.sheen?"#define USE_SHEEN":"",l.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",l.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",l.transmission?"#define USE_TRANSMISSION":"",l.transmissionMap?"#define USE_TRANSMISSIONMAP":"",l.thicknessMap?"#define USE_THICKNESSMAP":"",l.vertexTangents&&l.flatShading===!1?"#define USE_TANGENT":"",l.vertexColors||l.instancingColor?"#define USE_COLOR":"",l.vertexAlphas||l.batchingColor?"#define USE_COLOR_ALPHA":"",l.vertexUv1s?"#define USE_UV1":"",l.vertexUv2s?"#define USE_UV2":"",l.vertexUv3s?"#define USE_UV3":"",l.pointsUvs?"#define USE_POINTS_UV":"",l.gradientMap?"#define USE_GRADIENTMAP":"",l.flatShading?"#define FLAT_SHADED":"",l.doubleSided?"#define DOUBLE_SIDED":"",l.flipSided?"#define FLIP_SIDED":"",l.shadowMapEnabled?"#define USE_SHADOWMAP":"",l.shadowMapEnabled?"#define "+p:"",l.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",l.numLightProbes>0?"#define USE_LIGHT_PROBES":"",l.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",l.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",l.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",l.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",l.toneMapping!==Ln?"#define TONE_MAPPING":"",l.toneMapping!==Ln?ct.tonemapping_pars_fragment:"",l.toneMapping!==Ln?Xx("toneMapping",l.toneMapping):"",l.dithering?"#define DITHERING":"",l.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Wx("linearToOutputTexel",l.outputColorSpace),qx(),l.useDepthPacking?"#define DEPTH_PACKING "+l.depthPacking:"",`
`].filter(Dr).join(`
`);if(d=bc(d),d=Td(d,l),d=Ad(d,l),f=bc(f),f=Td(f,l),f=Ad(f,l),d=wd(d),f=wd(f),l.isRawShaderMaterial!==!0)M=`#version 300 es
`,A=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,v=["#define varying in",l.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",l.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v;let w=M+A+d,C=M+v+f,R=Sd(h,h.VERTEX_SHADER,w),P=Sd(h,h.FRAGMENT_SHADER,C);if(h.attachShader(S,R),h.attachShader(S,P),l.index0AttributeName!==void 0)h.bindAttribLocation(S,0,l.index0AttributeName);else if(l.hasPositionAttribute===!0)h.bindAttribLocation(S,0,"position");h.linkProgram(S);function D(W){if(e.debug.checkShaderErrors){let B=h.getProgramInfoLog(S)||"",q=h.getShaderInfoLog(R)||"",se=h.getShaderInfoLog(P)||"",N=B.trim(),Q=q.trim(),ee=se.trim(),V=!0,fe=!0;if(h.getProgramParameter(S,h.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(h,S,R,P);else{let J=bd(h,R,"vertex"),ne=bd(h,P,"fragment");Je("WebGLProgram: Shader Error "+h.getError()+" - VALIDATE_STATUS "+h.getProgramParameter(S,h.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+N+`
`+J+`
`+ne)}else if(N!=="")He("WebGLProgram: Program Info Log:",N);else if(Q===""||ee==="")fe=!1;if(fe)W.diagnostics={runnable:V,programLog:N,vertexShader:{log:Q,prefix:A},fragmentShader:{log:ee,prefix:v}}}h.deleteShader(R),h.deleteShader(P),b=new Nr(h,S),I=Zx(h,S)}let b;this.getUniforms=function(){if(b===void 0)D(this);return b};let I;this.getAttributes=function(){if(I===void 0)D(this);return I};let F=l.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(F===!1)F=h.getProgramParameter(S,zx);return F},this.destroy=function(){c.releaseStatesOfProgram(this),h.deleteProgram(S),this.program=void 0},this.type=l.shaderType,this.name=l.shaderName,this.id=kx++,this.cacheKey=r,this.usedTimes=1,this.program=S,this.vertexShader=R,this.fragmentShader=P,this}var ay=0;class Xd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,r,l){let c=this._getShaderCacheForMaterial(e);if(c.has(r)===!1)c.add(r),r.usedTimes++;if(c.has(l)===!1)c.add(l),l.usedTimes++;return this}remove(e){let r=this.materialCache.get(e);for(let l of r)if(l.usedTimes--,l.usedTimes===0)this.shaderCache.delete(l.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let r=this.materialCache,l=r.get(e);if(l===void 0)l=new Set,r.set(e,l);return l}_getShaderStage(e){let r=this.shaderCache,l=r.get(e);if(l===void 0)l=new qd(e),r.set(e,l);return l}}class qd{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}}function ly(e){return e===Hi||e===wo||e===Eo}function cy(e,r,l,c,h,u){let d=new Sr,f=new Xd,p=new Set,m=[],g=new Map,x=c.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){if(p.add(b),b===0)return"uv";return`uv${b}`}function S(b,I,F,W,B,q){let se=W.fog,N=B.geometry,Q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=r.get(b.envMap||Q,ee),fe=_[b.type],J=c.precision;if(b.precision!==null){if(J=c.getMaxPrecision(b.precision),J!==b.precision)He("WebGLProgram.getParameters:",b.precision,"not supported, using",J,"instead.")}let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=ne!==void 0?ne.length:0,Ie=0;if(N.morphAttributes.position!==void 0)Ie=1;if(N.morphAttributes.normal!==void 0)Ie=2;if(N.morphAttributes.color!==void 0)Ie=3;let ie,ce,Se,Ue;if(fe){let Le=Fn[fe];ie=Le.vertexShader,ce=Le.fragmentShader}else{ie=b.vertexShader,ce=b.fragmentShader;let Le=f.getVertexShaderStage(b),St=f.getFragmentShaderStage(b);f.update(b,Le,St),Se=Le.id,Ue=St.id}let ke=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),st=B.isInstancedMesh===!0,Qe=B.isBatchedMesh===!0,qe=!!b.map,rt=!!b.matcap,ae=!!V,ge=ae&&V.isPMREMTexture===!0,pe=!!b.aoMap,Ne=!!b.lightMap,Re=!!b.bumpMap&&b.wireframe===!1,Ye=!!b.normalMap,Ve=!!b.displacementMap,ot=!!b.emissiveMap,lt=!!b.metalnessMap,gt=!!b.roughnessMap,k=b.anisotropy>0,It=b.clearcoat>0,nt=b.diffuseRoughness>0,G=b.dispersion>0,Z=b.retroreflectivity>0,xe=b.iridescence>0,he=b.sheen>0,Fe=b.transmission>0,je=k&&!!b.anisotropyMap,L=It&&!!b.clearcoatMap,T=It&&!!b.clearcoatNormalMap,H=It&&!!b.clearcoatRoughnessMap,ue=nt&&!!b.diffuseRoughnessMap,le=xe&&!!b.iridescenceMap,ve=xe&&!!b.iridescenceThicknessMap,Te=he&&!!b.sheenColorMap,j=he&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Me=!!b.specularColorMap,O=!!b.specularIntensityMap,re=Fe&&!!b.transmissionMap,te=Fe&&!!b.thicknessMap,_e=!!b.gradientMap,ye=!!b.alphaMap,we=b.alphaTest>0,$e=!!b.alphaHash,Xe=!!b.extensions,Pe=Ln;if(b.toneMapped){if(ke===null||ke.isXRRenderTarget===!0)Pe=e.toneMapping}let Ze=ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,at={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:ce,defines:b.defines,customVertexShaderID:Se,customFragmentShaderID:Ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:J,batching:Qe,batchingColor:Qe&&B._colorsTexture!==null,instancing:st,instancingColor:st&&B.instanceColor!==null,instancingMorph:st&&B.morphTexture!==null,outputColorSpace:ke===null?e.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:rt,envMap:ae,envMapMode:ae&&V.mapping,envMapPMREM:ge,envMapMaxLod:ge?Ze.length-1:null,envMapSize:ge?Ze[0].width:null,aoMap:pe,lightMap:Ne,bumpMap:Re,normalMap:Ye,displacementMap:Ve,emissiveMap:ot,normalMapObjectSpace:Ye&&b.normalMapType===zu,normalMapTangentSpace:Ye&&b.normalMapType===zl,packedNormalMap:Ye&&b.normalMapType===zl&&ly(b.normalMap.format),metalnessMap:lt,roughnessMap:gt,anisotropy:k,anisotropyMap:je,clearcoat:It,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:nt,diffuseRoughnessMap:ue,dispersion:G,retroreflection:Z,iridescence:xe,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:he,sheenColorMap:Te,sheenRoughnessMap:j,specularMap:oe,specularColorMap:Me,specularIntensityMap:O,transmission:Fe,transmissionMap:re,thicknessMap:te,gradientMap:_e,opaque:b.transparent===!1&&b.blending===mr&&b.alphaToCoverage===!1,alphaMap:ye,alphaTest:we,alphaHash:$e,combine:b.combine,mapUv:qe&&y(b.map.channel),aoMapUv:pe&&y(b.aoMap.channel),lightMapUv:Ne&&y(b.lightMap.channel),bumpMapUv:Re&&y(b.bumpMap.channel),normalMapUv:Ye&&y(b.normalMap.channel),displacementMapUv:Ve&&y(b.displacementMap.channel),emissiveMapUv:ot&&y(b.emissiveMap.channel),metalnessMapUv:lt&&y(b.metalnessMap.channel),roughnessMapUv:gt&&y(b.roughnessMap.channel),anisotropyMapUv:je&&y(b.anisotropyMap.channel),clearcoatMapUv:L&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&y(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&y(b.diffuseRoughnessMap.channel),iridescenceMapUv:le&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&y(b.sheenRoughnessMap.channel),specularMapUv:oe&&y(b.specularMap.channel),specularColorMapUv:Me&&y(b.specularColorMap.channel),specularIntensityMapUv:O&&y(b.specularIntensityMap.channel),transmissionMapUv:re&&y(b.transmissionMap.channel),thicknessMapUv:te&&y(b.thicknessMap.channel),alphaMapUv:ye&&y(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ye||k),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(qe||ye),fog:!!se,useFog:b.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Ye===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ie,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:q.filter((Le)=>Le.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&F.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===Tt,decodeVideoTextureEmissive:ot&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===Tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&l.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||Qe)&&l.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:l.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return at.vertexUv1s=p.has(1),at.vertexUv2s=p.has(2),at.vertexUv3s=p.has(3),p.clear(),at}function A(b){let I=[];if(b.shaderID)I.push(b.shaderID);else I.push(b.customVertexShaderID),I.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let F in b.defines)I.push(F),I.push(b.defines[F]);if(b.isRawShaderMaterial===!1)v(I,b),M(I,b),I.push(e.outputColorSpace);return I.push(b.customProgramCacheKey),I.join()}function v(b,I){b.push(I.precision),b.push(I.outputColorSpace),b.push(I.envMapMode),b.push(I.envMapPMREM),b.push(I.envMapMaxLod),b.push(I.envMapSize),b.push(I.mapUv),b.push(I.alphaMapUv),b.push(I.lightMapUv),b.push(I.aoMapUv),b.push(I.bumpMapUv),b.push(I.normalMapUv),b.push(I.displacementMapUv),b.push(I.emissiveMapUv),b.push(I.metalnessMapUv),b.push(I.roughnessMapUv),b.push(I.anisotropyMapUv),b.push(I.clearcoatMapUv),b.push(I.clearcoatNormalMapUv),b.push(I.clearcoatRoughnessMapUv),b.push(I.diffuseRoughnessMapUv),b.push(I.iridescenceMapUv),b.push(I.iridescenceThicknessMapUv),b.push(I.sheenColorMapUv),b.push(I.sheenRoughnessMapUv),b.push(I.specularMapUv),b.push(I.specularColorMapUv),b.push(I.specularIntensityMapUv),b.push(I.transmissionMapUv),b.push(I.thicknessMapUv),b.push(I.combine),b.push(I.fogExp2),b.push(I.sizeAttenuation),b.push(I.morphTargetsCount),b.push(I.numSunLights),b.push(I.numDirLights),b.push(I.numPointLights),b.push(I.numSpotLights),b.push(I.numSpotLightMaps),b.push(I.numHemiLights),b.push(I.numRectAreaLights),b.push(I.numSunLightShadows),b.push(I.numDirLightShadows),b.push(I.numPointLightShadows),b.push(I.numSpotLightShadows),b.push(I.numSpotLightShadowsWithMaps),b.push(I.numLightProbes),b.push(I.numLightProbeGrids),b.push(I.shadowMapType),b.push(I.toneMapping),b.push(I.numClippingPlanes),b.push(I.numClipIntersection),b.push(I.depthPacking)}function M(b,I){if(d.disableAll(),I.instancing)d.enable(0);if(I.instancingColor)d.enable(1);if(I.instancingMorph)d.enable(2);if(I.matcap)d.enable(3);if(I.envMap)d.enable(4);if(I.normalMapObjectSpace)d.enable(5);if(I.normalMapTangentSpace)d.enable(6);if(I.clearcoat)d.enable(7);if(I.iridescence)d.enable(8);if(I.alphaTest)d.enable(9);if(I.vertexColors)d.enable(10);if(I.vertexAlphas)d.enable(11);if(I.vertexUv1s)d.enable(12);if(I.vertexUv2s)d.enable(13);if(I.vertexUv3s)d.enable(14);if(I.vertexTangents)d.enable(15);if(I.anisotropy)d.enable(16);if(I.alphaHash)d.enable(17);if(I.batching)d.enable(18);if(I.dispersion)d.enable(19);if(I.retroreflection)d.enable(24);if(I.diffuseRoughness)d.enable(25);if(I.batchingColor)d.enable(20);if(I.gradientMap)d.enable(21);if(I.packedNormalMap)d.enable(22);if(I.vertexNormals)d.enable(23);if(b.push(d.mask),d.disableAll(),I.fog)d.enable(0);if(I.useFog)d.enable(1);if(I.flatShading)d.enable(2);if(I.logarithmicDepthBuffer)d.enable(3);if(I.reversedDepthBuffer)d.enable(4);if(I.skinning)d.enable(5);if(I.morphTargets)d.enable(6);if(I.morphNormals)d.enable(7);if(I.morphColors)d.enable(8);if(I.premultipliedAlpha)d.enable(9);if(I.shadowMapEnabled)d.enable(10);if(I.doubleSided)d.enable(11);if(I.flipSided)d.enable(12);if(I.useDepthPacking)d.enable(13);if(I.dithering)d.enable(14);if(I.transmission)d.enable(15);if(I.sheen)d.enable(16);if(I.opaque)d.enable(17);if(I.pointsUvs)d.enable(18);if(I.decodeVideoTexture)d.enable(19);if(I.decodeVideoTextureEmissive)d.enable(20);if(I.alphaToCoverage)d.enable(21);if(I.numLightProbeGrids>0)d.enable(22);if(I.hasPositionAttribute)d.enable(23);b.push(d.mask)}function w(b){let I=_[b.type],F;if(I){let W=Fn[I];F=nd.clone(W.uniforms)}else F=b.uniforms;return F}function C(b,I){let F=g.get(I);if(F!==void 0)++F.usedTimes;else F=new oy(e,I,b,h),m.push(F),g.set(I,F);return F}function R(b){if(--b.usedTimes===0){let I=m.indexOf(b);m[I]=m[m.length-1],m.pop(),g.delete(b.cacheKey),b.destroy()}}function P(b){f.remove(b)}function D(){f.dispose()}return{getParameters:S,getProgramCacheKey:A,getUniforms:w,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:m,dispose:D}}function hy(){let e=new WeakMap;function r(d){return e.has(d)}function l(d){let f=e.get(d);if(f===void 0)f={},e.set(d,f);return f}function c(d){e.delete(d)}function h(d,f,p){e.get(d)[f]=p}function u(){e=new WeakMap}return{has:r,get:l,remove:c,update:h,dispose:u}}function uy(e,r){if(e.groupOrder!==r.groupOrder)return e.groupOrder-r.groupOrder;else if(e.renderOrder!==r.renderOrder)return e.renderOrder-r.renderOrder;else if(e.material.id!==r.material.id)return e.material.id-r.material.id;else if(e.materialVariant!==r.materialVariant)return e.materialVariant-r.materialVariant;else if(e.z!==r.z)return e.z-r.z;else return e.id-r.id}function Rd(e,r){if(e.groupOrder!==r.groupOrder)return e.groupOrder-r.groupOrder;else if(e.renderOrder!==r.renderOrder)return e.renderOrder-r.renderOrder;else if(e.z!==r.z)return r.z-e.z;else return e.id-r.id}function Cd(){let e=[],r=0,l=[],c=[],h=[];function u(){r=0,l.length=0,c.length=0,h.length=0}function d(_){let y=0;if(_.isInstancedMesh)y+=2;if(_.isSkinnedMesh)y+=1;return y}function f(_,y,S,A,v,M){let w=e[r];if(w===void 0)w={id:_.id,object:_,geometry:y,material:S,materialVariant:d(_),groupOrder:A,renderOrder:_.renderOrder,z:v,group:M},e[r]=w;else w.id=_.id,w.object=_,w.geometry=y,w.material=S,w.materialVariant=d(_),w.groupOrder=A,w.renderOrder=_.renderOrder,w.z=v,w.group=M;return r++,w}function p(_,y,S,A,v,M,w){if(w.reversedDepth===!0)v=-v;let C=f(_,y,S,A,v,M);if(S.transmission>0)c.push(C);else if(S.transparent===!0)h.push(C);else l.push(C)}function m(_,y,S,A,v,M){let w=f(_,y,S,A,v,M);if(S.transmission>0)c.unshift(w);else if(S.transparent===!0)h.unshift(w);else l.unshift(w)}function g(_,y){if(l.length>1)l.sort(_||uy);if(c.length>1)c.sort(y||Rd);if(h.length>1)h.sort(y||Rd)}function x(){for(let _=r,y=e.length;_<y;_++){let S=e[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:l,transmissive:c,transparent:h,init:u,push:p,unshift:m,finish:x,sort:g}}function dy(){let e=new WeakMap;function r(c,h){let u=e.get(c),d;if(u===void 0)d=new Cd,e.set(c,[d]);else if(h>=u.length)d=new Cd,u.push(d);else d=u[h];return d}function l(){e=new WeakMap}return{get:r,dispose:l}}function fy(){let e={};return{get:function(r){if(e[r.id]!==void 0)return e[r.id];let l;switch(r.type){case"SunLight":case"DirectionalLight":l={direction:new U,color:new Ke};break;case"SpotLight":l={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":l={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":l={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":l={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return e[r.id]=l,l}}}function py(){let e={};return{get:function(r){if(e[r.id]!==void 0)return e[r.id];let l;switch(r.type){case"SunLight":case"DirectionalLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1000};break}return e[r.id]=l,l}}}var my=0;function gy(e,r){return(r.castShadow?2:0)-(e.castShadow?2:0)+(r.map?1:0)-(e.map?1:0)}function _y(e){let r=new fy,l=py(),c={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)c.probe.push(new U);let h=new U,u=new et,d=new et;function f(m){let g=0,x=0,_=0;for(let q=0;q<9;q++)c.probe[q].set(0,0,0);let y=0,S=0,A=0,v=0,M=0,w=0,C=0,R=0,P=0,D=0,b=0,I=0,F=0,W=0;m.sort(gy);for(let q=0,se=m.length;q<se;q++){let N=m[q],{color:Q,intensity:ee,distance:V}=N,fe=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===Hi)fe=N.shadow.map.texture;else fe=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)g+=Q.r*ee,x+=Q.g*ee,_+=Q.b*ee;else if(N.isLightProbe){for(let J=0;J<9;J++)c.probe[J].addScaledVector(N.sh.coefficients[J],ee);W++}else if(N.isSunLight){let J=r.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,de=l.get(N);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),c.sunShadow[S]=de,c.sunShadowMap[S]=fe;let Ie=ne.getViewportCount();for(let ie=0;ie<Ie;ie++)c.sunShadowMatrix[A+ie]=ne.getMatrix(ie),c.sunShadowCascade[A+ie]=ne._cascadeData[ie];A+=Ie,S++}c.sun[y]=J,y++}else if(N.isDirectionalLight){let J=r.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,de=l.get(N);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,c.directionalShadow[v]=de,c.directionalShadowMap[v]=fe,c.directionalShadowMatrix[v]=N.shadow.matrix,P++}c.directional[v]=J,v++}else if(N.isSpotLight){let J=r.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(Q).multiplyScalar(ee),J.distance=V,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,c.spot[w]=J;let ne=N.shadow;if(N.map){if(c.spotLightMap[I]=N.map,I++,ne.updateMatrices(N),N.castShadow)F++}if(c.spotLightMatrix[w]=ne.matrix,N.castShadow){let de=l.get(N);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,c.spotShadow[w]=de,c.spotShadowMap[w]=fe,b++}w++}else if(N.isRectAreaLight){let J=r.get(N);J.color.copy(Q).multiplyScalar(ee),J.halfWidth.set(N.width*0.5,0,0),J.halfHeight.set(0,N.height*0.5,0),c.rectArea[C]=J,C++}else if(N.isPointLight){let J=r.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let ne=N.shadow,de=l.get(N);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,de.shadowCameraNear=ne.camera.near,de.shadowCameraFar=ne.camera.far,c.pointShadow[M]=de,c.pointShadowMap[M]=fe,c.pointShadowMatrix[M]=N.shadow.matrix,D++}c.point[M]=J,M++}else if(N.isHemisphereLight){let J=r.get(N);J.skyColor.copy(N.color).multiplyScalar(ee),J.groundColor.copy(N.groundColor).multiplyScalar(ee),c.hemi[R]=J,R++}}if(C>0)if(e.has("OES_texture_float_linear")===!0)c.rectAreaLTC1=Ce.LTC_FLOAT_1,c.rectAreaLTC2=Ce.LTC_FLOAT_2;else c.rectAreaLTC1=Ce.LTC_HALF_1,c.rectAreaLTC2=Ce.LTC_HALF_2;c.ambient[0]=g,c.ambient[1]=x,c.ambient[2]=_;let B=c.hash;if(B.sunLength!==y||B.directionalLength!==v||B.pointLength!==M||B.spotLength!==w||B.rectAreaLength!==C||B.hemiLength!==R||B.numSunShadows!==S||B.numDirectionalShadows!==P||B.numPointShadows!==D||B.numSpotShadows!==b||B.numSpotMaps!==I||B.numLightProbes!==W)c.sun.length=y,c.directional.length=v,c.spot.length=w,c.rectArea.length=C,c.point.length=M,c.hemi.length=R,c.sunShadow.length=S,c.sunShadowMap.length=S,c.sunShadowMatrix.length=A,c.sunShadowCascade.length=A,c.directionalShadow.length=P,c.directionalShadowMap.length=P,c.directionalShadowMatrix.length=P,c.pointShadow.length=D,c.pointShadowMap.length=D,c.pointShadowMatrix.length=D,c.spotShadow.length=b,c.spotShadowMap.length=b,c.spotLightMatrix.length=b+I-F,c.spotLightMap.length=I,c.numSpotLightShadowsWithMaps=F,c.numLightProbes=W,B.sunLength=y,B.directionalLength=v,B.pointLength=M,B.spotLength=w,B.rectAreaLength=C,B.hemiLength=R,B.numSunShadows=S,B.numDirectionalShadows=P,B.numPointShadows=D,B.numSpotShadows=b,B.numSpotMaps=I,B.numLightProbes=W,c.version=my++}function p(m,g){let x=0,_=0,y=0,S=0,A=0,v=0,M=g.matrixWorldInverse;for(let w=0,C=m.length;w<C;w++){let R=m[w];if(R.isSunLight){let P=c.sun[x];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(M),x++}else if(R.isDirectionalLight){let P=c.directional[_];P.direction.setFromMatrixPosition(R.matrixWorld),h.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(h),P.direction.transformDirection(M),_++}else if(R.isSpotLight){let P=c.spot[S];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(M),P.direction.setFromMatrixPosition(R.matrixWorld),h.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(h),P.direction.transformDirection(M),S++}else if(R.isRectAreaLight){let P=c.rectArea[A];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(M),d.identity(),u.copy(R.matrixWorld),u.premultiply(M),d.extractRotation(u),P.halfWidth.set(R.width*0.5,0,0),P.halfHeight.set(0,R.height*0.5,0),P.halfWidth.applyMatrix4(d),P.halfHeight.applyMatrix4(d),A++}else if(R.isPointLight){let P=c.point[y];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(M),y++}else if(R.isHemisphereLight){let P=c.hemi[v];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(M),v++}}}return{setup:f,setupView:p,state:c}}function Id(e){let r=new _y(e),l=[],c=[],h=[];function u(x){g.camera=x,l.length=0,c.length=0,h.length=0}function d(x){if(x.isLightProbeGrid)h.push(x);else l.push(x)}function f(x){c.push(x)}function p(){r.setup(l),h.sort((x,_)=>x.priority-_.priority||x.id-_.id)}function m(x){r.setupView(l,x)}let g={lightsArray:l,shadowsArray:c,lightProbeGridArray:h,camera:null,lights:r,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:f}}function xy(e){let r=new WeakMap;function l(h,u=0){let d=r.get(h),f;if(d===void 0)f=new Id(e),r.set(h,[f]);else if(u>=d.length)f=new Id(e),d.push(f);else f=d[u];return f}function c(){r=new WeakMap}return{get:l,dispose:c}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],My=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Pd=new et,Lr=new U,Mc=new U;function by(e,r,l){let c=new Fi,h=new me,u=new me,d=new Mt,f=new lc,p=new cc,m={},g=l.maxTextureSize,x={[pi]:$t,[$t]:pi,[pn]:pn},_=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:yy,fragmentShader:vy}),y=_.clone();y.defines.HORIZONTAL_PASS=1;let S=new Pt;S.setAttribute("position",new Ut(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new dt(S,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let M=this.type;this.render=function(D,b,I){if(v.enabled===!1)return;if(v.autoUpdate===!1&&v.needsUpdate===!1)return;if(D.length===0)return;if(this.type===tu)He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi;let F=e.getRenderTarget(),W=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),q=e.state;if(q.setBlending(Bi),q.buffers.depth.getReversed()===!0)q.buffers.color.setClear(0,0,0,0);else q.buffers.color.setClear(1,1,1,1);q.buffers.depth.setTest(!0),q.setScissorTest(!1);let se=M!==this.type;if(se)b.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((Q)=>Q.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,Q=D.length;N<Q;N++){let ee=D[N],V=ee.shadow;if(V===void 0){He("WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;h.copy(V.mapSize);let fe=V.getFrameExtents();if(h.multiply(fe),u.copy(V.mapSize),h.x>g||h.y>g){if(h.x>g)u.x=Math.floor(g/fe.x),h.x=u.x*fe.x,V.mapSize.x=u.x;if(h.y>g)u.y=Math.floor(g/fe.y),h.y=u.y*fe.y,V.mapSize.y=u.y}let J=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||se===!0){if(V.map!==null){if(V.map.depthTexture!==null)V.map.depthTexture.dispose(),V.map.depthTexture=null;V.map.dispose()}if(this.type===As){if(ee.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new gn(h.x,h.y,{format:Hi,type:Dn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),V.map.texture.name=ee.name+".shadowMap",V.map.depthTexture=new _i(h.x,h.y,Zn),V.map.depthTexture.name=ee.name+".shadowMapDepth",V.map.depthTexture.format=Is,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn}else{if(ee.isPointLight)V.map=new ta(h.x),V.map.depthTexture=new zo(h.x,mi);else V.map=new gn(h.x,h.y),V.map.depthTexture=new _i(h.x,h.y,mi);if(V.map.depthTexture.name=ee.name+".shadowMap",V.map.depthTexture.format=Is,this.type===Oi)V.map.depthTexture.compareFunction=J?Hl:Gl,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt;else V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn}V.camera.updateProjectionMatrix()}if(V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==h.x||V.map.height!==h.y))V.map.setSize(h.x,h.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();if(ee.isPointLight!==!0)V.updateMatrices(ee,I);let de=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:I.layers;for(let Ie=0;Ie<ne;Ie++){let ie=V.getCamera(Ie);if(ee.isPointLight){let{camera:ce,matrix:Se}=V,Ue=ee.distance||ce.far;if(Ue!==ce.far)ce.far=Ue,ce.updateProjectionMatrix();Lr.setFromMatrixPosition(ee.matrixWorld),ce.position.copy(Lr),Mc.copy(ce.position),Mc.add(Sy[Ie]),ce.up.copy(My[Ie]),ce.lookAt(Mc),ce.updateMatrixWorld(),Se.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Pd.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Pd,ce.coordinateSystem,ce.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ie),e.clear();else{if(Ie===0)e.setRenderTarget(V.map),e.clear();let ce=V.getViewport(Ie);d.set(u.x*ce.x,u.y*ce.y,u.x*ce.z,u.y*ce.w),q.viewport(d)}c=V.getFrustum(Ie),R(b,I,ie,ee,de,this.type)}if(V.isPointLightShadow!==!0&&this.type===As)w(V,I);V.needsUpdate=!1}M=this.type,v.needsUpdate=!1,e.setRenderTarget(F,W,B)};function w(D,b){let I=r.update(A);if(_.defines.VSM_SAMPLES!==D.blurSamples)_.defines.VSM_SAMPLES=D.blurSamples,y.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0;if(D.mapPass===null)D.mapPass=new gn(h.x,h.y,{format:Hi,type:Dn});else if(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)D.mapPass.setSize(D.map.width,D.map.height);_.uniforms.shadow_pass.value=D.map.depthTexture,_.uniforms.resolution.value.set(D.map.width,D.map.height),_.uniforms.radius.value=D.radius,e.setRenderTarget(D.mapPass),e.clear(),e.renderBufferDirect(b,null,I,_,A,null),y.uniforms.shadow_pass.value=D.mapPass.texture,y.uniforms.resolution.value.set(D.map.width,D.map.height),y.uniforms.radius.value=D.radius,e.setRenderTarget(D.map),e.clear(),e.renderBufferDirect(b,null,I,y,A,null)}function C(D,b,I,F){let W=null,B=I.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)W=B;else if(W=I.isPointLight===!0?p:f,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let q=W.uuid,se=b.uuid,N=m[q];if(N===void 0)N={},m[q]=N;let Q=N[se];if(Q===void 0)Q=W.clone(),N[se]=Q,b.addEventListener("dispose",P);W=Q}if(W.visible=b.visible,W.wireframe=b.wireframe,F===As)W.side=b.shadowSide!==null?b.shadowSide:b.side;else W.side=b.shadowSide!==null?b.shadowSide:x[b.side];if(W.alphaMap=b.alphaMap,W.alphaTest=b.alphaToCoverage===!0?0.5:b.alphaTest,W.map=b.map,W.clipShadows=b.clipShadows,W.clippingPlanes=b.clippingPlanes,W.clipIntersection=b.clipIntersection,W.displacementMap=b.displacementMap,W.displacementScale=b.displacementScale,W.displacementBias=b.displacementBias,W.wireframeLinewidth=b.wireframeLinewidth,W.linewidth=b.linewidth,I.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let q=e.properties.get(W);q.light=I}return W}function R(D,b,I,F,W,B){if(D.visible===!1)return;if(D.layers.test(W)&&(D.isMesh||D.isLine||D.isPoints)){if((D.castShadow||D.receiveShadow&&B===As)&&(!D.frustumCulled||D.intersectsFrustum(c))){D.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,D.matrixWorld);let N=r.update(D),Q=D.material;if(Array.isArray(Q)){let ee=N.groups;for(let V=0,fe=ee.length;V<fe;V++){let J=ee[V],ne=Q[J.materialIndex];if(ne&&ne.visible){let de=C(D,ne,F,B);D.onBeforeShadow(e,D,b,I,N,de,J),e.renderBufferDirect(I,null,N,de,D,J),D.onAfterShadow(e,D,b,I,N,de,J)}}}else if(Q.visible){let ee=C(D,Q,F,B);D.onBeforeShadow(e,D,b,I,N,ee,null),e.renderBufferDirect(I,null,N,ee,D,null),D.onAfterShadow(e,D,b,I,N,ee,null)}}}let se=D.children;for(let N=0,Q=se.length;N<Q;N++)R(se[N],b,I,F,W,B)}function P(D){D.target.removeEventListener("dispose",P);for(let I in m){let F=m[I],W=D.target.uuid;if(W in F)F[W].dispose(),delete F[W]}}}function Ty(e,r){function l(){let O=!1,re=new Mt,te=null,_e=new Mt(0,0,0,0);return{setMask:function(ye){if(te!==ye&&!O)e.colorMask(ye,ye,ye,ye),te=ye},setLocked:function(ye){O=ye},setClear:function(ye,we,$e,Xe,Pe){if(Pe===!0)ye*=Xe,we*=Xe,$e*=Xe;if(re.set(ye,we,$e,Xe),_e.equals(re)===!1)e.clearColor(ye,we,$e,Xe),_e.copy(re)},reset:function(){O=!1,te=null,_e.set(-1,0,0,0)}}}function c(){let O=!1,re=!1,te=null,_e=null,ye=null;return{setReversed:function(we){if(re!==we){let $e=r.get("EXT_clip_control");if(we)$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT);else $e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);re=we;let Xe=ye;ye=null,this.setClear(Xe)}},getReversed:function(){return re},setTest:function(we){if(we)Ee(e.DEPTH_TEST);else st(e.DEPTH_TEST)},setMask:function(we){if(te!==we&&!O)e.depthMask(we),te=we},setFunc:function(we){if(re)we=$u[we];if(_e!==we){switch(we){case Mu:e.depthFunc(e.NEVER);break;case bu:e.depthFunc(e.ALWAYS);break;case Tu:e.depthFunc(e.LESS);break;case $a:e.depthFunc(e.LEQUAL);break;case Au:e.depthFunc(e.EQUAL);break;case wu:e.depthFunc(e.GEQUAL);break;case Eu:e.depthFunc(e.GREATER);break;case Ru:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=we}},setLocked:function(we){O=we},setClear:function(we){if(ye!==we){if(ye=we,re)we=1-we;e.clearDepth(we)}},reset:function(){O=!1,te=null,_e=null,ye=null,re=!1}}}function h(){let O=!1,re=null,te=null,_e=null,ye=null,we=null,$e=null,Xe=null,Pe=null;return{setTest:function(Ze){if(!O)if(Ze)Ee(e.STENCIL_TEST);else st(e.STENCIL_TEST)},setMask:function(Ze){if(re!==Ze&&!O)e.stencilMask(Ze),re=Ze},setFunc:function(Ze,at,Le){if(te!==Ze||_e!==at||ye!==Le)e.stencilFunc(Ze,at,Le),te=Ze,_e=at,ye=Le},setOp:function(Ze,at,Le){if(we!==Ze||$e!==at||Xe!==Le)e.stencilOp(Ze,at,Le),we=Ze,$e=at,Xe=Le},setLocked:function(Ze){O=Ze},setClear:function(Ze){if(Pe!==Ze)e.clearStencil(Ze),Pe=Ze},reset:function(){O=!1,re=null,te=null,_e=null,ye=null,we=null,$e=null,Xe=null,Pe=null}}}let u=new l,d=new c,f=new h,p={},m=new WeakMap,g={},x={},_={},y=new WeakMap,S=[],A=null,v=!1,M=null,w=null,C=null,R=null,P=null,D=null,b=null,I=new Ke(0,0,0),F=0,W=!1,B=null,q=null,se=null,N=null,Q=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,fe=0,J=e.getParameter(e.VERSION);if(J.indexOf("WebGL")!==-1)fe=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=fe>=1;else if(J.indexOf("OpenGL ES")!==-1)fe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=fe>=2;let ne=null,de={},Ie=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ce=new Mt().fromArray(Ie),Se=new Mt().fromArray(ie);function Ue(O,re,te,_e){let ye=new Uint8Array(4),we=e.createTexture();e.bindTexture(O,we),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let $e=0;$e<te;$e++)if(O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY)e.texImage3D(re,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,ye);else e.texImage2D(re+$e,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return we}let ke={};ke[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),ke[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ke[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),f.setClear(0),Ee(e.DEPTH_TEST),d.setFunc($a),Re(!1),Ye(Xa),Ee(e.CULL_FACE),pe(Bi);function Ee(O){if(g[O]!==!0)e.enable(O),g[O]=!0}function st(O){if(g[O]!==!1)e.disable(O),g[O]=!1}function Qe(O,re){if(_[O]!==re){if(e.bindFramebuffer(O,re),_[O]=re,O===e.DRAW_FRAMEBUFFER)_[e.FRAMEBUFFER]=re;if(O===e.FRAMEBUFFER)_[e.DRAW_FRAMEBUFFER]=re;return!0}return!1}function qe(O,re){let te=S,_e=!1;if(O){if(te=y.get(re),te===void 0)te=[],y.set(re,te);let ye=O.textures;if(te.length!==ye.length||te[0]!==e.COLOR_ATTACHMENT0){for(let we=0,$e=ye.length;we<$e;we++)te[we]=e.COLOR_ATTACHMENT0+we;te.length=ye.length,_e=!0}}else if(te[0]!==e.BACK)te[0]=e.BACK,_e=!0;if(_e)e.drawBuffers(te)}function rt(O){if(A!==O)return e.useProgram(O),A=O,!0;return!1}let ae={[ws]:e.FUNC_ADD,[iu]:e.FUNC_SUBTRACT,[su]:e.FUNC_REVERSE_SUBTRACT};ae[ru]=e.MIN,ae[ou]=e.MAX;let ge={[au]:e.ZERO,[lu]:e.ONE,[cu]:e.SRC_COLOR,[uu]:e.SRC_ALPHA,[_u]:e.SRC_ALPHA_SATURATE,[mu]:e.DST_COLOR,[fu]:e.DST_ALPHA,[hu]:e.ONE_MINUS_SRC_COLOR,[du]:e.ONE_MINUS_SRC_ALPHA,[gu]:e.ONE_MINUS_DST_COLOR,[pu]:e.ONE_MINUS_DST_ALPHA,[xu]:e.CONSTANT_COLOR,[yu]:e.ONE_MINUS_CONSTANT_COLOR,[vu]:e.CONSTANT_ALPHA,[Su]:e.ONE_MINUS_CONSTANT_ALPHA};function pe(O,re,te,_e,ye,we,$e,Xe,Pe,Ze){if(O===Bi){if(v===!0)st(e.BLEND),v=!1;return}if(v===!1)Ee(e.BLEND),v=!0;if(O!==nu){if(O!==M||Ze!==W){if(w!==ws||P!==ws)e.blendEquation(e.FUNC_ADD),w=ws,P=ws;if(Ze)switch(O){case mr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zi:e.blendFunc(e.ONE,e.ONE);break;case qa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ya:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je("WebGLState: Invalid blending: ",O);break}else switch(O){case mr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case qa:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",O);break}C=null,R=null,D=null,b=null,I.set(0,0,0),F=0,M=O,W=Ze}return}if(ye=ye||re,we=we||te,$e=$e||_e,re!==w||ye!==P)e.blendEquationSeparate(ae[re],ae[ye]),w=re,P=ye;if(te!==C||_e!==R||we!==D||$e!==b)e.blendFuncSeparate(ge[te],ge[_e],ge[we],ge[$e]),C=te,R=_e,D=we,b=$e;if(Xe.equals(I)===!1||Pe!==F)e.blendColor(Xe.r,Xe.g,Xe.b,Pe),I.copy(Xe),F=Pe;M=O,W=!1}function Ne(O,re){O.side===pn?st(e.CULL_FACE):Ee(e.CULL_FACE);let te=O.side===$t;if(re)te=!te;Re(te),O.blending===mr&&O.transparent===!1?pe(Bi):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),d.setFunc(O.depthFunc),d.setTest(O.depthTest),d.setMask(O.depthWrite),u.setMask(O.colorWrite);let _e=O.stencilWrite;if(f.setTest(_e),_e)f.setMask(O.stencilWriteMask),f.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),f.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass);ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):st(e.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){if(B!==O){if(O)e.frontFace(e.CW);else e.frontFace(e.CCW);B=O}}function Ye(O){if(O!==Qh){if(Ee(e.CULL_FACE),O!==q)if(O===Xa)e.cullFace(e.BACK);else if(O===eu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else st(e.CULL_FACE);q=O}function Ve(O){if(O!==se){if(V)e.lineWidth(O);se=O}}function ot(O,re,te){if(O){if(Ee(e.POLYGON_OFFSET_FILL),N!==re||Q!==te){if(N=re,Q=te,d.getReversed())re=-re,te=-te;e.polygonOffset(re,te)}}else st(e.POLYGON_OFFSET_FILL)}function lt(O){if(O)Ee(e.SCISSOR_TEST);else st(e.SCISSOR_TEST)}function gt(O){if(O===void 0)O=e.TEXTURE0+ee-1;if(ne!==O)e.activeTexture(O),ne=O}function k(O,re,te){if(te===void 0)if(ne===null)te=e.TEXTURE0+ee-1;else te=ne;let _e=de[te];if(_e===void 0)_e={type:void 0,texture:void 0},de[te]=_e;if(_e.type!==O||_e.texture!==re){if(ne!==te)e.activeTexture(te),ne=te;e.bindTexture(O,re||ke[O]),_e.type=O,_e.texture=re}}function It(){let O=de[ne];if(O!==void 0&&O.type!==void 0)e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0}function nt(){try{e.compressedTexImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function Z(){try{e.texSubImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function xe(){try{e.texSubImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function he(){try{e.compressedTexSubImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function Fe(){try{e.compressedTexSubImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function je(){try{e.texStorage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function L(){try{e.texStorage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function T(){try{e.texImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function H(){try{e.texImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function ue(O){if(x[O]!==void 0)return x[O];else return e.getParameter(O)}function le(O,re){if(x[O]!==re)e.pixelStorei(O,re),x[O]=re}function ve(O){if(ce.equals(O)===!1)e.scissor(O.x,O.y,O.z,O.w),ce.copy(O)}function Te(O){if(Se.equals(O)===!1)e.viewport(O.x,O.y,O.z,O.w),Se.copy(O)}function j(O,re){let te=m.get(re);if(te===void 0)te=new WeakMap,m.set(re,te);let _e=te.get(O);if(_e===void 0)_e=e.getUniformBlockIndex(re,O.name),e.uniformBlockBinding(re,_e,_e),te.set(O,_e)}function oe(O,re,te){let ye=m.get(re).get(O);if(p[ye]!==te)e.bindBufferBase(e.UNIFORM_BUFFER,ye,te),p[ye]=te}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),g={},x={},ne=null,de={},_={},p={},y=new WeakMap,S=[],A=null,v=!1,M=null,w=null,C=null,R=null,P=null,D=null,b=null,I=new Ke(0,0,0),F=0,W=!1,B=null,q=null,se=null,N=null,Q=null,ce.set(0,0,e.canvas.width,e.canvas.height),Se.set(0,0,e.canvas.width,e.canvas.height),u.reset(),d.reset(),f.reset()}return{buffers:{color:u,depth:d,stencil:f},enable:Ee,disable:st,bindFramebuffer:Qe,drawBuffers:qe,useProgram:rt,setBlending:pe,setMaterial:Ne,setFlipSided:Re,setCullFace:Ye,setLineWidth:Ve,setPolygonOffset:ot,setScissorTest:lt,activeTexture:gt,bindTexture:k,unbindTexture:It,compressedTexImage2D:nt,compressedTexImage3D:G,texImage2D:T,texImage3D:H,pixelStorei:le,getParameter:ue,updateUBOMapping:j,uniformBlockBinding:oe,texStorage2D:je,texStorage3D:L,texSubImage2D:Z,texSubImage3D:xe,compressedTexSubImage2D:he,compressedTexSubImage3D:Fe,scissor:ve,viewport:Te,reset:Me}}function Ay(e,r,l,c,h,u,d){let f=r.has("WEBGL_multisampled_render_to_texture")?r.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new me,g=new WeakMap,x=new Set,_,y=new WeakMap,S=new Set,A=new FinalizationRegistry((L)=>S.delete(L)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(L){}function M(L,T){return v?new OffscreenCanvas(L,T):Ss("canvas")}function w(L,T,H){let ue=1,le=je(L);if(le.width>H||le.height>H)ue=H/Math.max(le.width,le.height);if(ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ve=Math.floor(ue*le.width),Te=Math.floor(ue*le.height);if(_===void 0)_=M(ve,Te);let j=T?M(ve,Te):_;return j.width=ve,j.height=Te,j.getContext("2d").drawImage(L,0,0,ve,Te),He("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+Te+")."),j}else{if("data"in L)He("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+").");return L}return L}function C(L){return L.generateMipmaps}function R(L){e.generateMipmap(L)}function P(L){if(L.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(L.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function D(L,T,H,ue,le,ve=!1){if(L!==null){if(e[L]!==void 0)return e[L];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Te;if(ue){if(Te=r.get("EXT_texture_norm16"),!Te)He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=T;if(T===e.RED){if(H===e.FLOAT)j=e.R32F;if(H===e.HALF_FLOAT)j=e.R16F;if(H===e.UNSIGNED_BYTE)j=e.R8;if(H===e.UNSIGNED_SHORT&&Te)j=Te.R16_EXT;if(H===e.SHORT&&Te)j=Te.R16_SNORM_EXT}if(T===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)j=e.R8UI;if(H===e.UNSIGNED_SHORT)j=e.R16UI;if(H===e.UNSIGNED_INT)j=e.R32UI;if(H===e.BYTE)j=e.R8I;if(H===e.SHORT)j=e.R16I;if(H===e.INT)j=e.R32I}if(T===e.RG){if(H===e.FLOAT)j=e.RG32F;if(H===e.HALF_FLOAT)j=e.RG16F;if(H===e.UNSIGNED_BYTE)j=e.RG8;if(H===e.UNSIGNED_SHORT&&Te)j=Te.RG16_EXT;if(H===e.SHORT&&Te)j=Te.RG16_SNORM_EXT}if(T===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)j=e.RG8UI;if(H===e.UNSIGNED_SHORT)j=e.RG16UI;if(H===e.UNSIGNED_INT)j=e.RG32UI;if(H===e.BYTE)j=e.RG8I;if(H===e.SHORT)j=e.RG16I;if(H===e.INT)j=e.RG32I}if(T===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)j=e.RGB8UI;if(H===e.UNSIGNED_SHORT)j=e.RGB16UI;if(H===e.UNSIGNED_INT)j=e.RGB32UI;if(H===e.BYTE)j=e.RGB8I;if(H===e.SHORT)j=e.RGB16I;if(H===e.INT)j=e.RGB32I}if(T===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(H===e.UNSIGNED_INT)j=e.RGBA32UI;if(H===e.BYTE)j=e.RGBA8I;if(H===e.SHORT)j=e.RGBA16I;if(H===e.INT)j=e.RGBA32I}if(T===e.RGB){if(H===e.UNSIGNED_SHORT&&Te)j=Te.RGB16_EXT;if(H===e.SHORT&&Te)j=Te.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(T===e.RGBA){let oe=ve?kl:ht.getTransfer(le);if(H===e.FLOAT)j=e.RGBA32F;if(H===e.HALF_FLOAT)j=e.RGBA16F;if(H===e.UNSIGNED_BYTE)j=oe===Tt?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&Te)j=Te.RGBA16_EXT;if(H===e.SHORT&&Te)j=Te.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)r.get("EXT_color_buffer_float");return j}function b(L,T){let H;if(L){if(T===null||T===mi||T===Gi)H=e.DEPTH24_STENCIL8;else if(T===Zn)H=e.DEPTH32F_STENCIL8;else if(T===xr)H=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===mi||T===Gi)H=e.DEPTH_COMPONENT24;else if(T===Zn)H=e.DEPTH_COMPONENT32F;else if(T===xr)H=e.DEPTH_COMPONENT16;return H}function I(L,T){if(C(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==Zt)return Math.log2(Math.max(T.width,T.height))+1;else if(L.mipmaps.length>0)return L.mipmaps.length;else if(L.isCompressedTexture&&Array.isArray(L.image))return T.mipmaps.length;else return 1}function F(L){let T=new WeakRef(L);c.get(L).__ref=T,S.add(T),A.register(L,T,T)}function W(L){let T=c.get(L).__ref;if(T===void 0)return;S.delete(T),A.unregister(T)}function B(L){se(L.target)}function q(L){N(L.target)}function se(L){if(L.removeEventListener("dispose",B),W(L),ee(L),L.isVideoTexture)g.delete(L);if(L.isHTMLTexture)x.delete(L)}function N(L){L.removeEventListener("dispose",q),W(L),fe(L)}function Q(){for(let L of S){let T=L.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)N(T);else se(T)}S.clear(),x.clear()}function ee(L){let T=c.get(L);if(T.__webglInit===void 0)return;let H=L.source,ue=y.get(H);if(ue){let le=ue[T.__cacheKey];if(le.usedTimes--,le.usedTimes===0)V(L);if(Object.keys(ue).length===0)y.delete(H)}c.remove(L)}function V(L){let T=c.get(L);e.deleteTexture(T.__webglTexture);let H=L.source,ue=y.get(H);delete ue[T.__cacheKey],d.memory.textures--}function fe(L){let T=c.get(L);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L)se(H);if(L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let ve=0;ve<T.__webglFramebuffer[le].length;ve++)e.deleteFramebuffer(T.__webglFramebuffer[le][ve]);else e.deleteFramebuffer(T.__webglFramebuffer[le]);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)e.deleteFramebuffer(T.__webglFramebuffer[le]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)e.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let le=0;le<T.__webglColorRenderbuffer.length;le++)if(T.__webglColorRenderbuffer[le])e.deleteRenderbuffer(T.__webglColorRenderbuffer[le])}if(T.__webglDepthRenderbuffer)e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ue=L.textures;for(let le=0,ve=ue.length;le<ve;le++){let Te=c.get(ue[le]);if(Te.__webglTexture)e.deleteTexture(Te.__webglTexture),d.memory.textures--;c.remove(ue[le])}c.remove(L)}let J=0;function ne(){J=0}function de(){return J}function Ie(L){J=L}function ie(){let L=J;if(L>=h.maxTextures)He("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+h.maxTextures);return J+=1,L}function ce(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Se(L,T){let H=c.get(L);if(L.isVideoTexture)he(L);if(L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let ue=L.image;if(ue===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(H,L,T);return}}else if(L.isExternalTexture)H.__webglTexture=L.sourceTexture?L.sourceTexture:null;l.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+T)}function Ue(L,T){let H=c.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Ne(H,L,T);return}else if(L.isExternalTexture)H.__webglTexture=L.sourceTexture?L.sourceTexture:null;l.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+T)}function ke(L,T){let H=c.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Ne(H,L,T);return}l.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+T)}function Ee(L,T){let H=c.get(L);if(L.version>0&&H.__version!==L.version){Re(H,L,T);return}l.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+T)}let st={[$n]:e.REPEAT,[Rs]:e.CLAMP_TO_EDGE,[vo]:e.MIRRORED_REPEAT},Qe={[bn]:e.NEAREST,[So]:e.NEAREST_MIPMAP_NEAREST,[ki]:e.NEAREST_MIPMAP_LINEAR,[Zt]:e.LINEAR,[Cs]:e.LINEAR_MIPMAP_NEAREST,[Tn]:e.LINEAR_MIPMAP_LINEAR},qe={[ku]:e.NEVER,[Wl]:e.ALWAYS,[Gu]:e.LESS,[Gl]:e.LEQUAL,[Hu]:e.EQUAL,[Hl]:e.GEQUAL,[Wu]:e.GREATER,[Vu]:e.NOTEQUAL};function rt(L,T){if(T.type===Zn&&r.has("OES_texture_float_linear")===!1&&(T.magFilter===Zt||T.magFilter===Cs||T.magFilter===ki||T.magFilter===Tn||T.minFilter===Zt||T.minFilter===Cs||T.minFilter===ki||T.minFilter===Tn))He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(L,e.TEXTURE_WRAP_S,st[T.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,st[T.wrapT]),L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texParameteri(L,e.TEXTURE_WRAP_R,st[T.wrapR]);if(e.texParameteri(L,e.TEXTURE_MAG_FILTER,Qe[T.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,Qe[T.minFilter]),T.compareFunction)e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,qe[T.compareFunction]);if(r.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn)return;if(T.minFilter!==ki&&T.minFilter!==Tn)return;if(T.type===Zn&&r.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||c.get(T).__currentAnisotropy){let H=r.get("EXT_texture_filter_anisotropic");e.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,h.getMaxAnisotropy())),c.get(T).__currentAnisotropy=T.anisotropy}}}function ae(L,T){let H=!1;if(L.__webglInit===void 0)L.__webglInit=!0,T.addEventListener("dispose",B),F(T);let ue=T.source,le=y.get(ue);if(le===void 0)le={},y.set(ue,le);let ve=ce(T);if(ve!==L.__cacheKey){if(le[ve]===void 0)le[ve]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,H=!0;le[ve].usedTimes++;let Te=le[L.__cacheKey];if(Te!==void 0){if(le[L.__cacheKey].usedTimes--,Te.usedTimes===0)V(T)}L.__cacheKey=ve,L.__webglTexture=le[ve].texture}return H}function ge(L,T,H){return Math.floor(Math.floor(L/H)/T)}function pe(L,T,H,ue){let ve=L.updateRanges;if(ve.length===0)l.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,H,ue,T.data);else{ve.sort((O,re)=>O.start-re.start);let Te=0;for(let O=1;O<ve.length;O++){let re=ve[Te],te=ve[O],_e=re.start+re.count,ye=ge(te.start,T.width,4),we=ge(re.start,T.width,4);if(te.start<=_e+1&&ye===we&&ge(te.start+te.count-1,T.width,4)===ye)re.count=Math.max(re.count,te.start+te.count-re.start);else++Te,ve[Te]=te}ve.length=Te+1;let j=l.getParameter(e.UNPACK_ROW_LENGTH),oe=l.getParameter(e.UNPACK_SKIP_PIXELS),Me=l.getParameter(e.UNPACK_SKIP_ROWS);l.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let O=0,re=ve.length;O<re;O++){let te=ve[O],_e=Math.floor(te.start/4),ye=Math.ceil(te.count/4),we=_e%T.width,$e=Math.floor(_e/T.width),Xe=ye,Pe=1;l.pixelStorei(e.UNPACK_SKIP_PIXELS,we),l.pixelStorei(e.UNPACK_SKIP_ROWS,$e),l.texSubImage2D(e.TEXTURE_2D,0,we,$e,Xe,1,H,ue,T.data)}L.clearUpdateRanges(),l.pixelStorei(e.UNPACK_ROW_LENGTH,j),l.pixelStorei(e.UNPACK_SKIP_PIXELS,oe),l.pixelStorei(e.UNPACK_SKIP_ROWS,Me)}}function Ne(L,T,H){let ue=e.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)ue=e.TEXTURE_2D_ARRAY;if(T.isData3DTexture)ue=e.TEXTURE_3D;let le=ae(L,T),ve=T.source;l.bindTexture(ue,L.__webglTexture,e.TEXTURE0+H);let Te=c.get(ve);if(ve.version!==Te.__version||le===!0){if(l.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Pe=ht.getPrimaries(ht.workingColorSpace),Ze=T.colorSpace===Wi?null:ht.getPrimaries(T.colorSpace),at=T.colorSpace===Wi||Pe===Ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;l.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),l.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),l.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}l.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=w(T.image,!1,h.maxTextureSize);oe=Fe(T,oe);let Me=u.convert(T.format,T.colorSpace),O=u.convert(T.type),re=D(T.internalFormat,Me,O,T.normalized,T.colorSpace,T.isVideoTexture);rt(ue,T);let te,_e=T.mipmaps,ye=T.isVideoTexture!==!0,we=Te.__version===void 0||le===!0,$e=ve.dataReady,Xe=I(T,oe);if(T.isDepthTexture){if(re=b(T.format===gi,T.type),we)if(ye)l.texStorage2D(e.TEXTURE_2D,1,re,oe.width,oe.height);else l.texImage2D(e.TEXTURE_2D,0,re,oe.width,oe.height,0,Me,O,null)}else if(T.isDataTexture)if(_e.length>0){if(ye&&we)l.texStorage2D(e.TEXTURE_2D,Xe,re,_e[0].width,_e[0].height);for(let Pe=0,Ze=_e.length;Pe<Ze;Pe++)if(te=_e[Pe],ye){if($e)l.texSubImage2D(e.TEXTURE_2D,Pe,0,0,te.width,te.height,Me,O,te.data)}else l.texImage2D(e.TEXTURE_2D,Pe,re,te.width,te.height,0,Me,O,te.data);T.generateMipmaps=!1}else if(ye){if(we)l.texStorage2D(e.TEXTURE_2D,Xe,re,oe.width,oe.height);if($e)pe(T,oe,Me,O)}else l.texImage2D(e.TEXTURE_2D,0,re,oe.width,oe.height,0,Me,O,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(ye&&we)l.texStorage3D(e.TEXTURE_2D_ARRAY,Xe,re,_e[0].width,_e[0].height,oe.depth);for(let Pe=0,Ze=_e.length;Pe<Ze;Pe++)if(te=_e[Pe],T.format!==Kn)if(Me!==null)if(ye){if($e)if(T.layerUpdates.size>0){let at=vc(te.width,te.height,T.format,T.type);for(let Le of T.layerUpdates){let St=te.data.subarray(Le*at/te.data.BYTES_PER_ELEMENT,(Le+1)*at/te.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Pe,0,0,Le,te.width,te.height,1,Me,St)}}else l.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Pe,0,0,0,te.width,te.height,oe.depth,Me,te.data)}else l.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Pe,re,te.width,te.height,oe.depth,0,te.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ye){if($e)l.texSubImage3D(e.TEXTURE_2D_ARRAY,Pe,0,0,0,te.width,te.height,oe.depth,Me,O,te.data)}else l.texImage3D(e.TEXTURE_2D_ARRAY,Pe,re,te.width,te.height,oe.depth,0,Me,O,te.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(ye&&we)l.texStorage2D(e.TEXTURE_2D,Xe,re,_e[0].width,_e[0].height);for(let Pe=0,Ze=_e.length;Pe<Ze;Pe++)if(te=_e[Pe],T.format!==Kn)if(Me!==null)if(ye){if($e)l.compressedTexSubImage2D(e.TEXTURE_2D,Pe,0,0,te.width,te.height,Me,te.data)}else l.compressedTexImage2D(e.TEXTURE_2D,Pe,re,te.width,te.height,0,te.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ye){if($e)l.texSubImage2D(e.TEXTURE_2D,Pe,0,0,te.width,te.height,Me,O,te.data)}else l.texImage2D(e.TEXTURE_2D,Pe,re,te.width,te.height,0,Me,O,te.data)}else if(T.isDataArrayTexture)if(ye){if(we)l.texStorage3D(e.TEXTURE_2D_ARRAY,Xe,re,oe.width,oe.height,oe.depth);if($e)if(T.layerUpdates.size>0){let Pe=vc(oe.width,oe.height,T.format,T.type);for(let Ze of T.layerUpdates){let at=oe.data.subarray(Ze*Pe/oe.data.BYTES_PER_ELEMENT,(Ze+1)*Pe/oe.data.BYTES_PER_ELEMENT);l.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ze,oe.width,oe.height,1,Me,O,at)}T.clearLayerUpdates()}else l.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,O,oe.data)}else l.texImage3D(e.TEXTURE_2D_ARRAY,0,re,oe.width,oe.height,oe.depth,0,Me,O,oe.data);else if(T.isData3DTexture)if(ye){if(we)l.texStorage3D(e.TEXTURE_3D,Xe,re,oe.width,oe.height,oe.depth);if($e)l.texSubImage3D(e.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,O,oe.data)}else l.texImage3D(e.TEXTURE_3D,0,re,oe.width,oe.height,oe.depth,0,Me,O,oe.data);else if(T.isFramebufferTexture){if(we)if(ye)l.texStorage2D(e.TEXTURE_2D,Xe,re,oe.width,oe.height);else{let Pe=oe.width,Ze=oe.height;for(let at=0;at<Xe;at++)l.texImage2D(e.TEXTURE_2D,at,re,Pe,Ze,0,Me,O,null),Pe>>=1,Ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let Pe=e.canvas;if(!Pe.hasAttribute("layoutsubtree"))Pe.setAttribute("layoutsubtree","true");if(oe.parentNode!==Pe){Pe.appendChild(oe),x.add(T),Pe.onpaint=(Ze)=>{let at=Ze.changedElements;for(let Le of x)if(at.includes(Le.image))Le.needsUpdate=!0},Pe.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,oe);else{let{RGBA:at,RGBA:Le,UNSIGNED_BYTE:St}=e;e.texElementImage2D(e.TEXTURE_2D,0,at,Le,St,oe)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ye&&we){let Pe=je(_e[0]);l.texStorage2D(e.TEXTURE_2D,Xe,re,Pe.width,Pe.height)}for(let Pe=0,Ze=_e.length;Pe<Ze;Pe++)if(te=_e[Pe],ye){if($e)l.texSubImage2D(e.TEXTURE_2D,Pe,0,0,Me,O,te)}else l.texImage2D(e.TEXTURE_2D,Pe,re,Me,O,te);T.generateMipmaps=!1}else if(ye){if(we){let Pe=je(oe);l.texStorage2D(e.TEXTURE_2D,Xe,re,Pe.width,Pe.height)}if($e)l.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,O,oe)}else l.texImage2D(e.TEXTURE_2D,0,re,Me,O,oe);if(C(T)&&T.mipmapsAutoUpdate===!0)R(ue);if(Te.__version=ve.version,T.onUpdate)T.onUpdate(T)}L.__version=T.version}function Re(L,T,H){if(T.image.length!==6)return;let ue=ae(L,T),le=T.source;l.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+H);let ve=c.get(le);if(le.version!==ve.__version||ue===!0){l.activeTexture(e.TEXTURE0+H);let Te=ht.getPrimaries(ht.workingColorSpace),j=T.colorSpace===Wi?null:ht.getPrimaries(T.colorSpace),oe=T.colorSpace===Wi||Te===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;l.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),l.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),l.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),l.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Me=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,re=[];for(let Le=0;Le<6;Le++){if(!Me&&!O)re[Le]=w(T.image[Le],!0,h.maxCubemapSize);else re[Le]=O?T.image[Le].image:T.image[Le];re[Le]=Fe(T,re[Le])}let te=re[0],_e=u.convert(T.format,T.colorSpace),ye=u.convert(T.type),we=D(T.internalFormat,_e,ye,T.normalized,T.colorSpace),$e=T.isVideoTexture!==!0,Xe=ve.__version===void 0||ue===!0,Pe=le.dataReady,Ze=I(T,te);rt(e.TEXTURE_CUBE_MAP,T);let at;if(T.isDepthTexture){if(we=b(T.format===gi,T.type),Xe)if($e)l.texStorage2D(e.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let Le=0;Le<6;Le++)l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,we,te.width,te.height,0,_e,ye,null)}else if(Me){if($e&&Xe)l.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,we,te.width,te.height);for(let Le=0;Le<6;Le++){at=re[Le].mipmaps;for(let St=0;St<at.length;St++){let zt=at[St];if(T.format!==Kn)if(_e!==null)if($e){if(Pe)l.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,0,0,zt.width,zt.height,_e,zt.data)}else l.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,we,zt.width,zt.height,0,zt.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if($e){if(Pe)l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,0,0,zt.width,zt.height,_e,ye,zt.data)}else l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,we,zt.width,zt.height,0,_e,ye,zt.data)}}}else{if(at=T.mipmaps,$e&&Xe){if(at.length>0)Ze++;let Le=je(re[0]);l.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,we,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(O){if($e){if(Pe)l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,re[Le].width,re[Le].height,_e,ye,re[Le].data)}else l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,we,re[Le].width,re[Le].height,0,_e,ye,re[Le].data);for(let St=0;St<at.length;St++){let zn=at[St].image[Le].image;if($e){if(Pe)l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,0,0,zn.width,zn.height,_e,ye,zn.data)}else l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,we,zn.width,zn.height,0,_e,ye,zn.data)}}else{if($e){if(Pe)l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,_e,ye,re[Le])}else l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,we,_e,ye,re[Le]);for(let St=0;St<at.length;St++){let zt=at[St];if($e){if(Pe)l.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,0,0,_e,ye,zt.image[Le])}else l.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,we,_e,ye,zt.image[Le])}}}if(C(T)&&T.mipmapsAutoUpdate===!0)R(e.TEXTURE_CUBE_MAP);if(ve.__version=le.version,T.onUpdate)T.onUpdate(T)}L.__version=T.version}function Ye(L,T,H,ue,le,ve){let Te=u.convert(H.format,H.colorSpace),j=u.convert(H.type),oe=D(H.internalFormat,Te,j,H.normalized,H.colorSpace),Me=c.get(T),O=c.get(H);if(O.__renderTarget=T,!Me.__hasExternalTextures){let re=Math.max(1,T.width>>ve),te=Math.max(1,T.height>>ve);if(le===e.TEXTURE_3D||le===e.TEXTURE_2D_ARRAY)l.texImage3D(le,ve,oe,re,te,T.depth,0,Te,j,null);else l.texImage2D(le,ve,oe,re,te,0,Te,j,null)}if(l.bindFramebuffer(e.FRAMEBUFFER,L),xe(T))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,le,O.__webglTexture,0,Z(T));else if(le===e.TEXTURE_2D||le>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ue,le,O.__webglTexture,ve);l.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(L,T,H){if(e.bindRenderbuffer(e.RENDERBUFFER,L),T.depthBuffer){let ue=T.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,ve=b(T.stencilBuffer,le),Te=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(xe(T))f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Z(T),ve,T.width,T.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,Z(T),ve,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,ve,T.width,T.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,L)}else{let ue=T.textures;for(let le=0;le<ue.length;le++){let ve=ue[le],Te=u.convert(ve.format,ve.colorSpace),j=u.convert(ve.type),oe=D(ve.internalFormat,Te,j,ve.normalized,ve.colorSpace);if(xe(T))f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Z(T),oe,T.width,T.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,Z(T),oe,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,oe,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(L,T,H){let ue=T.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(e.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=c.get(T.depthTexture);le.__renderTarget=T;let ve=ue?T.depthTexture.image[0]:T.depthTexture.image;if(!le.__webglTexture||ve.width!==T.width||ve.height!==T.height)ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0;if(ue)Ee(T.depthTexture,0);else Se(T.depthTexture,0);let Te=le.__webglTexture,j=Z(T),oe=ue?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,Me=T.depthTexture.format===gi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===Is)if(xe(T))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,oe,Te,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,Me,oe,Te,0);else if(T.depthTexture.format===gi)if(xe(T))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,oe,Te,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,Me,oe,Te,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(L){let T=c.get(L),H=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ue=L.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(ue){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=ue}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ue=0;ue<6;ue++)ot(T.__webglFramebuffer[ue],L,ue);else if(L.texture.mipmaps.length>0)ot(T.__webglFramebuffer[0],L,0);else ot(T.__webglFramebuffer,L,0);else if(H){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(l.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=e.createRenderbuffer(),Ve(T.__webglDepthbuffer[ue],L,!1);else{let le=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,ve),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,ve)}}else{if(L.texture.mipmaps.length>0)l.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]);else l.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Ve(T.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ve),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,ve)}}l.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(L,T,H){let ue=c.get(L);if(T!==void 0)Ye(ue.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)lt(L)}function k(L){let T=L.texture,H=c.get(L),ue=c.get(T);L.addEventListener("dispose",q),F(L);let le=L.textures,ve=L.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(!Te){if(ue.__webglTexture===void 0)ue.__webglTexture=e.createTexture();ue.__version=T.version,d.memory.textures++}if(ve){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let oe=0;oe<T.mipmaps.length;oe++)H.__webglFramebuffer[j][oe]=e.createFramebuffer()}else H.__webglFramebuffer[j]=e.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[j]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Te)for(let j=0,oe=le.length;j<oe;j++){let Me=c.get(le[j]);if(Me.__webglTexture===void 0)Me.__webglTexture=e.createTexture(),d.memory.textures++}if(L.samples>0&&xe(L)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],l.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<le.length;j++){let oe=le[j];H.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let Me=u.convert(oe.format,oe.colorSpace),O=u.convert(oe.type),re=D(oe.internalFormat,Me,O,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),te=Z(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,re,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,H.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(H.__webglDepthRenderbuffer,L,!0);l.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ve){l.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),rt(e.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Ye(H.__webglFramebuffer[j][oe],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe);else Ye(H.__webglFramebuffer[j],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(C(T))R(e.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);l.unbindTexture()}else if(Te){for(let j=0,oe=le.length;j<oe;j++){let Me=le[j],O=c.get(Me),re=e.TEXTURE_2D;if(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)re=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(l.bindTexture(re,O.__webglTexture),rt(re,Me),Ye(H.__webglFramebuffer,L,Me,e.COLOR_ATTACHMENT0+j,re,0),C(Me))R(re)}l.unbindTexture()}else{let j=e.TEXTURE_2D;if(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)j=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(l.bindTexture(j,ue.__webglTexture),rt(j,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Ye(H.__webglFramebuffer[oe],L,T,e.COLOR_ATTACHMENT0,j,oe);else Ye(H.__webglFramebuffer,L,T,e.COLOR_ATTACHMENT0,j,0);if(C(T))R(j);else if(T.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);l.unbindTexture()}if(L.depthBuffer)lt(L)}function It(L){let T=L.textures;for(let H=0,ue=T.length;H<ue;H++){let le=T[H];if(C(le)&&le.mipmapsAutoUpdate===!0){let ve=P(L),Te=c.get(le).__webglTexture;l.bindTexture(ve,Te),R(ve),l.unbindTexture()}}}let nt=[];function G(L){if(L.samples>0){if(xe(L)===!1){let{textures:T,width:H,height:ue}=L,le=e.COLOR_BUFFER_BIT,ve=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=c.get(L),j=T.length>1;if(j)for(let Me=0;Me<T.length;Me++)l.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),l.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);if(l.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0)l.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]);else l.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(L.resolveDepthBuffer){if(L.depthBuffer)le|=e.DEPTH_BUFFER_BIT;if(L.stencilBuffer&&L.resolveStencilBuffer)le|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let O=c.get(T[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O,0)}if(e.blitFramebuffer(0,0,H,ue,0,0,H,ue,le,e.NEAREST),p===!0){if(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1)nt.push(ve);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt)}}if(l.bindFramebuffer(e.READ_FRAMEBUFFER,null),l.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let Me=0;Me<T.length;Me++){l.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let O=c.get(T[Me]).__webglTexture;l.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,O,0)}l.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&p){let T=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function Z(L){return Math.min(h.maxSamples,L.samples)}function xe(L){let T=c.get(L);return L.samples>0&&r.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(L){let T=d.render.frame;if(g.get(L)!==T)g.set(L,T),L.update()}function Fe(L,T){let{colorSpace:H,format:ue,type:le}=L;if(L.isCompressedTexture===!0||L.isVideoTexture===!0)return T;if(H!==ln&&H!==Wi)if(ht.getTransfer(H)===Tt){if(ue!==Kn||le!==An)He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Je("WebGLTextures: Unsupported texture color space:",H);return T}function je(L){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement)m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height;else if(typeof VideoFrame<"u"&&L instanceof VideoFrame)m.width=L.displayWidth,m.height=L.displayHeight;else m.width=L.width,m.height=L.height;return m}this.allocateTextureUnit=ie,this.resetTextureUnits=ne,this.getTextureUnits=de,this.setTextureUnits=Ie,this.setTexture2D=Se,this.setTexture2DArray=Ue,this.setTexture3D=ke,this.setTextureCube=Ee,this.rebindTextures=gt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=xe,this.dispose=Q}function wy(e,r){function l(c,h=Wi){let u,d=ht.getTransfer(h);if(c===An)return e.UNSIGNED_BYTE;if(c===nl)return e.UNSIGNED_SHORT_4_4_4_4;if(c===il)return e.UNSIGNED_SHORT_5_5_5_1;if(c===Nu)return e.UNSIGNED_INT_5_9_9_9_REV;if(c===Fu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(c===Lu)return e.BYTE;if(c===Du)return e.SHORT;if(c===xr)return e.UNSIGNED_SHORT;if(c===tl)return e.INT;if(c===mi)return e.UNSIGNED_INT;if(c===Zn)return e.FLOAT;if(c===Dn)return e.HALF_FLOAT;if(c===Uu)return e.ALPHA;if(c===Ou)return e.RGB;if(c===Kn)return e.RGBA;if(c===Is)return e.DEPTH_COMPONENT;if(c===gi)return e.DEPTH_STENCIL;if(c===Bu)return e.RED;if(c===sl)return e.RED_INTEGER;if(c===Hi)return e.RG;if(c===rl)return e.RG_INTEGER;if(c===ol)return e.RGBA_INTEGER;if(c===Mo||c===bo||c===To||c===Ao)if(d===Tt)if(u=r.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(c===Mo)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===bo)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===To)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===Ao)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=r.get("WEBGL_compressed_texture_s3tc"),u!==null){if(c===Mo)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===bo)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===To)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===Ao)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===al||c===ll||c===cl||c===hl)if(u=r.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(c===al)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===ll)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===cl)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===hl)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===ul||c===dl||c===fl||c===pl||c===ml||c===wo||c===gl)if(u=r.get("WEBGL_compressed_texture_etc"),u!==null){if(c===ul||c===dl)return d===Tt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(c===fl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(c===pl)return u.COMPRESSED_R11_EAC;if(c===ml)return u.COMPRESSED_SIGNED_R11_EAC;if(c===wo)return u.COMPRESSED_RG11_EAC;if(c===gl)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(c===_l||c===xl||c===yl||c===vl||c===Sl||c===Ml||c===bl||c===Tl||c===Al||c===wl||c===El||c===Rl||c===Cl||c===Il)if(u=r.get("WEBGL_compressed_texture_astc"),u!==null){if(c===_l)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===xl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===yl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===vl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===Sl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===Ml)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===bl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===Tl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===Al)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===wl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===El)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===Rl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===Cl)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===Il)return d===Tt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===Pl||c===Ll||c===Dl)if(u=r.get("EXT_texture_compression_bptc"),u!==null){if(c===Pl)return d===Tt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===Ll)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===Dl)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===Nl||c===Fl||c===Eo||c===Ul)if(u=r.get("EXT_texture_compression_rgtc"),u!==null){if(c===Nl)return u.COMPRESSED_RED_RGTC1_EXT;if(c===Fl)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===Eo)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===Ul)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(c===Gi)return e.UNSIGNED_INT_24_8;return e[c]!==void 0?e[c]:null}return{convert:l}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,r){if(this.texture===null){let l=new ko(e.texture);if(e.depthNear!==r.depthNear||e.depthFar!==r.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=l}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let r=e.cameras[0].viewport,l=new Qn({vertexShader:Ey,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:r.z},depthHeight:{value:r.w}}});this.mesh=new dt(new jn(20,20),l)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $d extends Jn{constructor(e,r){super();let l=this,c=null,h=1,u=null,d="local-floor",f=1,p=null,m=null,g=null,x=null,_=null,y=null,S=typeof XRWebGLBinding<"u",A=new Yd,v={},M=r.getContextAttributes(),w=null,C=null,R=[],P=[],D=new me,b=null,I=null,F=new Ht;F.viewport=new Mt;let W=new Ht;W.viewport=new Mt;let B=[F,W],q=new _c,se=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=R[ie];if(ce===void 0)ce=new Mr,R[ie]=ce;return ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=R[ie];if(ce===void 0)ce=new Mr,R[ie]=ce;return ce.getGripSpace()},this.getHand=function(ie){let ce=R[ie];if(ce===void 0)ce=new Mr,R[ie]=ce;return ce.getHandSpace()};function Q(ie){let ce=P.indexOf(ie.inputSource);if(ce===-1)return;let Se=R[ce];if(Se!==void 0)Se.update(ie.inputSource,ie.frame,p||u),Se.dispatchEvent({type:ie.type,data:ie.inputSource})}function ee(){c.removeEventListener("select",Q),c.removeEventListener("selectstart",Q),c.removeEventListener("selectend",Q),c.removeEventListener("squeeze",Q),c.removeEventListener("squeezestart",Q),c.removeEventListener("squeezeend",Q),c.removeEventListener("end",ee),c.removeEventListener("inputsourceschange",V);for(let ie=0;ie<R.length;ie++){let ce=P[ie];if(ce===null)continue;P[ie]=null,R[ie].disconnect(ce)}se=null,N=null,A.reset();for(let ie in v)delete v[ie];if(e.setRenderTarget(w),_=null,x=null,g=null,c=null,C=null,Ie.stop(),l.isPresenting=!1,e.setPixelRatio(b),e.setSize(D.width,D.height,!1),I!==null){let ie=I.camera;ie.fov=I.fov,ie.zoom=I.zoom,ie.updateProjectionMatrix(),I=null}l.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){if(h=ie,l.isPresenting===!0)He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){if(d=ie,l.isPresenting===!0)He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){if(g===null&&S)g=new XRWebGLBinding(c,r);return g},this.getFrame=function(){return y},this.getSession=function(){return c},this.setSession=async function(ie){if(c=ie,c!==null){if(w=e.getRenderTarget(),c.addEventListener("select",Q),c.addEventListener("selectstart",Q),c.addEventListener("selectend",Q),c.addEventListener("squeeze",Q),c.addEventListener("squeezestart",Q),c.addEventListener("squeezeend",Q),c.addEventListener("end",ee),c.addEventListener("inputsourceschange",V),M.xrCompatible!==!0)await r.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(D),!(S&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:h};_=new XRWebGLLayer(c,r,Se),c.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new gn(_.framebufferWidth,_.framebufferHeight,{format:Kn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let Se=null,Ue=null,ke=null;if(M.depth)ke=M.stencil?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT24,Se=M.stencil?gi:Is,Ue=M.stencil?Gi:mi;let Ee={colorFormat:r.RGBA8,depthFormat:ke,scaleFactor:h};g=this.getBinding(),x=g.createProjectionLayer(Ee),c.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),C=new gn(x.textureWidth,x.textureHeight,{format:Kn,type:An,depthTexture:new _i(x.textureWidth,x.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await c.requestReferenceSpace(d),Ie.setContext(c),Ie.start(),l.isPresenting=!0,l.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function V(ie){for(let ce=0;ce<ie.removed.length;ce++){let Se=ie.removed[ce],Ue=P.indexOf(Se);if(Ue>=0)P[Ue]=null,R[Ue].disconnect(Se)}for(let ce=0;ce<ie.added.length;ce++){let Se=ie.added[ce],Ue=P.indexOf(Se);if(Ue===-1){for(let Ee=0;Ee<R.length;Ee++)if(Ee>=P.length){P.push(Se),Ue=Ee;break}else if(P[Ee]===null){P[Ee]=Se,Ue=Ee;break}if(Ue===-1)break}let ke=R[Ue];if(ke)ke.connect(Se)}}function fe(ie,ce){if(ce===null)ie.matrixWorld.copy(ie.matrix);else ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix);ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(c===null)return;let{near:ce,far:Se}=ie;if(A.texture!==null){if(A.depthNear>0)ce=A.depthNear;if(A.depthFar>0)Se=A.depthFar}if(q.near=W.near=F.near=ce,q.far=W.far=F.far=Se,se!==q.near||N!==q.far)c.updateRenderState({depthNear:q.near,depthFar:q.far}),se=q.near,N=q.far;q.layers.mask=ie.layers.mask|6,F.layers.mask=q.layers.mask&-5,W.layers.mask=q.layers.mask&-3;let Ue=ie.parent,ke=q.cameras;fe(q,Ue);for(let Ee=0;Ee<ke.length;Ee++)fe(ke[Ee],Ue);if(q.projectionMatrix.copy(F.projectionMatrix),q.projectionMatrixInverse.copy(F.projectionMatrixInverse),I===null&&ie.isPerspectiveCamera)I={camera:ie,fov:ie.fov,zoom:ie.zoom};J(ie,q,Ue)};function J(ie,ce,Se){if(Se===null)ie.matrix.copy(ce.matrixWorld);else ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld);if(ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera)ie.fov=Ni*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1}this.getCamera=function(){return q},this.getFoveation=function(){if(x===null&&_===null)return;return f},this.setFoveation=function(ie){if(f=ie,x!==null)x.fixedFoveation=ie;if(_!==null&&_.fixedFoveation!==void 0)_.fixedFoveation=ie},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(q)},this.getCameraTexture=function(ie){return v[ie]};let ne=null;function de(ie,ce){if(m=ce.getViewerPose(p||u),y=ce,m!==null){let Se=m.views;if(_!==null)e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C);let Ue=!1;if(Se.length!==q.cameras.length)q.cameras.length=0,Ue=!0;for(let Qe=0;Qe<Se.length;Qe++){let qe=Se[Qe],rt=null;if(_!==null)rt=_.getViewport(qe);else{let ge=g.getViewSubImage(x,qe);if(rt=ge.viewport,Qe===0)e.setRenderTargetTextures(C,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(C)}let ae=B[Qe];if(ae===void 0)ae=new Ht,ae.layers.enable(Qe),ae.viewport=new Mt,B[Qe]=ae;if(ae.matrix.fromArray(qe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(qe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(rt.x,rt.y,rt.width,rt.height),Qe===0)q.matrix.copy(ae.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale);if(Ue===!0)q.cameras.push(ae)}let ke=c.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&S){g=l.getBinding();let Qe=g.getDepthInformation(Se[0]);if(Qe&&Qe.isValid&&Qe.texture)A.init(Qe,c.renderState)}if(ke&&ke.includes("camera-access")&&S){e.state.unbindTexture(),g=l.getBinding();for(let Qe=0;Qe<Se.length;Qe++){let qe=Se[Qe].camera;if(qe){let rt=v[qe];if(!rt)rt=new ko,v[qe]=rt;let ae=g.getCameraImage(qe);rt.sourceTexture=ae}}}}for(let Se=0;Se<R.length;Se++){let Ue=P[Se],ke=R[Se];if(Ue!==null&&ke!==void 0)ke.update(Ue,ce,p||u)}if(ne)ne(ie,ce);if(ce.detectedPlanes)l.dispatchEvent({type:"planesdetected",data:ce});y=null}let Ie=new Ld;Ie.setAnimationLoop(de),this.setAnimationLoop=function(ie){ne=ie},this.dispose=function(){}}}var Cy=new et,Zd=new tt;Zd.set(-1,0,0,0,1,0,0,0,1);function Iy(e,r){function l(v,M){if(v.matrixAutoUpdate===!0)v.updateMatrix();M.value.copy(v.matrix)}function c(v,M){if(M.color.getRGB(v.fogColor.value,oc(e)),M.isFog)v.fogNear.value=M.near,v.fogFar.value=M.far;else if(M.isFogExp2)v.fogDensity.value=M.density}function h(v,M,w,C,R){if(M.isNodeMaterial)M.uniformsNeedUpdate=!1;else if(M.isMeshBasicMaterial)u(v,M);else if(M.isMeshLambertMaterial){if(u(v,M),M.envMap)v.envMapIntensity.value=M.envMapIntensity}else if(M.isMeshToonMaterial)u(v,M),x(v,M);else if(M.isMeshPhongMaterial){if(u(v,M),g(v,M),M.envMap)v.envMapIntensity.value=M.envMapIntensity}else if(M.isMeshStandardMaterial){if(u(v,M),_(v,M),M.isMeshPhysicalMaterial)y(v,M,R)}else if(M.isMeshMatcapMaterial)u(v,M),S(v,M);else if(M.isMeshDepthMaterial)u(v,M);else if(M.isMeshDistanceMaterial)u(v,M),A(v,M);else if(M.isMeshNormalMaterial)u(v,M);else if(M.isLineBasicMaterial){if(d(v,M),M.isLineDashedMaterial)f(v,M)}else if(M.isPointsMaterial)p(v,M,w,C);else if(M.isSpriteMaterial)m(v,M);else if(M.isShadowMaterial)v.color.value.copy(M.color),v.opacity.value=M.opacity;else if(M.isShaderMaterial)M.uniformsNeedUpdate=!1}function u(v,M){if(v.opacity.value=M.opacity,M.color)v.diffuse.value.copy(M.color);if(M.emissive)v.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity);if(M.map)v.map.value=M.map,l(M.map,v.mapTransform);if(M.alphaMap)v.alphaMap.value=M.alphaMap,l(M.alphaMap,v.alphaMapTransform);if(M.bumpMap){if(v.bumpMap.value=M.bumpMap,l(M.bumpMap,v.bumpMapTransform),v.bumpScale.value=M.bumpScale,M.side===$t)v.bumpScale.value*=-1}if(M.normalMap){if(v.normalMap.value=M.normalMap,l(M.normalMap,v.normalMapTransform),v.normalScale.value.copy(M.normalScale),M.side===$t)v.normalScale.value.negate()}if(M.displacementMap)v.displacementMap.value=M.displacementMap,l(M.displacementMap,v.displacementMapTransform),v.displacementScale.value=M.displacementScale,v.displacementBias.value=M.displacementBias;if(M.emissiveMap)v.emissiveMap.value=M.emissiveMap,l(M.emissiveMap,v.emissiveMapTransform);if(M.specularMap)v.specularMap.value=M.specularMap,l(M.specularMap,v.specularMapTransform);if(M.alphaTest>0)v.alphaTest.value=M.alphaTest;let w=r.get(M),{envMap:C,envMapRotation:R}=w;if(C){if(v.envMap.value=C,v.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)v.envMapRotation.value.premultiply(Zd);v.reflectivity.value=M.reflectivity,v.ior.value=M.ior,v.refractionRatio.value=M.refractionRatio}if(M.lightMap)v.lightMap.value=M.lightMap,v.lightMapIntensity.value=M.lightMapIntensity,l(M.lightMap,v.lightMapTransform);if(M.aoMap)v.aoMap.value=M.aoMap,v.aoMapIntensity.value=M.aoMapIntensity,l(M.aoMap,v.aoMapTransform)}function d(v,M){if(v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,M.map)v.map.value=M.map,l(M.map,v.mapTransform)}function f(v,M){v.dashSize.value=M.dashSize,v.totalSize.value=M.dashSize+M.gapSize,v.scale.value=M.scale}function p(v,M,w,C){if(v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.size.value=M.size*w,v.scale.value=C*0.5,M.map)v.map.value=M.map,l(M.map,v.uvTransform);if(M.alphaMap)v.alphaMap.value=M.alphaMap,l(M.alphaMap,v.alphaMapTransform);if(M.alphaTest>0)v.alphaTest.value=M.alphaTest}function m(v,M){if(v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.rotation.value=M.rotation,M.map)v.map.value=M.map,l(M.map,v.mapTransform);if(M.alphaMap)v.alphaMap.value=M.alphaMap,l(M.alphaMap,v.alphaMapTransform);if(M.alphaTest>0)v.alphaTest.value=M.alphaTest}function g(v,M){v.specular.value.copy(M.specular),v.shininess.value=Math.max(M.shininess,0.0001)}function x(v,M){if(M.gradientMap)v.gradientMap.value=M.gradientMap}function _(v,M){if(v.metalness.value=M.metalness,M.metalnessMap)v.metalnessMap.value=M.metalnessMap,l(M.metalnessMap,v.metalnessMapTransform);if(v.roughness.value=M.roughness,M.roughnessMap)v.roughnessMap.value=M.roughnessMap,l(M.roughnessMap,v.roughnessMapTransform);if(M.envMap)v.envMapIntensity.value=M.envMapIntensity}function y(v,M,w){if(v.ior.value=M.ior,M.diffuseRoughness>0){if(v.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap)v.diffuseRoughnessMap.value=M.diffuseRoughnessMap,l(M.diffuseRoughnessMap,v.diffuseRoughnessMapTransform)}if(M.sheen>0){if(v.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),v.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap)v.sheenColorMap.value=M.sheenColorMap,l(M.sheenColorMap,v.sheenColorMapTransform);if(M.sheenRoughnessMap)v.sheenRoughnessMap.value=M.sheenRoughnessMap,l(M.sheenRoughnessMap,v.sheenRoughnessMapTransform)}if(M.clearcoat>0){if(v.clearcoat.value=M.clearcoat,v.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap)v.clearcoatMap.value=M.clearcoatMap,l(M.clearcoatMap,v.clearcoatMapTransform);if(M.clearcoatRoughnessMap)v.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,l(M.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform);if(M.clearcoatNormalMap){if(v.clearcoatNormalMap.value=M.clearcoatNormalMap,l(M.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===$t)v.clearcoatNormalScale.value.negate()}}if(M.dispersion>0)v.dispersion.value=M.dispersion;if(M.retroreflectivity>0)v.retroreflectivity.value=M.retroreflectivity;if(M.iridescence>0){if(v.iridescence.value=M.iridescence,v.iridescenceIOR.value=M.iridescenceIOR,v.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap)v.iridescenceMap.value=M.iridescenceMap,l(M.iridescenceMap,v.iridescenceMapTransform);if(M.iridescenceThicknessMap)v.iridescenceThicknessMap.value=M.iridescenceThicknessMap,l(M.iridescenceThicknessMap,v.iridescenceThicknessMapTransform)}if(M.transmission>0){if(v.transmission.value=M.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap)v.transmissionMap.value=M.transmissionMap,l(M.transmissionMap,v.transmissionMapTransform);if(v.thickness.value=M.thickness,M.thicknessMap)v.thicknessMap.value=M.thicknessMap,l(M.thicknessMap,v.thicknessMapTransform);v.attenuationDistance.value=M.attenuationDistance,v.attenuationColor.value.copy(M.attenuationColor)}if(M.anisotropy>0){if(v.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap)v.anisotropyMap.value=M.anisotropyMap,l(M.anisotropyMap,v.anisotropyMapTransform)}if(v.specularIntensity.value=M.specularIntensity,v.specularColor.value.copy(M.specularColor),M.specularColorMap)v.specularColorMap.value=M.specularColorMap,l(M.specularColorMap,v.specularColorMapTransform);if(M.specularIntensityMap)v.specularIntensityMap.value=M.specularIntensityMap,l(M.specularIntensityMap,v.specularIntensityMapTransform)}function S(v,M){if(M.matcap)v.matcap.value=M.matcap}function A(v,M){let w=r.get(M).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:c,refreshMaterialUniforms:h}}function Py(e,r,l,c){let h={},u={};function d(w,C){let R=C.program;c.uniformBlockBinding(w,R,h[w.id])}function f(w,C){let R=h[w.id];if(R===void 0)S(w),R=p(w),h[w.id]=R,w.addEventListener("dispose",v);let P=C.program;c.updateUBOMapping(w,P);let D=r.render.frame;if(u[w.id]!==D)m(w),u[w.id]=D}function p(w){let C=e.createBuffer(),{__size:R,usage:P}=w;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,R,P),e.bindBuffer(e.UNIFORM_BUFFER,null),C}function m(w){let C=h[w.id],{uniforms:R,__cache:P}=w;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let D=0,b=R.length;D<b;D++){let I=R[D];if(Array.isArray(I))for(let F=0,W=I.length;F<W;F++)g(I[F],D,F,P);else g(I,D,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(w,C,R,P){if(_(w,C,R,P)===!0){let{__offset:D,value:b}=w;if(Array.isArray(b)){let I=0;for(let F=0;F<b.length;F++){let W=b[F],B=A(W,!0);x(W,w.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else x(b,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,D,w.__data)}}function x(w,C,R){if(typeof w==="number"||typeof w==="boolean")C[R]=w;else if(w.isMatrix3)C[R]=w.elements[0],C[R+1]=w.elements[1],C[R+2]=w.elements[2],C[R+3]=0,C[R+4]=w.elements[3],C[R+5]=w.elements[4],C[R+6]=w.elements[5],C[R+7]=0,C[R+8]=w.elements[6],C[R+9]=w.elements[7],C[R+10]=w.elements[8],C[R+11]=0;else if(ArrayBuffer.isView(w))C.set(w.subarray(0,C.length-R),R);else w.toArray(C,R)}function _(w,C,R,P){let D=w.value,b=C+"_"+R;if(Array.isArray(D)){if(P[b]===void 0)P[b]=[];let I=P[b],F=!1;for(let W=0;W<D.length;W++)if(y(D[W],I,W)===!0)F=!0;return F}return y(D,P,b)}function y(w,C,R){if(C[R]===void 0){if(typeof w==="number"||typeof w==="boolean")C[R]=w;else if(ArrayBuffer.isView(w))C[R]=w.slice();else C[R]=w.clone();return!0}else{let P=C[R];if(typeof w==="number"||typeof w==="boolean"){if(P!==w)return C[R]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function S(w){let C=w.uniforms,R=0,P=16;for(let b=0,I=C.length;b<I;b++){let F=Array.isArray(C[b])?C[b]:[C[b]];for(let W=0,B=F.length;W<B;W++){let q=F[W],se=Array.isArray(q.value)?q.value:[q.value],N=Array.isArray(C[b])||Array.isArray(q.value),Q=R;for(let V=0,fe=se.length;V<fe;V++){let J=se[V],ne=A(J,N),de=R%P,Ie=de%ne.boundary,ie=de+Ie;if(R+=Ie,ie!==0&&P-ie<ne.storage)R+=P-ie;if(V===0)Q=R;R+=ne.storage}let ee=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ee((R-Q)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Q}}let D=R%P;if(D>0)R+=P-D;return w.__size=R,w.__cache={},this}function A(w,C){let R={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")R.boundary=4,R.storage=4;else if(w.isVector2)R.boundary=8,R.storage=8;else if(w.isVector3||w.isColor)R.boundary=16,R.storage=12;else if(w.isVector4)R.boundary=16,R.storage=16;else if(w.isMatrix3)R.boundary=16,R.storage=48;else if(w.isMatrix4)R.boundary=16,R.storage=64;else if(w.isTexture)He("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))R.boundary=16,R.storage=w.byteLength;else He("WebGLRenderer: Unsupported uniform value type.",w);if(C===!0)R.boundary=16,R.storage=Math.ceil(R.storage/16)*16;return R}function v(w){let C=w.target;C.removeEventListener("dispose",v),e.deleteBuffer(h[C.id]),delete h[C.id],delete u[C.id]}function M(){for(let w in h)e.deleteBuffer(h[w]);h={},u={}}return{bind:d,update:f,dispose:M}}var Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Dy(){if(Nn===null)Nn=new Tr(Ly,16,16,Hi,Dn),Nn.name="DFG_LUT",Nn.minFilter=Zt,Nn.magFilter=Zt,Nn.wrapS=Rs,Nn.wrapT=Rs,Nn.generateMipmaps=!1,Nn.needsUpdate=!0;return Nn}class Tc{constructor(e={}){let{canvas:r=Xu(),context:l=null,depth:c=!0,stencil:h=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:_=An}=e;this.isWebGLRenderer=!0;let y;if(l!==null){if(typeof WebGLRenderingContext<"u"&&l instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=l.getContextAttributes().alpha}else y=u;let S=_,A=new Set([ol,rl,sl]),v=new Set([An,mi,xr,Gi,nl,il]),M=new Uint32Array(4),w=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},R=null,P=null,D=[],b=[],I=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,W=!1,B=null,q=null,se=null,N=null;this._outputColorSpace=wn;let Q=0,ee=0,V=null,fe=-1,J=null,ne=new Mt,de=new Mt,Ie=null,ie=new Ke(0),ce=0,{width:Se,height:Ue}=r,ke=1,Ee=null,st=null,Qe=new Mt(0,0,Se,Ue),qe=new Mt(0,0,Se,Ue),rt=!1,ae=new Fi,ge=new Fo,pe=!1,Ne=!1,Re=new et,Ye=new U,Ve=new Mt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function gt(){return V===null?ke:1}let k=l;function It(E,z){return r.getContext(E,z)}let nt,G,Z,xe,he,Fe,je,L,T,H,ue,le,ve,Te,j,oe,Me,O,re,te,_e,ye,we;try{let E={alpha:!0,depth:c,stencil:h,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in r)r.setAttribute("data-engine",`three.js r${jh}`);if(r.addEventListener("webglcontextlost",Pe,!1),r.addEventListener("webglcontextrestored",Ze,!1),r.addEventListener("webglcontextcreationerror",at,!1),k===null){if(k=It("webgl2",E),k===null)if(It("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw r.removeEventListener("webglcontextlost",Pe,!1),r.removeEventListener("webglcontextrestored",Ze,!1),r.removeEventListener("webglcontextcreationerror",at,!1),Je("WebGLRenderer: "+E.message),E}function $e(){if(nt=new V_(k),nt.init(),_e=new wy(k,nt),G=new D_(k,nt,e,_e),Z=new Ty(k,nt),G.reversedDepthBuffer&&x)Z.buffers.depth.setReversed(!0);q=k.createFramebuffer(),se=k.createFramebuffer(),N=k.createFramebuffer(),xe=new Y_(k),he=new hy,Fe=new Ay(k,nt,Z,he,G,_e,xe),je=new W_(F),L=new Zm(k),ye=new P_(k,L),T=new X_(k,L,xe,ye),H=new Z_(k,T,L,ye,xe),O=new $_(k,G,Fe),j=new N_(he),ue=new cy(F,je,nt,G,ye,j),le=new Iy(F,he),ve=new dy,Te=new xy(nt),Me=new I_(F,je,Z,H,y,f),oe=new by(F,H,G),we=new Py(k,xe,G,Z),re=new L_(k,nt,xe),te=new q_(k,nt,xe),xe.programs=ue.programs,F.capabilities=G,F.extensions=nt,F.properties=he,F.renderLists=ve,F.shadowMap=oe,F.state=Z,F.info=xe}if(S!==An)I=new J_(S,r.width,r.height,d,c,h);let Xe=new $d(F,k);this.xr=Xe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(E){if(E===void 0)return;ke=E,this.setSize(Se,Ue,!1)},this.getSize=function(E){return E.set(Se,Ue)},this.setSize=function(E,z,K=!0){if(Xe.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Se=E,Ue=z,r.width=Math.floor(E*ke),r.height=Math.floor(z*ke),K===!0)r.style.width=E+"px",r.style.height=z+"px";if(I!==null)I.setSize(r.width,r.height);this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Se*ke,Ue*ke).floor()},this.setDrawingBufferSize=function(E,z,K){Se=E,Ue=z,ke=K,r.width=Math.floor(E*K),r.height=Math.floor(z*K),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(S===An){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ne)},this.getViewport=function(E){return E.copy(Qe)},this.setViewport=function(E,z,K,X){if(E.isVector4)Qe.set(E.x,E.y,E.z,E.w);else Qe.set(E,z,K,X);Z.viewport(ne.copy(Qe).multiplyScalar(gt()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,z,K,X){if(E.isVector4)qe.set(E.x,E.y,E.z,E.w);else qe.set(E,z,K,X);Z.scissor(de.copy(qe).multiplyScalar(gt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){Z.setScissorTest(rt=E)},this.setOpaqueSort=function(E){Ee=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,K=!0){let X=0;if(E){let Y=!1;if(V!==null){let Ae=V.texture.format;Y=A.has(Ae)}if(Y){let Ae=V.texture.type,Oe=v.has(Ae),be=Me.getClearColor(),De=Me.getClearAlpha(),{r:Ge,g:it,b:pt}=be;if(Oe)M[0]=Ge,M[1]=it,M[2]=pt,M[3]=De,k.clearBufferuiv(k.COLOR,0,M);else w[0]=Ge,w[1]=it,w[2]=pt,w[3]=De,k.clearBufferiv(k.COLOR,0,w)}else X|=k.COLOR_BUFFER_BIT}if(z)X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){r.removeEventListener("webglcontextlost",Pe,!1),r.removeEventListener("webglcontextrestored",Ze,!1),r.removeEventListener("webglcontextcreationerror",at,!1),Me.dispose(),ve.dispose(),Te.dispose(),Fe.dispose(),he.dispose(),je.dispose(),H.dispose(),T.dispose(),ye.dispose(),we.dispose(),ue.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",qc),Xe.removeEventListener("sessionend",Yc),Ai.stop()};function Pe(E){E.preventDefault(),ur("WebGLRenderer: Context Lost."),W=!0}function Ze(){ur("WebGLRenderer: Context Restored."),W=!1;let E=xe.autoReset,z=oe.enabled,K=oe.autoUpdate,X=oe.needsUpdate,Y=oe.type;$e(),xe.autoReset=E,oe.enabled=z,oe.autoUpdate=K,oe.needsUpdate=X,oe.type=Y}function at(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Le(E){let z=E.target;z.removeEventListener("dispose",Le),St(z)}function St(E){zt(E),he.remove(E)}function zt(E){let z=he.get(E).programs;if(z!==void 0){if(z.forEach(function(K){ue.releaseProgram(K)}),E.isShaderMaterial)ue.releaseShaderCache(E)}}this.renderBufferDirect=function(E,z,K,X,Y,Ae){if(z===null)z=ot;let Oe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=xp(E,z,K,X,Y);Z.setMaterial(X,Oe);let De=K.index,Ge=1;if(X.wireframe===!0){if(De=T.getWireframeAttribute(K),De===void 0)return;Ge=2}let it=K.drawRange,pt=K.attributes.position,Be=it.start*Ge,mt=(it.start+it.count)*Ge;if(Ae!==null)Be=Math.max(Be,Ae.start*Ge),mt=Math.min(mt,(Ae.start+Ae.count)*Ge);if(De!==null)Be=Math.max(Be,0),mt=Math.min(mt,De.count);else if(pt!==void 0&&pt!==null)Be=Math.max(Be,0),mt=Math.min(mt,pt.count);let Lt=mt-Be;if(Lt<0||Lt===1/0)return;ye.setup(Y,X,be,K,De);let At,bt=re;if(De!==null)At=L.get(De),bt=te,bt.setIndex(At);if(Y.isMesh)if(X.wireframe===!0)Z.setLineWidth(X.wireframeLinewidth*gt()),bt.setMode(k.LINES);else bt.setMode(k.TRIANGLES);else if(Y.isLine){let Vt=X.linewidth;if(Vt===void 0)Vt=1;if(Z.setLineWidth(Vt*gt()),Y.isLineSegments)bt.setMode(k.LINES);else if(Y.isLineLoop)bt.setMode(k.LINE_LOOP);else bt.setMode(k.LINE_STRIP)}else if(Y.isPoints)bt.setMode(k.POINTS);else if(Y.isSprite)bt.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(!nt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Vt,_multiDrawCounts:ze,_multiDrawCount:Jt}=Y,xt=De?L.get(De).bytesPerElement:1,wi=he.get(X).currentProgram.getUniforms();for(let Xt=0;Xt<Jt;Xt++)wi.setValue(k,"_gl_DrawID",Xt),bt.render(Vt[Xt]/xt,ze[Xt])}else bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)bt.renderInstances(Be,Lt,Y.count);else if(K.isInstancedBufferGeometry){let Vt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,Vt);bt.renderInstances(Be,Lt,ze)}else bt.render(Be,Lt)};function zn(E,z,K,X){if(B!==null&&E.isNodeMaterial)B.setObject(X,E);if(pe===!0)j.setState(E,K,!1);if(E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1)E.side=$t,E.needsUpdate=!0,Ys(E,z,X),E.side=pi,E.needsUpdate=!0,Ys(E,z,X),E.side=pn;else Ys(E,z,X)}this.compile=function(E,z,K=null){if(K===null)K=E;if(B!==null)B.renderStart(E,z,K);if(P=Te.get(K),P.init(z),b.push(P),K.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(z.layers)){if(P.pushLight(Y),Y.castShadow)P.pushShadow(Y)}}),E!==K)E.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(z.layers)){if(P.pushLight(Y),Y.castShadow)P.pushShadow(Y)}});if(P.setupLights(),B!==null)B.updateLights(P.state.lightsArray);if(Ne=this.localClippingEnabled,pe=j.init(this.clippingPlanes,Ne),pe===!0)j.setGlobalState(this.clippingPlanes,z);if(B!==null)oe.render(P.state.shadowsArray,K,z);let X=new Set;if(E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let be=Ae[Oe];zn(be,K,z,Y),X.add(be)}else zn(Ae,K,z,Y),X.add(Ae)}),P=b.pop(),B!==null)B.renderEnd();return X},this.compileAsync=function(E,z,K=null){let X=this.compile(E,z,K);return new Promise((Y)=>{function Ae(){if(X.forEach(function(Oe){let De=he.get(Oe).currentProgram;if(De===void 0||De.isReady())X.delete(Oe)}),X.size===0){Y(E);return}setTimeout(Ae,10)}if(nt.get("KHR_parallel_shader_compile")!==null)Ae();else setTimeout(Ae,10)})};let ha=null;function gp(E){if(ha)ha(E)}function qc(){Ai.stop()}function Yc(){Ai.start()}let Ai=new Ld;if(Ai.setAnimationLoop(gp),typeof self<"u")Ai.setContext(self);this.setAnimationLoop=function(E){ha=E,Xe.setAnimationLoop(E),E===null?Ai.stop():Ai.start()},Xe.addEventListener("sessionstart",qc),Xe.addEventListener("sessionend",Yc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(B!==null)B.renderStart(E,z);let K=Xe.enabled===!0&&Xe.isPresenting===!0,X=I!==null&&(V===null||K)&&I.begin(F,V);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(z.parent===null&&z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(Xe.enabled===!0&&Xe.isPresenting===!0&&(I===null||I.isCompositing()===!1)){if(Xe.cameraAutoUpdate===!0)Xe.updateCamera(z);z=Xe.getCamera()}if(E.isScene===!0)E.onBeforeRender(F,E,z,V);if(P=Te.get(E,b.length),P.init(z),P.state.textureUnits=Fe.getTextureUnits(),b.push(P),Re.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera)ge.setFromArrayCamera(z);else ae.setFromProjectionMatrix(Re,Xl,z.reversedDepth);if(Ne=this.localClippingEnabled,pe=j.init(this.clippingPlanes,Ne),R=ve.get(E,D.length),R.init(),D.push(R),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let Oe=F.xr.getDepthSensingMesh();if(Oe!==null)ua(Oe,z,-1/0,F.sortObjects)}if(ua(E,z,0,F.sortObjects),R.finish(),B!==null)B.updateLights(P.state.lightsArray);if(F.sortObjects===!0)R.sort(Ee,st);if(lt=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,lt)Me.addToRenderList(R,E);if(this.info.autoReset===!0)this.info.reset();if(pe===!0)j.beginShadows();let Y=P.state.shadowsArray;if(oe.render(Y,E,z),pe===!0)j.endShadows();if((X&&I.hasRenderPass())===!1){let Oe=R.opaque,be=R.transmissive;if(P.setupLights(),z.isArrayCamera){let De=z.cameras;if(be.length>0)for(let Ge=0,it=De.length;Ge<it;Ge++){let pt=De[Ge];Zc(Oe,be,E,pt)}if(lt)Me.render(E);for(let Ge=0,it=De.length;Ge<it;Ge++){let pt=De[Ge];$c(R,E,pt,pt.viewport)}}else{if(be.length>0)Zc(Oe,be,E,z);if(lt)Me.render(E);$c(R,E,z)}}if(V!==null&&ee===0)Fe.updateMultisampleRenderTarget(V),Fe.updateRenderTargetMipmap(V);if(X)I.end(F);if(E.isScene===!0)E.onAfterRender(F,E,z);if(ye.resetDefaultState(),fe=-1,J=null,b.pop(),b.length>0){if(P=b[b.length-1],Fe.setTextureUnits(P.state.textureUnits),pe===!0)j.setGlobalState(F.clippingPlanes,P.state.camera)}else P=null;if(D.pop(),D.length>0)R=D[D.length-1];else R=null;if(B!==null)B.renderEnd()};function ua(E,z,K,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(z)}else if(E.isLight){if(P.pushLight(E),E.castShadow)P.pushShadow(E)}else if(E.isSprite){let Oe=z.isArrayCamera?ge:ae;if(!E.frustumCulled||E.intersectsFrustum(Oe)){if(X)Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);let be=H.update(E),De=E.material;if(De.visible)R.push(E,be,De,K,Ve.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Oe=z.isArrayCamera?ge:ae;if(!E.frustumCulled||E.intersectsFrustum(Oe)){let be=H.update(E),De=E.material;if(X){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Ve.copy(E.boundingSphere.center)}else{if(be.boundingSphere===null)be.computeBoundingSphere();Ve.copy(be.boundingSphere.center)}Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Re)}if(Array.isArray(De)){let Ge=be.groups;for(let it=0,pt=Ge.length;it<pt;it++){let Be=Ge[it],mt=De[Be.materialIndex];if(mt&&mt.visible)R.push(E,be,mt,K,Ve.z,Be,z)}}else if(De.visible)R.push(E,be,De,K,Ve.z,null,z)}}}let Ae=E.children;for(let Oe=0,be=Ae.length;Oe<be;Oe++)ua(Ae[Oe],z,K,X)}function $c(E,z,K,X){let{opaque:Y,transmissive:Ae,transparent:Oe}=E;if(P.setupLightsView(K),pe===!0)j.setGlobalState(F.clippingPlanes,K);if(X)Z.viewport(ne.copy(X));if(Y.length>0)Or(Y,z,K);if(Ae.length>0)Or(Ae,z,K);if(Oe.length>0)Or(Oe,z,K);Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Zc(E,z,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[X.id]===void 0){let Be=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[X.id]=new gn(1,1,{generateMipmaps:!0,type:Be?Dn:An,minFilter:Tn,samples:Math.max(4,G.samples),stencilBuffer:h,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ae=P.state.transmissionRenderTarget[X.id],Oe=X.viewport||ne;Ae.setSize(Oe.z*F.transmissionResolutionScale,Oe.w*F.transmissionResolutionScale);let be=F.getRenderTarget(),De=F.getActiveCubeFace(),Ge=F.getActiveMipmapLevel();if(F.setRenderTarget(Ae),F.getClearColor(ie),ce=F.getClearAlpha(),ce<1)F.setClearColor(16777215,0.5);if(F.clear(),lt)Me.render(K);let it=F.toneMapping;F.toneMapping=Ln;let pt=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(P.setupLightsView(X),pe===!0)j.setGlobalState(F.clippingPlanes,X);if(Or(E,K,X),Fe.updateMultisampleRenderTarget(Ae),Fe.updateRenderTargetMipmap(Ae),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let mt=0,Lt=z.length;mt<Lt;mt++){let At=z[mt],{object:bt,geometry:Vt,material:ze,group:Jt}=At;if(ze.side===pn&&bt.layers.test(X.layers)){let xt=ze.side;ze.side=$t,ze.needsUpdate=!0,Kc(bt,K,X,Vt,ze,Jt),ze.side=xt,ze.needsUpdate=!0,Be=!0}}if(Be===!0)Fe.updateMultisampleRenderTarget(Ae),Fe.updateRenderTargetMipmap(Ae)}if(F.setRenderTarget(be,De,Ge),F.setClearColor(ie,ce),pt!==void 0)X.viewport=pt;F.toneMapping=it}function Or(E,z,K){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Ae=E.length;Y<Ae;Y++){let Oe=E[Y],{object:be,geometry:De,group:Ge}=Oe,it=Oe.material;if(it.allowOverride===!0&&X!==null)it=X;if(be.layers.test(K.layers))Kc(be,z,K,De,it,Ge)}}function Kc(E,z,K,X,Y,Ae){if(B!==null&&Y.isNodeMaterial)B.setObject(E,Y);if(E.onBeforeRender(F,z,K,X,Y,Ae),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(F,z,K,X,E,Ae),Y.transparent===!0&&Y.side===pn&&Y.forceSinglePass===!1)Y.side=$t,Y.needsUpdate=!0,F.renderBufferDirect(K,z,X,Y,E,Ae),Y.side=pi,Y.needsUpdate=!0,F.renderBufferDirect(K,z,X,Y,E,Ae),Y.side=pn;else F.renderBufferDirect(K,z,X,Y,E,Ae);E.onAfterRender(F,z,K,X,Y,Ae)}function Jc(E){let z=0;for(let K of E)if(K.texture!==null)z++;return z}function Ys(E,z,K){if(z.isScene!==!0)z=ot;let X=he.get(E),Y=P.state.lights,Ae=P.state.shadowsArray,Oe=Y.state.version,be=ue.getParameters(E,Y.state,Ae,z,K,P.state.lightProbeGridArray),De=ue.getProgramCacheKey(be),Ge=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(X.envMap=je.get(E.envMap||X.environment,it),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ge===void 0)E.addEventListener("dispose",Le),Ge=new Map,X.programs=Ge,X.programVariants=new Map;let pt=Ge.get(De);if(pt!==void 0){if(X.currentProgram===pt&&X.lightsStateVersion===Oe)return Qc(E,be),pt}else{if(be.uniforms=ue.getUniforms(E),B!==null&&E.isNodeMaterial)B.build(E,K,be);E.onBeforeCompile(be,F),pt=ue.acquireProgram(be,De),Ge.set(De,pt),X.uniforms=be.uniforms}let Be=X.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Be.clippingPlanes=j.uniform;if(Qc(E,be),X.needsLights=vp(E),X.lightsStateVersion=Oe,X.needsLights)Be.ambientLightColor.value=Y.state.ambient,Be.lightProbe.value=Y.state.probe,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix;return X.numLightProbeGrids=Jc(P.state.lightProbeGridArray),X.currentProgram=pt,X.uniformsList=null,pt}function _p(E,z,K,X,Y){let Ae=he.get(E),Oe=Ae.currentProgram.id+","+X+","+Y,be=Ae.programVariants.get(Oe);if(be===void 0)be=Ys(E,z,K),Ae.programVariants.set(Oe,be);else Ae.currentProgram=be,Ae.uniformsList=null,Ae.outputColorSpace=X,Ae.toneMapping=Y;return be}function jc(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Nr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Qc(E,z){let K=he.get(E);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function xp(E,z,K,X,Y){if(z.isScene!==!0)z=ot;Fe.resetTextureUnits();let Ae=z.fog,Oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,be=V===null?F.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ht.workingColorSpace,De=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=je.get(X.envMap||Oe,De),it=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,Lt=!!K.morphAttributes.color,At=Ln;if(X.toneMapped){if(V===null||V.isXRRenderTarget===!0)At=F.toneMapping}let bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Vt=bt!==void 0?bt.length:0,ze=he.get(X),Jt=P.state.lights;if(pe===!0){if(Ne===!0||E!==J){let wt=E===J&&X.id===fe;j.setState(X,E,wt)}}let xt=!1,wi=!1;if(X.version===ze.__version){if(ze.needsLights&&ze.lightsStateVersion!==Jt.state.version)xt=!0;else if(Y.isBatchedMesh&&ze.batching===!1)xt=!0;else if(!Y.isBatchedMesh&&ze.batching===!0)xt=!0;else if(Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null)xt=!0;else if(Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null)xt=!0;else if(Y.isInstancedMesh&&ze.instancing===!1)xt=!0;else if(!Y.isInstancedMesh&&ze.instancing===!0)xt=!0;else if(Y.isSkinnedMesh&&ze.skinning===!1)xt=!0;else if(!Y.isSkinnedMesh&&ze.skinning===!0)xt=!0;else if(Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null)xt=!0;else if(Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null)xt=!0;else if(Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null)xt=!0;else if(Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null)xt=!0;else if(ze.envMap!==Ge)xt=!0;else if(X.fog===!0&&ze.fog!==Ae)xt=!0;else if(ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==j.numPlanes||ze.numIntersection!==j.numIntersection))xt=!0;else if(ze.vertexAlphas!==it)xt=!0;else if(ze.vertexTangents!==pt)xt=!0;else if(ze.morphTargets!==Be)xt=!0;else if(ze.morphNormals!==mt)xt=!0;else if(ze.morphColors!==Lt)xt=!0;else if(ze.morphTargetsCount!==Vt)xt=!0;else if(ze.numLightProbeGrids!==Jc(P.state.lightProbeGridArray))xt=!0;else if(ze.outputColorSpace!==be||ze.toneMapping!==At)wi=!0}else xt=!0,ze.__version=X.version;let Xt=ze.currentProgram;if(xt===!0||wi===!0){if(Xt=wi===!0?_p(X,z,Y,be,At):Ys(X,z,Y),B&&X.isNodeMaterial)B.onUpdateProgram(X,Xt,ze)}let Br=!1,ri=!1,Ei=!1,_t=Xt.getUniforms(),Wt=ze.uniforms;if(Z.useProgram(Xt.program))Br=!0,ri=!0,Ei=!0;if(X.id!==fe)fe=X.id,ri=!0;if(Br||J!==E){if(Z.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();_t.setValue(k,"projectionMatrix",E.projectionMatrix),_t.setValue(k,"viewMatrix",E.matrixWorldInverse);let kt=_t.map.cameraPosition;if(kt!==void 0)kt.setValue(k,Ye.setFromMatrixPosition(E.matrixWorld));if(G.logarithmicDepthBuffer)_t.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)_t.setValue(k,"isOrthographic",E.isOrthographicCamera===!0);if(J!==E)J=E,ri=!0,Ei=!0}if(ze.needsLights){if(Jt.state.sunShadowMap.length>0)_t.setValue(k,"sunShadowMap",Jt.state.sunShadowMap,Fe);if(Jt.state.directionalShadowMap.length>0)_t.setValue(k,"directionalShadowMap",Jt.state.directionalShadowMap,Fe);if(Jt.state.spotShadowMap.length>0)_t.setValue(k,"spotShadowMap",Jt.state.spotShadowMap,Fe);if(Jt.state.pointShadowMap.length>0)_t.setValue(k,"pointShadowMap",Jt.state.pointShadowMap,Fe)}if(Y.isSkinnedMesh){_t.setOptional(k,Y,"bindMatrix"),_t.setOptional(k,Y,"bindMatrixInverse");let wt=Y.skeleton;if(wt){if(wt.boneTexture===null)wt.computeBoneTexture();_t.setValue(k,"boneTexture",wt.boneTexture,Fe)}}if(Y.isBatchedMesh){if(_t.setOptional(k,Y,"batchingTexture"),_t.setValue(k,"batchingTexture",Y._matricesTexture,Fe),_t.setOptional(k,Y,"batchingIdTexture"),_t.setValue(k,"batchingIdTexture",Y._indirectTexture,Fe),_t.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null)_t.setValue(k,"batchingColorTexture",Y._colorsTexture,Fe)}let yn=K.morphAttributes;if(yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)O.update(Y,K,Xt);if(ri||ze.receiveShadow!==Y.receiveShadow)ze.receiveShadow=Y.receiveShadow,_t.setValue(k,"receiveShadow",Y.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null)Wt.envMapIntensity.value=z.environmentIntensity;if(Wt.dfgLUT!==void 0)Wt.dfgLUT.value=Dy();if(ri){if(_t.setValue(k,"toneMappingExposure",F.toneMappingExposure),ze.needsLights)yp(Wt,Ei);if(Ae&&X.fog===!0)le.refreshFogUniforms(Wt,Ae);if(le.refreshMaterialUniforms(Wt,X,ke,Ue,P.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){let wt=C,kt=0;for(let kn of P.state.lightProbeGridArray){if(kn.texture===null)continue;wt.textures[kt]=kn.texture,wt.min[kt]=kn.boundingBox.min,wt.max[kt]=kn.boundingBox.max,wt.resolution[kt]=kn.resolution,kt++}for(let kn in wt)wt[kn].length=kt;Wt.probesSH.value=wt.textures,Wt.probesMin.value=wt.min,Wt.probesMax.value=wt.max,Wt.probesResolution.value=wt.resolution}Nr.upload(k,jc(ze),Wt,Fe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)Nr.upload(k,jc(ze),Wt,Fe),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)_t.setValue(k,"center",Y.center);if(_t.setValue(k,"modelViewMatrix",Y.modelViewMatrix),_t.setValue(k,"normalMatrix",Y.normalMatrix),_t.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let wt=X.uniformsGroups;for(let kt=0,kn=wt.length;kt<kn;kt++){let th=wt[kt];we.update(th,Xt),we.bind(th,Xt)}}return Xt}function yp(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function vp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,z,K){let X=he.get(E);if(X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;he.get(E.texture).__webglTexture=z,he.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let K=he.get(E);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,K=0){V=E,Q=z,ee=K;let X=null,Y=!1,Ae=!1;if(E){let be=he.get(E);if(be.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),ne.copy(E.viewport),de.copy(E.scissor),Ie=E.scissorTest,Z.viewport(ne),Z.scissor(de),Z.setScissorTest(Ie),fe=-1;return}else if(be.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(be.__hasExternalTextures)Fe.rebindTextures(E,he.get(E.texture).__webglTexture,he.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(be.__boundDepthTexture!==it){if(it!==null&&he.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}let De=E.texture;if(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)Ae=!0;let Ge=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Ge[z]))X=Ge[z][K];else X=Ge[z];Y=!0}else if(E.samples>0&&Fe.useMultisampledRTT(E)===!1)X=he.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))X=Ge[K];else X=Ge;ne.copy(E.viewport),de.copy(E.scissor),Ie=E.scissorTest}else ne.copy(Qe).multiplyScalar(ke).floor(),de.copy(qe).multiplyScalar(ke).floor(),Ie=rt;if(K!==0)X=q;if(Z.bindFramebuffer(k.FRAMEBUFFER,X))Z.drawBuffers(E,X);if(Z.viewport(ne),Z.scissor(de),Z.setScissorTest(Ie),Y){let be=he.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,K)}else if(Ae){let be=z;for(let De=0;De<E.textures.length;De++){let Ge=he.get(E.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,Ge.__webglTexture,K,be)}}else if(E!==null&&K!==0){let be=he.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,K)}fe=-1};function eh(E){let z=he.get(E);if(z.__readFormat!==E.format||z.__readType!==E.type)z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=G.textureFormatReadable(E.format),z.__typeReadable=G.textureTypeReadable(E.type);return z}if(this.readRenderTargetPixels=function(E,z,K,X,Y,Ae,Oe,be=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0){if(De=De[Oe],Array.isArray(De))De=De[0]}if(De){Z.bindFramebuffer(k.FRAMEBUFFER,De);try{let Ge=E.textures[be],{format:it,type:pt}=Ge;if(E.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+be);let Be=eh(Ge);if(Be.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(z>=0&&z<=E.width-X&&(K>=0&&K<=E.height-Y))k.readPixels(z,K,X,Y,_e.convert(it),_e.convert(pt),Ae)}finally{let Ge=V!==null?he.get(V).__webglFramebuffer:null;Z.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,z,K,X,Y,Ae,Oe,be=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0){if(De=De[Oe],Array.isArray(De))De=De[0]}if(De)if(z>=0&&z<=E.width-X&&(K>=0&&K<=E.height-Y)){Z.bindFramebuffer(k.FRAMEBUFFER,De);let Ge=E.textures[be],{format:it,type:pt}=Ge;if(E.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+be);let Be=eh(Ge);if(Be.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),k.readPixels(z,K,X,Y,_e.convert(it),_e.convert(pt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Lt=V!==null?he.get(V).__webglFramebuffer:null;Z.bindFramebuffer(k.FRAMEBUFFER,Lt);let At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Yu(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(mt),k.deleteSync(At),Ae}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(E.image.width*X),Ae=Math.floor(E.image.height*X),Oe=z!==null?z.x:0,be=z!==null?z.y:0;Fe.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Oe,be,Y,Ae),Z.unbindTexture()},this.copyTextureToTexture=function(E,z,K=null,X=null,Y=0,Ae=0){let Oe,be,De,Ge,it,pt,Be,mt,Lt,At=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(K!==null)Oe=K.max.x-K.min.x,be=K.max.y-K.min.y,De=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,it=K.min.y,pt=K.isBox3?K.min.z:0;else{let _t=Math.pow(2,-Y);if(Oe=Math.floor(At.width*_t),be=Math.floor(At.height*_t),E.isDataArrayTexture)De=At.depth;else if(E.isData3DTexture)De=Math.floor(At.depth*_t);else De=1;Ge=0,it=0,pt=0}if(X!==null)Be=X.x,mt=X.y,Lt=X.z;else Be=0,mt=0,Lt=0;let bt=_e.convert(z.format),Vt=_e.convert(z.type),ze;if(z.isData3DTexture)Fe.setTexture3D(z,0),ze=k.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)Fe.setTexture2DArray(z,0),ze=k.TEXTURE_2D_ARRAY;else Fe.setTexture2D(z,0),ze=k.TEXTURE_2D;Z.activeTexture(k.TEXTURE0),Z.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),Z.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Z.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Jt=Z.getParameter(k.UNPACK_ROW_LENGTH),xt=Z.getParameter(k.UNPACK_IMAGE_HEIGHT),wi=Z.getParameter(k.UNPACK_SKIP_PIXELS),Xt=Z.getParameter(k.UNPACK_SKIP_ROWS),Br=Z.getParameter(k.UNPACK_SKIP_IMAGES);Z.pixelStorei(k.UNPACK_ROW_LENGTH,At.width),Z.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At.height),Z.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),Z.pixelStorei(k.UNPACK_SKIP_ROWS,it),Z.pixelStorei(k.UNPACK_SKIP_IMAGES,pt);let ri=E.isDataArrayTexture||E.isData3DTexture,Ei=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let _t=he.get(E),Wt=he.get(z),yn=he.get(_t.__renderTarget),wt=he.get(Wt.__renderTarget);Z.bindFramebuffer(k.READ_FRAMEBUFFER,yn.__webglFramebuffer),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let kt=0;kt<De;kt++){if(ri)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.get(E).__webglTexture,Y,pt+kt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.get(z).__webglTexture,Ae,Lt+kt);k.blitFramebuffer(Ge,it,Ge+Oe,it+be,Be,mt,Be+Oe,mt+be,k.DEPTH_BUFFER_BIT,k.NEAREST)}Z.bindFramebuffer(k.READ_FRAMEBUFFER,null),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||he.has(E)){let _t=he.get(E),Wt=he.get(z);Z.bindFramebuffer(k.READ_FRAMEBUFFER,se),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let yn=0;yn<De;yn++){if(ri)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_t.__webglTexture,Y,pt+yn);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,Y);if(Ei)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.__webglTexture,Ae,Lt+yn);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Wt.__webglTexture,Ae);if(Y!==0)k.blitFramebuffer(Ge,it,Ge+Oe,it+be,Be,mt,Be+Oe,mt+be,k.COLOR_BUFFER_BIT,k.NEAREST);else if(Ei)k.copyTexSubImage3D(ze,Ae,Be,mt,Lt+yn,Ge,it,Oe,be);else k.copyTexSubImage2D(ze,Ae,Be,mt,Ge,it,Oe,be)}Z.bindFramebuffer(k.READ_FRAMEBUFFER,null),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Ei)if(E.isDataTexture||E.isData3DTexture)k.texSubImage3D(ze,Ae,Be,mt,Lt,Oe,be,De,bt,Vt,At.data);else if(z.isCompressedArrayTexture)k.compressedTexSubImage3D(ze,Ae,Be,mt,Lt,Oe,be,De,bt,At.data);else k.texSubImage3D(ze,Ae,Be,mt,Lt,Oe,be,De,bt,Vt,At);else if(E.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,Ae,Be,mt,Oe,be,bt,Vt,At.data);else if(E.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,Ae,Be,mt,At.width,At.height,bt,At.data);else k.texSubImage2D(k.TEXTURE_2D,Ae,Be,mt,Oe,be,bt,Vt,At);if(Z.pixelStorei(k.UNPACK_ROW_LENGTH,Jt),Z.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt),Z.pixelStorei(k.UNPACK_SKIP_PIXELS,wi),Z.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),Z.pixelStorei(k.UNPACK_SKIP_IMAGES,Br),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0)k.generateMipmap(ze);Z.unbindTexture()},this.initRenderTarget=function(E){if(he.get(E).__webglFramebuffer===void 0)Fe.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Fe.setTextureCube(E,0);else if(E.isData3DTexture)Fe.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Fe.setTexture2DArray(E,0);else Fe.setTexture2D(E,0);Z.unbindTexture()},this.resetState=function(){Q=0,ee=0,V=null,Z.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let r=this.getContext();r.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),r.unpackColorSpace=ht._getUnpackColorSpace()}}class Ac extends Ls{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new nn;e.deleteAttribute("uv");let r=new en({side:$t}),l=new en,c=new ni(16777215,900,28,2);c.position.set(0.418,16.199,0.3),this.add(c);let h=new dt(e,r);h.position.set(-0.757,13.219,0.717),h.scale.set(31.713,28.305,28.591),this.add(h);let u=new Fs(e,l,6),d=new vt;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-0.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),u.setMatrixAt(0,d.matrix),d.position.set(-5.607,-0.754,-0.758),d.rotation.set(0,0.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),u.setMatrixAt(1,d.matrix),d.position.set(6.167,0.857,7.803),d.rotation.set(0,0.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),u.setMatrixAt(2,d.matrix),d.position.set(-2.017,0.018,6.124),d.rotation.set(0,0.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),u.setMatrixAt(3,d.matrix),d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),u.setMatrixAt(4,d.matrix),d.position.set(-2.193,-0.369,-5.547),d.rotation.set(0,0.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),u.setMatrixAt(5,d.matrix),this.add(u);let f=new dt(e,Vs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(0.1,2.428,2.739),this.add(f);let p=new dt(e,Vs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(0.1,2.425,2.751),this.add(p);let m=new dt(e,Vs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(0.15,4.265,6.331),this.add(m);let g=new dt(e,Vs(43));g.position.set(-0.462,8.89,14.52),g.scale.set(4.38,5.441,0.088),this.add(g);let x=new dt(e,Vs(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,0.1),this.add(x);let _=new dt(e,Vs(100));_.position.set(0,20,0),_.scale.set(1,0.1,1),this.add(_)}dispose(){let e=new Set;this.traverse((r)=>{if(r.isMesh)e.add(r.geometry),e.add(r.material)});for(let r of e)r.dispose()}}function Vs(e){return new Xo({color:0,emissive:16777215,emissiveIntensity:e})}function wc(e,r=!1){let l=e[0].index!==null,c=new Set(Object.keys(e[0].attributes)),h=new Set(Object.keys(e[0].morphAttributes)),u={},d={},f=e[0].morphTargetsRelative,p=new Pt;p.morphTargetsRelative=f;let m=0;for(let g=0;g<e.length;++g){let x=e[g],_=0,y=0;if(l!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in x.attributes){if(!c.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;if(u[S]===void 0)u[S]=[];u[S].push(x.attributes[S]),_++}if(_!==c.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(f!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in x.morphAttributes){if(!h.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[S].length!==e[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;if(d[S]===void 0)d[S]=[];d[S].push(x.morphAttributes[S]),y++}if(y!==h.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of morph attributes."),null;if(r){let S;if(l)S=x.index.count;else if(x.attributes.position!==void 0)S=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;p.addGroup(m,S,g),m+=S}}if(l){let g=0,x=[];for(let _=0;_<e.length;++_){let y=e[_].index;for(let S=0;S<y.count;++S)x.push(y.getX(S)+g);g+=e[_].attributes.position.count}p.setIndex(x)}for(let g in u){let x=Kd(u[g]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;p.setAttribute(g,x)}for(let g in d){let x=d[g][0].length;if(x===0)continue;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[g]=[];for(let _=0;_<x;++_){let y=[];for(let A=0;A<d[g].length;++A)y.push(d[g][A][_]);let S=Kd(y);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;p.morphAttributes[g].push(S)}}return p}function Kd(e){let r,l,c,h=-1,u=0;for(let m=0;m<e.length;++m){let g=e[m];if(r===void 0)r=g.array.constructor;if(r!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(l===void 0)l=g.itemSize;if(l!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(c===void 0)c=g.normalized;if(c!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(h===-1)h=g.gpuType;if(h!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;u+=g.count*l}let d=new r(u),f=new Ut(d,l,c),p=0;for(let m=0;m<e.length;++m){let g=e[m];if(g.isInterleavedBufferAttribute){let x=p/l;for(let _=0,y=g.count;_<y;_++)for(let S=0;S<l;S++){let A=g.getComponent(_,S);f.setComponent(_+x,S,A)}}else d.set(g.array,p);p+=g.count*l}if(h!==void 0)f.gpuType=h;return f}function Ec(e,r){if(r===Bl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(r===Ps||r===yr){let l=e.getIndex();if(l===null){let u=[],d=e.getAttribute("position");if(d!==void 0){for(let f=0;f<d.count;f++)u.push(f);e.setIndex(u),l=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let c=l.count-2,h=[];if(r===Ps)for(let u=1;u<=c;u++)h.push(l.getX(0)),h.push(l.getX(u)),h.push(l.getX(u+1));else for(let u=0;u<c;u++)if(u%2===0)h.push(l.getX(u)),h.push(l.getX(u+1)),h.push(l.getX(u+2));else h.push(l.getX(u+2)),h.push(l.getX(u+1)),h.push(l.getX(u));if(h.length/3!==c)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(h),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",r),e}function Jd(e){let r=new Map,l=new Map,c=e.clone();return jd(e,c,function(h,u){r.set(u,h),l.set(h,u)}),c.traverse(function(h){if(!h.isSkinnedMesh)return;let u=h,d=r.get(h),f=d.skeleton.bones;u.skeleton=d.skeleton.clone(),u.bindMatrix.copy(d.bindMatrix),u.skeleton.bones=f.map(function(p){return l.get(p)}),u.bind(u.skeleton,u.bindMatrix)}),c}function jd(e,r,l){l(e,r);for(let c=0;c<e.children.length;c++)jd(e.children[c],r.children[c],l)}class Nc extends ti{constructor(e){super(e);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(r){return new af(r)}),this.register(function(r){return new lf(r)}),this.register(function(r){return new cf(r)}),this.register(function(r){return new xf(r)}),this.register(function(r){return new yf(r)}),this.register(function(r){return new vf(r)}),this.register(function(r){return new uf(r)}),this.register(function(r){return new df(r)}),this.register(function(r){return new ff(r)}),this.register(function(r){return new pf(r)}),this.register(function(r){return new of(r)}),this.register(function(r){return new mf(r)}),this.register(function(r){return new hf(r)}),this.register(function(r){return new _f(r)}),this.register(function(r){return new gf(r)}),this.register(function(r){return new sf(r)}),this.register(function(r){return new Pc(r,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(r){return new Pc(r,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(r){return new Sf(r)})}load(e,r,l,c){let h=this,u;if(this.resourcePath!=="")u=this.resourcePath;else if(this.path!==""){let p=bi.extractUrlBase(e);u=bi.resolveURL(p,this.path)}else u=bi.extractUrlBase(e);this.manager.itemStart(e);let d=function(p){if(c)c(p);else console.error(p);h.manager.itemError(e),h.manager.itemEnd(e)},f=new Cr(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(e,function(p){try{h.parse(p,u,function(m){r(m),h.manager.itemEnd(e)},d)}catch(m){d(m)}},l,d)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,r,l,c){let h,u={},d={},f=new TextDecoder;if(typeof e==="string")h=JSON.parse(e);else if(e instanceof ArrayBuffer)if(f.decode(new Uint8Array(e,0,4))===Mf){try{u[ft.KHR_BINARY_GLTF]=new bf(e)}catch(g){if(c)c(g);return}h=JSON.parse(u[ft.KHR_BINARY_GLTF].content)}else h=JSON.parse(f.decode(e));else h=e;if(h.asset===void 0||h.asset.version[0]<2){if(c)c(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let p=new Rf(h,{path:r||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});p.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){let g=this.pluginCallbacks[m](p);if(!g.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");d[g.name]=g,u[g.name]=!0}if(h.extensionsUsed)for(let m=0;m<h.extensionsUsed.length;++m){let g=h.extensionsUsed[m],x=h.extensionsRequired||[];switch(g){case ft.KHR_MATERIALS_UNLIT:u[g]=new rf;break;case ft.KHR_DRACO_MESH_COMPRESSION:u[g]=new Tf(h,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:u[g]=new Af;break;case ft.KHR_MESH_QUANTIZATION:u[g]=new wf;break;default:if(x.indexOf(g)>=0&&d[g]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}p.setExtensions(u),p.setPlugins(d),p.parse(l,c)}parseAsync(e,r){let l=this;return new Promise(function(c,h){l.parse(e,r,c,h)})}}function Ny(){let e={};return{get:function(r){return e[r]},add:function(r,l){e[r]=l},remove:function(r){delete e[r]},removeAll:function(){e={}}}}function Rt(e,r,l){let c=e.json.materials[r];if(c.extensions&&c.extensions[l])return c.extensions[l];return null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class sf{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,r=this.parser.json.nodes||[];for(let l=0,c=r.length;l<c;l++){let h=r[l];if(h.extensions&&h.extensions[this.name]&&h.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,h.extensions[this.name].light)}}_loadLight(e){let r=this.parser,l="light:"+e,c=r.cache.get(l);if(c)return c;let h=r.json,f=((h.extensions&&h.extensions[this.name]||{}).lights||[])[e],p,m=new Ke(16777215);if(f.color!==void 0)m.setRGB(f.color[0],f.color[1],f.color[2],ln);let g=f.range!==void 0?f.range:0;switch(f.type){case"directional":p=new Gs(m),p.target.position.set(0,0,-1),p.add(p.target);break;case"point":p=new ni(m),p.distance=g;break;case"spot":p=new Ko(m),p.distance=g,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,p.angle=f.spot.outerConeAngle,p.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,p.target.position.set(0,0,-1),p.add(p.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}if(p.position.set(0,0,0),Un(p,f),f.intensity!==void 0)p.intensity=f.intensity;return p.name=r.createUniqueName(f.name||"light_"+e),c=Promise.resolve(p),r.cache.add(l,c),c}getDependency(e,r){if(e!=="light")return;return this._loadLight(r)}createNodeAttachment(e){let r=this,l=this.parser,h=l.json.nodes[e],d=(h.extensions&&h.extensions[this.name]||{}).light;if(d===void 0)return null;return this._loadLight(d).then(function(f){return l._getNodeRef(r.cache,d,f)})}}class rf{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(e,r,l){let c=[];e.color=new Ke(1,1,1),e.opacity=1;let h=r.pbrMetallicRoughness;if(h){if(Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;e.color.setRGB(u[0],u[1],u[2],ln),e.opacity=u[3]}if(h.baseColorTexture!==void 0)c.push(l.assignTexture(e,"map",h.baseColorTexture,wn))}return Promise.all(c)}}class of{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();if(l.emissiveStrength!==void 0)r.emissiveIntensity=l.emissiveStrength;return Promise.resolve()}}class af{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(l.clearcoatFactor!==void 0)r.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)c.push(this.parser.assignTexture(r,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)r.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)c.push(this.parser.assignTexture(r,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(c.push(this.parser.assignTexture(r,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let h=l.clearcoatNormalTexture.scale;r.clearcoatNormalScale=new me(h,h)}}return Promise.all(c)}}class lf{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(r.diffuseRoughness=l.diffuseRoughnessFactor!==void 0?l.diffuseRoughnessFactor:0,l.diffuseRoughnessTexture!==void 0)c.push(this.parser.assignTexture(r,"diffuseRoughnessMap",l.diffuseRoughnessTexture));return Promise.all(c)}}class cf{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();return r.dispersion=l.dispersion!==void 0?l.dispersion:0,Promise.resolve()}}class hf{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(l.iridescenceFactor!==void 0)r.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)c.push(this.parser.assignTexture(r,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)r.iridescenceIOR=l.iridescenceIor;if(l.iridescenceThicknessMinimum!==void 0)r.iridescenceThicknessMinimum=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)r.iridescenceThicknessMaximum=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)c.push(this.parser.assignTexture(r,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(c)}}class uf{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(r.sheenColor=new Ke(0,0,0),r.sheenRoughness=0,r.sheen=1,l.sheenColorFactor!==void 0){let h=l.sheenColorFactor;r.sheenColor.setRGB(h[0],h[1],h[2],ln)}if(l.sheenRoughnessFactor!==void 0)r.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)c.push(this.parser.assignTexture(r,"sheenColorMap",l.sheenColorTexture,wn));if(l.sheenRoughnessTexture!==void 0)c.push(this.parser.assignTexture(r,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(c)}}class df{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(l.transmissionFactor!==void 0)r.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)c.push(this.parser.assignTexture(r,"transmissionMap",l.transmissionTexture));return Promise.all(c)}}class ff{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(r.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)c.push(this.parser.assignTexture(r,"thicknessMap",l.thicknessTexture));r.attenuationDistance=l.attenuationDistance||1/0;let h=l.attenuationColor||[1,1,1];return r.attenuationColor=new Ke().setRGB(h[0],h[1],h[2],ln),Promise.all(c)}}class pf{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();if(r.ior=l.ior!==void 0?l.ior:1.5,r.ior===0)r.ior=1000;return Promise.resolve()}}class mf{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(r.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)c.push(this.parser.assignTexture(r,"specularIntensityMap",l.specularTexture));let h=l.specularColorFactor||[1,1,1];if(r.specularColor=new Ke().setRGB(h[0],h[1],h[2],ln),l.specularColorTexture!==void 0)c.push(this.parser.assignTexture(r,"specularColorMap",l.specularColorTexture,wn));return Promise.all(c)}}class gf{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(r.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)c.push(this.parser.assignTexture(r,"bumpMap",l.bumpTexture));return Promise.all(c)}}class _f{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,r){let l=Rt(this.parser,e,this.name);if(l===null)return Promise.resolve();let c=[];if(l.anisotropyStrength!==void 0)r.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)r.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)c.push(this.parser.assignTexture(r,"anisotropyMap",l.anisotropyTexture));return Promise.all(c)}}class xf{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let r=this.parser,l=r.json,c=l.textures[e];if(!c.extensions||!c.extensions[this.name])return null;let h=c.extensions[this.name],u=r.options.ktx2Loader;if(!u)if(l.extensionsRequired&&l.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return r.loadTextureImage(e,h.source,u)}}class yf{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let r=this.name,l=this.parser,c=l.json,h=c.textures[e];if(!h.extensions||!h.extensions[r])return null;let u=h.extensions[r],d=c.images[u.source],f=l.textureLoader;if(d.uri){let p=l.options.manager.getHandler(d.uri);if(p!==null)f=p}return l.loadTextureImage(e,u.source,f)}}class vf{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let r=this.name,l=this.parser,c=l.json,h=c.textures[e];if(!h.extensions||!h.extensions[r])return null;let u=h.extensions[r],d=c.images[u.source],f=l.textureLoader;if(d.uri){let p=l.options.manager.getHandler(d.uri);if(p!==null)f=p}return l.loadTextureImage(e,u.source,f)}}class Pc{constructor(e,r){this.name=r,this.parser=e}loadBufferView(e){let r=this.parser.json,l=r.bufferViews[e];if(l.extensions&&l.extensions[this.name]){let c=l.extensions[this.name],h=this.parser.getDependency("buffer",c.buffer),u=this.parser.options.meshoptDecoder;if(!u||!u.supported)if(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return h.then(function(d){let f=c.byteOffset||0,p=c.byteLength||0,{count:m,byteStride:g}=c,x=new Uint8Array(d,f,p);if(u.decodeGltfBufferAsync)return u.decodeGltfBufferAsync(m,g,x,c.mode,c.filter).then(function(_){return _.buffer});else return u.ready.then(function(){let _=new ArrayBuffer(m*g);return u.decodeGltfBuffer(new Uint8Array(_),m,g,x,c.mode,c.filter),_})})}else return null}}class Sf{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let r=this.parser.json,l=r.nodes[e];if(!l.extensions||!l.extensions[this.name]||l.mesh===void 0)return null;let c=r.meshes[l.mesh];for(let p of c.primitives)if(p.mode!==xn.TRIANGLES&&p.mode!==xn.TRIANGLE_STRIP&&p.mode!==xn.TRIANGLE_FAN&&p.mode!==void 0)return null;let u=l.extensions[this.name].attributes,d=[],f={};for(let p in u)d.push(this.parser.getDependency("accessor",u[p]).then((m)=>(f[p]=m,f[p])));if(d.length<1)return null;return d.push(this.parser.createNodeMesh(e)),Promise.all(d).then((p)=>{let m=p.pop(),g=m.isGroup?m.children:[m],x=p[0].count,_=[];for(let y of g){let S=new et,A=new U,v=new mn,M=new U(1,1,1),w=new Fs(y.geometry,y.material,x);for(let R=0;R<x;R++){if(f.TRANSLATION)A.fromBufferAttribute(f.TRANSLATION,R);if(f.ROTATION)v.fromBufferAttribute(f.ROTATION,R);if(f.SCALE)M.fromBufferAttribute(f.SCALE,R);w.setMatrixAt(R,S.compose(A,v,M))}let C=null;for(let R in f)if(R==="_COLOR_0"){let P=f[R];w.instanceColor=new fi(P.array,P.itemSize,P.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(C===null){let D=w.geometry;C=new Pt,C.name=D.name;for(let b in D.attributes)C.setAttribute(b,D.attributes[b]);for(let b in D.morphAttributes)C.morphAttributes[b]=D.morphAttributes[b];if(D.index!==null)C.setIndex(D.index);C.morphTargetsRelative=D.morphTargetsRelative;for(let b of D.groups)C.addGroup(b.start,b.count,b.materialIndex);if(D.boundingBox!==null)C.boundingBox=D.boundingBox.clone();if(D.boundingSphere!==null)C.boundingSphere=D.boundingSphere.clone();C.drawRange.start=D.drawRange.start,C.drawRange.count=D.drawRange.count,C.userData=Object.assign({},D.userData),w.geometry=C}let P=f[R];C.setAttribute(R,new fi(P.array,P.itemSize,P.normalized))}vt.prototype.copy.call(w,y),this.parser.assignFinalMaterial(w),_.push(w)}if(m.isGroup)return m.clear(),m.add(..._),m;return _[0]})}}var Mf="glTF",Ur=12,Qd={JSON:1313821514,BIN:5130562};class bf{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let r=new DataView(e,0,Ur),l=new TextDecoder;if(this.header={magic:l.decode(new Uint8Array(e.slice(0,4))),version:r.getUint32(4,!0),length:r.getUint32(8,!0)},this.header.magic!==Mf)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let c=this.header.length-Ur,h=new DataView(e,Ur),u=0;while(u<c){let d=h.getUint32(u,!0);u+=4;let f=h.getUint32(u,!0);if(u+=4,f===Qd.JSON){let p=new Uint8Array(e,Ur+u,d);this.content=l.decode(p)}else if(f===Qd.BIN){let p=Ur+u;this.body=e.slice(p,p+d)}u+=d}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Tf{constructor(e,r){if(!r)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=r,this.dracoLoader.preload()}decodePrimitive(e,r){let l=this.json,c=this.dracoLoader,h=e.extensions[this.name].bufferView,u=e.extensions[this.name].attributes,d={},f={},p={};for(let m in u){let g=Lc[m]||m.toLowerCase();d[g]=u[m]}for(let m in e.attributes){let g=Lc[m]||m.toLowerCase();if(u[m]!==void 0){let x=l.accessors[e.attributes[m]],_=Xs[x.componentType];p[g]=_.name,f[g]=x.normalized===!0}}return r.getDependency("bufferView",h).then(function(m){return new Promise(function(g,x){c.decodeDracoFile(m,function(_){for(let y in _.attributes){let S=_.attributes[y],A=f[y];if(A!==void 0)S.normalized=A}g(_)},d,p,ln,x)})})}}class Af{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,r){if((r.texCoord===void 0||r.texCoord===e.channel)&&r.offset===void 0&&r.rotation===void 0&&r.scale===void 0)return e;if(e=e.clone(),r.texCoord!==void 0)e.channel=r.texCoord;if(r.offset!==void 0)e.offset.fromArray(r.offset);if(r.rotation!==void 0)e.rotation=r.rotation;if(r.scale!==void 0)e.repeat.fromArray(r.scale);if(r.rotation!==void 0){let l=Math.cos(e.rotation),c=Math.sin(e.rotation);e.matrix.set(e.repeat.x*l,e.repeat.y*c,e.offset.x,-e.repeat.x*c,e.repeat.y*l,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class wf{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}}class Fc extends ei{constructor(e,r,l,c){super(e,r,l,c)}copySampleValue_(e){let r=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=e*c*3+c;for(let u=0;u!==c;u++)r[u]=l[h+u];return r}interpolate_(e,r,l,c){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=d*2,p=d*3,m=c-r,g=(l-r)/m,x=g*g,_=x*g,y=e*p,S=y-p,A=-2*_+3*x,v=_-x,M=1-A,w=v-x+g;for(let C=0;C!==d;C++){let R=u[S+C+d],P=u[S+C+f]*m,D=u[y+C+d],b=u[y+C]*m;h[C]=M*R+w*P+A*D+v*b}return h}}var Fy=new mn;class Ef extends Fc{interpolate_(e,r,l,c){let h=super.interpolate_(e,r,l,c);return Fy.fromArray(h).normalize().toArray(h),h}}var xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ef={9728:bn,9729:Zt,9984:So,9985:Cs,9986:ki,9987:Tn},tf={33071:Rs,33648:vo,10497:$n},Rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uy={CUBICSPLINE:void 0,LINEAR:Ro,STEP:Ol},Cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Oy(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new en({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi});return e.DefaultMaterial}function ji(e,r,l){for(let c in l.extensions)if(e[c]===void 0)r.userData.gltfExtensions=r.userData.gltfExtensions||{},r.userData.gltfExtensions[c]=l.extensions[c]}function Un(e,r){if(r.extras!==void 0)if(typeof r.extras==="object")Object.assign(e.userData,r.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+r.extras)}function By(e,r,l){let c=!1,h=!1,u=!1;for(let m=0,g=r.length;m<g;m++){let x=r[m];if(x.POSITION!==void 0)c=!0;if(x.NORMAL!==void 0)h=!0;if(x.COLOR_0!==void 0)u=!0;if(c&&h&&u)break}if(!c&&!h&&!u)return Promise.resolve(e);let d=[],f=[],p=[];for(let m=0,g=r.length;m<g;m++){let x=r[m];if(c){let _=x.POSITION!==void 0?l.getDependency("accessor",x.POSITION):e.attributes.position;d.push(_)}if(h){let _=x.NORMAL!==void 0?l.getDependency("accessor",x.NORMAL):e.attributes.normal;f.push(_)}if(u){let _=x.COLOR_0!==void 0?l.getDependency("accessor",x.COLOR_0):e.attributes.color;p.push(_)}}return Promise.all([Promise.all(d),Promise.all(f),Promise.all(p)]).then(function(m){let g=m[0],x=m[1],_=m[2];if(c)e.morphAttributes.position=g;if(h)e.morphAttributes.normal=x;if(u)e.morphAttributes.color=_;return e.morphTargetsRelative=!0,e})}function zy(e,r){if(e.updateMorphTargets(),r.weights!==void 0)for(let l=0,c=r.weights.length;l<c;l++)e.morphTargetInfluences[l]=r.weights[l];if(r.extras&&Array.isArray(r.extras.targetNames)){let l=r.extras.targetNames;if(e.morphTargetInfluences.length===l.length){e.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++)e.morphTargetDictionary[l[c]]=c}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ky(e){let r,l=e.extensions&&e.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(l)r="draco:"+l.bufferView+":"+l.indices+":"+Ic(l.attributes);else r=e.indices+":"+Ic(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let c=0,h=e.targets.length;c<h;c++)r+=":"+Ic(e.targets[c]);return r}function Ic(e){let r="",l=Object.keys(e).sort();for(let c=0,h=l.length;c<h;c++)r+=l[c]+":"+e[l[c]]+";";return r}function Dc(e){switch(e){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gy(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Hy=new et;class Rf{constructor(e={},r={}){this.json=e,this.extensions={},this.plugins={},this.options=r,this.cache=new Ny,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let l=!1,c=-1,h=!1,u=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let d=navigator.userAgent;l=/^((?!chrome|android).)*safari/i.test(d)===!0;let f=d.match(/Version\/(\d+)/);c=l&&f?parseInt(f[1],10):-1,h=d.indexOf("Firefox")>-1,u=h?d.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||l&&c<17||h&&u<98)this.textureLoader=new Bs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new Jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,r){let l=this,c=this.json,h=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(u){return u._markDefs&&u._markDefs()}),Promise.all(this._invokeAll(function(u){return u.beforeRoot&&u.beforeRoot()})).then(function(){return Promise.all([l.getDependencies("scene"),l.getDependencies("animation"),l.getDependencies("camera")])}).then(function(u){let d={scene:u[0][c.scene||0],scenes:u[0],animations:u[1],cameras:u[2],asset:c.asset,parser:l,userData:{}};return ji(h,d,c),Un(d,c),Promise.all(l._invokeAll(function(f){return f.afterRoot&&f.afterRoot(d)})).then(function(){for(let f of d.scenes)f.updateMatrixWorld();e(d)})}).catch(r)}_markDefs(){let e=this.json.nodes||[],r=this.json.skins||[],l=this.json.meshes||[];for(let c=0,h=r.length;c<h;c++){let u=r[c].joints;for(let d=0,f=u.length;d<f;d++)e[u[d]].isBone=!0}for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.mesh!==void 0){if(this._addNodeRef(this.meshCache,u.mesh),u.skin!==void 0)l[u.mesh].isSkinnedMesh=!0}if(u.camera!==void 0)this._addNodeRef(this.cameraCache,u.camera)}}_addNodeRef(e,r){if(r===void 0)return;if(e.refs[r]===void 0)e.refs[r]=e.uses[r]=0;e.refs[r]++}_getNodeRef(e,r,l){if(e.refs[r]<=1)return l;let c=l.clone(),h=(u,d)=>{let f=this.associations.get(u);if(f!=null)this.associations.set(d,f);for(let[p,m]of u.children.entries())h(m,d.children[p])};return h(l,c),c.name+="_instance_"+e.uses[r]++,c}_invokeOne(e){let r=Object.values(this.plugins);r.push(this);for(let l=0;l<r.length;l++){let c=e(r[l]);if(c)return c}return null}_invokeAll(e){let r=Object.values(this.plugins);r.unshift(this);let l=[];for(let c=0;c<r.length;c++){let h=e(r[c]);if(h)l.push(h)}return l}getDependency(e,r){let l=e+":"+r,c=this.cache.get(l);if(!c){switch(e){case"scene":c=this.loadScene(r);break;case"node":c=this._invokeOne(function(h){return h.loadNode&&h.loadNode(r)});break;case"mesh":c=this._invokeOne(function(h){return h.loadMesh&&h.loadMesh(r)});break;case"accessor":c=this.loadAccessor(r);break;case"bufferView":c=this._invokeOne(function(h){return h.loadBufferView&&h.loadBufferView(r)});break;case"buffer":c=this.loadBuffer(r);break;case"material":c=this._invokeOne(function(h){return h.loadMaterial&&h.loadMaterial(r)});break;case"texture":c=this._invokeOne(function(h){return h.loadTexture&&h.loadTexture(r)});break;case"skin":c=this.loadSkin(r);break;case"animation":c=this._invokeOne(function(h){return h.loadAnimation&&h.loadAnimation(r)});break;case"camera":c=this.loadCamera(r);break;default:if(c=this._invokeOne(function(h){return h!=this&&h.getDependency&&h.getDependency(e,r)}),!c)throw Error("Unknown type: "+e);break}this.cache.add(l,c)}return c}getDependencies(e){let r=this.cache.get(e);if(!r){let l=this,c=this.json[e+(e==="mesh"?"es":"s")]||[];r=Promise.all(c.map(function(h,u){return l.getDependency(e,u)})),this.cache.add(e,r)}return r}loadBuffer(e){let r=this.json.buffers[e],l=this.fileLoader;if(r.type&&r.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+r.type+" buffer type is not supported.");if(r.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let c=this.options;return new Promise(function(h,u){l.load(bi.resolveURL(r.uri,c.path),h,void 0,function(){u(Error('THREE.GLTFLoader: Failed to load buffer "'+r.uri+'".'))})})}loadBufferView(e){let r=this.json.bufferViews[e];return this.getDependency("buffer",r.buffer).then(function(l){let c=r.byteLength||0,h=r.byteOffset||0;return l.slice(h,h+c)})}loadAccessor(e){let r=this,l=this.json,c=this.json.accessors[e];if(c.bufferView===void 0&&c.sparse===void 0){let u=Rc[c.type],d=Xs[c.componentType],f=c.normalized===!0,p=new d(c.count*u);return Promise.resolve(new Ut(p,u,f))}let h=[];if(c.bufferView!==void 0)h.push(this.getDependency("bufferView",c.bufferView));else h.push(null);if(c.sparse!==void 0)h.push(this.getDependency("bufferView",c.sparse.indices.bufferView)),h.push(this.getDependency("bufferView",c.sparse.values.bufferView));return Promise.all(h).then(function(u){let d=u[0],f=Rc[c.type],p=Xs[c.componentType],m=p.BYTES_PER_ELEMENT,g=m*f,x=c.byteOffset||0,_=c.bufferView!==void 0?l.bufferViews[c.bufferView].byteStride:void 0,y=c.normalized===!0,S,A;if(_&&_!==g){let v=Math.floor(x/_),M="InterleavedBuffer:"+c.bufferView+":"+c.componentType+":"+v+":"+c.count,w=r.cache.get(M);if(!w)S=new p(d,v*_,c.count*_/m),w=new Ds(S,_/m),r.cache.add(M,w);A=new di(w,f,x%_/m,y)}else{if(d===null)S=new p(c.count*f);else S=new p(d,x,c.count*f);A=new Ut(S,f,y)}if(c.sparse!==void 0){let v=Rc.SCALAR,M=Xs[c.sparse.indices.componentType],w=c.sparse.indices.byteOffset||0,C=c.sparse.values.byteOffset||0,R=new M(u[1],w,c.sparse.count*v),P=new p(u[2],C,c.sparse.count*f);if(d!==null)A=new Ut(A.array.slice(),A.itemSize,A.normalized);A.normalized=!1;for(let D=0,b=R.length;D<b;D++){let I=R[D];if(A.setX(I,P[D*f]),f>=2)A.setY(I,P[D*f+1]);if(f>=3)A.setZ(I,P[D*f+2]);if(f>=4)A.setW(I,P[D*f+3]);if(f>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}A.normalized=y}return A})}loadTexture(e){let r=this.json,l=this.options,h=r.textures[e].source,u=r.images[h],d=this.textureLoader;if(u.uri){let f=l.manager.getHandler(u.uri);if(f!==null)d=f}return this.loadTextureImage(e,h,d)}loadTextureImage(e,r,l){let c=this,h=this.json,u=h.textures[e],d=h.images[r],f=(d.uri||d.bufferView)+":"+u.sampler;if(this.textureCache[f])return this.textureCache[f];let p=this.loadImageSource(r,l).then(function(m){if(m.flipY=!1,m.name=u.name||d.name||"",m.name===""&&typeof d.uri==="string"&&d.uri.startsWith("data:image/")===!1)m.name=d.uri;let x=(h.samplers||{})[u.sampler]||{};return m.magFilter=ef[x.magFilter]||Zt,m.minFilter=ef[x.minFilter]||Tn,m.wrapS=tf[x.wrapS]||$n,m.wrapT=tf[x.wrapT]||$n,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==bn&&m.minFilter!==Zt,c.associations.set(m,{textures:e}),m}).catch(function(){return null});return this.textureCache[f]=p,p}loadImageSource(e,r){let l=this,c=this.json,h=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((x)=>x.clone());let u=c.images[e],d=self.URL||self.webkitURL,f=u.uri||"",p=!1,m;if(r.isKTX2Loader===!0&&u.bufferView!==void 0)m=l.getDependency("bufferView",u.bufferView).then(function(x){return new Promise(function(_,y){r.parse(x,_,y)})});else{if(u.bufferView!==void 0)f=l.getDependency("bufferView",u.bufferView).then(function(x){p=!0;let _=new Blob([x],{type:u.mimeType});return f=d.createObjectURL(_),f});else if(u.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");m=Promise.resolve(f).then(function(x){return new Promise(function(_,y){let S=_;if(r.isImageBitmapLoader===!0)S=function(A){let v=new Ft(A);v.needsUpdate=!0,_(v)};r.load(bi.resolveURL(x,h.path),S,void 0,y)})})}let g=m.then(function(x){if(p===!0)d.revokeObjectURL(f);return Un(x,u),x.userData.mimeType=u.mimeType||Gy(u.uri),x}).catch(function(x){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),x});return this.sourceCache[e]=g,g}assignTexture(e,r,l,c){let h=this;return this.getDependency("texture",l.index).then(function(u){if(!u)return null;if(l.texCoord!==void 0&&l.texCoord>0)u=u.clone(),u.channel=l.texCoord;if(h.extensions[ft.KHR_TEXTURE_TRANSFORM]){let d=l.extensions!==void 0?l.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(d){let f=h.associations.get(u);u=h.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(u,d),h.associations.set(u,f)}}if(c!==void 0)u.colorSpace=c;return e[r]=u,u})}assignFinalMaterial(e){let{geometry:r,material:l}=e,c=r.attributes.tangent===void 0,h=r.attributes.color!==void 0,u=r.attributes.normal===void 0;if(e.isPoints){let d="PointsMaterial:"+l.uuid,f=this.cache.get(d);if(!f)f=new qi,Qt.prototype.copy.call(f,l),f.color.copy(l.color),f.map=l.map,f.sizeAttenuation=!1,this.cache.add(d,f);l=f}else if(e.isLine){let d="LineBasicMaterial:"+l.uuid,f=this.cache.get(d);if(!f)f=new wr,Qt.prototype.copy.call(f,l),f.color.copy(l.color),f.map=l.map,this.cache.add(d,f);l=f}if(c||h||u){let d="ClonedMaterial:"+l.uuid+":";if(c)d+="derivative-tangents:";if(h)d+="vertex-colors:";if(u)d+="flat-shading:";let f=this.cache.get(d);if(!f){if(f=l.clone(),h)f.vertexColors=!0;if(u)f.flatShading=!0;if(c){if(f.normalScale)f.normalScale.y*=-1;if(f.clearcoatNormalScale)f.clearcoatNormalScale.y*=-1}this.cache.add(d,f),this.associations.set(f,this.associations.get(l))}l=f}e.material=l}getMaterialType(){return en}loadMaterial(e){let r=this,l=this.json,c=this.extensions,h=l.materials[e],u,d={},f=h.extensions||{},p=[];if(f[ft.KHR_MATERIALS_UNLIT]){let g=c[ft.KHR_MATERIALS_UNLIT];u=g.getMaterialType(),p.push(g.extendParams(d,h,r))}else{let g=h.pbrMetallicRoughness||{};if(d.color=new Ke(1,1,1),d.opacity=1,Array.isArray(g.baseColorFactor)){let x=g.baseColorFactor;d.color.setRGB(x[0],x[1],x[2],ln),d.opacity=x[3]}if(g.baseColorTexture!==void 0)p.push(r.assignTexture(d,"map",g.baseColorTexture,wn));if(d.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,d.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0)p.push(r.assignTexture(d,"metalnessMap",g.metallicRoughnessTexture)),p.push(r.assignTexture(d,"roughnessMap",g.metallicRoughnessTexture));u=this._invokeOne(function(x){return x.getMaterialType&&x.getMaterialType(e)}),p.push(Promise.all(this._invokeAll(function(x){return x.extendMaterialParams&&x.extendMaterialParams(e,d)})))}if(h.doubleSided===!0)d.side=pn;let m=h.alphaMode||Cc.OPAQUE;if(m===Cc.BLEND)d.transparent=!0,d.depthWrite=!1;else if(d.transparent=!1,m===Cc.MASK)d.alphaTest=h.alphaCutoff!==void 0?h.alphaCutoff:0.5;if(h.normalTexture!==void 0&&u!==hn){if(p.push(r.assignTexture(d,"normalMap",h.normalTexture)),d.normalScale=new me(1,1),h.normalTexture.scale!==void 0){let g=h.normalTexture.scale;d.normalScale.set(g,g)}}if(h.occlusionTexture!==void 0&&u!==hn){if(p.push(r.assignTexture(d,"aoMap",h.occlusionTexture)),h.occlusionTexture.strength!==void 0)d.aoMapIntensity=h.occlusionTexture.strength}if(h.emissiveFactor!==void 0&&u!==hn){let g=h.emissiveFactor;d.emissive=new Ke().setRGB(g[0],g[1],g[2],ln)}if(h.emissiveTexture!==void 0&&u!==hn)p.push(r.assignTexture(d,"emissiveMap",h.emissiveTexture,wn));return Promise.all(p).then(function(){let g=new u(d);if(h.name)g.name=h.name;if(Un(g,h),r.associations.set(g,{materials:e}),h.extensions)ji(c,g,h);return g})}createUniqueName(e){let r=yt.sanitizeNodeName(e||"");if(r in this.nodeNamesUsed)return r+"_"+ ++this.nodeNamesUsed[r];else return this.nodeNamesUsed[r]=0,r}loadGeometries(e){let r=this,l=this.extensions,c=this.primitiveCache;function h(d){return l[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(d,r).then(function(f){return nf(f,d,r)})}let u=[];for(let d=0,f=e.length;d<f;d++){let p=e[d],m=ky(p),g=c[m];if(g)u.push(g.promise);else{let x;if(p.extensions&&p.extensions[ft.KHR_DRACO_MESH_COMPRESSION])x=h(p);else x=nf(new Pt,p,r);if(p.mode===xn.TRIANGLE_STRIP)x=x.then((_)=>Ec(_,yr));else if(p.mode===xn.TRIANGLE_FAN)x=x.then((_)=>Ec(_,Ps));c[m]={primitive:p,promise:x},u.push(x)}}return Promise.all(u)}loadMesh(e){let r=this,l=this.json,c=this.extensions,h=l.meshes[e],u=h.primitives,d=[];for(let f=0,p=u.length;f<p;f++){let m=u[f].material===void 0?Oy(this.cache):this.getDependency("material",u[f].material);d.push(m)}return d.push(r.loadGeometries(u)),Promise.all(d).then(async function(f){let p=f.slice(0,f.length-1),m=f[f.length-1],g=[];for(let _=0,y=m.length;_<y;_++){let S=m[_],A=u[_],v,M=p[_];if(A.mode===xn.TRIANGLES||A.mode===xn.TRIANGLE_STRIP||A.mode===xn.TRIANGLE_FAN||A.mode===void 0){let w=h.isSkinnedMesh===!0,C=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");if(w&&C===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(v=w&&C?new No(S,M):new dt(S,M),v.isSkinnedMesh===!0)v.normalizeSkinWeights()}else if(A.mode===xn.LINES)v=new Uo(S,M);else if(A.mode===xn.LINE_STRIP)v=new Us(S,M);else if(A.mode===xn.LINE_LOOP)v=new Oo(S,M);else if(A.mode===xn.POINTS)v=new Os(S,M);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+A.mode);if(Object.keys(v.geometry.morphAttributes).length>0)zy(v,h);if(v.name=r.createUniqueName(h.name||"mesh_"+e),Un(v,h),A.extensions)ji(c,v,A);r.assignFinalMaterial(v),g.push(v)}for(let _=0,y=g.length;_<y;_++)r.associations.set(g[_],{meshes:e,primitives:_});if(g.length===1){if(h.extensions)ji(c,g[0],h);return g[0]}let x=new Nt;if(h.extensions)ji(c,x,h);r.associations.set(x,{meshes:e});for(let _=0,y=g.length;_<y;_++)x.add(g[_]);return x})}loadCamera(e){let r,l=this.json.cameras[e],c=l[l.type];if(!c){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(l.type==="perspective")r=new Ht(Io.radToDeg(c.yfov),c.aspectRatio||1,c.znear||1,c.zfar||2000000);else if(l.type==="orthographic")r=new ks(-c.xmag,c.xmag,c.ymag,-c.ymag,c.znear,c.zfar);if(l.name)r.name=this.createUniqueName(l.name);return Un(r,l),Promise.resolve(r)}loadSkin(e){let r=this.json.skins[e],l=[];for(let c=0,h=r.joints.length;c<h;c++)l.push(this._loadNodeShallow(r.joints[c]));if(r.inverseBindMatrices!==void 0)l.push(this.getDependency("accessor",r.inverseBindMatrices));else l.push(null);return Promise.all(l).then(function(c){let h=c.pop(),u=c,d=[],f=[];for(let p=0,m=u.length;p<m;p++){let g=u[p];if(g){d.push(g);let x=new et;if(h!==null)x.fromArray(h.array,p*16);f.push(x)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',r.joints[p])}return new Ar(d,f)})}loadAnimation(e){let r=this.json,l=this,c=r.animations[e],h=c.name?c.name:"animation_"+e,u=[],d=[],f=[],p=[],m=[];for(let g=0,x=c.channels.length;g<x;g++){let _=c.channels[g],y=c.samplers[_.sampler],S=_.target,A=S.node,v=c.parameters!==void 0?c.parameters[y.input]:y.input,M=c.parameters!==void 0?c.parameters[y.output]:y.output;if(S.node===void 0)continue;u.push(this.getDependency("node",A)),d.push(this.getDependency("accessor",v)),f.push(this.getDependency("accessor",M)),p.push(y),m.push(S)}return Promise.all([Promise.all(u),Promise.all(d),Promise.all(f),Promise.all(p),Promise.all(m)]).then(function(g){let x=g[0],_=g[1],y=g[2],S=g[3],A=g[4],v=[];for(let w=0,C=x.length;w<C;w++){let R=x[w],P=_[w],D=y[w],b=S[w],I=A[w];if(R===void 0)continue;if(R.updateMatrix)R.updateMatrix();let F=l._createAnimationTracks(R,P,D,b,I);if(F)for(let W=0;W<F.length;W++)v.push(F[W])}let M=new Yo(h,void 0,v);return Un(M,c),M})}createNodeMesh(e){let r=this.json,l=this,c=r.nodes[e];if(c.mesh===void 0)return null;return l.getDependency("mesh",c.mesh).then(function(h){let u=l._getNodeRef(l.meshCache,c.mesh,h);if(c.weights!==void 0)u.traverse(function(d){if(!d.isMesh)return;for(let f=0,p=c.weights.length;f<p;f++)d.morphTargetInfluences[f]=c.weights[f]});return u})}loadNode(e){let r=this.json,l=this,c=r.nodes[e],h=l._loadNodeShallow(e),u=[],d=c.children||[];for(let p=0,m=d.length;p<m;p++)u.push(l.getDependency("node",d[p]));let f=c.skin===void 0?Promise.resolve(null):l.getDependency("skin",c.skin);return Promise.all([h,Promise.all(u),f]).then(function(p){let m=p[0],g=p[1],x=p[2];if(x!==null)m.traverse(function(_){if(!_.isSkinnedMesh)return;_.bind(x,Hy)});for(let _=0,y=g.length;_<y;_++)m.add(g[_]);if(m.userData.pivot!==void 0&&g.length>0){let _=m.userData.pivot,y=g[0];m.pivot=new U().fromArray(_),m.position.x-=_[0],m.position.y-=_[1],m.position.z-=_[2],y.position.set(0,0,0),delete m.userData.pivot}return m})}_loadNodeShallow(e){let r=this.json,l=this.extensions,c=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let h=r.nodes[e],u=h.name?c.createUniqueName(h.name):"",d=[],f=c._invokeOne(function(p){return p.createNodeMesh&&p.createNodeMesh(e)});if(f)d.push(f);if(h.camera!==void 0)d.push(c.getDependency("camera",h.camera).then(function(p){return c._getNodeRef(c.cameraCache,h.camera,p)}));return c._invokeAll(function(p){return p.createNodeAttachment&&p.createNodeAttachment(e)}).forEach(function(p){d.push(p)}),this.nodeCache[e]=Promise.all(d).then(function(p){let m;if(h.isBone===!0)m=new br;else if(p.length>1)m=new Nt;else if(p.length===1)m=p[0];else m=new vt;if(m!==p[0])for(let g=0,x=p.length;g<x;g++)m.add(p[g]);if(h.name)m.userData.name=h.name,m.name=u;if(Un(m,h),h.extensions)ji(l,m,h);if(h.matrix!==void 0){let g=new et;g.fromArray(h.matrix),m.applyMatrix4(g)}else{if(h.translation!==void 0)m.position.fromArray(h.translation);if(h.rotation!==void 0)m.quaternion.fromArray(h.rotation);if(h.scale!==void 0)m.scale.fromArray(h.scale)}if(!c.associations.has(m))c.associations.set(m,{});else if(h.mesh!==void 0&&c.meshCache.refs[h.mesh]>1){let g=c.associations.get(m);c.associations.set(m,{...g})}return c.associations.get(m).nodes=e,m}),this.nodeCache[e]}loadScene(e){let r=this.extensions,l=this.json.scenes[e],c=this,h=new Nt;if(l.name)h.name=c.createUniqueName(l.name);if(Un(h,l),l.extensions)ji(r,h,l);let u=l.nodes||[],d=[];for(let f=0,p=u.length;f<p;f++)d.push(c.getDependency("node",u[f]));return Promise.all(d).then(function(f){for(let m=0,g=f.length;m<g;m++){let x=f[m];if(x.parent!==null)h.add(Jd(x));else h.add(x)}let p=(m)=>{let g=new Map;for(let[x,_]of c.associations)if(x instanceof Qt||x instanceof Ft)g.set(x,_);return m.traverse((x)=>{let _=c.associations.get(x);if(_!=null)g.set(x,_)}),g};return c.associations=p(h),h})}_createAnimationTracks(e,r,l,c,h){let u=[],d=e.name?e.name:e.uuid,f=[];function p(_){if(_.morphTargetInfluences)f.push(_.name?_.name:_.uuid)}if(Ti[h.path]===Ti.weights){if(p(e),e.isGroup)e.children.forEach(p)}else f.push(d);let m;switch(Ti[h.path]){case Ti.weights:m=vi;break;case Ti.rotation:m=Si;break;case Ti.translation:case Ti.scale:m=Ji;break;default:switch(l.itemSize){case 1:m=vi;break;case 2:case 3:default:m=Ji;break}break}let g=c.interpolation!==void 0?Uy[c.interpolation]:Ro,x=this._getArrayFromAccessor(l);for(let _=0,y=f.length;_<y;_++){let S=new m(f[_]+"."+Ti[h.path],r.array,x,g);if(c.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(S);u.push(S)}return u}_getArrayFromAccessor(e){let r=e.array;if(e.normalized){let l=Dc(r.constructor),c=new Float32Array(r.length);for(let h=0,u=r.length;h<u;h++)c[h]=r[h]*l;r=c}return r}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(l){return new(this instanceof Si?Ef:Fc)(this.times,this.values,this.getValueSize()/3,l)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Wy(e,r,l){let c=r.attributes,h=new tn;if(c.POSITION!==void 0){let f=l.json.accessors[c.POSITION],{min:p,max:m}=f;if(p!==void 0&&m!==void 0){if(h.set(new U(p[0],p[1],p[2]),new U(m[0],m[1],m[2])),f.normalized){let g=Dc(Xs[f.componentType]);h.min.multiplyScalar(g),h.max.multiplyScalar(g)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let u=r.targets;if(u!==void 0){let f=new U,p=new U;for(let m=0,g=u.length;m<g;m++){let x=u[m];if(x.POSITION!==void 0){let _=l.json.accessors[x.POSITION],{min:y,max:S}=_;if(y!==void 0&&S!==void 0){if(p.setX(Math.max(Math.abs(y[0]),Math.abs(S[0]))),p.setY(Math.max(Math.abs(y[1]),Math.abs(S[1]))),p.setZ(Math.max(Math.abs(y[2]),Math.abs(S[2]))),_.normalized){let A=Dc(Xs[_.componentType]);p.multiplyScalar(A)}f.max(p)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}h.expandByVector(f)}e.boundingBox=h;let d=new cn;h.getCenter(d.center),d.radius=h.min.distanceTo(h.max)/2,e.boundingSphere=d}function nf(e,r,l){let c=r.attributes,h=[];function u(d,f){return l.getDependency("accessor",d).then(function(p){e.setAttribute(f,p)})}for(let d in c){let f=Lc[d]||d.toLowerCase();if(f in e.attributes)continue;h.push(u(c[d],f))}if(r.indices!==void 0&&!e.index){let d=l.getDependency("accessor",r.indices).then(function(f){e.setIndex(f)});h.push(d)}if(ht.workingColorSpace!==ln&&"COLOR_0"in c)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`);return Un(e,r),Wy(e,r,l),Promise.all(h).then(function(){return r.targets!==void 0?By(e,r.targets,l):e})}var Uc=document.documentElement.hasAttribute("data-ne-mobile");var Cf="/events/evelone-shashlik/board.glb";var If="/events/evelone-shashlik/coals.webp";var Pf="/events/evelone-shashlik/coals-glow.webp";var Lf="/events/evelone-shashlik/flames-sheet.webp";var Df=0.4,Oc=0.8,Nf=1.45;var Qi=1,Ff=1.45;function Uf(e){if(e>=1.45)return"burnt";if(e>=0.8)return"done";return e>=0.4?"golden":"raw"}function Bc(e){let r=Math.max(...e);return Uf(r)==="burnt"?r:Math.min(...e)}var sa=(e)=>Uf(Bc(e));function Of(e){let r=(1+Math.cos(e))/2;return[r,1-r]}function Bf(e){if(e<0.2)return 0;return(e<=1?0.4+0.6*(e-0.2)/0.8:1+(e-1)*4.5)/16}function zf(e,r){let l=e>1?0.16:0.03;return Math.max(0,e-l*r)}var kf=(e)=>sa(e)==="done"||sa(e)==="burnt",Gf=(e)=>Math.min(1.45,e+0.13);var We={width:0.62,depth:0.3,height:0.17,leg:0.34,wall:0.003},On=We.leg+We.height,ra=0.011,zc=On-ra*0.75,Bn=We.leg+0.05,Hf=7,oa=0.04,Xf=We.leg+oa,kc={bevelEnabled:!0,bevelThickness:0.0012,bevelSize:0.0012,bevelSegments:2,curveSegments:10},Wf=2.2,qs=(e,r)=>(-0.5+(e+0.5)/r)*(We.width-0.1);function $y(e){let r=We.width/2,l=new Yi().moveTo(-r,0).lineTo(r,0).lineTo(r,We.height);for(let c=e-1;c>=0;c--){let h=qs(c,e);l.lineTo(h+ra,We.height).lineTo(h,We.height-ra*1.2).lineTo(h-ra,We.height)}l.lineTo(-r,We.height).closePath();for(let c=0;c<Hf;c++){let h=(-0.5+(c+0.5)/Hf)*(We.width-0.08);l.holes.push(new bs().absarc(h,oa,0.011,0,Math.PI*2,!0))}return new $i(l,{...kc,depth:We.wall})}var Vf=(e,r)=>new $i(new Yi().moveTo(-e/2,-r/2).lineTo(e/2,-r/2).lineTo(e/2,r/2).lineTo(-e/2,r/2).closePath(),{...kc,depth:We.wall}).translate(0,0,-We.wall/2);function Zy(){let[e,r]=[0.024,0.003],l=new Yi().moveTo(0,0).lineTo(e,0).lineTo(e,r).lineTo(r,r).lineTo(r,e).lineTo(0,e).closePath();return new $i(l,{...kc,bevelThickness:0.0006,bevelSize:0.0006,depth:We.leg}).rotateX(-Math.PI/2)}function Ky(e){e.customProgramCacheKey=()=>"ne-es-steel",e.onBeforeCompile=(r)=>{r.vertexShader=`varying float vHeatY;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
vHeatY = (modelMatrix * vec4(transformed, 1.0)).y;`),r.fragmentShader=`varying float vHeatY;
${r.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
      float grain = dot(diffuseColor.rgb, vec3(0.6));
      float heat = smoothstep(${(On-0.12).toFixed(3)}, ${On.toFixed(3)}, vHeatY) * smoothstep(0.08, 0.5, grain + 0.25);
      vec3 temper = mix(vec3(1.25, 0.95, 0.6), vec3(0.75, 0.45, 0.32), smoothstep(0.2, 0.6, heat));
      temper = mix(temper, vec3(0.42, 0.5, 0.85), smoothstep(0.65, 1.0, heat));
      diffuseColor.rgb *= mix(vec3(1.0), temper, min(1.0, heat * 1.4));
      float soot = smoothstep(${(Bn-0.02).toFixed(3)}, ${(Bn+0.09).toFixed(3)}, vHeatY) * (1.0 - smoothstep(0.35, 0.75, grain));
      diffuseColor.rgb *= 1.0 - 0.55 * soot;`)}}function qf(e,r,l,c,h){for(let w of Object.values(e))w.wrapS=w.wrapT=$n,w.repeat.set(Wf,Wf);let u=new en({map:e.color,roughnessMap:e.rough,normalMap:e.normal,normalScale:new me(0.8,0.8),color:14209224,metalness:0.45,roughness:1,envMapIntensity:1.6});Ky(u);let d=new Nt,f=(w,C,R,P)=>(w.position.set(C,R,P),w.castShadow=!0,w.receiveShadow=!0,d.add(w),w),p=$y(h);f(new dt(p,u),0,We.leg,We.depth/2-We.wall),f(new dt(p,u),0,We.leg,-We.depth/2);let m=Vf(We.depth,We.height).rotateY(Math.PI/2),g=new xi(0.0035,0.0035,We.depth+0.004,10).rotateX(Math.PI/2),x=new Zi(0.045,0.0045,8,20,Math.PI).rotateZ(-Math.PI/2).rotateX(Math.PI/2);for(let w of[-1,1])f(new dt(m,u),w*We.width/2,We.leg+We.height/2,0),f(new dt(g,u),w*We.width/2,On,0),f(new dt(x,u),w*We.width/2,We.leg+We.height*0.72,0).scale.x=w;f(new dt(Vf(We.width,We.depth).rotateX(-Math.PI/2),u),0,We.leg,0);let _=Zy();for(let w of[-1,1])for(let C of[-1,1])f(new dt(_,u),w*We.width/2,0,C*We.depth/2).rotation.y=Math.atan2(w,C)+Math.PI/4;let y=new dt(new jn(We.width+0.3,We.depth+0.3).rotateX(-Math.PI/2),new hn({color:0,alphaMap:c,transparent:!0,opacity:0.55,depthWrite:!1}));y.position.y=0.001,y.renderOrder=-1,d.add(y);for(let w of[r,l])w.wrapS=w.wrapT=$n,w.repeat.set(1.6,0.8);let S=new en({map:r,color:7237230,emissiveMap:l,emissive:16777215,displacementMap:r,displacementScale:0.035,displacementBias:-0.012,roughness:0.95}),A={value:0};S.onBeforeCompile=(w)=>{w.uniforms.uTime=A,w.fragmentShader=`uniform float uTime;
${w.fragmentShader}`.replace("#include <emissivemap_fragment>",`vec4 emissiveColor = texture2D(emissiveMap, vEmissiveMapUv);
      float breath = texture2D(emissiveMap, vEmissiveMapUv * 0.37 + vec2(uTime * 0.031, -uTime * 0.017)).r;
      totalEmissiveRadiance *= emissiveColor.rgb * (0.45 + 1.4 * breath);`)};let v=new dt(new jn(We.width-0.01,We.depth-0.01,120,60).rotateX(-Math.PI/2),S);v.position.y=Bn,v.receiveShadow=!0,d.add(v);let M=new jn(We.width-0.01,oa+0.02);for(let w of[-1,1]){let C=new dt(M,S);C.position.set(0,We.leg+(oa+0.02)/2,w*(We.depth/2-0.02)),C.rotation.y=w>0?0:Math.PI,d.add(C)}return{group:d,coals:S,setTime:(w)=>A.value=w}}var ii={columns:4,rows:2,fps:12},Jy=6,Gc=4,Yf=5,aa=28,Hc=5,la=3.6,jy=1.3,ca=(e)=>(e-0.5)*(We.width-0.12),Rn=(e,r)=>e+Math.random()*(r-e);function $f(e,r,l,c,h){let u=new Nt,d=[...Array(Hc+1).keys()].map((v)=>{let M=v===Hc,w=new Ns(new Vi({map:c,alphaMap:c,color:16734740,blending:zi,depthWrite:!1,transparent:!0,opacity:0}));if(M)w.position.set(0,On+0.01,0);else w.position.set(ca((v+0.5)/Hc),Bn+0.035,Rn(-0.05,0.05));return w.scale.set(M?0.95:0.24,M?0.3:0.2,1),u.add(w),{sprite:w,phase:Math.random()*10,strength:M?0.35:0.6}}),f=[...Array(Jy).keys()].map((v)=>{let M=e.clone();M.repeat.set(1/ii.columns,1/ii.rows);let w=new Ns(new Vi({map:M,blending:zi,depthWrite:!1,transparent:!0,opacity:0}));return w.center.set(0.5,0.08),w.position.set(ca((v+0.5)/Gc),Bn,Rn(-0.06,0.06)),w.visible=!1,u.add(w),{sprite:w,map:M,phase:Math.random()*10,boost:0}}),p=[...Array(Yf).keys()].map((v)=>{let M=new Ns(new Vi({map:r,depthWrite:!1,transparent:!0,opacity:0,color:14209740}));return u.add(M),{sprite:M,age:v/Yf*la,drift:Rn(-0.04,0.04)}}),m=new Float32Array(aa*3).fill(-10),g=new Pt;g.setAttribute("position",new Ut(m,3));let x=new Float32Array(aa*3),_=new Float32Array(aa),y=new Os(g,new qi({map:l,size:0.014,blending:zi,depthWrite:!1,transparent:!0}));y.frustumCulled=!1,u.add(y);let S=0,A=(v)=>{let M=_.findIndex((w)=>w<=0);if(M<0)return;_[M]=Rn(0.6,1)*jy,m.set([v+Rn(-0.03,0.03),Bn+0.02,Rn(-0.1,0.1)],M*3),x.set([Rn(-0.05,0.05),Rn(0.25,0.5),Rn(-0.03,0.03)],M*3)};return{group:u,update(v,M,w){let C=Math.min(1,Math.max(0,(w-0.1)/0.7))+Math.max(0,w-1)*0.6;for(let{sprite:P,phase:D,strength:b}of d){let I=h?1:0.82+0.18*Math.sin(M*2.3+D)*Math.sin(M*5.1+D*2);P.material.opacity=Math.min(1,C*b*I)}let R=Math.max(0,(w-Qi)/(Ff-Qi));for(let[P,D]of f.entries()){D.boost=Math.max(0,D.boost-v*1.8);let b=Math.max(P<Gc?R*0.85:0,D.boost);if(D.sprite.visible=b>0.01,!D.sprite.visible)continue;let I=Math.floor((M+D.phase)*ii.fps)%(ii.columns*ii.rows);D.map.offset.set(I%ii.columns/ii.columns,1-(Math.floor(I/ii.columns)+1)/ii.rows),D.sprite.material.opacity=Math.min(1,b);let F=0.05+0.09*b;D.sprite.scale.set(F*1.6,F,1)}for(let P of p){if(P.age+=v,P.age>la)P.age-=la,P.drift=Rn(-0.04,0.04),P.sprite.position.set(ca(Math.random()),0,Rn(-0.08,0.08));let D=P.age/la;P.sprite.position.y=Bn+0.08+D*0.42,P.sprite.position.x+=P.drift*v;let b=0.12+D*0.3;P.sprite.scale.set(b,b,1),P.sprite.material.opacity=Math.sin(Math.PI*D)*(0.06+0.1*Math.min(1,w)),P.sprite.material.rotation=P.drift*10+D*0.6}if(!h){S+=v*Math.max(0,w-0.55)*14;for(;S>=1;S--)A(ca(Math.random()))}for(let P=0;P<aa;P++){if(_[P]<=0)continue;_[P]-=v;let D=P*3;if(_[P]<=0)m[D+1]=-10;else for(let b=0;b<3;b++)m[D+b]+=x[D+b]*v;x[D]+=Math.sin(M*3+P)*0.04*v}g.getAttribute("position").needsUpdate=!0},burst(v){let M=f.slice(Gc).sort((w,C)=>w.boost-C.boost)[0];if(M.sprite.position.x=v,M.boost=1,!h)for(let w=0;w<6;w++)A(v)}}}var Zf="/events/evelone-shashlik/ember-glow.jpg";var Kf="/events/evelone-shashlik/meat.webp";var Jf="/events/evelone-shashlik/plate.glb";function Wc(){window.dispatchEvent(new CustomEvent("ne:yatz"))}var jf="/events/evelone-shashlik/fan.webp";var si={tipZ:-0.21,handleZ:0.27,chunkStep:0.043,firstChunkZ:-0.11,chunks:6},iv=new en({color:13619151,metalness:1,roughness:0.28,envMapIntensity:2.2});function sv(){let e=new nn(0.011,0.0025,0.4).translate(0,0,0.01),r=new Er(0.0055,0.025,4).rotateY(Math.PI/4).rotateX(-Math.PI/2).scale(1,0.25,1).translate(0,0,-0.2025),l=new xi(0.0022,0.0022,0.035,6).rotateX(Math.PI/2).translate(0,0,0.225),c=new Zi(0.017,0.0024,6,24).rotateX(Math.PI/2).translate(0,0,0.258);return[e,r,l,c]}var rv=wc(sv()),es=(e,r,l,c)=>{let h=Math.sin(e*127.1+r*311.7+l*74.7+c*19.3)*43758.5453;return h-Math.floor(h)};function ov(e){let r=new U(0.04+es(e,1,2,3)*0.008,0.034+es(e,4,5,6)*0.008,0.031+es(e,7,8,9)*0.008),l=new nn(r.x,r.y,r.z,5,5,5),c=l.getAttribute("position"),h=new U,u=new U;for(let p=0;p<c.count;p++){h.fromBufferAttribute(c,p),u.copy(h).divide(r).normalize().multiply(r).multiplyScalar(0.62);let g=1+Math.sin(h.x*70+e*2.1)*Math.sin(h.y*60+e*1.3)*Math.sin(h.z*80+e*0.7)*0.16+(es(h.x,h.y,h.z,e)-0.5)*0.12;h.lerp(u,0.3).multiplyScalar(g),c.setXYZ(p,h.x,h.y,h.z)}l.computeVertexNormals();let d=l.getAttribute("normal"),f=new U;for(let p=0;p<c.count;p++)u.fromBufferAttribute(c,p).divide(r).normalize(),f.fromBufferAttribute(d,p).lerp(u,0.6).normalize(),d.setXYZ(p,f.x,f.y,f.z);return l}var Qf=[0,1,2,3,4].map(ov);function av(e){let r=new me,l=e.clone();l.repeat.set(0.5,0.5),l.offset.set(0,0.5);let c=new en({map:e,bumpMap:l,bumpScale:1.4,roughness:0.5});return c.customProgramCacheKey=()=>"ne-es-meat",c.onBeforeCompile=(h)=>{h.uniforms.uSides={value:r},h.vertexShader=`varying float vMeatUp;
${h.vertexShader}`.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vMeatUp = objectNormal.y;`);let u=(d)=>`smoothstep(${(d-0.09).toFixed(3)}, ${(d+0.09).toFixed(3)}, meatSide)`;h.fragmentShader=`uniform vec2 uSides;
varying float vMeatUp;
${h.fragmentShader}`.replace("#include <map_fragment>",`float meatSide = mix(uSides.y, uSides.x, smoothstep(-0.45, 0.45, -vMeatUp));
        vec2 tile = clamp(vMapUv, 0.03, 0.97) * 0.5;
        vec3 meat = mix(texture2D(map, tile + vec2(0.0, 0.5)).rgb, texture2D(map, tile + vec2(0.5)).rgb, ${u(Df)});
        meat = mix(meat, texture2D(map, tile).rgb, ${u(Oc)});
        float charred = ${u(Nf)};
        meat = mix(meat, texture2D(map, tile + vec2(0.5, 0.0)).rgb, charred);
        float fat = smoothstep(0.55, 0.8, dot(texture2D(map, tile + vec2(0.0, 0.5)).rgb, vec3(0.3, 0.5, 0.2))) * (1.0 - charred);
        diffuseColor.rgb *= meat;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(0.36, 0.6, ${u(Oc)}), 0.95, charred) - fat * 0.28;`)},{material:c,sides:r,relief:l}}function tp(e,r){let l=new Nt,c=new Nt;l.add(c),c.add(ep(new dt(rv,iv)));let{material:h,sides:u,relief:d}=av(e),f=new vt,p=[...Array(si.chunks).keys()].map((g)=>(f.position.z=si.firstChunkZ+g*si.chunkStep,f.rotation.set((es(g,r,3,4)-0.5)*0.6,(es(g,r,1,2)-0.5)*0.5,(es(g,r,5,6)-0.5)*0.4),f.updateMatrix(),Qf[(g+r)%Qf.length].clone().applyMatrix4(f.matrix))),m=wc(p);for(let g of p)g.dispose();return c.add(ep(new dt(m,h))),{root:l,roll:c,sides:u,dispose:()=>(h.dispose(),d.dispose(),m.dispose())}}function ep(e){return e.castShadow=!0,e}var lv=0.8,np=[0.86,0.7],cv=0.9,hv=2.2,uv=0.34,ip=7,dv=70,fv=34,sp=44,Vc=5,pv=3,mv=0.07,rp=0.041,gv=0.012,ts=(e)=>Math.round(e/Math.PI),_v=(e)=>1-(1-e)**3;function op(e){let{scene:r,camera:l,canvas:c,fx:h,board:u,plate:d,atlas:f,slots:p,isCalm:m,onServe:g}=e,x=[],_=[],y=new Set,S=lv,A=0,v=0,M=!0,w=!0,C,R=new hn({visible:!1}),P=new dt(new nn(We.width+0.06,We.height+0.06,We.depth+0.1),R);P.position.set(0,We.leg+We.height/2+0.01,0.03),r.add(P);let D=(G)=>{G.updateWorldMatrix(!0,!0);let Z=new tn().setFromObject(G),xe=new dt(new nn(1,1,1),R);return Z.getSize(xe.scale).addScalar(0.1).multiplyScalar(1/G.scale.x),xe.position.copy(G.worldToLocal(Z.getCenter(new U))),G.add(xe),xe},b=D(u),I=D(d),F=t(jf,"ne-es-fan");c.after(F);let W=(G)=>{let Z=tp(f,v++);return Z.sides.set(...G),Z};for(let G=0;G<pv;G++){let Z=W([0,0]).root;Z.position.set(0.02,rp+0.022/u.scale.x,-0.065+G*0.065),Z.rotation.set(0,Math.PI/2-0.06+G*0.05,0),Z.scale.setScalar(1/u.scale.x),u.add(Z)}let B=new jo,q=new me,se=(G)=>{let Z=c.getBoundingClientRect();q.set((G.clientX-Z.left)/Z.width*2-1,-((G.clientY-Z.top)/Z.height)*2+1),B.setFromCamera(q,l)},N=(G)=>B.intersectObject(G,!1).length>0,Q=new fn(new U(0,1,0),-(zc+mv)),ee=(G)=>B.ray.intersectPlane(Q,G),V=(G)=>Math.abs(G.x)<We.width/2+0.03&&Math.abs(G.z)<We.depth/2+0.12,fe=()=>[...Array(p).keys()].filter((G)=>!x.some((Z)=>Z.slot===G)),J=(G)=>fe().sort((Z,xe)=>Math.abs(qs(Z,p)-G)-Math.abs(qs(xe,p)-G))[0],ne=(G)=>new U(qs(G,p),zc,0),de=(G)=>ts(G.angle)%2===0?0:1,Ie=(G,Z,xe,he,Fe,je)=>{let{root:L}=G.model;if(L.parent!==r)r.attach(L);G.mode="flying",G.flight={from:L.position.clone(),to:Z,fromYaw:L.rotation.y,toYaw:xe,t:0,seconds:m?0.12:he,arc:Fe,land:je}},ie=(G,Z,xe)=>{G.slot=Z,Ie(G,ne(Z),0,xe,0.04,()=>{G.mode="slot",s(Re(G.model.root.position).x)})},ce=(G,Z)=>{let xe={model:W(G),sides:[...G],angle:0,spin:0,rest:0,mode:"flying",isDemo:!1};return xe.model.root.position.copy(Z),r.add(xe.model.root),x.push(xe),y.add(xe),xe},Se=(G)=>{y.delete(G),G.model.root.removeFromParent(),G.model.dispose()},Ue=()=>u.localToWorld(new U(0,rp+0.03/u.scale.x,0)),ke=(G)=>ie(ce([0,0],Ue()),G,0.5),Ee=(G)=>{x.splice(x.indexOf(G),1),G.slot=void 0;let Z=sa(G.sides),xe=G.sides[0]===Bc(G.sides)?0:1;G.rest=(ts(G.angle)+(de(G)===xe?1:0))*Math.PI;let he=_.length%Vc,Fe=d.localToWorld(new U((he-(Vc-1)/2)*(0.03/d.scale.x),gv+0.022/d.scale.x,0));Ie(G,Fe,0.7-he*0.14+d.rotation.y,0.5,0.12,()=>{if(G.mode="plated",d.attach(G.model.root),o(Re(Fe).x),_.push(G),_.length>Vc)Se(_.shift());g(Z)})},st=(G)=>{G.rest=(ts(G.rest??G.angle)+1)*Math.PI},Qe=(G,Z)=>{let xe=S>Qi;if(S=Gf(S),ae(G,Z),!m)F.animate([{rotate:"-16deg"},{rotate:"14deg"},{rotate:"0deg"}],{duration:260,easing:"ease-out"});if(a(G),!xe&&S>Qi){i(G);let he=new U;if(ee(he))h.burst(Math.max(-We.width/2+0.05,Math.min(We.width/2-0.05,he.x)))}},qe=0,rt=!1,ae=(G,Z)=>{if(F.style.left=`${G}px`,F.style.top=`${Z}px`,F.dataset.shown="",clearTimeout(qe),!rt)qe=window.setTimeout(()=>delete F.dataset.shown,700)},ge=()=>{clearTimeout(qe),delete F.dataset.shown},pe={x:0,direction:0,travelled:0},Ne=(G,Z)=>{let xe=G-pe.x;pe.x=G;let he=Math.sign(xe);if(!he||Math.abs(xe)>200)return;if(he===pe.direction){pe.travelled+=Math.abs(xe);return}if(pe.travelled>=sp&&pe.direction)M=!1,Qe(G,Z);pe={x:G,direction:he,travelled:Math.abs(xe)}},Re=(G)=>{let Z=c.getBoundingClientRect(),xe=G.clone().project(l);return{x:Z.left+(xe.x+1)/2*Z.width,y:Z.top+(1-xe.y)/2*Z.height}},Ye=(G,Z)=>{let xe,he=1/0;for(let je of x){if(je.mode!=="slot")continue;let L=je.model.root.position,T=Re(L.clone().setZ(si.tipZ)),H=Re(L.clone().setZ(si.handleZ)),ue=Math.max(0,Math.min(1,((G-T.x)*(H.x-T.x)+(Z-T.y)*(H.y-T.y))/((H.x-T.x)**2+(H.y-T.y)**2||1))),le=Math.hypot(G-(T.x+(H.x-T.x)*ue),Z-(T.y+(H.y-T.y)*ue));if(le<he)[xe,he]=[je,le]}let Fe=Math.abs(Re(ne(1)).x-Re(ne(0)).x);return he<Math.max(14,Fe*0.36)?xe:void 0};c.addEventListener("pointerdown",(G)=>{if(G.button>0||C)return;se(G),rt=G.pointerType==="mouse";let Z=Ye(G.clientX,G.clientY);if(Z)Z.isDemo=!1,Z.mode="held",C={kind:"skewer",skewer:Z,x:G.clientX,y:G.clientY,lastX:G.clientX,lastT:G.timeStamp,isRolling:!1},ge();else if(N(b))w=!1,C={kind:"fetch",x:G.clientX,y:G.clientY},ge();else if(N(P))C={kind:"fan"},pe={x:G.clientX,direction:0,travelled:0};else return;c.setPointerCapture(G.pointerId)});let Ve=(G)=>{G.mode="carried",G.slot=void 0,G.rest=ts(G.angle)*Math.PI};c.addEventListener("pointermove",(G)=>{if(se(G),!C){rt=G.pointerType==="mouse";let ue=Boolean(Ye(G.clientX,G.clientY)),le=!ue&&N(P);if(c.style.cursor=ue||N(b)?"grab":"",rt&&le)ae(G.clientX,G.clientY),Ne(G.clientX,G.clientY);else if(rt)ge();return}if(c.style.cursor=C.kind==="fan"?"":"grabbing",C.kind==="fan"){ae(G.clientX,G.clientY),Ne(G.clientX,G.clientY);return}let Z=G.clientX-C.x,xe=G.clientY-C.y;if(C.kind==="fetch"){if(!C.skewer){let ue=fe()[0];if(Math.hypot(Z,xe)<ip||ue===void 0)return;C.skewer=ce([0,0],Ue()),C.skewer.mode="carried"}return}let{skewer:he}=C;if(he.mode==="carried")return;let Fe=new U;if(!ee(Fe)||!V(Fe)||Math.abs(xe)>fv&&Math.abs(xe)>Math.abs(Z)*1.3){Ve(he);return}if(!C.isRolling&&Math.abs(Z)<ip)return;C.isRolling=!0;let L=G.clientX-C.lastX,T=Math.max(0.001,(G.timeStamp-C.lastT)/1000),H=-(L/dv)*Math.PI;he.angle+=H,he.spin=he.spin*0.6+H/T*0.4,he.rest=void 0,C.lastX=G.clientX,C.lastT=G.timeStamp});let ot=(G)=>{if(!C)return;let Z=C;if(C=void 0,c.style.cursor="",Z.kind==="fan"){if(G.type==="pointerup"&&(pe.direction===0||pe.travelled>=sp))M=!1,Qe(G.clientX,G.clientY);return}se(G);let xe=new U,he=Boolean(ee(xe))&&V(xe);if(Z.kind==="fetch"){if(!Z.skewer){if(G.type!=="pointerup")return;let L=J(0);if(L===void 0)lt(u);else ke(L);Wc();return}let je=J(xe.x);if(he&&je!==void 0)ie(Z.skewer,je,0.2);else{let L=Z.skewer;x.splice(x.indexOf(L),1),Ie(L,Ue(),0,0.3,0.05,()=>Se(L))}return}let{skewer:Fe}=Z;if(Wc(),Fe.mode==="held"){if(Fe.mode="slot",!Z.isRolling&&G.type==="pointerup")st(Fe);return}if(N(I)||!he){Ee(Fe);return}ie(Fe,J(xe.x)??0,0.2)};c.addEventListener("pointerup",ot),c.addEventListener("pointercancel",ot),c.addEventListener("pointerleave",(G)=>{if(G.pointerType!=="mouse"||C)return;rt=!1,ge(),pe={x:0,direction:0,travelled:0}});let lt=(G)=>{if(m)return;let Z=G.rotation.y,xe=0;gt.push((he)=>(xe+=he,G.rotation.y=Z+Math.sin(xe*40)*0.03*Math.max(0,1-xe/0.25),xe<0.25))},gt=[],k=new U,It=(G,Z)=>{let{root:xe,roll:he}=G.model;if(G.mode==="flying"&&G.flight){let je=G.flight;je.t=Math.min(1,je.t+Z/Math.max(0.001,je.seconds));let L=_v(je.t);if(xe.position.lerpVectors(je.from,je.to,L),xe.position.y+=Math.sin(Math.PI*je.t)*je.arc,xe.rotation.y=je.fromYaw+(je.toYaw-je.fromYaw)*L,je.t>=1)G.flight=void 0,je.land()}else if(G.mode==="carried"&&ee(k))k.z-=0.02,xe.position.lerp(k,1-Math.exp(-Z*22)),xe.rotation.y+=(0-xe.rotation.y)*(1-Math.exp(-Z*10));let Fe=ts(G.angle);if(G.mode!=="held")if(G.rest===void 0){if(G.angle+=G.spin*Z,G.spin*=Math.exp(-Z*2.2),Math.abs(G.spin)<2.5)G.rest=ts(G.angle)*Math.PI}else{let je=(G.rest-G.angle)*90-G.spin*13;G.spin+=je*Z,G.angle+=G.spin*Z}if(he.rotation.z=G.angle,ts(G.angle)!==Fe&&(G.mode==="slot"||G.mode==="held"))nt(G)},nt=(G)=>{let Z=Re(G.model.root.position).x;if(s(Z),S>Qi*0.8)i(Z),h.burst(G.model.root.position.x)};for(let[G,Z]of p<5?[[0,np],[2,[0.3,0]]]:[[0,np],[2,[0.5,0]],[3,[0.15,0]]]){let xe=ce([...Z],ne(G));Object.assign(xe,{mode:"slot",slot:G,isDemo:G===0})}return{update(G){if(A+=G,S=zf(S,G),M&&S<uv){M=!1;let he=new U(0,Xf,We.depth/2).project(l),Fe=c.getBoundingClientRect(),je=Fe.left+(he.x+1)/2*Fe.width,L=Fe.top+(1-he.y)/2*Fe.height;[0,420].forEach((T,H)=>window.setTimeout(()=>Qe(je+(H?24:-24),L),T))}if(w&&A>cv){w=!1;let he=J(qs(1,p));if(he!==void 0)ke(he)}gt=gt.filter((he)=>he(G));let Z=Bf(S),xe=0;for(let he of y)It(he,G);for(let he of[...x]){if(he.mode==="slot"||he.mode==="held"){let[Fe,je]=Of(he.angle);he.sides[0]+=Z*G*Fe,he.sides[1]+=Z*G*je,xe+=1}if(he.model.sides.set(...he.sides),!he.isDemo||he.mode!=="slot")continue;if(de(he)===0&&he.rest===0&&A>hv)st(he);else if(de(he)===1&&kf(he.sides))he.isDemo=!1,Ee(he)}return h.update(G,A,S),n(S,Z?Math.min(1,S)*(xe/p):0),S}}}var ap="/events/evelone-shashlik/smoke-puff.webp";var lp="/events/evelone-shashlik/spark.png";var cp="/events/evelone-shashlik/steel.webp";var hp="/events/evelone-shashlik/steel-normal.webp";var up="/events/evelone-shashlik/steel-rough.webp";var dp=Uc?4:5,bv=matchMedia("(pointer: coarse)").matches,Tv=Uc||bv?1.5:2,Xc=matchMedia("(prefers-reduced-motion: reduce)").matches,mp=30,Av=0.025,wv=1.5,fp=new U(0,1.15,1).normalize(),pp={wide:{side:0.96,top:0.86,bottom:0.98},tall:{side:0.98,top:0.62,bottom:0.94}},Ev=1.4;function Rv(e,r,l,c,h){let u=e/r,d=u<Ev,f=d?pp.tall:pp.wide;l.position.set(d?-0.17:-0.6,0,d?0.3:0.12),c.position.set(d?0.2:0.6,0,d?0.34:0.14);let p=new U(0,0.27,d?0.12:0.04),[m,g]=[We.width/2+0.01,We.depth/2],x=[...[-m,m].flatMap((P)=>[new U(P,0,-g),new U(P,0,g),new U(P,On+0.03,si.tipZ),new U(P,On+0.03,si.handleZ)]),...[-1,1].flatMap((P)=>[l.position.clone().add(new U(P*0.15,0.05,P*0.3)),c.position.clone().add(new U(P*0.16,0.03,P*0.27))])];h.aspect=u,h.position.copy(p).addScaledVector(fp,1),h.lookAt(p),h.updateMatrixWorld();let _=Math.tan(mp*Math.PI/360),y=x.map((P)=>P.applyMatrix4(h.matrixWorldInverse)),S=(P)=>{let[D,b,I]=[0,1/0,-1/0];for(let F of y){let W=P-1-F.z;D=Math.max(D,Math.abs(F.x)/W),b=Math.min(b,F.y/W),I=Math.max(I,F.y/W)}return{side:D,low:b,high:I}},A=({side:P,low:D,high:b})=>P<=_*u*f.side&&b-D<=_*(f.top+f.bottom),[v,M]=[0.5,30];for(let P=0;P<40;P++){let D=(v+M)/2;if(A(S(D)))M=D;else v=D}let{low:w,high:C}=S(M);h.position.copy(p).addScaledVector(fp,M),h.updateMatrixWorld();let R=(_*(f.top-f.bottom)/2-(C+w)/2)/_;h.setViewOffset(e,r,0,R*r/2,e,r),h.updateProjectionMatrix()}async function WT(e,r){let l=Math.min(devicePixelRatio,Tv),c=new Tc({antialias:l<2,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!0});c.setPixelRatio(l),c.outputColorSpace=wn,c.toneMapping=gr,c.shadowMap.enabled=!0,c.shadowMap.type=Oi;let h=c.domElement;h.className="ne-es-canvas",e.append(h);let u=new Ls,d=new Hs(c);u.environment=d.fromScene(new Ac,0.04).texture,u.environmentIntensity=0.35,d.dispose();let f=new Bs,p=async(ce,Se=!0)=>{let Ue=await f.loadAsync(ce);if(Se)Ue.colorSpace=wn;return Ue.anisotropy=4,Ue},m=new Nc,[g,x,_,y,S,A,v,M,w,C,R,P]=await Promise.all([p(cp),p(up,!1),p(hp,!1),p(If),p(Pf),p(Kf),p(Lf),p(ap),p(lp),p(Zf,!1),m.loadAsync(Cf),m.loadAsync(Jf)]),D=qf({color:g,rough:x,normal:_},y,S,C,dp);u.add(D.group);let b=new Nt;b.add(R.scene),b.rotation.y=-Math.PI/2;let I=new Nt;I.add(P.scene),I.scale.setScalar(1.1);for(let ce of[b,I])ce.traverse((Se)=>{Se.castShadow=!0,Se.receiveShadow=!0}),u.add(ce);u.add(new $o(13227775,4861984,0.5));let F=new Gs(16773600,1.1);F.position.set(-0.5,2.4,0.7),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),Object.assign(F.shadow.camera,{left:-1.1,right:1.1,top:1.1,bottom:-1.1,near:0.5,far:4.5}),F.shadow.bias=-0.0008,F.shadow.radius=4,u.add(F);let W=[-0.17,0.17].map((ce)=>{let Se=new ni(16738844,0,0.9,2);return Se.position.set(ce,Bn+0.05,0),u.add(Se),Se}),B=new ni(16742954,0,1.4,2);B.position.set(0,On+0.1,0.05),u.add(B);let q=$f(v,M,w,C,Xc);u.add(q.group);let se=new Ht(mp,1,0.05,20),N=()=>{let{clientWidth:ce,clientHeight:Se}=e;if(!ce||!Se)return;c.setSize(ce,Se,!1),Rv(ce,Se,b,I,se)};N(),new ResizeObserver(N).observe(e);let Q=op({scene:u,camera:se,canvas:h,fx:q,board:b,plate:I,atlas:A,slots:dp,isCalm:Xc,onServe:r}),ee=0,V=0,fe=0,J=0,ne=0,de=0,Ie=(ce)=>{if(ne+=1,ce>Av)J+=1;if(fe-de<wv)return;if(J>ne/3&&l>1)l=Math.max(1,l-0.5),c.setPixelRatio(l),N();J=ne=0,de=fe},ie=(ce)=>{let Se=Math.min(0.1,(ce-V)/1000);V=ce,fe+=Se,Ie(Se);let Ue=Q.update(Se),ke=Math.min(1,Math.max(0,(Ue-0.1)/0.7)),Ee=Math.max(0,Ue-1),st=Xc?1:1+Math.sin(fe*7.3)*0.06+Math.sin(fe*13.1+1)*0.05+Math.sin(fe*23.7)*0.03;D.coals.emissiveIntensity=(0.15+ke*1.5+Ee*2)*st,D.setTime(fe);for(let[Qe,qe]of W.entries())qe.intensity=(ke*0.012+Ee*0.02)*(Qe?st:2-st);B.intensity=(ke*0.01+Ee*0.02)*st,c.render(u,se),ee=requestAnimationFrame(ie)};return{setRunning(ce){if(ce===Boolean(ee))return;if(ce){V=performance.now(),ee=requestAnimationFrame(ie);return}cancelAnimationFrame(ee),ee=0,n(0,0)}}}export{WT as createScene};
