var sd=0,Mc=1,rd=2;var au=1,ad=2,Gn=3,mi=0,Kt=1,fn=2;var ui=0,fs=1,Fi=2,bc=3,Sc=4,od=5,Pi=100,ld=101,cd=102,wc=103,Tc=104,hd=200,ud=201,dd=202,fd=203,nl=204,il=205,pd=206,md=207,gd=208,yd=209,_d=210,vd=211,xd=212,Md=213,bd=214,Sd=0,wd=1,Td=2,da=3,Ed=4,Ad=5,Cd=6,Rd=7,ou=0,Pd=1,Ld=2,di=0,Id=1,Dd=2,Ud=3,Jl=4,Fd=5;var lu=300,gs=301,ys=302,sl=303,rl=304,Ha=306,tr=1e3,En=1001,al=1002,nn=1003,Ec=1004;var _o=1005;var dn=1006,Nd=1007;var nr=1008;var fi=1009,Od=1010,kd=1011,Kl=1012,cu=1013,li=1014,ci=1015,Ni=1016,hu=1017,uu=1018,Ii=1020,Bd=1021,An=1023,zd=1024,Vd=1025,Di=1026,_s=1027,Hd=1028,du=1029,Gd=1030,fu=1031,pu=1033,vo=33776,xo=33777,Mo=33778,bo=33779,Ac=35840,Cc=35841,Rc=35842,Pc=35843,Wd=36196,Lc=37492,Ic=37496,Dc=37808,Uc=37809,Fc=37810,Nc=37811,Oc=37812,kc=37813,Bc=37814,zc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,$c=37820,Xc=37821,So=36492,qc=36494,Yc=36495,$d=36283,Zc=36284,Jc=36285,Kc=36286;var fa=2300,pa=2301,wo=2302,jc=2400,Qc=2401,eh=2402;var mu=3e3,Ui=3001,Xd=3200,qd=3201,gu=0,Yd=1,pn="",Ft="srgb",qn="srgb-linear",jl="display-p3",Ga="display-p3-linear",ma="linear",Ct="srgb",ga="rec709",ya="p3";var Wi=7680;var th=519,Zd=512,Jd=513,Kd=514,jd=515,Qd=516,ef=517,tf=518,nf=519,ol=35044;var nh="300 es",ll=1035,$n=2e3,_a=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,cl=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function sf(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function ih(i){return(i&i-1)===0&&i!==0}function hl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],g=n[5],y=n[8],v=s[0],h=s[3],p=s[6],E=s[1],_=s[4],w=s[7],T=s[2],A=s[5],L=s[8];return r[0]=a*v+o*E+l*T,r[3]=a*h+o*_+l*A,r[6]=a*p+o*w+l*L,r[1]=c*v+u*E+f*T,r[4]=c*h+u*_+f*A,r[7]=c*p+u*w+f*L,r[2]=d*v+g*E+y*T,r[5]=d*h+g*_+y*A,r[8]=d*p+g*w+y*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,g=c*r-a*l,y=t*f+n*d+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new ut;function yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=va("canvas");return i.style.display="block",i}var sh={};function Ks(i){i in sh||(sh[i]=!0,console.warn(i))}var rh=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ah=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rr={[qn]:{transfer:ma,primaries:ga,toReference:i=>i,fromReference:i=>i},[Ft]:{transfer:Ct,primaries:ga,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ga]:{transfer:ma,primaries:ya,toReference:i=>i.applyMatrix3(ah),fromReference:i=>i.applyMatrix3(rh)},[jl]:{transfer:Ct,primaries:ya,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ah),fromReference:i=>i.applyMatrix3(rh).convertLinearToSRGB()}},af=new Set([qn,Ga]),Mt={enabled:!0,_workingColorSpace:qn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!af.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Rr[e].toReference,s=Rr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Rr[i].primaries},getTransfer:function(i){return i===pn?ma:Rr[i].transfer}};function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,xa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=va("canvas")),$i.width=e.width,$i.height=e.height;let n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},of=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Xn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,gn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=dn,a=nr,o=An,l=fi,c=i.DEFAULT_ANISOTROPY,u=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Xn(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ui?Ft:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ft?Ui:mu}set encoding(e){Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ui?Ft:pn}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=lu;gn.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],g=l[5],y=l[9],v=l[2],h=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(y-h)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(y+h)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,w=(g+1)/2,T=(p+1)/2,A=(u+d)/4,L=(f+v)/4,k=(y+h)/4;return _>w&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=L/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=k/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=L/r,s=k/r),this.set(n,s,r,t),this}let E=Math.sqrt((h-y)*(h-y)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(h-y)/E,this.y=(f-v)/E,this.z=(d-u)/E,this.w=Math.acos((c+g+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Ks("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ui?Ft:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dl=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],y=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=g,e[t+2]=y,e[t+3]=v;return}if(f!==v||l!==d||c!==g||u!==y){let h=1-o,p=l*d+c*g+u*y+f*v,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,p*E);h=Math.sin(h*A)/T,o=Math.sin(o*A)/T}let w=o*E;if(l=l*h+d*w,c=c*h+g*w,u=u*h+y*w,f=f*h+v*w,h===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],g=r[a+2],y=r[a+3];return e[t]=o*y+u*f+l*g-c*d,e[t+1]=l*y+u*d+c*f-o*g,e[t+2]=c*y+u*g+o*d-l*f,e[t+3]=u*y-o*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),g=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*g*y,this._y=c*g*f-d*u*y,this._z=c*u*y+d*g*f,this._w=c*u*f-d*g*y;break;case"YXZ":this._x=d*u*f+c*g*y,this._y=c*g*f-d*u*y,this._z=c*u*y-d*g*f,this._w=c*u*f+d*g*y;break;case"ZXY":this._x=d*u*f-c*g*y,this._y=c*g*f+d*u*y,this._z=c*u*y+d*g*f,this._w=c*u*f-d*g*y;break;case"ZYX":this._x=d*u*f-c*g*y,this._y=c*g*f+d*u*y,this._z=c*u*y-d*g*f,this._w=c*u*f+d*g*y;break;case"YZX":this._x=d*u*f+c*g*y,this._y=c*g*f+d*u*y,this._z=c*u*y-d*g*f,this._w=c*u*f-d*g*y;break;case"XZY":this._x=d*u*f-c*g*y,this._y=c*g*f-d*u*y,this._z=c*u*y+d*g*f,this._w=c*u*f+d*g*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new N,oh=new Rn,Yn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Lr.subVectors(this.max,zs),Xi.subVectors(e.a,zs),qi.subVectors(e.b,zs),Yi.subVectors(e.c,zs),ii.subVectors(qi,Xi),si.subVectors(Yi,qi),Ti.subVectors(Xi,Yi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ti.z,Ti.y,ii.z,0,-ii.x,si.z,0,-si.x,Ti.z,0,-Ti.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ti.y,Ti.x,0];return!Po(t,Xi,qi,Yi,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Po(t,Xi,qi,Yi,Lr))?!1:(Ir.crossVectors(ii,si),t=[Ir.x,Ir.y,Ir.z],Po(t,Xi,qi,Yi,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new N,new N,new N,new N,new N,new N,new N,new N],bn=new N,Pr=new Yn,Xi=new N,qi=new N,Yi=new N,ii=new N,si=new N,Ti=new N,zs=new N,Lr=new N,Ir=new N,Ei=new N;function Po(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cf=new Yn,Vs=new N,Lo=new N,Zn=class{constructor(e=new N,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Lo)),this.expandByPoint(Vs.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new N,Io=new N,Dr=new N,ri=new N,Do=new N,Ur=new N,Uo=new N,vs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Io.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Io);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Dr),o=ri.dot(this.direction),l=-ri.dot(Dr),c=ri.lengthSq(),u=Math.abs(1-a*a),f,d,g,y;if(u>0)if(f=a*l-o,d=a*o-l,y=r*u,f>=0)if(d>=-y)if(d<=y){let v=1/u;f*=v,d*=v,g=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d<=-y?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=y?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Io).addScaledVector(Dr,d),g}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){Do.subVectors(t,e),Ur.subVectors(n,e),Uo.crossVectors(Do,Ur);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);let l=o*this.direction.dot(Ur.crossVectors(ri,Ur));if(l<0)return null;let c=o*this.direction.dot(Do.cross(ri));if(c<0||l+c>a)return null;let u=-o*ri.dot(Uo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class i{constructor(e,t,n,s,r,a,o,l,c,u,f,d,g,y,v,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,d,g,y,v,h)}set(e,t,n,s,r,a,o,l,c,u,f,d,g,y,v,h){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=g,p[7]=y,p[11]=v,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,g=a*f,y=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=g+y*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=y+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,g=l*f,y=c*u,v=c*f;t[0]=d+v*o,t[4]=y*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=g*o-y,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,g=l*f,y=c*u,v=c*f;t[0]=d-v*o,t[4]=-a*f,t[8]=y+g*o,t[1]=g+y*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,g=a*f,y=o*u,v=o*f;t[0]=l*u,t[4]=y*c-g,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=g*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,y=o*l,v=o*c;t[0]=l*u,t[4]=v-d*f,t[8]=y*f+g,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*f+y,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*l,g=a*c,y=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=a*u,t[9]=g*f-y,t[2]=y*f-g,t[6]=o*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,uf)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),Fr.crossVectors(cn,ai),s[0]=ai.x,s[4]=Fr.x,s[8]=cn.x,s[1]=ai.y,s[5]=Fr.y,s[9]=cn.y,s[2]=ai.z,s[6]=Fr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],g=n[13],y=n[2],v=n[6],h=n[10],p=n[14],E=n[3],_=n[7],w=n[11],T=n[15],A=s[0],L=s[4],k=s[8],b=s[12],C=s[1],B=s[5],j=s[9],Y=s[13],U=s[2],$=s[6],ee=s[10],re=s[14],le=s[3],G=s[7],he=s[11],I=s[15];return r[0]=a*A+o*C+l*U+c*le,r[4]=a*L+o*B+l*$+c*G,r[8]=a*k+o*j+l*ee+c*he,r[12]=a*b+o*Y+l*re+c*I,r[1]=u*A+f*C+d*U+g*le,r[5]=u*L+f*B+d*$+g*G,r[9]=u*k+f*j+d*ee+g*he,r[13]=u*b+f*Y+d*re+g*I,r[2]=y*A+v*C+h*U+p*le,r[6]=y*L+v*B+h*$+p*G,r[10]=y*k+v*j+h*ee+p*he,r[14]=y*b+v*Y+h*re+p*I,r[3]=E*A+_*C+w*U+T*le,r[7]=E*L+_*B+w*$+T*G,r[11]=E*k+_*j+w*ee+T*he,r[15]=E*b+_*Y+w*re+T*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],g=e[14],y=e[3],v=e[7],h=e[11],p=e[15];return y*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*g-n*l*g)+v*(+t*l*g-t*c*d+r*a*d-s*a*g+s*c*u-r*l*u)+h*(+t*c*f-t*o*g-r*a*f+n*a*g+r*o*u-n*c*u)+p*(-s*o*u-t*l*f+t*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],g=e[11],y=e[12],v=e[13],h=e[14],p=e[15],E=f*h*c-v*d*c+v*l*g-o*h*g-f*l*p+o*d*p,_=y*d*c-u*h*c-y*l*g+a*h*g+u*l*p-a*d*p,w=u*v*c-y*f*c+y*o*g-a*v*g-u*o*p+a*f*p,T=y*f*l-u*v*l-y*o*d+a*v*d+u*o*h-a*f*h,A=t*E+n*_+s*w+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=E*L,e[1]=(v*d*r-f*h*r-v*s*g+n*h*g+f*s*p-n*d*p)*L,e[2]=(o*h*r-v*l*r+v*s*c-n*h*c-o*s*p+n*l*p)*L,e[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*g-n*l*g)*L,e[4]=_*L,e[5]=(u*h*r-y*d*r+y*s*g-t*h*g-u*s*p+t*d*p)*L,e[6]=(y*l*r-a*h*r-y*s*c+t*h*c+a*s*p-t*l*p)*L,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*g+t*l*g)*L,e[8]=w*L,e[9]=(y*f*r-u*v*r-y*n*g+t*v*g+u*n*p-t*f*p)*L,e[10]=(a*v*r-y*o*r+y*n*c-t*v*c-a*n*p+t*o*p)*L,e[11]=(u*o*r-a*f*r-u*n*c+t*f*c+a*n*g-t*o*g)*L,e[12]=T*L,e[13]=(u*v*s-y*f*s+y*n*d-t*v*d-u*n*h+t*f*h)*L,e[14]=(y*o*s-a*v*s-y*n*l+t*v*l+a*n*h-t*o*h)*L,e[15]=(a*f*s-u*o*s+u*n*l-t*f*l-a*n*d+t*o*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,g=r*u,y=r*f,v=a*u,h=a*f,p=o*f,E=l*c,_=l*u,w=l*f,T=n.x,A=n.y,L=n.z;return s[0]=(1-(v+p))*T,s[1]=(g+w)*T,s[2]=(y-_)*T,s[3]=0,s[4]=(g-w)*A,s[5]=(1-(d+p))*A,s[6]=(h+E)*A,s[7]=0,s[8]=(y+_)*L,s[9]=(h-E)*L,s[10]=(1-(d+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,u=1/a,f=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,t.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$n){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(o===$n)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_a)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n){let l=this.elements,c=1/(t-e),u=1/(n-s),f=1/(a-r),d=(t+e)*c,g=(n+s)*u,y,v;if(o===$n)y=(a+r)*f,v=-2*f;else if(o===_a)y=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new N,Sn=new vt,hf=new N(0,0,0),uf=new N(1,1,1),ai=new N,Fr=new N,cn=new N,lh=new vt,ch=new Rn,xs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},df=0,hh=new N,Ji=new Rn,zn=new vt,Nr=new N,Hs=new N,ff=new N,pf=new Rn,uh=new N(1,0,0),dh=new N(0,1,0),fh=new N(0,0,1),mf={type:"added"},gf={type:"removed"},$t=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new xs,n=new Rn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new ut}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nr.copy(e):Nr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Hs,Nr,this.up):zn.lookAt(Nr,Hs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(zn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(mf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let s=0,r=this.children.length;s<r;s++){let a=this.children[s].getObjectsByProperty(e,t);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),g=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new N(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new N,Vn=new N,Fo=new N,Hn=new N,Ki=new N,ji=new N,ph=new N,No=new N,Oo=new N,ko=new N,Or=!1,hi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Vn.subVectors(n,t),Fo.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Vn),l=wn.dot(Fo),c=Vn.dot(Vn),u=Vn.dot(Fo),f=a*c-o*o;if(f===0)return r.set(-2,-1,-1);let d=1/f,g=(c*l-o*u)*d,y=(a*u-o*l)*d;return r.set(1-g-y,y,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn),Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getUV(e,t,n,s,r,a,o,l){return Or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Or=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hn),l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Vn.subVectors(e,t),wn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),wn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Or=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),ji.subVectors(r,n),No.subVectors(e,n);let l=Ki.dot(No),c=ji.dot(No);if(l<=0&&c<=0)return t.copy(n);Oo.subVectors(e,s);let u=Ki.dot(Oo),f=ji.dot(Oo);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ki,a);ko.subVectors(e,r);let g=Ki.dot(ko),y=ji.dot(ko);if(y>=0&&g<=y)return t.copy(r);let v=g*c-l*y;if(v<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(ji,o);let h=u*y-g*f;if(h<=0&&f-u>=0&&g-y>=0)return ph.subVectors(r,s),o=(f-u)/(f-u+(g-y)),t.copy(s).addScaledVector(ph,o);let p=1/(h+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Ki,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=sf(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Mt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Gt(Zt.r*255,0,255))*65536+Math.round(Gt(Zt.g*255,0,255))*256+Math.round(Gt(Zt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Ft){Mt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(kr);let n=To(oi.h,kr.h,t),s=To(oi.s,kr.s,t),r=To(oi.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new tt;tt.NAMES=_u;var yf=0,Un=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=fs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new N,Br=new xe,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ol,this.updateRange={offset:0,count:-1},this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}};var Sa=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var _f=0,un=new vt,zo=new $t,Qi=new N,hn=new Yn,Gs=new Yn,Ht=new N,Nt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?wa:Sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new At(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(hn.min,Gs.min),hn.expandByPoint(Ht),Ht.addVectors(hn.max,Gs.max),hn.expandByPoint(Ht)):(hn.expandByPoint(Gs.min),hn.expandByPoint(Gs.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ht.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(e,c),Ht.add(Qi)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let C=0;C<o;C++)c[C]=new N,u[C]=new N;let f=new N,d=new N,g=new N,y=new xe,v=new xe,h=new xe,p=new N,E=new N;function _(C,B,j){f.fromArray(s,C*3),d.fromArray(s,B*3),g.fromArray(s,j*3),y.fromArray(a,C*2),v.fromArray(a,B*2),h.fromArray(a,j*2),d.sub(f),g.sub(f),v.sub(y),h.sub(y);let Y=1/(v.x*h.y-h.x*v.y);isFinite(Y)&&(p.copy(d).multiplyScalar(h.y).addScaledVector(g,-v.y).multiplyScalar(Y),E.copy(g).multiplyScalar(v.x).addScaledVector(d,-h.x).multiplyScalar(Y),c[C].add(p),c[B].add(p),c[j].add(p),u[C].add(E),u[B].add(E),u[j].add(E))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let C=0,B=w.length;C<B;++C){let j=w[C],Y=j.start,U=j.count;for(let $=Y,ee=Y+U;$<ee;$+=3)_(n[$+0],n[$+1],n[$+2])}let T=new N,A=new N,L=new N,k=new N;function b(C){L.fromArray(r,C*3),k.copy(L);let B=c[C];T.copy(B),T.sub(L.multiplyScalar(L.dot(B))).normalize(),A.crossVectors(k,B);let Y=A.dot(u[C])<0?-1:1;l[C*4]=T.x,l[C*4+1]=T.y,l[C*4+2]=T.z,l[C*4+3]=Y}for(let C=0,B=w.length;C<B;++C){let j=w[C],Y=j.start,U=j.count;for(let $=Y,ee=Y+U;$<ee;$+=3)b(n[$+0]),b(n[$+1]),b(n[$+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let d=0,g=e.count;d<g;d+=3){let y=e.getX(d+0),v=e.getX(d+1),h=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,h),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),g=0,y=0;for(let v=0,h=l.length;v<h;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let p=0;p<u;p++)d[y++]=c[g++]}return new Wt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mh=new vt,Ai=new vs,zr=new Zn,gh=new N,es=new N,ts=new N,ns=new N,Vo=new N,Vr=new N,Hr=new xe,Gr=new xe,Wr=new xe,yh=new N,_h=new N,vh=new N,$r=new N,Xr=new N,pt=class extends $t{constructor(e=new Nt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Vo.fromBufferAttribute(f,e),a?Vr.addScaledVector(Vo,u):Vr.addScaledVector(Vo.sub(t),u))}t.add(Vr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(zr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(zr,gh)===null||Ai.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=d.length;y<v;y++){let h=d[y],p=a[h.materialIndex],E=Math.max(h.start,g.start),_=Math.min(o.count,Math.min(h.start+h.count,g.start+g.count));for(let w=E,T=_;w<T;w+=3){let A=o.getX(w),L=o.getX(w+1),k=o.getX(w+2);s=qr(this,p,e,n,c,u,f,A,L,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let h=y,p=v;h<p;h+=3){let E=o.getX(h),_=o.getX(h+1),w=o.getX(h+2);s=qr(this,a,e,n,c,u,f,E,_,w),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,v=d.length;y<v;y++){let h=d[y],p=a[h.materialIndex],E=Math.max(h.start,g.start),_=Math.min(l.count,Math.min(h.start+h.count,g.start+g.count));for(let w=E,T=_;w<T;w+=3){let A=w,L=w+1,k=w+2;s=qr(this,p,e,n,c,u,f,A,L,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let h=y,p=v;h<p;h+=3){let E=h,_=h+1,w=h+2;s=qr(this,a,e,n,c,u,f,E,_,w),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function vf(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,es),i.getVertexPosition(l,ts),i.getVertexPosition(c,ns);let u=vf(i,e,t,n,es,ts,ns,$r);if(u){s&&(Hr.fromBufferAttribute(s,o),Gr.fromBufferAttribute(s,l),Wr.fromBufferAttribute(s,c),u.uv=hi.getInterpolation($r,es,ts,ns,Hr,Gr,Wr,new xe)),r&&(Hr.fromBufferAttribute(r,o),Gr.fromBufferAttribute(r,l),Wr.fromBufferAttribute(r,c),u.uv1=hi.getInterpolation($r,es,ts,ns,Hr,Gr,Wr,new xe),u.uv2=u.uv1),a&&(yh.fromBufferAttribute(a,o),_h.fromBufferAttribute(a,l),vh.fromBufferAttribute(a,c),u.normal=hi.getInterpolation($r,es,ts,ns,yh,_h,vh,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};hi.getNormal(es,ts,ns,f.normal),u.face=f}return u}var Fn=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,g=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(f,2));function y(v,h,p,E,_,w,T,A,L,k,b){let C=w/L,B=T/k,j=w/2,Y=T/2,U=A/2,$=L+1,ee=k+1,re=0,le=0,G=new N;for(let he=0;he<ee;he++){let I=he*B-Y;for(let te=0;te<$;te++){let Ee=te*C-j;G[v]=Ee*E,G[h]=I*_,G[p]=U,c.push(G.x,G.y,G.z),G[v]=0,G[h]=0,G[p]=A>0?1:-1,u.push(G.x,G.y,G.z),f.push(te/L),f.push(1-he/k),re+=1}}for(let he=0;he<k;he++)for(let I=0;I<L;I++){let te=d+I+$*he,Ee=d+I+$*(he+1),ge=d+(I+1)+$*(he+1),de=d+(I+1)+$*he;l.push(te,Ee,de),l.push(Ee,ge,de),le+=6}o.addGroup(g,le,b),g+=le,d+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){return i.getRenderTarget()===null?i.outputColorSpace:Mt.workingColorSpace}var Mf={clone:Ms,merge:tn},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ta=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jt=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,fl=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Jt(is,ss,e,t);r.layers=this.layers,this.add(r);let a=new Jt(is,ss,e,t);a.layers=this.layers,this.add(a);let o=new Jt(is,ss,e,t);o.layers=this.layers,this.add(o);let l=new Jt(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new Jt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,g),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ea=class extends gn{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Ks("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ui?Ft:pn),this.texture=new Ea(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ui});r.uniforms.tEquirect.value=t;let a=new pt(s,r),o=t.minFilter;return t.minFilter===nr&&(t.minFilter=dn),new fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ho=new N,wf=new N,Tf=new ut,Tn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ho.subVectors(n,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tf.getNormalMatrix(e),s=this.coplanarPoint(Ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Zn,Yr=new N,sr=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],g=s[8],y=s[9],v=s[10],h=s[11],p=s[12],E=s[13],_=s[14],w=s[15];if(n[0].setComponents(l-r,d-c,h-g,w-p).normalize(),n[1].setComponents(l+r,d+c,h+g,w+p).normalize(),n[2].setComponents(l+a,d+u,h+y,w+E).normalize(),n[3].setComponents(l-a,d-u,h-y,w-E).normalize(),n[4].setComponents(l-o,d-f,h-v,w-_).normalize(),t===$n)n[5].setComponents(l+o,d+f,h+v,w+_).normalize();else if(t===_a)n[5].setComponents(o,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ef(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,u){let f=c.array,d=c.usage,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,d),c.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,f){let d=u.array,g=u.updateRange;i.bindBuffer(f,c),g.count===-1?i.bufferSubData(f,0,d):(t?i.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):i.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);f===void 0?n.set(c,s(c,u)):f.version<c.version&&(r(f.buffer,c,u),f.version=c.version)}return{get:a,remove:o,update:l}}var yi=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,g=[],y=[],v=[],h=[];for(let p=0;p<u;p++){let E=p*d-a;for(let _=0;_<c;_++){let w=_*f-r;y.push(w,-E,0),v.push(0,0,1),h.push(_/o),h.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let _=E+c*p,w=E+c*(p+1),T=E+1+c*(p+1),A=E+1+c*p;g.push(_,w,A),g.push(w,T,A)}this.setIndex(g),this.setAttribute("position",new At(y,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Yf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jf=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,_p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,wp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,zp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Im=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,Bm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,Vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Gm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ym=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Zm=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Jm=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,eg=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ng=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,ig=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ct={alphahash_fragment:Af,alphahash_pars_fragment:Cf,alphamap_fragment:Rf,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:If,aomap_fragment:Df,aomap_pars_fragment:Uf,begin_vertex:Ff,beginnormal_vertex:Nf,bsdfs:Of,iridescence_fragment:kf,bumpmap_pars_fragment:Bf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Gf,color_fragment:Wf,color_pars_fragment:$f,color_pars_vertex:Xf,color_vertex:qf,common:Yf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:yp,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:Mp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Tp,lights_fragment_maps:Ep,lights_fragment_end:Ap,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Fp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Op,morphcolor_vertex:kp,morphnormal_vertex:Bp,morphtarget_pars_vertex:zp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:$p,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Kp,opaque_fragment:jp,packing:Qp,premultiplied_alpha_fragment:em,project_vertex:tm,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:dm,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:ym,transmission_fragment:_m,transmission_pars_fragment:vm,uv_pars_fragment:xm,uv_pars_vertex:Mm,uv_vertex:bm,worldpos_vertex:Sm,background_vert:wm,background_frag:Tm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Lm,distanceRGBA_vert:Im,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Fm,linedashed_vert:Nm,linedashed_frag:Om,meshbasic_vert:km,meshbasic_frag:Bm,meshlambert_vert:zm,meshlambert_frag:Vm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:$m,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:Jm,meshtoon_frag:Km,points_vert:jm,points_frag:Qm,shadow_vert:eg,shadow_frag:tg,sprite_vert:ng,sprite_frag:ig},Le={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Dn={basic:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new tt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:tn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:tn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new tt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:tn([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:tn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:tn([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:tn([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:tn([Le.common,Le.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:tn([Le.lights,Le.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Dn.physical={uniforms:tn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Zr={r:0,b:0,g:0};function sg(i,e,t,n,s,r,a){let o=new tt(0),l=r===!0?0:1,c,u,f=null,d=0,g=null;function y(h,p){let E=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ha)?(u===void 0&&(u=new pt(new Fn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ms(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Mt.getTransfer(_.colorSpace)!==Ct,(f!==_||d!==_.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,g=i.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new pt(new yi(2,2),new an({name:"BackgroundMaterial",uniforms:Ms(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(_.colorSpace)!==Ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,g=i.toneMapping),c.layers.enableAll(),h.unshift(c,c.geometry,c.material,0,0,null))}function v(h,p){h.getRGB(Zr,vu(i)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(h,p=1){o.set(h),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(h){l=h,v(o,l)},render:y}}function rg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=h(null),c=l,u=!1;function f(U,$,ee,re,le){let G=!1;if(a){let he=v(re,ee,$);c!==he&&(c=he,g(c.object)),G=p(U,re,ee,le),G&&E(U,re,ee,le)}else{let he=$.wireframe===!0;(c.geometry!==re.id||c.program!==ee.id||c.wireframe!==he)&&(c.geometry=re.id,c.program=ee.id,c.wireframe=he,G=!0)}le!==null&&t.update(le,i.ELEMENT_ARRAY_BUFFER),(G||u)&&(u=!1,k(U,$,ee,re),le!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(le).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function y(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,$,ee){let re=ee.wireframe===!0,le=o[U.id];le===void 0&&(le={},o[U.id]=le);let G=le[$.id];G===void 0&&(G={},le[$.id]=G);let he=G[re];return he===void 0&&(he=h(d()),G[re]=he),he}function h(U){let $=[],ee=[],re=[];for(let le=0;le<s;le++)$[le]=0,ee[le]=0,re[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:ee,attributeDivisors:re,object:U,attributes:{},index:null}}function p(U,$,ee,re){let le=c.attributes,G=$.attributes,he=0,I=ee.getAttributes();for(let te in I)if(I[te].location>=0){let ge=le[te],de=G[te];if(de===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(de=U.instanceColor)),ge===void 0||ge.attribute!==de||de&&ge.data!==de.data)return!0;he++}return c.attributesNum!==he||c.index!==re}function E(U,$,ee,re){let le={},G=$.attributes,he=0,I=ee.getAttributes();for(let te in I)if(I[te].location>=0){let ge=G[te];ge===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor));let de={};de.attribute=ge,ge&&ge.data&&(de.data=ge.data),le[te]=de,he++}c.attributes=le,c.attributesNum=he,c.index=re}function _(){let U=c.newAttributes;for(let $=0,ee=U.length;$<ee;$++)U[$]=0}function w(U){T(U,0)}function T(U,$){let ee=c.newAttributes,re=c.enabledAttributes,le=c.attributeDivisors;ee[U]=1,re[U]===0&&(i.enableVertexAttribArray(U),re[U]=1),le[U]!==$&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,$),le[U]=$)}function A(){let U=c.newAttributes,$=c.enabledAttributes;for(let ee=0,re=$.length;ee<re;ee++)$[ee]!==U[ee]&&(i.disableVertexAttribArray(ee),$[ee]=0)}function L(U,$,ee,re,le,G,he){he===!0?i.vertexAttribIPointer(U,$,ee,le,G):i.vertexAttribPointer(U,$,ee,re,le,G)}function k(U,$,ee,re){if(n.isWebGL2===!1&&(U.isInstancedMesh||re.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let le=re.attributes,G=ee.getAttributes(),he=$.defaultAttributeValues;for(let I in G){let te=G[I];if(te.location>=0){let Ee=le[I];if(Ee===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),Ee!==void 0){let ge=Ee.normalized,de=Ee.itemSize,Ie=t.get(Ee);if(Ie===void 0)continue;let Ae=Ie.buffer,Fe=Ie.type,ze=Ie.bytesPerElement,He=n.isWebGL2===!0&&(Fe===i.INT||Fe===i.UNSIGNED_INT||Ee.gpuType===cu);if(Ee.isInterleavedBufferAttribute){let De=Ee.data,D=De.stride,Se=Ee.offset;if(De.isInstancedInterleavedBuffer){for(let ie=0;ie<te.locationSize;ie++)T(te.location+ie,De.meshPerAttribute);U.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let ie=0;ie<te.locationSize;ie++)w(te.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let ie=0;ie<te.locationSize;ie++)L(te.location+ie,de/te.locationSize,Fe,ge,D*ze,(Se+de/te.locationSize*ie)*ze,He)}else{if(Ee.isInstancedBufferAttribute){for(let De=0;De<te.locationSize;De++)T(te.location+De,Ee.meshPerAttribute);U.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let De=0;De<te.locationSize;De++)w(te.location+De);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let De=0;De<te.locationSize;De++)L(te.location+De,de/te.locationSize,Fe,ge,de*ze,de/te.locationSize*De*ze,He)}}else if(he!==void 0){let ge=he[I];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(te.location,ge);break;case 3:i.vertexAttrib3fv(te.location,ge);break;case 4:i.vertexAttrib4fv(te.location,ge);break;default:i.vertexAttrib1fv(te.location,ge)}}}}A()}function b(){j();for(let U in o){let $=o[U];for(let ee in $){let re=$[ee];for(let le in re)y(re[le].object),delete re[le];delete $[ee]}delete o[U]}}function C(U){if(o[U.id]===void 0)return;let $=o[U.id];for(let ee in $){let re=$[ee];for(let le in re)y(re[le].object),delete re[le];delete $[ee]}delete o[U.id]}function B(U){for(let $ in o){let ee=o[$];if(ee[U.id]===void 0)continue;let re=ee[U.id];for(let le in re)y(re[le].object),delete re[le];delete ee[U.id]}}function j(){Y(),u=!0,c!==l&&(c=l,g(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:j,resetDefaultState:Y,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfProgram:B,initAttributes:_,enableAttribute:w,disableUnusedAttributes:A}}function ag(i,e,t,n){let s=n.isWebGL2,r;function a(c){r=c}function o(c,u){i.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,c,u,f),t.update(u,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function og(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),h=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,w=a||e.has("OES_texture_float"),T=_&&w,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:h,maxVaryings:p,maxFragmentUniforms:E,vertexTextures:_,floatFragmentTextures:w,floatVertexTextures:T,maxSamples:A}}function lg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,g){let y=f.clippingPlanes,v=f.clipIntersection,h=f.clipShadows,p=i.get(f);if(!s||y===null||y.length===0||r&&!h)r?u(null):c();else{let E=r?0:n,_=E*4,w=p.clippingState||null;l.value=w,w=u(y,d,_,g);for(let T=0;T!==_;++T)w[T]=t[T];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,g,y){let v=f!==null?f.length:0,h=null;if(v!==0){if(h=l.value,y!==!0||h===null){let p=g+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(h===null||h.length<p)&&(h=new Float32Array(p));for(let _=0,w=g;_!==v;++_,w+=4)a.copy(f[_]).applyMatrix4(E,o),a.normal.toArray(h,w),h[w+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,h}}function cg(i){let e=new WeakMap;function t(a,o){return o===sl?a.mapping=gs:o===rl&&(a.mapping=ys),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){let o=a.mapping;if(o===sl||o===rl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pl(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var bs=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},us=4,xh=[.125,.215,.35,.446,.526,.582],Li=20,Go=new bs,Mh=new tt,Wo=null,$o=0,Xo=0,Ri=(1+Math.sqrt(5))/2,rs=1/Ri,bh=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Ri,rs),new N(0,Ri,-rs),new N(rs,0,Ri),new N(-rs,0,Ri),new N(Ri,rs,0),new N(-Ri,rs,0)],Ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,$o,Xo),e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ni,format:An,colorSpace:qn,depthBuffer:!1},s=Sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(r)),this._blurMaterial=ug(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s){let o=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Mh),u.toneMapping=di,u.autoClear=!1;let g=new rn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),y=new pt(new Fn,g),v=!1,h=e.background;h?h.isColor&&(g.color.copy(h),e.background=null,v=!0):(g.color.copy(Mh),v=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Jr(s,E*_,p>2?_:0,_,_),u.setRenderTarget(s),v&&u.render(y,o),u.render(e,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gs||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Jr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bh[(s-1)%bh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new pt(this._lodPlanes[s],c),d=c.uniforms,g=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Li-1),v=r/y,h=isFinite(r)?1+Math.floor(u*v):Li;h>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Li}`);let p=[],E=0;for(let L=0;L<Li;++L){let k=L/v,b=Math.exp(-k*k/2);p.push(b),L===0?E+=b:L<h&&(E+=2*b)}for(let L=0;L<p.length;L++)p[L]=p[L]/E;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=y,d.mipInt.value=_-n;let w=this._sizeLods[s],T=3*w*(s>_-us?s-_+us:0),A=4*(this._cubeSize-w);Jr(t,T,A,3*w,2*w),l.setRenderTarget(t),l.render(f,Go)}};function hg(i){let e=[],t=[],n=[],s=i,r=i-us+1+xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-us?l=xh[a-i+us-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],g=6,y=6,v=3,h=2,p=1,E=new Float32Array(v*y*g),_=new Float32Array(h*y*g),w=new Float32Array(p*y*g);for(let A=0;A<g;A++){let L=A%3*2/3-1,k=A>2?0:-1,b=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];E.set(b,v*y*A),_.set(d,h*y*A);let C=[A,A,A,A,A,A];w.set(C,p*y*A)}let T=new Nt;T.setAttribute("position",new Wt(E,v)),T.setAttribute("uv",new Wt(_,h)),T.setAttribute("faceIndex",new Wt(w,p)),e.push(T),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sh(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ug(i,e,t){let n=new Float32Array(Li),s=new N(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function wh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Th(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===sl||l===rl,u=l===gs||l===ys;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=e.get(o);return t===null&&(t=new Ss(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),e.set(o,f),f.texture}else{if(e.has(o))return e.get(o).texture;{let f=o.image;if(c&&f&&f.height>0||u&&f&&s(f)){t===null&&(t=new Ss(i));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);for(let y in d.morphAttributes){let v=d.morphAttributes[y];for(let h=0,p=v.length;h<p;h++)e.remove(v[h])}d.removeEventListener("dispose",a),delete s[d.id];let g=r.get(d);g&&(e.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let y in d)e.update(d[y],i.ARRAY_BUFFER);let g=f.morphAttributes;for(let y in g){let v=g[y];for(let h=0,p=v.length;h<p;h++)e.update(v[h],i.ARRAY_BUFFER)}}function c(f){let d=[],g=f.index,y=f.attributes.position,v=0;if(g!==null){let E=g.array;v=g.version;for(let _=0,w=E.length;_<w;_+=3){let T=E[_+0],A=E[_+1],L=E[_+2];d.push(T,A,A,L,L,T)}}else if(y!==void 0){let E=y.array;v=y.version;for(let _=0,w=E.length/3-1;_<w;_+=3){let T=_+0,A=_+1,L=_+2;d.push(T,A,A,L,L,T)}}else return;let h=new(yu(d)?wa:Sa)(d,1);h.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,h)}function u(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function mg(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function u(d,g){i.drawElements(r,g,o,d*l),t.update(g,r,1)}function f(d,g,y){if(y===0)return;let v,h;if(s)v=i,h="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[h](r,g,o,d*l,y),t.update(g,r,y)}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=f}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,e){return i[0]-e[0]}function _g(i,e){return Math.abs(e[1])-Math.abs(i[1])}function vg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Et,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,f){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=g!==void 0?g.length:0,v=r.get(u);if(v===void 0||v.count!==y){let U=function(){j.dispose(),r.delete(u),u.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();let E=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],L=u.morphAttributes.color||[],k=0;E===!0&&(k=1),_===!0&&(k=2),w===!0&&(k=3);let b=u.attributes.position.count*k,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let B=new Float32Array(b*C*4*y),j=new ba(B,b,C,y);j.type=ci,j.needsUpdate=!0;let Y=k*4;for(let $=0;$<y;$++){let ee=T[$],re=A[$],le=L[$],G=b*C*4*$;for(let he=0;he<ee.count;he++){let I=he*Y;E===!0&&(a.fromBufferAttribute(ee,he),B[G+I+0]=a.x,B[G+I+1]=a.y,B[G+I+2]=a.z,B[G+I+3]=0),_===!0&&(a.fromBufferAttribute(re,he),B[G+I+4]=a.x,B[G+I+5]=a.y,B[G+I+6]=a.z,B[G+I+7]=0),w===!0&&(a.fromBufferAttribute(le,he),B[G+I+8]=a.x,B[G+I+9]=a.y,B[G+I+10]=a.z,B[G+I+11]=le.itemSize===4?a.w:1)}}v={count:y,texture:j,size:new xe(b,C)},r.set(u,v),u.addEventListener("dispose",U)}let h=0;for(let E=0;E<d.length;E++)h+=d[E];let p=u.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",d),f.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let g=d===void 0?0:d.length,y=n[u.id];if(y===void 0||y.length!==g){y=[];for(let _=0;_<g;_++)y[_]=[_,0];n[u.id]=y}for(let _=0;_<g;_++){let w=y[_];w[0]=_,w[1]=d[_]}y.sort(_g);for(let _=0;_<8;_++)_<g&&y[_][1]?(o[_][0]=y[_][0],o[_][1]=y[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(yg);let v=u.morphAttributes.position,h=u.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let w=o[_],T=w[0],A=w[1];T!==Number.MAX_SAFE_INTEGER&&A?(v&&u.getAttribute("morphTarget"+_)!==v[T]&&u.setAttribute("morphTarget"+_,v[T]),h&&u.getAttribute("morphNormal"+_)!==h[T]&&u.setAttribute("morphNormal"+_,h[T]),s[_]=A,p+=A):(v&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),h&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let E=u.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",E),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function xg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Mu=new gn,bu=new ba,Su=new dl,wu=new Ea,Eh=[],Ah=[],Ch=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function Is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),zt(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),zt(t,n)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),zt(t,n)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2D(e||Mu,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Su,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wu,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bu,s)}function zg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){let t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){let t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xg(i,e){let t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){let t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function Zg(i,e){i.uniform2iv(this.addr,e)}function Jg(i,e){i.uniform3iv(this.addr,e)}function Kg(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function Qg(i,e){i.uniform2uiv(this.addr,e)}function e0(i,e){i.uniform3uiv(this.addr,e)}function t0(i,e){i.uniform4uiv(this.addr,e)}function n0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Mu,r[a])}function i0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Su,r[a])}function s0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||wu,r[a])}function r0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bu,r[a])}function a0(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return $g;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}var ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=zg(t.type)}},gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=a0(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function o0(i,e,t){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lh(t,c===void 0?new ml(o,i,e):new gl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new yl(o),Lh(t,f)),t=f}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);o0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ih(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l0=37297,c0=0;function h0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function u0(i){let e=Mt.getPrimaries(Mt.workingColorSpace),t=Mt.getPrimaries(i),n;switch(e===t?n="":e===ya&&t===ga?n="LinearDisplayP3ToLinearSRGB":e===ga&&t===ya&&(n="LinearSRGBToLinearDisplayP3"),i){case qn:case Ga:return[n,"LinearTransferOETF"];case Ft:case jl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h0(i.getShaderSource(e),a)}else return s}function d0(i,e){let t=u0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function f0(i,e){let t;switch(e){case Id:t="Linear";break;case Dd:t="Reinhard";break;case Ud:t="OptimizedCineon";break;case Jl:t="ACESFilmic";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function p0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Js).join(`
`)}function m0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Js(i){return i!==""}function Uh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(y0,v0)}var _0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function v0(i,e){let t=ct[e];if(t===void 0){let n=_0.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _l(t)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(x0,M0)}function M0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function S0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case ys:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ys&&(e="ENVMAP_MODE_REFRACTION"),e}function T0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:e="ENVMAP_BLENDING_MULTIPLY";break;case Pd:e="ENVMAP_BLENDING_MIX";break;case Ld:e="ENVMAP_BLENDING_ADD";break}return e}function E0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=b0(t),c=S0(t),u=w0(t),f=T0(t),d=E0(t),g=t.isWebGL2?"":p0(t),y=m0(r),v=s.createProgram(),h,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Js).join(`
`),h.length>0&&(h+=`
`),p=[g,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(h=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[g,Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ct.tonemapping_pars_fragment:"",t.toneMapping!==di?f0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,d0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=_l(a),a=Uh(a,t),a=Fh(a,t),o=_l(o),o=Uh(o,t),o=Fh(o,t),a=Nh(a),o=Nh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,h=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+h+a,w=E+p+o,T=Ih(s,s.VERTEX_SHADER,_),A=Ih(s,s.FRAGMENT_SHADER,w);s.attachShader(v,T),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(B){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(v).trim(),Y=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(A).trim(),$=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,A);else{let re=Dh(s,T,"vertex"),le=Dh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+re+`
`+le)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Y===""||U==="")&&(ee=!1);ee&&(B.diagnostics={runnable:$,programLog:j,vertexShader:{log:Y,prefix:h},fragmentShader:{log:U,prefix:p}})}s.deleteShader(T),s.deleteShader(A),k=new ms(s,v),b=g0(s,v)}let k;this.getUniforms=function(){return k===void 0&&L(this),k};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,l0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var C0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function R0(i,e,t,n,s,r,a){let o=new ir,l=new vl,c=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function h(b,C,B,j,Y){let U=j.fog,$=Y.geometry,ee=b.isMeshStandardMaterial?j.environment:null,re=(b.isMeshStandardMaterial?t:e).get(b.envMap||ee),le=re&&re.mapping===Ha?re.image.height:null,G=y[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,I=he!==void 0?he.length:0,te=0;$.morphAttributes.position!==void 0&&(te=1),$.morphAttributes.normal!==void 0&&(te=2),$.morphAttributes.color!==void 0&&(te=3);let Ee,ge,de,Ie;if(G){let Rt=Dn[G];Ee=Rt.vertexShader,ge=Rt.fragmentShader}else Ee=b.vertexShader,ge=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),Ie=l.getFragmentShaderID(b);let Ae=i.getRenderTarget(),Fe=Y.isInstancedMesh===!0,ze=!!b.map,He=!!b.matcap,De=!!re,D=!!b.aoMap,Se=!!b.lightMap,ie=!!b.bumpMap,ue=!!b.normalMap,ce=!!b.displacementMap,_e=!!b.emissiveMap,we=!!b.metalnessMap,Me=!!b.roughnessMap,Ne=b.anisotropy>0,et=b.clearcoat>0,yt=b.iridescence>0,P=b.sheen>0,M=b.transmission>0,Z=Ne&&!!b.anisotropyMap,me=et&&!!b.clearcoatMap,Q=et&&!!b.clearcoatNormalMap,fe=et&&!!b.clearcoatRoughnessMap,ke=yt&&!!b.iridescenceMap,pe=yt&&!!b.iridescenceThicknessMap,Te=P&&!!b.sheenColorMap,Ze=P&&!!b.sheenRoughnessMap,Je=!!b.specularMap,se=!!b.specularColorMap,ot=!!b.specularIntensityMap,We=M&&!!b.transmissionMap,$e=M&&!!b.thicknessMap,Xe=!!b.gradientMap,Oe=!!b.alphaMap,lt=b.alphaTest>0,z=!!b.alphaHash,Ue=!!b.extensions,be=!!$.attributes.uv1,oe=!!$.attributes.uv2,ve=!!$.attributes.uv3,qe=di;return b.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(qe=i.toneMapping),{isWebGL2:u,shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:ge,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,instancing:Fe,instancingColor:Fe&&Y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:qn,map:ze,matcap:He,envMap:De,envMapMode:De&&re.mapping,envMapCubeUVHeight:le,aoMap:D,lightMap:Se,bumpMap:ie,normalMap:ue,displacementMap:d&&ce,emissiveMap:_e,normalMapObjectSpace:ue&&b.normalMapType===Yd,normalMapTangentSpace:ue&&b.normalMapType===gu,metalnessMap:we,roughnessMap:Me,anisotropy:Ne,anisotropyMap:Z,clearcoat:et,clearcoatMap:me,clearcoatNormalMap:Q,clearcoatRoughnessMap:fe,iridescence:yt,iridescenceMap:ke,iridescenceThicknessMap:pe,sheen:P,sheenColorMap:Te,sheenRoughnessMap:Ze,specularMap:Je,specularColorMap:se,specularIntensityMap:ot,transmission:M,transmissionMap:We,thicknessMap:$e,gradientMap:Xe,opaque:b.transparent===!1&&b.blending===fs,alphaMap:Oe,alphaTest:lt,alphaHash:z,combine:b.combine,mapUv:ze&&v(b.map.channel),aoMapUv:D&&v(b.aoMap.channel),lightMapUv:Se&&v(b.lightMap.channel),bumpMapUv:ie&&v(b.bumpMap.channel),normalMapUv:ue&&v(b.normalMap.channel),displacementMapUv:ce&&v(b.displacementMap.channel),emissiveMapUv:_e&&v(b.emissiveMap.channel),metalnessMapUv:we&&v(b.metalnessMap.channel),roughnessMapUv:Me&&v(b.roughnessMap.channel),anisotropyMapUv:Z&&v(b.anisotropyMap.channel),clearcoatMapUv:me&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Q&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&v(b.sheenRoughnessMap.channel),specularMapUv:Je&&v(b.specularMap.channel),specularColorMapUv:se&&v(b.specularColorMap.channel),specularIntensityMapUv:ot&&v(b.specularIntensityMap.channel),transmissionMapUv:We&&v(b.transmissionMap.channel),thicknessMapUv:$e&&v(b.thicknessMap.channel),alphaMapUv:Oe&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ue||Ne),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vertexUv1s:be,vertexUv2s:oe,vertexUv3s:ve,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(ze||Oe),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Y.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:te,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ze&&b.map.isVideoTexture===!0&&Mt.getTransfer(b.map.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Ue&&b.extensions.derivatives===!0,extensionFragDepth:Ue&&b.extensions.fragDepth===!0,extensionDrawBuffers:Ue&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ue&&b.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)C.push(B),C.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(E(C,b),_(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function E(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function _(b,C){o.disableAll(),C.isWebGL2&&o.enable(0),C.supportsVertexTextures&&o.enable(1),C.instancing&&o.enable(2),C.instancingColor&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),b.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.skinning&&o.enable(4),C.morphTargets&&o.enable(5),C.morphNormals&&o.enable(6),C.morphColors&&o.enable(7),C.premultipliedAlpha&&o.enable(8),C.shadowMapEnabled&&o.enable(9),C.useLegacyLights&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function w(b){let C=y[b.type],B;if(C){let j=Dn[C];B=Mf.clone(j.uniforms)}else B=b.uniforms;return B}function T(b,C){let B;for(let j=0,Y=c.length;j<Y;j++){let U=c[j];if(U.cacheKey===C){B=U,++B.usedTimes;break}}return B===void 0&&(B=new A0(i,C,b,r),c.push(B)),B}function A(b){if(--b.usedTimes===0){let C=c.indexOf(b);c[C]=c[c.length-1],c.pop(),b.destroy()}}function L(b){l.remove(b)}function k(){l.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:w,acquireProgram:T,releaseProgram:A,releaseShaderCache:L,programs:c,dispose:k}}function P0(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function L0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,g,y,v,h){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:g,groupOrder:y,renderOrder:f.renderOrder,z:v,group:h},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=g,p.groupOrder=y,p.renderOrder=f.renderOrder,p.z=v,p.group=h),e++,p}function o(f,d,g,y,v,h){let p=a(f,d,g,y,v,h);g.transmission>0?n.push(p):g.transparent===!0?s.push(p):t.push(p)}function l(f,d,g,y,v,h){let p=a(f,d,g,y,v,h);g.transmission>0?n.unshift(p):g.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||L0),n.length>1&&n.sort(d||kh),s.length>1&&s.sort(d||kh)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function I0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bh,i.set(n,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new tt};break;case"SpotLight":t={position:new N,direction:new N,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function U0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F0=0;function N0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O0(i,e){let t=new D0,n=U0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new N);let r=new N,a=new vt,o=new vt;function l(u,f){let d=0,g=0,y=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let v=0,h=0,p=0,E=0,_=0,w=0,T=0,A=0,L=0,k=0,b=0;u.sort(N0);let C=f===!0?Math.PI:1;for(let j=0,Y=u.length;j<Y;j++){let U=u[j],$=U.color,ee=U.intensity,re=U.distance,le=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=$.r*ee*C,g+=$.g*ee*C,y+=$.b*ee*C;else if(U.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(U.sh.coefficients[G],ee);b++}else if(U.isDirectionalLight){let G=t.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity*C),U.castShadow){let he=U.shadow,I=n.get(U);I.shadowBias=he.bias,I.shadowNormalBias=he.normalBias,I.shadowRadius=he.radius,I.shadowMapSize=he.mapSize,s.directionalShadow[v]=I,s.directionalShadowMap[v]=le,s.directionalShadowMatrix[v]=U.shadow.matrix,w++}s.directional[v]=G,v++}else if(U.isSpotLight){let G=t.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy($).multiplyScalar(ee*C),G.distance=re,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,s.spot[p]=G;let he=U.shadow;if(U.map&&(s.spotLightMap[L]=U.map,L++,he.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[p]=he.matrix,U.castShadow){let I=n.get(U);I.shadowBias=he.bias,I.shadowNormalBias=he.normalBias,I.shadowRadius=he.radius,I.shadowMapSize=he.mapSize,s.spotShadow[p]=I,s.spotShadowMap[p]=le,A++}p++}else if(U.isRectAreaLight){let G=t.get(U);G.color.copy($).multiplyScalar(ee),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),s.rectArea[E]=G,E++}else if(U.isPointLight){let G=t.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity*C),G.distance=U.distance,G.decay=U.decay,U.castShadow){let he=U.shadow,I=n.get(U);I.shadowBias=he.bias,I.shadowNormalBias=he.normalBias,I.shadowRadius=he.radius,I.shadowMapSize=he.mapSize,I.shadowCameraNear=he.camera.near,I.shadowCameraFar=he.camera.far,s.pointShadow[h]=I,s.pointShadowMap[h]=le,s.pointShadowMatrix[h]=U.shadow.matrix,T++}s.point[h]=G,h++}else if(U.isHemisphereLight){let G=t.get(U);G.skyColor.copy(U.color).multiplyScalar(ee*C),G.groundColor.copy(U.groundColor).multiplyScalar(ee*C),s.hemi[_]=G,_++}}E>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=g,s.ambient[2]=y;let B=s.hash;(B.directionalLength!==v||B.pointLength!==h||B.spotLength!==p||B.rectAreaLength!==E||B.hemiLength!==_||B.numDirectionalShadows!==w||B.numPointShadows!==T||B.numSpotShadows!==A||B.numSpotMaps!==L||B.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=E,s.point.length=h,s.hemi.length=_,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=A+L-k,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=b,B.directionalLength=v,B.pointLength=h,B.spotLength=p,B.rectAreaLength=E,B.hemiLength=_,B.numDirectionalShadows=w,B.numPointShadows=T,B.numSpotShadows=A,B.numSpotMaps=L,B.numLightProbes=b,s.version=F0++)}function c(u,f){let d=0,g=0,y=0,v=0,h=0,p=f.matrixWorldInverse;for(let E=0,_=u.length;E<_;E++){let w=u[E];if(w.isDirectionalLight){let T=s.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(w.isSpotLight){let T=s.spot[y];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),y++}else if(w.isRectAreaLight){let T=s.rectArea[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),o.identity(),a.copy(w.matrixWorld),a.premultiply(p),o.extractRotation(a),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let T=s.point[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),g++}else if(w.isHemisphereLight){let T=s.hemi[h];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(p),h++}}}return{setup:l,setupView:c,state:s}}function zh(i,e){let t=new O0(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){t.setup(n,f)}function c(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k0(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new zh(i,e),t.set(r,[l])):a>=o.length?(l=new zh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ml=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function V0(i,e,t){let n=new sr,s=new xe,r=new xe,a=new Et,o=new Ml({depthPacking:qd}),l=new bl,c={},u=t.maxTextureSize,f={[mi]:Kt,[Kt]:mi,[fn]:fn},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:B0,fragmentShader:z0}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let y=new Nt;y.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(y,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(T,A,L){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||T.length===0)return;let k=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ui),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let j=p!==Gn&&this.type===Gn,Y=p===Gn&&this.type!==Gn;for(let U=0,$=T.length;U<$;U++){let ee=T[U],re=ee.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;s.copy(re.mapSize);let le=re.getFrameExtents();if(s.multiply(le),r.copy(re.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,re.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,re.mapSize.y=r.y)),re.map===null||j===!0||Y===!0){let he=this.type!==Gn?{minFilter:nn,magFilter:nn}:{};re.map!==null&&re.map.dispose(),re.map=new Cn(s.x,s.y,he),re.map.texture.name=ee.name+".shadowMap",re.camera.updateProjectionMatrix()}i.setRenderTarget(re.map),i.clear();let G=re.getViewportCount();for(let he=0;he<G;he++){let I=re.getViewport(he);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),B.viewport(a),re.updateMatrices(ee,he),n=re.getFrustum(),w(A,L,re.camera,ee,this.type)}re.isPointLightShadow!==!0&&this.type===Gn&&E(re,L),re.needsUpdate=!1}p=this.type,h.needsUpdate=!1,i.setRenderTarget(k,b,C)};function E(T,A){let L=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,v,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,g,v,null)}function _(T,A,L,k){let b=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=b.uuid,j=A.uuid,Y=c[B];Y===void 0&&(Y={},c[B]=Y);let U=Y[j];U===void 0&&(U=b.clone(),Y[j]=U),b=U}if(b.visible=A.visible,b.wireframe=A.wireframe,k===Gn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=L}return b}function w(T,A,L,k,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let j=e.update(T),Y=T.material;if(Array.isArray(Y)){let U=j.groups;for(let $=0,ee=U.length;$<ee;$++){let re=U[$],le=Y[re.materialIndex];if(le&&le.visible){let G=_(T,le,k,b);i.renderBufferDirect(L,null,j,G,T,re)}}}else if(Y.visible){let U=_(T,Y,k,b);i.renderBufferDirect(L,null,j,U,T,null)}}let B=T.children;for(let j=0,Y=B.length;j<Y;j++)w(B[j],A,L,k,b)}}function H0(i,e,t){let n=t.isWebGL2;function s(){let z=!1,Ue=new Et,be=null,oe=new Et(0,0,0,0);return{setMask:function(ve){be!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),be=ve)},setLocked:function(ve){z=ve},setClear:function(ve,qe,dt,Rt,je){je===!0&&(ve*=Rt,qe*=Rt,dt*=Rt),Ue.set(ve,qe,dt,Rt),oe.equals(Ue)===!1&&(i.clearColor(ve,qe,dt,Rt),oe.copy(Ue))},reset:function(){z=!1,be=null,oe.set(-1,0,0,0)}}}function r(){let z=!1,Ue=null,be=null,oe=null;return{setTest:function(ve){ve?ze(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(ve){Ue!==ve&&!z&&(i.depthMask(ve),Ue=ve)},setFunc:function(ve){if(be!==ve){switch(ve){case Sd:i.depthFunc(i.NEVER);break;case wd:i.depthFunc(i.ALWAYS);break;case Td:i.depthFunc(i.LESS);break;case da:i.depthFunc(i.LEQUAL);break;case Ed:i.depthFunc(i.EQUAL);break;case Ad:i.depthFunc(i.GEQUAL);break;case Cd:i.depthFunc(i.GREATER);break;case Rd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ve}},setLocked:function(ve){z=ve},setClear:function(ve){oe!==ve&&(i.clearDepth(ve),oe=ve)},reset:function(){z=!1,Ue=null,be=null,oe=null}}}function a(){let z=!1,Ue=null,be=null,oe=null,ve=null,qe=null,dt=null,Rt=null,je=null;return{setTest:function(gt){z||(gt?ze(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(gt){Ue!==gt&&!z&&(i.stencilMask(gt),Ue=gt)},setFunc:function(gt,St,Qt){(be!==gt||oe!==St||ve!==Qt)&&(i.stencilFunc(gt,St,Qt),be=gt,oe=St,ve=Qt)},setOp:function(gt,St,Qt){(qe!==gt||dt!==St||Rt!==Qt)&&(i.stencilOp(gt,St,Qt),qe=gt,dt=St,Rt=Qt)},setLocked:function(gt){z=gt},setClear:function(gt){je!==gt&&(i.clearStencil(gt),je=gt)},reset:function(){z=!1,Ue=null,be=null,oe=null,ve=null,qe=null,dt=null,Rt=null,je=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,f=new WeakMap,d={},g={},y=new WeakMap,v=[],h=null,p=!1,E=null,_=null,w=null,T=null,A=null,L=null,k=null,b=new tt(0,0,0),C=0,B=!1,j=null,Y=null,U=null,$=null,ee=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,G=0,he=i.getParameter(i.VERSION);he.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(he)[1]),le=G>=1):he.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),le=G>=2);let I=null,te={},Ee=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),de=new Et().fromArray(Ee),Ie=new Et().fromArray(ge);function Ae(z,Ue,be,oe){let ve=new Uint8Array(4),qe=i.createTexture();i.bindTexture(z,qe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<be;dt++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ue,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Ue+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return qe}let Fe={};Fe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Fe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ze(i.DEPTH_TEST),l.setFunc(da),we(!1),Me(Mc),ze(i.CULL_FACE),ce(ui);function ze(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function He(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function De(z,Ue){return g[z]!==Ue?(i.bindFramebuffer(z,Ue),g[z]=Ue,n&&(z===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Ue),z===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Ue)),!0):!1}function D(z,Ue){let be=v,oe=!1;if(z)if(be=y.get(Ue),be===void 0&&(be=[],y.set(Ue,be)),z.isWebGLMultipleRenderTargets){let ve=z.texture;if(be.length!==ve.length||be[0]!==i.COLOR_ATTACHMENT0){for(let qe=0,dt=ve.length;qe<dt;qe++)be[qe]=i.COLOR_ATTACHMENT0+qe;be.length=ve.length,oe=!0}}else be[0]!==i.COLOR_ATTACHMENT0&&(be[0]=i.COLOR_ATTACHMENT0,oe=!0);else be[0]!==i.BACK&&(be[0]=i.BACK,oe=!0);oe&&(t.isWebGL2?i.drawBuffers(be):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(be))}function Se(z){return h!==z?(i.useProgram(z),h=z,!0):!1}let ie={[Pi]:i.FUNC_ADD,[ld]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};if(n)ie[wc]=i.MIN,ie[Tc]=i.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(ie[wc]=z.MIN_EXT,ie[Tc]=z.MAX_EXT)}let ue={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(z,Ue,be,oe,ve,qe,dt,Rt,je,gt){if(z===ui){p===!0&&(He(i.BLEND),p=!1);return}if(p===!1&&(ze(i.BLEND),p=!0),z!==od){if(z!==E||gt!==B){if((_!==Pi||A!==Pi)&&(i.blendEquation(i.FUNC_ADD),_=Pi,A=Pi),gt)switch(z){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,T=null,L=null,k=null,b.set(0,0,0),C=0,E=z,B=gt}return}ve=ve||Ue,qe=qe||be,dt=dt||oe,(Ue!==_||ve!==A)&&(i.blendEquationSeparate(ie[Ue],ie[ve]),_=Ue,A=ve),(be!==w||oe!==T||qe!==L||dt!==k)&&(i.blendFuncSeparate(ue[be],ue[oe],ue[qe],ue[dt]),w=be,T=oe,L=qe,k=dt),(Rt.equals(b)===!1||je!==C)&&(i.blendColor(Rt.r,Rt.g,Rt.b,je),b.copy(Rt),C=je),E=z,B=!1}function _e(z,Ue){z.side===fn?He(i.CULL_FACE):ze(i.CULL_FACE);let be=z.side===Kt;Ue&&(be=!be),we(be),z.blending===fs&&z.transparent===!1?ce(ui):ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);let oe=z.stencilWrite;c.setTest(oe),oe&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),et(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ze(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(z){j!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),j=z)}function Me(z){z!==sd?(ze(i.CULL_FACE),z!==Y&&(z===Mc?i.cullFace(i.BACK):z===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),Y=z}function Ne(z){z!==U&&(le&&i.lineWidth(z),U=z)}function et(z,Ue,be){z?(ze(i.POLYGON_OFFSET_FILL),($!==Ue||ee!==be)&&(i.polygonOffset(Ue,be),$=Ue,ee=be)):He(i.POLYGON_OFFSET_FILL)}function yt(z){z?ze(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+re-1),I!==z&&(i.activeTexture(z),I=z)}function M(z,Ue,be){be===void 0&&(I===null?be=i.TEXTURE0+re-1:be=I);let oe=te[be];oe===void 0&&(oe={type:void 0,texture:void 0},te[be]=oe),(oe.type!==z||oe.texture!==Ue)&&(I!==be&&(i.activeTexture(be),I=be),i.bindTexture(z,Ue||Fe[z]),oe.type=z,oe.texture=Ue)}function Z(){let z=te[I];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Je(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(z){de.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),de.copy(z))}function $e(z){Ie.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ie.copy(z))}function Xe(z,Ue){let be=f.get(Ue);be===void 0&&(be=new WeakMap,f.set(Ue,be));let oe=be.get(z);oe===void 0&&(oe=i.getUniformBlockIndex(Ue,z.name),be.set(z,oe))}function Oe(z,Ue){let oe=f.get(Ue).get(z);u.get(Ue)!==oe&&(i.uniformBlockBinding(Ue,oe,z.__bindingPointIndex),u.set(Ue,oe))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},I=null,te={},g={},y=new WeakMap,v=[],h=null,p=!1,E=null,_=null,w=null,T=null,A=null,L=null,k=null,b=new tt(0,0,0),C=0,B=!1,j=null,Y=null,U=null,$=null,ee=null,de.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ze,disable:He,bindFramebuffer:De,drawBuffers:D,useProgram:Se,setBlending:ce,setMaterial:_e,setFlipSided:we,setCullFace:Me,setLineWidth:Ne,setPolygonOffset:et,setScissorTest:yt,activeTexture:P,bindTexture:M,unbindTexture:Z,compressedTexImage2D:me,compressedTexImage3D:Q,texImage2D:se,texImage3D:ot,updateUBOMapping:Xe,uniformBlockBinding:Oe,texStorage2D:Ze,texStorage3D:Je,texSubImage2D:fe,texSubImage3D:ke,compressedTexSubImage2D:pe,compressedTexSubImage3D:Te,scissor:We,viewport:$e,reset:lt}}function G0(i,e,t,n,s,r,a){let o=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,u=s.maxTextureSize,f=s.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),y=new WeakMap,v,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,M){return p?new OffscreenCanvas(P,M):va("canvas")}function _(P,M,Z,me){let Q=1;if((P.width>me||P.height>me)&&(Q=me/Math.max(P.width,P.height)),Q<1||M===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let fe=M?hl:Math.floor,ke=fe(Q*P.width),pe=fe(Q*P.height);v===void 0&&(v=E(ke,pe));let Te=Z?E(ke,pe):v;return Te.width=ke,Te.height=pe,Te.getContext("2d").drawImage(P,0,0,ke,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+ke+"x"+pe+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function w(P){return ih(P.width)&&ih(P.height)}function T(P){return o?!1:P.wrapS!==En||P.wrapT!==En||P.minFilter!==nn&&P.minFilter!==dn}function A(P,M){return P.generateMipmaps&&M&&P.minFilter!==nn&&P.minFilter!==dn}function L(P){i.generateMipmap(P)}function k(P,M,Z,me,Q=!1){if(o===!1)return M;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe=M;if(M===i.RED&&(Z===i.FLOAT&&(fe=i.R32F),Z===i.HALF_FLOAT&&(fe=i.R16F),Z===i.UNSIGNED_BYTE&&(fe=i.R8)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(fe=i.R8UI),Z===i.UNSIGNED_SHORT&&(fe=i.R16UI),Z===i.UNSIGNED_INT&&(fe=i.R32UI),Z===i.BYTE&&(fe=i.R8I),Z===i.SHORT&&(fe=i.R16I),Z===i.INT&&(fe=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(fe=i.RG32F),Z===i.HALF_FLOAT&&(fe=i.RG16F),Z===i.UNSIGNED_BYTE&&(fe=i.RG8)),M===i.RGBA){let ke=Q?ma:Mt.getTransfer(me);Z===i.FLOAT&&(fe=i.RGBA32F),Z===i.HALF_FLOAT&&(fe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(fe=ke===Ct?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function b(P,M,Z){return A(P,Z)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function C(P){return P===nn||P===Ec||P===_o?i.NEAREST:i.LINEAR}function B(P){let M=P.target;M.removeEventListener("dispose",B),Y(M),M.isVideoTexture&&y.delete(M)}function j(P){let M=P.target;M.removeEventListener("dispose",j),$(M)}function Y(P){let M=n.get(P);if(M.__webglInit===void 0)return;let Z=P.source,me=h.get(Z);if(me){let Q=me[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(P),Object.keys(me).length===0&&h.delete(Z)}n.remove(P)}function U(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let Z=P.source,me=h.get(Z);delete me[M.__cacheKey],a.memory.textures--}function $(P){let M=P.texture,Z=n.get(P),me=n.get(M);if(me.__webglTexture!==void 0&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(Z.__webglFramebuffer[Q]))for(let fe=0;fe<Z.__webglFramebuffer[Q].length;fe++)i.deleteFramebuffer(Z.__webglFramebuffer[Q][fe]);else i.deleteFramebuffer(Z.__webglFramebuffer[Q]);Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer[Q])}else{if(Array.isArray(Z.__webglFramebuffer))for(let Q=0;Q<Z.__webglFramebuffer.length;Q++)i.deleteFramebuffer(Z.__webglFramebuffer[Q]);else i.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let Q=0;Q<Z.__webglColorRenderbuffer.length;Q++)Z.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(Z.__webglColorRenderbuffer[Q]);Z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let Q=0,fe=M.length;Q<fe;Q++){let ke=n.get(M[Q]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),a.memory.textures--),n.remove(M[Q])}n.remove(M),n.remove(P)}let ee=0;function re(){ee=0}function le(){let P=ee;return P>=l&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l),ee+=1,P}function G(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function he(P,M){let Z=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let me=P.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ze(Z,P,M);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function I(P,M){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ze(Z,P,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function te(P,M){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ze(Z,P,M);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function Ee(P,M){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){He(Z,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let ge={[tr]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},de={[nn]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Nd]:i.LINEAR_MIPMAP_NEAREST,[nr]:i.LINEAR_MIPMAP_LINEAR},Ie={[Zd]:i.NEVER,[nf]:i.ALWAYS,[Jd]:i.LESS,[jd]:i.LEQUAL,[Kd]:i.EQUAL,[tf]:i.GEQUAL,[Qd]:i.GREATER,[ef]:i.NOTEQUAL};function Ae(P,M,Z){if(Z?(i.texParameteri(P,i.TEXTURE_WRAP_S,ge[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ge[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ge[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,de[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,de[M.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==En||M.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,C(M.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,C(M.minFilter)),M.minFilter!==nn&&M.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ie[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===nn||M.minFilter!==_o&&M.minFilter!==nr||M.type===ci&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===Ni&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(P,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function Fe(P,M){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",B));let me=M.source,Q=h.get(me);Q===void 0&&(Q={},h.set(me,Q));let fe=G(M);if(fe!==P.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),Q[fe].usedTimes++;let ke=Q[P.__cacheKey];ke!==void 0&&(Q[P.__cacheKey].usedTimes--,ke.usedTimes===0&&U(M)),P.__cacheKey=fe,P.__webglTexture=Q[fe].texture}return Z}function ze(P,M,Z){let me=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(me=i.TEXTURE_3D);let Q=Fe(P,M),fe=M.source;t.bindTexture(me,P.__webglTexture,i.TEXTURE0+Z);let ke=n.get(fe);if(fe.version!==ke.__version||Q===!0){t.activeTexture(i.TEXTURE0+Z);let pe=Mt.getPrimaries(Mt.workingColorSpace),Te=M.colorSpace===pn?null:Mt.getPrimaries(M.colorSpace),Ze=M.colorSpace===pn||pe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Je=T(M)&&w(M.image)===!1,se=_(M.image,Je,!1,u);se=yt(M,se);let ot=w(se)||o,We=r.convert(M.format,M.colorSpace),$e=r.convert(M.type),Xe=k(M.internalFormat,We,$e,M.colorSpace,M.isVideoTexture);Ae(me,M,ot);let Oe,lt=M.mipmaps,z=o&&M.isVideoTexture!==!0,Ue=ke.__version===void 0||Q===!0,be=b(M,se,ot);if(M.isDepthTexture)Xe=i.DEPTH_COMPONENT,o?M.type===ci?Xe=i.DEPTH_COMPONENT32F:M.type===li?Xe=i.DEPTH_COMPONENT24:M.type===Ii?Xe=i.DEPTH24_STENCIL8:Xe=i.DEPTH_COMPONENT16:M.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Di&&Xe===i.DEPTH_COMPONENT&&M.type!==Kl&&M.type!==li&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=li,$e=r.convert(M.type)),M.format===_s&&Xe===i.DEPTH_COMPONENT&&(Xe=i.DEPTH_STENCIL,M.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ii,$e=r.convert(M.type))),Ue&&(z?t.texStorage2D(i.TEXTURE_2D,1,Xe,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Xe,se.width,se.height,0,We,$e,null));else if(M.isDataTexture)if(lt.length>0&&ot){z&&Ue&&t.texStorage2D(i.TEXTURE_2D,be,Xe,lt[0].width,lt[0].height);for(let oe=0,ve=lt.length;oe<ve;oe++)Oe=lt[oe],z?t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Oe.width,Oe.height,We,$e,Oe.data):t.texImage2D(i.TEXTURE_2D,oe,Xe,Oe.width,Oe.height,0,We,$e,Oe.data);M.generateMipmaps=!1}else z?(Ue&&t.texStorage2D(i.TEXTURE_2D,be,Xe,se.width,se.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,We,$e,se.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,se.width,se.height,0,We,$e,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Xe,lt[0].width,lt[0].height,se.depth);for(let oe=0,ve=lt.length;oe<ve;oe++)Oe=lt[oe],M.format!==An?We!==null?z?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Oe.width,Oe.height,se.depth,We,Oe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Xe,Oe.width,Oe.height,se.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Oe.width,Oe.height,se.depth,We,$e,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Xe,Oe.width,Oe.height,se.depth,0,We,$e,Oe.data)}else{z&&Ue&&t.texStorage2D(i.TEXTURE_2D,be,Xe,lt[0].width,lt[0].height);for(let oe=0,ve=lt.length;oe<ve;oe++)Oe=lt[oe],M.format!==An?We!==null?z?t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Oe.width,Oe.height,We,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Xe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Oe.width,Oe.height,We,$e,Oe.data):t.texImage2D(i.TEXTURE_2D,oe,Xe,Oe.width,Oe.height,0,We,$e,Oe.data)}else if(M.isDataArrayTexture)z?(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Xe,se.width,se.height,se.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,We,$e,se.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,se.width,se.height,se.depth,0,We,$e,se.data);else if(M.isData3DTexture)z?(Ue&&t.texStorage3D(i.TEXTURE_3D,be,Xe,se.width,se.height,se.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,We,$e,se.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,se.width,se.height,se.depth,0,We,$e,se.data);else if(M.isFramebufferTexture){if(Ue)if(z)t.texStorage2D(i.TEXTURE_2D,be,Xe,se.width,se.height);else{let oe=se.width,ve=se.height;for(let qe=0;qe<be;qe++)t.texImage2D(i.TEXTURE_2D,qe,Xe,oe,ve,0,We,$e,null),oe>>=1,ve>>=1}}else if(lt.length>0&&ot){z&&Ue&&t.texStorage2D(i.TEXTURE_2D,be,Xe,lt[0].width,lt[0].height);for(let oe=0,ve=lt.length;oe<ve;oe++)Oe=lt[oe],z?t.texSubImage2D(i.TEXTURE_2D,oe,0,0,We,$e,Oe):t.texImage2D(i.TEXTURE_2D,oe,Xe,We,$e,Oe);M.generateMipmaps=!1}else z?(Ue&&t.texStorage2D(i.TEXTURE_2D,be,Xe,se.width,se.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,We,$e,se)):t.texImage2D(i.TEXTURE_2D,0,Xe,We,$e,se);A(M,ot)&&L(me),ke.__version=fe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function He(P,M,Z){if(M.image.length!==6)return;let me=Fe(P,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let fe=n.get(Q);if(Q.version!==fe.__version||me===!0){t.activeTexture(i.TEXTURE0+Z);let ke=Mt.getPrimaries(Mt.workingColorSpace),pe=M.colorSpace===pn?null:Mt.getPrimaries(M.colorSpace),Te=M.colorSpace===pn||ke===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,Je=M.image[0]&&M.image[0].isDataTexture,se=[];for(let oe=0;oe<6;oe++)!Ze&&!Je?se[oe]=_(M.image[oe],!1,!0,c):se[oe]=Je?M.image[oe].image:M.image[oe],se[oe]=yt(M,se[oe]);let ot=se[0],We=w(ot)||o,$e=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type),Oe=k(M.internalFormat,$e,Xe,M.colorSpace),lt=o&&M.isVideoTexture!==!0,z=fe.__version===void 0||me===!0,Ue=b(M,ot,We);Ae(i.TEXTURE_CUBE_MAP,M,We);let be;if(Ze){lt&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Oe,ot.width,ot.height);for(let oe=0;oe<6;oe++){be=se[oe].mipmaps;for(let ve=0;ve<be.length;ve++){let qe=be[ve];M.format!==An?$e!==null?lt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,0,0,qe.width,qe.height,$e,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,Oe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,0,0,qe.width,qe.height,$e,Xe,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,Oe,qe.width,qe.height,0,$e,Xe,qe.data)}}}else{be=M.mipmaps,lt&&z&&(be.length>0&&Ue++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Oe,se[0].width,se[0].height));for(let oe=0;oe<6;oe++)if(Je){lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,se[oe].width,se[oe].height,$e,Xe,se[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Oe,se[oe].width,se[oe].height,0,$e,Xe,se[oe].data);for(let ve=0;ve<be.length;ve++){let dt=be[ve].image[oe].image;lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,0,0,dt.width,dt.height,$e,Xe,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,Oe,dt.width,dt.height,0,$e,Xe,dt.data)}}else{lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,$e,Xe,se[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Oe,$e,Xe,se[oe]);for(let ve=0;ve<be.length;ve++){let qe=be[ve];lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,0,0,$e,Xe,qe.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,Oe,$e,Xe,qe.image[oe])}}}A(M,We)&&L(i.TEXTURE_CUBE_MAP),fe.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function De(P,M,Z,me,Q,fe){let ke=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),Te=k(Z.internalFormat,ke,pe,Z.colorSpace);if(!n.get(M).__hasExternalTextures){let Je=Math.max(1,M.width>>fe),se=Math.max(1,M.height>>fe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,fe,Te,Je,se,M.depth,0,ke,pe,null):t.texImage2D(Q,fe,Te,Je,se,0,ke,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ne(M)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,n.get(Z).__webglTexture,0,Me(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,n.get(Z).__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(P,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer&&!M.stencilBuffer){let me=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Z||Ne(M)){let Q=M.depthTexture;Q&&Q.isDepthTexture&&(Q.type===ci?me=i.DEPTH_COMPONENT32F:Q.type===li&&(me=i.DEPTH_COMPONENT24));let fe=Me(M);Ne(M)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,me,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,me,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(M.depthBuffer&&M.stencilBuffer){let me=Me(M);Z&&Ne(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,M.width,M.height):Ne(M)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let me=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Q=0;Q<me.length;Q++){let fe=me[Q],ke=r.convert(fe.format,fe.colorSpace),pe=r.convert(fe.type),Te=k(fe.internalFormat,ke,pe,fe.colorSpace),Ze=Me(M);Z&&Ne(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Te,M.width,M.height):Ne(M)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),he(M.depthTexture,0);let me=n.get(M.depthTexture).__webglTexture,Q=Me(M);if(M.depthTexture.format===Di)Ne(M)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(M.depthTexture.format===_s)Ne(M)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function ie(P){let M=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Se(M.__webglFramebuffer,P)}else if(Z){M.__webglDepthbuffer=[];for(let me=0;me<6;me++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[me]),M.__webglDepthbuffer[me]=i.createRenderbuffer(),D(M.__webglDepthbuffer[me],P,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),D(M.__webglDepthbuffer,P,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,M,Z){let me=n.get(P);M!==void 0&&De(me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ie(P)}function ce(P){let M=P.texture,Z=n.get(P),me=n.get(M);P.addEventListener("dispose",j),P.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=M.version,a.memory.textures++);let Q=P.isWebGLCubeRenderTarget===!0,fe=P.isWebGLMultipleRenderTargets===!0,ke=w(P)||o;if(Q){Z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(o&&M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer[pe]=[];for(let Te=0;Te<M.mipmaps.length;Te++)Z.__webglFramebuffer[pe][Te]=i.createFramebuffer()}else Z.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)Z.__webglFramebuffer[pe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(fe)if(s.drawBuffers){let pe=P.texture;for(let Te=0,Ze=pe.length;Te<Ze;Te++){let Je=n.get(pe[Te]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&Ne(P)===!1){let pe=fe?M:[M];Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Te=0;Te<pe.length;Te++){let Ze=pe[Te];Z.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Te]);let Je=r.convert(Ze.format,Ze.colorSpace),se=r.convert(Ze.type),ot=k(Ze.internalFormat,Je,se,Ze.colorSpace,P.isXRRenderTarget===!0),We=Me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ot,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),D(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,M,ke);for(let pe=0;pe<6;pe++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)De(Z.__webglFramebuffer[pe][Te],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te);else De(Z.__webglFramebuffer[pe],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);A(M,ke)&&L(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){let pe=P.texture;for(let Te=0,Ze=pe.length;Te<Ze;Te++){let Je=pe[Te],se=n.get(Je);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Ae(i.TEXTURE_2D,Je,ke),De(Z.__webglFramebuffer,P,Je,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),A(Je,ke)&&L(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,me.__webglTexture),Ae(pe,M,ke),o&&M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)De(Z.__webglFramebuffer[Te],P,M,i.COLOR_ATTACHMENT0,pe,Te);else De(Z.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,pe,0);A(M,ke)&&L(pe),t.unbindTexture()}P.depthBuffer&&ie(P)}function _e(P){let M=w(P)||o,Z=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let me=0,Q=Z.length;me<Q;me++){let fe=Z[me];if(A(fe,M)){let ke=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,pe=n.get(fe).__webglTexture;t.bindTexture(ke,pe),L(ke),t.unbindTexture()}}}function we(P){if(o&&P.samples>0&&Ne(P)===!1){let M=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],Z=P.width,me=P.height,Q=i.COLOR_BUFFER_BIT,fe=[],ke=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(P),Te=P.isWebGLMultipleRenderTargets===!0;if(Te)for(let Ze=0;Ze<M.length;Ze++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ze=0;Ze<M.length;Ze++){fe.push(i.COLOR_ATTACHMENT0+Ze),P.depthBuffer&&fe.push(ke);let Je=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(Je===!1&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Te&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Ze]),Je===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ke]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ke])),Te){let se=n.get(M[Ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,Z,me,0,0,Z,me,Q,i.NEAREST),g&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Ze=0;Ze<M.length;Ze++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Ze]);let Je=n.get(M[Ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function Me(P){return Math.min(f,P.samples)}function Ne(P){let M=n.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function et(P){let M=a.render.frame;y.get(P)!==M&&(y.set(P,M),P.update())}function yt(P,M){let Z=P.colorSpace,me=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===ll||Z!==qn&&Z!==pn&&(Mt.getTransfer(Z)===Ct?o===!1?e.has("EXT_sRGB")===!0&&me===An?(P.format=ll,P.minFilter=dn,P.generateMipmaps=!1):M=xa.sRGBToLinear(M):(me!==An||Q!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),M}this.allocateTextureUnit=le,this.resetTextureUnits=re,this.setTexture2D=he,this.setTexture2DArray=I,this.setTexture3D=te,this.setTextureCube=Ee,this.rebindTextures=ue,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ne}function W0(i,e,t){let n=t.isWebGL2;function s(r,a=pn){let o,l=Mt.getTransfer(a);if(r===fi)return i.UNSIGNED_BYTE;if(r===hu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Od)return i.BYTE;if(r===kd)return i.SHORT;if(r===Kl)return i.UNSIGNED_SHORT;if(r===cu)return i.INT;if(r===li)return i.UNSIGNED_INT;if(r===ci)return i.FLOAT;if(r===Ni)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Bd)return i.ALPHA;if(r===An)return i.RGBA;if(r===zd)return i.LUMINANCE;if(r===Vd)return i.LUMINANCE_ALPHA;if(r===Di)return i.DEPTH_COMPONENT;if(r===_s)return i.DEPTH_STENCIL;if(r===ll)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Hd)return i.RED;if(r===du)return i.RED_INTEGER;if(r===Gd)return i.RG;if(r===fu)return i.RG_INTEGER;if(r===pu)return i.RGBA_INTEGER;if(r===vo||r===xo||r===Mo||r===bo)if(l===Ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ac||r===Cc||r===Rc||r===Pc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Rc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lc||r===Ic)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Lc)return l===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ic)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dc||r===Uc||r===Fc||r===Nc||r===Oc||r===kc||r===Bc||r===zc||r===Vc||r===Hc||r===Gc||r===Wc||r===$c||r===Xc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Dc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Uc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Fc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$c)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xc)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===So||r===qc||r===Yc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===So)return l===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$d||r===Zc||r===Jc||r===Kc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===So)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Zc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ii?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Sl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mn=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let h=t.getJointPose(v,n),p=this._getHandJoint(c,v);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,y=.005;c.inputState.pinching&&d>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wl=class extends gn{constructor(e,t,n,s,r,a,o,l,c,u){if(u=u!==void 0?u:Di,u!==Di&&u!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Di&&(n=li),n===void 0&&u===_s&&(n=Ii),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tl=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,g=null,y=null,v=t.getContextAttributes(),h=null,p=null,E=[],_=[],w=new Jt;w.layers.enable(1),w.viewport=new Et;let T=new Jt;T.layers.enable(2),T.viewport=new Et;let A=[w,T],L=new Sl;L.layers.enable(1),L.layers.enable(2);let k=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let te=E[I];return te===void 0&&(te=new js,E[I]=te),te.getTargetRaySpace()},this.getControllerGrip=function(I){let te=E[I];return te===void 0&&(te=new js,E[I]=te),te.getGripSpace()},this.getHand=function(I){let te=E[I];return te===void 0&&(te=new js,E[I]=te),te.getHandSpace()};function C(I){let te=_.indexOf(I.inputSource);if(te===-1)return;let Ee=E[te];Ee!==void 0&&(Ee.update(I.inputSource,I.frame,c||a),Ee.dispatchEvent({type:I.type,data:I.inputSource}))}function B(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let I=0;I<E.length;I++){let te=_[I];te!==null&&(_[I]=null,E[I].disconnect(te))}k=null,b=null,e.setRenderTarget(h),g=null,d=null,f=null,s=null,p=null,he.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:g}),p=new Cn(g.framebufferWidth,g.framebufferHeight,{format:An,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let te=null,Ee=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?_s:Di,Ee=v.stencil?Ii:li);let de={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(de),s.updateRenderState({layers:[d]}),p=new Cn(d.textureWidth,d.textureHeight,{format:An,type:fi,depthTexture:new wl(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let Ie=e.properties.get(p);Ie.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function j(I){for(let te=0;te<I.removed.length;te++){let Ee=I.removed[te],ge=_.indexOf(Ee);ge>=0&&(_[ge]=null,E[ge].disconnect(Ee))}for(let te=0;te<I.added.length;te++){let Ee=I.added[te],ge=_.indexOf(Ee);if(ge===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=_.length){_.push(Ee),ge=Ie;break}else if(_[Ie]===null){_[Ie]=Ee,ge=Ie;break}if(ge===-1)break}let de=E[ge];de&&de.connect(Ee)}}let Y=new N,U=new N;function $(I,te,Ee){Y.setFromMatrixPosition(te.matrixWorld),U.setFromMatrixPosition(Ee.matrixWorld);let ge=Y.distanceTo(U),de=te.projectionMatrix.elements,Ie=Ee.projectionMatrix.elements,Ae=de[14]/(de[10]-1),Fe=de[14]/(de[10]+1),ze=(de[9]+1)/de[5],He=(de[9]-1)/de[5],De=(de[8]-1)/de[0],D=(Ie[8]+1)/Ie[0],Se=Ae*De,ie=Ae*D,ue=ge/(-De+D),ce=ue*-De;te.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(ce),I.translateZ(ue),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let _e=Ae+ue,we=Fe+ue,Me=Se-ce,Ne=ie+(ge-ce),et=ze*Fe/we*_e,yt=He*Fe/we*_e;I.projectionMatrix.makePerspective(Me,Ne,et,yt,_e,we),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function ee(I,te){te===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(te.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;L.near=T.near=w.near=I.near,L.far=T.far=w.far=I.far,(k!==L.near||b!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,b=L.far);let te=I.parent,Ee=L.cameras;ee(L,te);for(let ge=0;ge<Ee.length;ge++)ee(Ee[ge],te);Ee.length===2?$(L,w,T):L.projectionMatrix.copy(w.projectionMatrix),re(I,L,te)};function re(I,te,Ee){Ee===null?I.matrix.copy(te.matrixWorld):(I.matrix.copy(Ee.matrixWorld),I.matrix.invert(),I.matrix.multiply(te.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(te.projectionMatrix),I.projectionMatrixInverse.copy(te.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=cl*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=I)};let le=null;function G(I,te){if(u=te.getViewerPose(c||a),y=te,u!==null){let Ee=u.views;g!==null&&(e.setRenderTargetFramebuffer(p,g.framebuffer),e.setRenderTarget(p));let ge=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,ge=!0);for(let de=0;de<Ee.length;de++){let Ie=Ee[de],Ae=null;if(g!==null)Ae=g.getViewport(Ie);else{let ze=f.getViewSubImage(d,Ie);Ae=ze.viewport,de===0&&(e.setRenderTargetTextures(p,ze.colorTexture,d.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(p))}let Fe=A[de];Fe===void 0&&(Fe=new Jt,Fe.layers.enable(de),Fe.viewport=new Et,A[de]=Fe),Fe.matrix.fromArray(Ie.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ie.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),de===0&&(L.matrix.copy(Fe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ge===!0&&L.cameras.push(Fe)}}for(let Ee=0;Ee<E.length;Ee++){let ge=_[Ee],de=E[Ee];ge!==null&&de!==void 0&&de.update(ge,te,c||a)}le&&le(I,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),y=null}let he=new xu;he.setAnimationLoop(G),this.setAnimationLoop=function(I){le=I},this.dispose=function(){}}};function X0(i,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function n(h,p){p.color.getRGB(h.fogColor.value,vu(i)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function s(h,p,E,_,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(h,p):p.isMeshToonMaterial?(r(h,p),f(h,p)):p.isMeshPhongMaterial?(r(h,p),u(h,p)):p.isMeshStandardMaterial?(r(h,p),d(h,p),p.isMeshPhysicalMaterial&&g(h,p,w)):p.isMeshMatcapMaterial?(r(h,p),y(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),v(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(a(h,p),p.isLineDashedMaterial&&o(h,p)):p.isPointsMaterial?l(h,p,E,_):p.isSpriteMaterial?c(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===Kt&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===Kt&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);let E=e.get(p).envMap;if(E&&(h.envMap.value=E,h.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap){h.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;h.lightMapIntensity.value=p.lightMapIntensity*_,t(p.lightMap,h.lightMapTransform)}p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function a(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function o(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function l(h,p,E,_){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*E,h.scale.value=_*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function c(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function u(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function f(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function d(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),e.get(p).envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function g(h,p,E){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&h.clearcoatNormalScale.value.negate())),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=E.texture,h.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function y(h,p){p.matcap&&(h.matcap.value=p.matcap)}function v(h,p){let E=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(E.matrixWorld),h.nearDistance.value=E.shadow.camera.near,h.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,_){let w=_.program;n.uniformBlockBinding(E,w)}function c(E,_){let w=s[E.id];w===void 0&&(y(E),w=u(E),s[E.id]=w,E.addEventListener("dispose",h));let T=_.program;n.updateUBOMapping(E,T);let A=e.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function u(E){let _=f();E.__bindingPointIndex=_;let w=i.createBuffer(),T=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=s[E.id],w=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,L=w.length;A<L;A++){let k=w[A];if(g(k,A,T)===!0){let b=k.__offset,C=Array.isArray(k.value)?k.value:[k.value],B=0;for(let j=0;j<C.length;j++){let Y=C[j],U=v(Y);typeof Y=="number"?(k.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,b+B,k.__data)):Y.isMatrix3?(k.__data[0]=Y.elements[0],k.__data[1]=Y.elements[1],k.__data[2]=Y.elements[2],k.__data[3]=Y.elements[0],k.__data[4]=Y.elements[3],k.__data[5]=Y.elements[4],k.__data[6]=Y.elements[5],k.__data[7]=Y.elements[0],k.__data[8]=Y.elements[6],k.__data[9]=Y.elements[7],k.__data[10]=Y.elements[8],k.__data[11]=Y.elements[0]):(Y.toArray(k.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,b,k.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,_,w){let T=E.value;if(w[_]===void 0){if(typeof T=="number")w[_]=T;else{let A=Array.isArray(T)?T:[T],L=[];for(let k=0;k<A.length;k++)L.push(A[k].clone());w[_]=L}return!0}else if(typeof T=="number"){if(w[_]!==T)return w[_]=T,!0}else{let A=Array.isArray(w[_])?w[_]:[w[_]],L=Array.isArray(T)?T:[T];for(let k=0;k<A.length;k++){let b=A[k];if(b.equals(L[k])===!1)return b.copy(L[k]),!0}}return!1}function y(E){let _=E.uniforms,w=0,T=16,A=0;for(let L=0,k=_.length;L<k;L++){let b=_[L],C={boundary:0,storage:0},B=Array.isArray(b.value)?b.value:[b.value];for(let j=0,Y=B.length;j<Y;j++){let U=B[j],$=v(U);C.boundary+=$.boundary,C.storage+=$.storage}if(b.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=w,L>0){A=w%T;let j=T-A;A!==0&&j-C.boundary<0&&(w+=T-A,b.__offset=w)}w+=C.storage}return A=w%T,A>0&&(w+=T-A),E.__size=w,E.__cache={},this}function v(E){let _={boundary:0,storage:0};return typeof E=="number"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function h(E){let _=E.target;_.removeEventListener("dispose",h);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var rr=class{constructor(e={}){let{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let g=new Uint32Array(4),y=new Int32Array(4),v=null,h=null,p=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this._useLegacyLights=!1,this.toneMapping=di,this.toneMappingExposure=1;let _=this,w=!1,T=0,A=0,L=null,k=-1,b=null,C=new Et,B=new Et,j=null,Y=new tt(0),U=0,$=t.width,ee=t.height,re=1,le=null,G=null,he=new Et(0,0,$,ee),I=new Et(0,0,$,ee),te=!1,Ee=new sr,ge=!1,de=!1,Ie=null,Ae=new vt,Fe=new xe,ze=new N,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function De(){return L===null?re:1}let D=n;function Se(x,F){for(let V=0;V<x.length;V++){let X=x[V],q=t.getContext(X,F);if(q!==null)return q}return null}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r158"),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),D===null){let F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),D=Se(F,x),D===null)throw Se(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let ie,ue,ce,_e,we,Me,Ne,et,yt,P,M,Z,me,Q,fe,ke,pe,Te,Ze,Je,se,ot,We,$e;function Xe(){ie=new fg(D),ue=new og(D,ie,e),ie.init(ue),ot=new W0(D,ie,ue),ce=new H0(D,ie,ue),_e=new gg(D),we=new P0,Me=new G0(D,ie,ce,we,ue,ot,_e),Ne=new cg(_),et=new dg(_),yt=new Ef(D,ue),We=new rg(D,ie,yt,ue),P=new pg(D,yt,_e,We),M=new xg(D,P,yt,_e),Ze=new vg(D,ue,Me),ke=new lg(we),Z=new R0(_,Ne,et,ie,ue,We,ke),me=new X0(_,we),Q=new I0,fe=new k0(ie,ue),Te=new sg(_,Ne,et,ce,M,d,l),pe=new V0(_,M,ue),$e=new q0(D,_e,ue,ce),Je=new ag(D,ie,_e,ue),se=new mg(D,ie,_e,ue),_e.programs=Z.programs,_.capabilities=ue,_.extensions=ie,_.properties=we,_.renderLists=Q,_.shadowMap=pe,_.state=ce,_.info=_e}Xe();let Oe=new Tl(_,D);this.xr=Oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let x=ie.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ie.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(x){x!==void 0&&(re=x,this.setSize($,ee,!1))},this.getSize=function(x){return x.set($,ee)},this.setSize=function(x,F,V=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,ee=F,t.width=Math.floor(x*re),t.height=Math.floor(F*re),V===!0&&(t.style.width=x+"px",t.style.height=F+"px"),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set($*re,ee*re).floor()},this.setDrawingBufferSize=function(x,F,V){$=x,ee=F,re=V,t.width=Math.floor(x*V),t.height=Math.floor(F*V),this.setViewport(0,0,x,F)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(he)},this.setViewport=function(x,F,V,X){x.isVector4?he.set(x.x,x.y,x.z,x.w):he.set(x,F,V,X),ce.viewport(C.copy(he).multiplyScalar(re).floor())},this.getScissor=function(x){return x.copy(I)},this.setScissor=function(x,F,V,X){x.isVector4?I.set(x.x,x.y,x.z,x.w):I.set(x,F,V,X),ce.scissor(B.copy(I).multiplyScalar(re).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(x){ce.setScissorTest(te=x)},this.setOpaqueSort=function(x){le=x},this.setTransparentSort=function(x){G=x},this.getClearColor=function(x){return x.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(x=!0,F=!0,V=!0){let X=0;if(x){let q=!1;if(L!==null){let ye=L.texture.format;q=ye===pu||ye===fu||ye===du}if(q){let ye=L.texture.type,Ce=ye===fi||ye===li||ye===Kl||ye===Ii||ye===hu||ye===uu,m=Te.getClearColor(),S=Te.getClearAlpha(),O=m.r,H=m.g,ne=m.b;Ce?(g[0]=O,g[1]=H,g[2]=ne,g[3]=S,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=O,y[1]=H,y[2]=ne,y[3]=S,D.clearBufferiv(D.COLOR,0,y))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),V&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Q.dispose(),fe.dispose(),we.dispose(),Ne.dispose(),et.dispose(),M.dispose(),We.dispose(),$e.dispose(),Z.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",je),Oe.removeEventListener("sessionend",gt),Ie&&(Ie.dispose(),Ie=null),St.stop()};function lt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let x=_e.autoReset,F=pe.enabled,V=pe.autoUpdate,X=pe.needsUpdate,q=pe.type;Xe(),_e.autoReset=x,pe.enabled=F,pe.autoUpdate=V,pe.needsUpdate=X,pe.type=q}function Ue(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function be(x){let F=x.target;F.removeEventListener("dispose",be),oe(F)}function oe(x){ve(x),we.remove(x)}function ve(x){let F=we.get(x).programs;F!==void 0&&(F.forEach(function(V){Z.releaseProgram(V)}),x.isShaderMaterial&&Z.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,V,X,q,ye){F===null&&(F=He);let Ce=q.isMesh&&q.matrixWorld.determinant()<0,m=Ke(x,F,V,X,q);ce.setMaterial(X,Ce);let S=V.index,O=1;if(X.wireframe===!0){if(S=P.getWireframeAttribute(V),S===void 0)return;O=2}let H=V.drawRange,ne=V.attributes.position,Pe=H.start*O,Ye=(H.start+H.count)*O;ye!==null&&(Pe=Math.max(Pe,ye.start*O),Ye=Math.min(Ye,(ye.start+ye.count)*O)),S!==null?(Pe=Math.max(Pe,0),Ye=Math.min(Ye,S.count)):ne!=null&&(Pe=Math.max(Pe,0),Ye=Math.min(Ye,ne.count));let rt=Ye-Pe;if(rt<0||rt===1/0)return;We.setup(q,X,m,V,S);let _t,ht=Je;if(S!==null&&(_t=yt.get(S),ht=se,ht.setIndex(_t)),q.isMesh)X.wireframe===!0?(ce.setLineWidth(X.wireframeLinewidth*De()),ht.setMode(D.LINES)):ht.setMode(D.TRIANGLES);else if(q.isLine){let at=X.linewidth;at===void 0&&(at=1),ce.setLineWidth(at*De()),q.isLineSegments?ht.setMode(D.LINES):q.isLineLoop?ht.setMode(D.LINE_LOOP):ht.setMode(D.LINE_STRIP)}else q.isPoints?ht.setMode(D.POINTS):q.isSprite&&ht.setMode(D.TRIANGLES);if(q.isInstancedMesh)ht.renderInstances(Pe,rt,q.count);else if(V.isInstancedBufferGeometry){let at=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Lt=Math.min(V.instanceCount,at);ht.renderInstances(Pe,rt,Lt)}else ht.render(Pe,rt)};function qe(x,F,V){x.transparent===!0&&x.side===fn&&x.forceSinglePass===!1?(x.side=Kt,x.needsUpdate=!0,ae(x,F,V),x.side=mi,x.needsUpdate=!0,ae(x,F,V),x.side=fn):ae(x,F,V)}this.compile=function(x,F,V=null){V===null&&(V=x),h=fe.get(V),h.init(),E.push(h),V.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),x!==V&&x.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),h.setupLights(_._useLegacyLights);let X=new Set;return x.traverse(function(q){let ye=q.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let m=ye[Ce];qe(m,V,q),X.add(m)}else qe(ye,V,q),X.add(ye)}),E.pop(),h=null,X},this.compileAsync=function(x,F,V=null){let X=this.compile(x,F,V);return new Promise(q=>{function ye(){if(X.forEach(function(Ce){we.get(Ce).currentProgram.isReady()&&X.delete(Ce)}),X.size===0){q(x);return}setTimeout(ye,10)}ie.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let dt=null;function Rt(x){dt&&dt(x)}function je(){St.stop()}function gt(){St.start()}let St=new xu;St.setAnimationLoop(Rt),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(x){dt=x,Oe.setAnimationLoop(x),x===null?St.stop():St.start()},Oe.addEventListener("sessionstart",je),Oe.addEventListener("sessionend",gt),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(F),F=Oe.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,F,L),h=fe.get(x,E.length),h.init(),E.push(h),Ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ee.setFromProjectionMatrix(Ae),de=this.localClippingEnabled,ge=ke.init(this.clippingPlanes,de),v=Q.get(x,p.length),v.init(),p.push(v),Qt(x,F,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(le,G),this.info.render.frame++,ge===!0&&ke.beginShadows();let V=h.state.shadowsArray;if(pe.render(V,x,F),ge===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),Te.render(v,x),h.setupLights(_._useLegacyLights),F.isArrayCamera){let X=F.cameras;for(let q=0,ye=X.length;q<ye;q++){let Ce=X[q];R(v,x,Ce,Ce.viewport)}}else R(v,x,F);L!==null&&(Me.updateMultisampleRenderTarget(L),Me.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(_,x,F),We.resetDefaultState(),k=-1,b=null,E.pop(),E.length>0?h=E[E.length-1]:h=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Qt(x,F,V,X){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Ee.intersectsSprite(x)){X&&ze.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ae);let Ce=M.update(x),m=x.material;m.visible&&v.push(x,Ce,m,V,ze.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Ee.intersectsObject(x))){let Ce=M.update(x),m=x.material;if(X&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ze.copy(x.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ze.copy(Ce.boundingSphere.center)),ze.applyMatrix4(x.matrixWorld).applyMatrix4(Ae)),Array.isArray(m)){let S=Ce.groups;for(let O=0,H=S.length;O<H;O++){let ne=S[O],Pe=m[ne.materialIndex];Pe&&Pe.visible&&v.push(x,Ce,Pe,V,ze.z,ne)}}else m.visible&&v.push(x,Ce,m,V,ze.z,null)}}let ye=x.children;for(let Ce=0,m=ye.length;Ce<m;Ce++)Qt(ye[Ce],F,V,X)}function R(x,F,V,X){let q=x.opaque,ye=x.transmissive,Ce=x.transparent;h.setupLightsView(V),ge===!0&&ke.setGlobalState(_.clippingPlanes,V),ye.length>0&&J(q,ye,F,V),X&&ce.viewport(C.copy(X)),q.length>0&&W(q,F,V),ye.length>0&&W(ye,F,V),Ce.length>0&&W(Ce,F,V),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function J(x,F,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ye=ue.isWebGL2;Ie===null&&(Ie=new Cn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")?Ni:fi,minFilter:nr,samples:ye?4:0})),_.getDrawingBufferSize(Fe),ye?Ie.setSize(Fe.x,Fe.y):Ie.setSize(hl(Fe.x),hl(Fe.y));let Ce=_.getRenderTarget();_.setRenderTarget(Ie),_.getClearColor(Y),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let m=_.toneMapping;_.toneMapping=di,W(x,V,X),Me.updateMultisampleRenderTarget(Ie),Me.updateRenderTargetMipmap(Ie);let S=!1;for(let O=0,H=F.length;O<H;O++){let ne=F[O],Pe=ne.object,Ye=ne.geometry,rt=ne.material,_t=ne.group;if(rt.side===fn&&Pe.layers.test(X.layers)){let ht=rt.side;rt.side=Kt,rt.needsUpdate=!0,K(Pe,V,X,Ye,rt,_t),rt.side=ht,rt.needsUpdate=!0,S=!0}}S===!0&&(Me.updateMultisampleRenderTarget(Ie),Me.updateRenderTargetMipmap(Ie)),_.setRenderTarget(Ce),_.setClearColor(Y,U),_.toneMapping=m}function W(x,F,V){let X=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ye=x.length;q<ye;q++){let Ce=x[q],m=Ce.object,S=Ce.geometry,O=X===null?Ce.material:X,H=Ce.group;m.layers.test(V.layers)&&K(m,F,V,S,O,H)}}function K(x,F,V,X,q,ye){x.onBeforeRender(_,F,V,X,q,ye),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),q.onBeforeRender(_,F,V,X,x,ye),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=Kt,q.needsUpdate=!0,_.renderBufferDirect(V,F,X,q,x,ye),q.side=mi,q.needsUpdate=!0,_.renderBufferDirect(V,F,X,q,x,ye),q.side=fn):_.renderBufferDirect(V,F,X,q,x,ye),x.onAfterRender(_,F,V,X,q,ye)}function ae(x,F,V){F.isScene!==!0&&(F=He);let X=we.get(x),q=h.state.lights,ye=h.state.shadowsArray,Ce=q.state.version,m=Z.getParameters(x,q.state,ye,F,V),S=Z.getProgramCacheKey(m),O=X.programs;X.environment=x.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(x.isMeshStandardMaterial?et:Ne).get(x.envMap||X.environment),O===void 0&&(x.addEventListener("dispose",be),O=new Map,X.programs=O);let H=O.get(S);if(H!==void 0){if(X.currentProgram===H&&X.lightsStateVersion===Ce)return Ge(x,m),H}else m.uniforms=Z.getUniforms(x),x.onBuild(V,m,_),x.onBeforeCompile(m,_),H=Z.acquireProgram(m,S),O.set(S,H),X.uniforms=m.uniforms;let ne=X.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ne.clippingPlanes=ke.uniform),Ge(x,m),X.needsLights=Ve(x),X.lightsStateVersion=Ce,X.needsLights&&(ne.ambientLightColor.value=q.state.ambient,ne.lightProbe.value=q.state.probe,ne.directionalLights.value=q.state.directional,ne.directionalLightShadows.value=q.state.directionalShadow,ne.spotLights.value=q.state.spot,ne.spotLightShadows.value=q.state.spotShadow,ne.rectAreaLights.value=q.state.rectArea,ne.ltc_1.value=q.state.rectAreaLTC1,ne.ltc_2.value=q.state.rectAreaLTC2,ne.pointLights.value=q.state.point,ne.pointLightShadows.value=q.state.pointShadow,ne.hemisphereLights.value=q.state.hemi,ne.directionalShadowMap.value=q.state.directionalShadowMap,ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ne.spotShadowMap.value=q.state.spotShadowMap,ne.spotLightMatrix.value=q.state.spotLightMatrix,ne.spotLightMap.value=q.state.spotLightMap,ne.pointShadowMap.value=q.state.pointShadowMap,ne.pointShadowMatrix.value=q.state.pointShadowMatrix),X.currentProgram=H,X.uniformsList=null,H}function Re(x){if(x.uniformsList===null){let F=x.currentProgram.getUniforms();x.uniformsList=ms.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function Ge(x,F){let V=we.get(x);V.outputColorSpace=F.outputColorSpace,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Ke(x,F,V,X,q){F.isScene!==!0&&(F=He),Me.resetTextureUnits();let ye=F.fog,Ce=X.isMeshStandardMaterial?F.environment:null,m=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:qn,S=(X.isMeshStandardMaterial?et:Ne).get(X.envMap||Ce),O=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,H=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ne=!!V.morphAttributes.position,Pe=!!V.morphAttributes.normal,Ye=!!V.morphAttributes.color,rt=di;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(rt=_.toneMapping);let _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=_t!==void 0?_t.length:0,at=we.get(X),Lt=h.state.lights;if(ge===!0&&(de===!0||x!==b)){let Tt=x===b&&X.id===k;ke.setState(X,x,Tt)}let xt=!1;X.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Lt.state.version||at.outputColorSpace!==m||q.isInstancedMesh&&at.instancing===!1||!q.isInstancedMesh&&at.instancing===!0||q.isSkinnedMesh&&at.skinning===!1||!q.isSkinnedMesh&&at.skinning===!0||q.isInstancedMesh&&at.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&at.instancingColor===!1&&q.instanceColor!==null||at.envMap!==S||X.fog===!0&&at.fog!==ye||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==ke.numPlanes||at.numIntersection!==ke.numIntersection)||at.vertexAlphas!==O||at.vertexTangents!==H||at.morphTargets!==ne||at.morphNormals!==Pe||at.morphColors!==Ye||at.toneMapping!==rt||ue.isWebGL2===!0&&at.morphTargetsCount!==ht)&&(xt=!0):(xt=!0,at.__version=X.version);let Dt=at.currentProgram;xt===!0&&(Dt=ae(X,F,q));let Xt=!1,Qe=!1,it=!1,st=Dt.getUniforms(),ft=at.uniforms;if(ce.useProgram(Dt.program)&&(Xt=!0,Qe=!0,it=!0),X.id!==k&&(k=X.id,Qe=!0),Xt||b!==x){st.setValue(D,"projectionMatrix",x.projectionMatrix),st.setValue(D,"viewMatrix",x.matrixWorldInverse);let Tt=st.map.cameraPosition;Tt!==void 0&&Tt.setValue(D,ze.setFromMatrixPosition(x.matrixWorld)),ue.logarithmicDepthBuffer&&st.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&st.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),b!==x&&(b=x,Qe=!0,it=!0)}if(q.isSkinnedMesh){st.setOptional(D,q,"bindMatrix"),st.setOptional(D,q,"bindMatrixInverse");let Tt=q.skeleton;Tt&&(ue.floatVertexTextures?(Tt.boneTexture===null&&Tt.computeBoneTexture(),st.setValue(D,"boneTexture",Tt.boneTexture,Me),st.setValue(D,"boneTextureSize",Tt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let Vt=V.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0&&ue.isWebGL2===!0)&&Ze.update(q,V,Dt),(Qe||at.receiveShadow!==q.receiveShadow)&&(at.receiveShadow=q.receiveShadow,st.setValue(D,"receiveShadow",q.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ft.envMap.value=S,ft.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1),Qe&&(st.setValue(D,"toneMappingExposure",_.toneMappingExposure),at.needsLights&&Be(ft,it),ye&&X.fog===!0&&me.refreshFogUniforms(ft,ye),me.refreshMaterialUniforms(ft,X,re,ee,Ie),ms.upload(D,Re(at),ft,Me)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ms.upload(D,Re(at),ft,Me),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&st.setValue(D,"center",q.center),st.setValue(D,"modelViewMatrix",q.modelViewMatrix),st.setValue(D,"normalMatrix",q.normalMatrix),st.setValue(D,"modelMatrix",q.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Tt=X.uniformsGroups;for(let qt=0,ti=Tt.length;qt<ti;qt++)if(ue.isWebGL2){let ni=Tt[qt];$e.update(ni,Dt),$e.bind(ni,Dt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Dt}function Be(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function Ve(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,F,V){we.get(x.texture).__webglTexture=F,we.get(x.depthTexture).__webglTexture=V;let X=we.get(x);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(x,F){let V=we.get(x);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(x,F=0,V=0){L=x,T=F,A=V;let X=!0,q=null,ye=!1,Ce=!1;if(x){let S=we.get(x);S.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(D.FRAMEBUFFER,null),X=!1):S.__webglFramebuffer===void 0?Me.setupRenderTarget(x):S.__hasExternalTextures&&Me.rebindTextures(x,we.get(x.texture).__webglTexture,we.get(x.depthTexture).__webglTexture);let O=x.texture;(O.isData3DTexture||O.isDataArrayTexture||O.isCompressedArrayTexture)&&(Ce=!0);let H=we.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(H[F])?q=H[F][V]:q=H[F],ye=!0):ue.isWebGL2&&x.samples>0&&Me.useMultisampledRTT(x)===!1?q=we.get(x).__webglMultisampledFramebuffer:Array.isArray(H)?q=H[V]:q=H,C.copy(x.viewport),B.copy(x.scissor),j=x.scissorTest}else C.copy(he).multiplyScalar(re).floor(),B.copy(I).multiplyScalar(re).floor(),j=te;if(ce.bindFramebuffer(D.FRAMEBUFFER,q)&&ue.drawBuffers&&X&&ce.drawBuffers(x,q),ce.viewport(C),ce.scissor(B),ce.setScissorTest(j),ye){let S=we.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,S.__webglTexture,V)}else if(Ce){let S=we.get(x.texture),O=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,S.__webglTexture,V||0,O)}k=-1},this.readRenderTargetPixels=function(x,F,V,X,q,ye,Ce){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let m=we.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ce!==void 0&&(m=m[Ce]),m){ce.bindFramebuffer(D.FRAMEBUFFER,m);try{let S=x.texture,O=S.format,H=S.type;if(O!==An&&ot.convert(O)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ne=H===Ni&&(ie.has("EXT_color_buffer_half_float")||ue.isWebGL2&&ie.has("EXT_color_buffer_float"));if(H!==fi&&ot.convert(H)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(H===ci&&(ue.isWebGL2||ie.has("OES_texture_float")||ie.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-X&&V>=0&&V<=x.height-q&&D.readPixels(F,V,X,q,ot.convert(O),ot.convert(H),ye)}finally{let S=L!==null?we.get(L).__webglFramebuffer:null;ce.bindFramebuffer(D.FRAMEBUFFER,S)}}},this.copyFramebufferToTexture=function(x,F,V=0){let X=Math.pow(2,-V),q=Math.floor(F.image.width*X),ye=Math.floor(F.image.height*X);Me.setTexture2D(F,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,x.x,x.y,q,ye),ce.unbindTexture()},this.copyTextureToTexture=function(x,F,V,X=0){let q=F.image.width,ye=F.image.height,Ce=ot.convert(V.format),m=ot.convert(V.type);Me.setTexture2D(V,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,x.x,x.y,q,ye,Ce,m,F.image.data):F.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,x.x,x.y,F.mipmaps[0].width,F.mipmaps[0].height,Ce,F.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,X,x.x,x.y,Ce,m,F.image),X===0&&V.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(x,F,V,X,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=x.max.x-x.min.x+1,Ce=x.max.y-x.min.y+1,m=x.max.z-x.min.z+1,S=ot.convert(X.format),O=ot.convert(X.type),H;if(X.isData3DTexture)Me.setTexture3D(X,0),H=D.TEXTURE_3D;else if(X.isDataArrayTexture)Me.setTexture2DArray(X,0),H=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let ne=D.getParameter(D.UNPACK_ROW_LENGTH),Pe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ye=D.getParameter(D.UNPACK_SKIP_PIXELS),rt=D.getParameter(D.UNPACK_SKIP_ROWS),_t=D.getParameter(D.UNPACK_SKIP_IMAGES),ht=V.isCompressedTexture?V.mipmaps[0]:V.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,ht.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,x.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,x.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,x.min.z),V.isDataTexture||V.isData3DTexture?D.texSubImage3D(H,q,F.x,F.y,F.z,ye,Ce,m,S,O,ht.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(H,q,F.x,F.y,F.z,ye,Ce,m,S,ht.data)):D.texSubImage3D(H,q,F.x,F.y,F.z,ye,Ce,m,S,O,ht),D.pixelStorei(D.UNPACK_ROW_LENGTH,ne),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,rt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_t),q===0&&X.generateMipmaps&&D.generateMipmap(H),ce.unbindTexture()},this.initTexture=function(x){x.isCubeTexture?Me.setTextureCube(x,0):x.isData3DTexture?Me.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Me.setTexture2DArray(x,0):Me.setTexture2D(x,0),ce.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,ce.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jl?"display-p3":"srgb",t.unpackColorSpace=Mt.workingColorSpace===Ga?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ft?Ui:mu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ui?Ft:qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},El=class extends rr{};El.prototype.isWebGL1Renderer=!0;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Al=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new N,Ca=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Ws=new N,os=new N,ls=new N,cs=new xe,$s=new xe,Tu=new vt,Kr=new N,Xs=new N,jr=new N,Vh=new xe,Yo=new xe,Hh=new xe,Ra=class extends $t{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Al(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Ca(n,3,0,!1)),as.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qr(Kr.set(-.5,-.5,0),ls,a,os,s,r),Qr(Xs.set(.5,-.5,0),ls,a,os,s,r),Qr(jr.set(.5,.5,0),ls,a,os,s,r),Vh.set(0,0),Yo.set(1,0),Hh.set(1,1);let o=e.ray.intersectTriangle(Kr,Xs,jr,!1,Ws);if(o===null&&(Qr(Xs.set(-.5,.5,0),ls,a,os,s,r),Yo.set(0,1),o=e.ray.intersectTriangle(Kr,jr,Xs,!1,Ws),o===null))return;let l=e.ray.origin.distanceTo(Ws);l<e.near||l>e.far||t.push({distance:l,point:Ws.clone(),uv:hi.getInterpolation(Ws,Kr,Xs,jr,Vh,Yo,Hh,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(i,e,t,n,s,r){cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($s.x=r*cs.x-s*cs.y,$s.y=s*cs.x+r*cs.y):$s.copy(cs),i.copy(e),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(Tu)}var Ts=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new vt,Gh=new vt,ea=[],Wh=new Yn,Y0=new vt,qs=new pt,Ys=new Zn,or=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Wh.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Ys.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Gh.multiplyMatrices(n,hs),qs.matrixWorld=Gh,qs.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$h=new N,Xh=new N,qh=new vt,Zo=new vs,ta=new Zn,Pa=class extends $t{constructor(e=new Nt,t=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$h.fromBufferAttribute(t,s-1),Xh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$h.distanceTo(Xh);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;qh.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new N,u=new N,f=new N,d=new N,g=this.isLineSegments?2:1,y=n.index,h=n.attributes.position;if(y!==null){let p=Math.max(0,a.start),E=Math.min(y.count,a.start+a.count);for(let _=p,w=E-1;_<w;_+=g){let T=y.getX(_),A=y.getX(_+1);if(c.fromBufferAttribute(h,T),u.fromBufferAttribute(h,A),Zo.distanceSqToSegment(c,u,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(d);k<e.near||k>e.far||t.push({distance:k,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),E=Math.min(h.count,a.start+a.count);for(let _=p,w=E-1;_<w;_+=g){if(c.fromBufferAttribute(h,_),u.fromBufferAttribute(h,_+1),Zo.distanceSqToSegment(c,u,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(d);A<e.near||A>e.far||t.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Yh=new N,Zh=new N,Es=class extends Pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yh.fromBufferAttribute(t,s),Zh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yh.distanceTo(Zh);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends Pa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},As=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jh=new vt,Cl=new vs,na=new Zn,ia=new N,lr=class extends $t{constructor(e=new Nt,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Jh.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(Jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let y=d,v=g;y<v;y++){let h=c.getX(y);ia.fromBufferAttribute(f,h),Kh(ia,h,l,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,v=g;y<v;y++)ia.fromBufferAttribute(f,y),Kh(ia,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kh(i,e,t,n,s,r,a){let o=Cl.distanceSqToPoint(i);if(o<t){let l=new N;Cl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var _i=class extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,g=(a-u)/d;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],a=[],o=new N,l=new vt;for(let g=0;g<=e;g++){let y=g/e;s[g]=this.getTangentAt(y,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Gt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,y))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Gt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],g*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new xe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,g=c-this.aY;l=d*u-g*f+this.aX,c=d*f+g*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,g*=u,s(a,o,d,g)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sa=new N,Jo=new ec,Ko=new ec,jo=new ec,hr=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(f),g),v=Math.pow(f.distanceToSquared(d),g),h=Math.pow(d.distanceToSquared(u),g);v<1e-4&&(v=1),y<1e-4&&(y=v),h<1e-4&&(h=v),Jo.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,y,v,h),Ko.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,y,v,h),jo.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,y,v,h)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ko.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),jo.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Jo.calc(l),Ko.calc(l),jo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Z0(i,e){let t=1-i;return t*t*e}function J0(i,e){return 2*(1-i)*i*e}function K0(i,e){return i*i*e}function Qs(i,e,t,n){return Z0(i,e)+J0(i,t)+K0(i,n)}function j0(i,e){let t=1-i;return t*t*t*e}function Q0(i,e){let t=1-i;return 3*t*t*i*e}function ey(i,e){return 3*(1-i)*i*i*e}function ty(i,e){return i*i*i*e}function er(i,e,t,n,s){return j0(i,e)+Q0(i,t)+ey(i,n)+ty(i,s)}var Ia=class extends yn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends yn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y),er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends yn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends yn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends yn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends yn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y),Qs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(jh(o,l.x,c.x,u.x,f.x),jh(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:hr,CubicBezierCurve:Ia,CubicBezierCurve3:Pl,EllipseCurve:cr,LineCurve:Da,LineCurve3:Ll,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Il,SplineCurve:Fa}),Ul=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dl[s.type]().fromJSON(s))}return this}},Na=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ua(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ia(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ur=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,u=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let g=n+f/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dr=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],g=[],y=0,v=[],h=n/2,p=0;E(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(g,2));function E(){let w=new N,T=new N,A=0,L=(t-e)/n;for(let k=0;k<=r;k++){let b=[],C=k/r,B=C*(t-e)+e;for(let j=0;j<=s;j++){let Y=j/s,U=Y*l+o,$=Math.sin(U),ee=Math.cos(U);T.x=B*$,T.y=-C*n+h,T.z=B*ee,f.push(T.x,T.y,T.z),w.set($,L,ee).normalize(),d.push(w.x,w.y,w.z),g.push(Y,1-C),b.push(y++)}v.push(b)}for(let k=0;k<s;k++)for(let b=0;b<r;b++){let C=v[b][k],B=v[b+1][k],j=v[b+1][k+1],Y=v[b][k+1];u.push(C,B,Y),u.push(B,j,Y),A+=6}c.addGroup(p,A,0),p+=A}function _(w){let T=y,A=new xe,L=new N,k=0,b=w===!0?e:t,C=w===!0?1:-1;for(let j=1;j<=s;j++)f.push(0,h*C,0),d.push(0,C,0),g.push(.5,.5),y++;let B=y;for(let j=0;j<=s;j++){let U=j/s*l+o,$=Math.cos(U),ee=Math.sin(U);L.x=b*ee,L.y=h*C,L.z=b*$,f.push(L.x,L.y,L.z),d.push(0,C,0),A.x=$*.5+.5,A.y=ee*.5*C+.5,g.push(A.x,A.y),y++}for(let j=0;j<s;j++){let Y=T+j,U=B+j;w===!0?u.push(U,U+1,Y):u.push(U+1,U,Y),k+=3}c.addGroup(p,k,w===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ra=new N,aa=new N,Qo=new N,oa=new hi,fr=class extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ua*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},g=[];for(let y=0;y<l;y+=3){a?(c[0]=a.getX(y),c[1]=a.getX(y+1),c[2]=a.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:v,b:h,c:p}=oa;if(v.fromBufferAttribute(o,c[0]),h.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),oa.getNormal(Qo),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){let _=(E+1)%3,w=f[E],T=f[_],A=oa[u[E]],L=oa[u[_]],k=`${w}_${T}`,b=`${T}_${w}`;b in d&&d[b]?(Qo.dot(d[b].normal)<=r&&(g.push(A.x,A.y,A.z),g.push(L.x,L.y,L.z)),d[b]=null):k in d||(d[k]={index0:c[E],index1:c[_],normal:Qo.clone()})}}for(let y in d)if(d[y]){let{index0:v,index1:h}=d[y];ra.fromBufferAttribute(o,v),aa.fromBufferAttribute(o,h),g.push(ra.x,ra.y,ra.z),g.push(aa.x,aa.y,aa.z)}this.setAttribute("position",new At(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vi=class extends Na{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}},ny={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Eu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,d,g;if(n&&(r=oy(i,e,r,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let y=t;y<s;y+=t)f=i[y],d=i[y+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);g=Math.max(c-o,u-l),g=g!==0?32767/g:0}return pr(r,a,t,o,l,g,0),a}};function Eu(i,e,t,n,s){let r,a;if(s===_y(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Qh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Qh(r,i[r],i[r+1],a);return a&&$a(a,a.next)&&(gr(a),a=a.next),a}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($a(t,t.next)||It(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&dy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sy(i,n,s,r):iy(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ry(ki(i),e,t),pr(i,e,t,n,s,r,2)):a===2&&ay(i,e,t,n,s,r):pr(ki(i),e,t,n,s,r,1);break}}}function iy(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,g=o>l?o>c?o:c:l>c?l:c,y=n.next;for(;y!==e;){if(y.x>=u&&y.x<=d&&y.y>=f&&y.y<=g&&ds(s,o,r,l,a,c,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function sy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,g=o<l?o<c?o:c:l<c?l:c,y=u<f?u<d?u:d:f<d?f:d,v=o>l?o>c?o:c:l>c?l:c,h=u>f?u>d?u:d:f>d?f:d,p=Fl(g,y,e,t,n),E=Fl(v,h,e,t,n),_=i.prevZ,w=i.nextZ;for(;_&&_.z>=p&&w&&w.z<=E;){if(_.x>=g&&_.x<=v&&_.y>=y&&_.y<=h&&_!==s&&_!==a&&ds(o,u,l,f,c,d,_.x,_.y)&&It(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=g&&w.x<=v&&w.y>=y&&w.y<=h&&w!==s&&w!==a&&ds(o,u,l,f,c,d,w.x,w.y)&&It(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=p;){if(_.x>=g&&_.x<=v&&_.y>=y&&_.y<=h&&_!==s&&_!==a&&ds(o,u,l,f,c,d,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=E;){if(w.x>=g&&w.x<=v&&w.y>=y&&w.y<=h&&w!==s&&w!==a&&ds(o,u,l,f,c,d,w.x,w.y)&&It(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function ry(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!$a(s,r)&&Au(s,n,n.next,r)&&mr(s,r)&&mr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),gr(n),gr(n.next),n=i=r),n=n.next}while(n!==i);return ki(n)}function ay(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&my(a,o)){let l=Cu(a,o);a=ki(a,a.next),l=ki(l,l.next),pr(a,e,t,n,s,r,0),pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function oy(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Eu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(py(c));for(s.sort(ly),r=0;r<s.length;r++)t=cy(s[r],t);return t}function ly(i,e){return i.x-e.x}function cy(i,e){let t=hy(i,e);if(!t)return e;let n=Cu(t,i);return ki(n,n.next),ki(t,t.next)}function hy(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ds(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(r-t.x),mr(t,i)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&uy(s,t)))&&(s=t,u=f)),t=t.next;while(t!==o);return s}function uy(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function dy(i,e,t,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fy(s)}function fy(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function py(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ds(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function my(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gy(i,e)&&(mr(i,e)&&mr(e,i)&&yy(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||$a(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $a(i,e){return i.x===e.x&&i.y===e.y}function Au(i,e,t,n){let s=ca(It(i,e,t)),r=ca(It(i,e,n)),a=ca(It(t,n,i)),o=ca(It(t,n,e));return!!(s!==r&&a!==o||s===0&&la(i,t,e)||r===0&&la(i,n,e)||a===0&&la(t,i,n)||o===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ca(i){return i>0?1:i<0?-1:0}function gy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function yy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cu(i,e){let t=new Nl(i.i,i.x,i.y),n=new Nl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qh(i,e,t,n){let s=new Nl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _y(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];eu(e),tu(n,e);let a=e.length;t.forEach(eu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,tu(n,t[l]);let o=ny.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends Nt{constructor(e=new vi([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:g-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:vy,_,w=!1,T,A,L,k;p&&(_=p.getSpacedPoints(u),w=!0,d=!1,T=p.computeFrenetFrames(u,!1),A=new N,L=new N,k=new N),d||(h=0,g=0,y=0,v=0);let b=o.extractPoints(c),C=b.shape,B=b.holes;if(!pi.isClockWise(C)){C=C.reverse();for(let D=0,Se=B.length;D<Se;D++){let ie=B[D];pi.isClockWise(ie)&&(B[D]=ie.reverse())}}let Y=pi.triangulateShape(C,B),U=C;for(let D=0,Se=B.length;D<Se;D++){let ie=B[D];C=C.concat(ie)}function $(D,Se,ie){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(Se,ie)}let ee=C.length,re=Y.length;function le(D,Se,ie){let ue,ce,_e,we=D.x-Se.x,Me=D.y-Se.y,Ne=ie.x-D.x,et=ie.y-D.y,yt=we*we+Me*Me,P=we*et-Me*Ne;if(Math.abs(P)>Number.EPSILON){let M=Math.sqrt(yt),Z=Math.sqrt(Ne*Ne+et*et),me=Se.x-Me/M,Q=Se.y+we/M,fe=ie.x-et/Z,ke=ie.y+Ne/Z,pe=((fe-me)*et-(ke-Q)*Ne)/(we*et-Me*Ne);ue=me+we*pe-D.x,ce=Q+Me*pe-D.y;let Te=ue*ue+ce*ce;if(Te<=2)return new xe(ue,ce);_e=Math.sqrt(Te/2)}else{let M=!1;we>Number.EPSILON?Ne>Number.EPSILON&&(M=!0):we<-Number.EPSILON?Ne<-Number.EPSILON&&(M=!0):Math.sign(Me)===Math.sign(et)&&(M=!0),M?(ue=-Me,ce=we,_e=Math.sqrt(yt)):(ue=we,ce=Me,_e=Math.sqrt(yt/2))}return new xe(ue/_e,ce/_e)}let G=[];for(let D=0,Se=U.length,ie=Se-1,ue=D+1;D<Se;D++,ie++,ue++)ie===Se&&(ie=0),ue===Se&&(ue=0),G[D]=le(U[D],U[ie],U[ue]);let he=[],I,te=G.concat();for(let D=0,Se=B.length;D<Se;D++){let ie=B[D];I=[];for(let ue=0,ce=ie.length,_e=ce-1,we=ue+1;ue<ce;ue++,_e++,we++)_e===ce&&(_e=0),we===ce&&(we=0),I[ue]=le(ie[ue],ie[_e],ie[we]);he.push(I),te=te.concat(I)}for(let D=0;D<h;D++){let Se=D/h,ie=g*Math.cos(Se*Math.PI/2),ue=y*Math.sin(Se*Math.PI/2)+v;for(let ce=0,_e=U.length;ce<_e;ce++){let we=$(U[ce],G[ce],ue);Ae(we.x,we.y,-ie)}for(let ce=0,_e=B.length;ce<_e;ce++){let we=B[ce];I=he[ce];for(let Me=0,Ne=we.length;Me<Ne;Me++){let et=$(we[Me],I[Me],ue);Ae(et.x,et.y,-ie)}}}let Ee=y+v;for(let D=0;D<ee;D++){let Se=d?$(C[D],te[D],Ee):C[D];w?(L.copy(T.normals[0]).multiplyScalar(Se.x),A.copy(T.binormals[0]).multiplyScalar(Se.y),k.copy(_[0]).add(L).add(A),Ae(k.x,k.y,k.z)):Ae(Se.x,Se.y,0)}for(let D=1;D<=u;D++)for(let Se=0;Se<ee;Se++){let ie=d?$(C[Se],te[Se],Ee):C[Se];w?(L.copy(T.normals[D]).multiplyScalar(ie.x),A.copy(T.binormals[D]).multiplyScalar(ie.y),k.copy(_[D]).add(L).add(A),Ae(k.x,k.y,k.z)):Ae(ie.x,ie.y,f/u*D)}for(let D=h-1;D>=0;D--){let Se=D/h,ie=g*Math.cos(Se*Math.PI/2),ue=y*Math.sin(Se*Math.PI/2)+v;for(let ce=0,_e=U.length;ce<_e;ce++){let we=$(U[ce],G[ce],ue);Ae(we.x,we.y,f+ie)}for(let ce=0,_e=B.length;ce<_e;ce++){let we=B[ce];I=he[ce];for(let Me=0,Ne=we.length;Me<Ne;Me++){let et=$(we[Me],I[Me],ue);w?Ae(et.x,et.y+_[u-1].y,_[u-1].x+ie):Ae(et.x,et.y,f+ie)}}}ge(),de();function ge(){let D=s.length/3;if(d){let Se=0,ie=ee*Se;for(let ue=0;ue<re;ue++){let ce=Y[ue];Fe(ce[2]+ie,ce[1]+ie,ce[0]+ie)}Se=u+h*2,ie=ee*Se;for(let ue=0;ue<re;ue++){let ce=Y[ue];Fe(ce[0]+ie,ce[1]+ie,ce[2]+ie)}}else{for(let Se=0;Se<re;Se++){let ie=Y[Se];Fe(ie[2],ie[1],ie[0])}for(let Se=0;Se<re;Se++){let ie=Y[Se];Fe(ie[0]+ee*u,ie[1]+ee*u,ie[2]+ee*u)}}n.addGroup(D,s.length/3-D,0)}function de(){let D=s.length/3,Se=0;Ie(U,Se),Se+=U.length;for(let ie=0,ue=B.length;ie<ue;ie++){let ce=B[ie];Ie(ce,Se),Se+=ce.length}n.addGroup(D,s.length/3-D,1)}function Ie(D,Se){let ie=D.length;for(;--ie>=0;){let ue=ie,ce=ie-1;ce<0&&(ce=D.length-1);for(let _e=0,we=u+h*2;_e<we;_e++){let Me=ee*_e,Ne=ee*(_e+1),et=Se+ue+Me,yt=Se+ce+Me,P=Se+ce+Ne,M=Se+ue+Ne;ze(et,yt,P,M)}}}function Ae(D,Se,ie){l.push(D),l.push(Se),l.push(ie)}function Fe(D,Se,ie){He(D),He(Se),He(ie);let ue=s.length/3,ce=E.generateTopUV(n,s,ue-3,ue-2,ue-1);De(ce[0]),De(ce[1]),De(ce[2])}function ze(D,Se,ie,ue){He(D),He(Se),He(ue),He(Se),He(ie),He(ue);let ce=s.length/3,_e=E.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);De(_e[0]),De(_e[1]),De(_e[3]),De(_e[1]),De(_e[2]),De(_e[3])}function He(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function De(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,e.options)}},vy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[s*3],g=e[s*3+1],y=e[s*3+2],v=e[r*3],h=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-f),new xe(d,1-y),new xe(v,1-p)]:[new xe(o,1-l),new xe(u,1-f),new xe(g,1-y),new xe(h,1-p)]}};function xy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rs=class i extends Nt{constructor(e=new vi([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2));function c(u){let f=s.length/3,d=u.extractPoints(t),g=d.shape,y=d.holes;pi.isClockWise(g)===!1&&(g=g.reverse());for(let h=0,p=y.length;h<p;h++){let E=y[h];pi.isClockWise(E)===!0&&(y[h]=E.reverse())}let v=pi.triangulateShape(g,y);for(let h=0,p=y.length;h<p;h++){let E=y[h];g=g.concat(E)}for(let h=0,p=g.length;h<p;h++){let E=g[h];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let h=0,p=v.length;h<p;h++){let E=v[h],_=E[0]+f,w=E[1]+f,T=E[2]+f;n.push(_,w,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return My(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function My(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Oa=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new N,d=new N,g=[],y=[],v=[],h=[];for(let p=0;p<=n;p++){let E=[],_=p/n,w=0;p===0&&a===0?w=.5/t:p===n&&l===Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){let A=T/t;f.x=-e*Math.cos(s+A*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+A*r)*Math.sin(a+_*o),y.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),h.push(A+w,1-_),E.push(c++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=u[p][E+1],w=u[p][E],T=u[p+1][E],A=u[p+1][E+1];(p!==0||a>0)&&g.push(_,w,A),(p!==n-1||l<Math.PI)&&g.push(w,T,A)}this.setIndex(g),this.setAttribute("position",new At(y,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jn=class extends Ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function by(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*n-t;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,y=(n-t)/(s-t),v=y*y,h=v*y,p=-d*h+2*d*v-d*y,E=(1+d)*h+(-1.5-2*d)*v+(-.5+d)*y+1,_=(-1-g)*h+(1.5+g)*v+.5*y,w=g*h-g*v;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+E*a[c+T]+_*a[l+T]+w*a[f+T];return r}},kl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Bl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&by(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,g=f+n;for(let y=0;y!==n;++y){let v=t[f+y];if(v!==t[d+y]||v!==t[g+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=pa;var Bi=class extends Pn{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=fa;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Pn{};zl.prototype.ValueTypeName="color";var Vl=class extends Pn{};Vl.prototype.ValueTypeName="number";var Hl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yr=class extends Pn{InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.DefaultInterpolation=pa;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Pn{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fa;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Pn{};Gl.prototype.ValueTypeName="vector";var Wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],y=c[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return y}return null}}},Sy=new Wl,$l=class{constructor(e){this.manager=e!==void 0?e:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var el=new vt,nu=new N,iu=new N,Ba=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),el.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var su=new vt,Zs=new N,tl=new N,Xl=class extends Ba{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zs),tl.copy(n.position),tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tl),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su)}},_r=class extends ka{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ql=class extends Ba{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var tc="\\[\\]\\.:\\/",wy=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",Ty="[^"+tc.replace("\\.","")+"]",Ey=/((?:WC+[\/:])*)/.source.replace("WC",nc),Ay=/(WCOD+)?/.source.replace("WCOD",Ty),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),Py=new RegExp("^"+Ey+Ay+Cy+Ry+"$"),Ly=["material","materials","bones","map"],Yl=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(e){let t=Py.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ly.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Yl;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var Va=class{constructor(e,t,n=0,s=1/0){this.ray=new vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(ru),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zl(e[s],this,n,t);return n.sort(ru),n}};function ru(i,e){return i.distance-e.distance}function Zl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Zl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"158"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="158");var Dy=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],bt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),jt=(i,e,t)=>i+(e-i)*t,Ln=i=>i*i*(3-2*i),Xa=matchMedia("(prefers-reduced-motion:reduce)").matches,ic=i=>()=>(i=i*16807%2147483647)/2147483647;function Ru(i){let e,t=!1,n=R=>new rr({canvas:R,antialias:!1,powerPreference:"high-performance"}),s;if(typeof OffscreenCanvas<"u"&&OffscreenCanvas.prototype.transferToImageBitmap&&window.ImageBitmapRenderingContext)try{e=new OffscreenCanvas(300,150),s=n(e),t=!0}catch{s=null}s||(e=document.createElement("canvas"),s=n(e)),s.setPixelRatio(1),s.toneMapping=Jl,s.toneMappingExposure=1.05,s.setClearColor("#030509",1);let r=new ws,a=new Jt(30,1,.1,400),o=.0165;r.fog=new Aa("#04101f",o);{let R=new ws,J=(K,ae,Re,Ge,Ke,Be,Ve)=>{let x=new pt(new yi(Re,Ge),new rn({color:new tt(K).multiplyScalar(ae),side:fn}));x.position.set(Ke,Be,Ve),x.lookAt(0,0,0),R.add(x)};J("#ffffff",5,7,1.4,0,7,3),J("#29a7ff",16,1.1,9,-7,1,2),J("#bfe3ff",5,.7,8,7,0,3),J("#1470ff",7,8,1,0,-7,-1),J("#ffffff",1.2,3,3,-2,3,8),J("#29a7ff",5,9,.5,0,3,-8);let W=new Ss(s);r.environment=W.fromScene(R,.02).texture,W.dispose()}let l=(R,J,W)=>{let K=document.createElement("canvas");K.width=K.height=R,J(K.getContext("2d"),ic(7));let ae=new _i(K);return ae.wrapS=ae.wrapT=tr,ae.anisotropy=8,W&&(ae.colorSpace=Ft),ae},c=(R,J,W)=>{let K=(ae,Re,Ge,Ke,Be)=>{if(Be<1||Ge<54&&Ke<54||J()<.1&&Be<4){W(ae+3,Re+3,Ge-6,Ke-6,J);return}let Ve=.3+J()*.4;if(Ge>Ke){let x=Math.round(Ge*Ve);K(ae,Re,x,Ke,Be-1),K(ae+x,Re,Ge-x,Ke,Be-1)}else{let x=Math.round(Ke*Ve);K(ae,Re,Ge,x,Be-1),K(ae,Re+x,Ge,Ke-x,Be-1)}};K(0,0,1024,1024,6)},u=(R,J,W,K,ae,Re,Ge)=>{let Ke=Re(),Be=Ke<.4?5:Ke<.75?8:12,Ve=Re()<.5;R.fillStyle=Ge;for(let x=Be;x<(Ve?K:ae)-3;x+=Be){let F=(Ve?ae:K)*(Ke>.86?.4+.6*Re():1);Ve?R.fillRect(J+x,W,1.4,F):R.fillRect(J,W+x,F,1.4)}if(Ke<.3)for(let x=22;x<(Ve?ae:K)-3;x+=22)Ve?R.fillRect(J,W+x,K,1.4):R.fillRect(J+x,W,1.4,ae)},f=(R,J,W,K)=>{let ae=l(1024,(Re,Ge)=>{Re.fillStyle=R,Re.fillRect(0,0,1024,1024),c(Re,Ge,(Ke,Be,Ve,x,F)=>{Re.fillStyle=J(F()),Re.fillRect(Ke,Be,Ve,x),u(Re,Ke,Be,Ve,x,F,W)})},K);return ae.repeat.set(.36,.36),ae},d=f("#0a0f18",R=>R<.5?"#101a29":R<.8?"#16253a":"#0d1420","#2c486b",1),g=f("#fff",R=>(R=95+R*90|0,`rgb(${R},${R},${R})`),"#d0d0d0"),y=f("#0b2233",R=>R<.5?"#0c3a5e":R<.8?"#0f5488":"#08263d","#7fd0ff",1),v=.0052,h=R=>Dy.map(J=>new vi(J.map(([W,K])=>new xe((W-637.5)*R,(676.5-K)*R)))),p=new mn;r.add(p);let E=new Jn({color:"#c4d4ea",map:d,roughnessMap:g,metalness:.86,roughness:.62,clearcoat:.55,clearcoatRoughness:.2,emissive:"#ffffff",emissiveMap:y,emissiveIntensity:.05,envMapIntensity:1.25}),_=new Oi({color:"#4db6ff",transparent:!0,opacity:.34}),w=(R,J)=>new pt(new Rs(new vi([[764,540],[844,494],[742,527]].map(([W,K])=>new xe((W-637.5)*R,(676.5-K)*R)))),J);{let R=new rn({color:"#010409",transparent:!0,opacity:.86,side:fn});[1,-1].forEach(J=>{let W=w(v,R);W.position.z=J*.268,W.renderOrder=2,W.add(new Es(new fr(W.geometry),_)),p.add(W)})}h(v).forEach(R=>{let J=new Cs(R,{depth:.46,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:4});J.translate(0,0,-.23);let W=new pt(J,E);W.add(new Es(new fr(J,32),_)),p.add(W)});let T=(()=>{let R=document.createElement("canvas");R.width=R.height=128;let J=R.getContext("2d"),W=J.createRadialGradient(64,64,0,64,64,64);return W.addColorStop(0,"#fff"),W.addColorStop(.25,"#9ad6ffcc"),W.addColorStop(1,"#29a7ff00"),J.fillStyle=W,J.fillRect(0,0,128,128),new _i(R)})(),A=new Ra(new ar({map:T,color:new tt(.115,.46,1),transparent:!0,opacity:.34,depthWrite:!1,blending:Fi,fog:!1}));r.add(A);let L=6,k=Array.from({length:L},()=>new Et(0,0,0,0)),b=new Float32Array(L),C={t:{value:0},src:{value:k},pw:{value:b},fog:{value:o},dawn:{value:0},rev:{value:0},sky:{value:new tt("#04101f")}},B=`uniform float t,fog,dawn,rev;uniform vec4 src[${L}];uniform float pw[${L}];uniform vec3 sky;
 vec2 lit(vec2 p){vec2 r=vec2(0.);for(int i=0;i<${L};i++){if(pw[i]<=0.)continue;float d=distance(p,src[i].xy),e=src[i].z-d;r.x+=pw[i]*src[i].w*smoothstep(0.,5.,e)*exp(-d*.03);r.y+=pw[i]*(i>2?exp(-e*e*.16)*.9+exp(-d*d*.10)*exp(-src[i].z*.10)*1.3:exp(-e*e*.22));}return r;}
 vec3 mist(vec3 c,vec3 w){vec3 v=w-cameraPosition;float l=length(v),d=l*fog,k=exp(-d*d),f=max(0.,-v.z/l),h=(1.-k)*(1.-k);return mix(sky,c*rev,k)+h*dawn*(vec3(.02,.17,.52)*pow(f,3.)+vec3(.16,.5,.95)*pow(f,14.)*.40);}`,j=l(2048,(R,J)=>{R.fillStyle="#000",R.fillRect(0,0,2048,2048);let W=128,K=16,ae=new Uint8Array(W*W),Re=(Be,Ve)=>(Ve%W+W)%W*W+(Be%W+W)%W;R.lineCap="round",R.lineWidth=3.4;let Ge=(Be,Ve,x,F,V,X)=>{R.strokeStyle=`rgb(255,${V*255|0},${X*255|0})`;for(let q of[0,-2048,2048])for(let ye of[0,-2048,2048])Math.max(Be,x)*K+q<-20||Math.min(Be,x)*K+q>2068||Math.max(Ve,F)*K+ye<-20||Math.min(Ve,F)*K+ye>2068||(R.beginPath(),R.moveTo(Be*K+q,Ve*K+ye),R.lineTo(x*K+q,F*K+ye),R.stroke())},Ke=(Be,Ve,x)=>{Be=(Be%W+W)%W*K,Ve=(Ve%W+W)%W*K,R.fillStyle=`rgb(255,0,${x*255|0})`,R.beginPath(),R.arc(Be,Ve,6,0,7),R.fill(),R.fillStyle="#000",R.beginPath(),R.arc(Be,Ve,2.6,0,7),R.fill()};for(let Be=0;Be<620;Be++){let Ve=1+(J()*J()*7|0),x=J()<.5,F=J()<.5?1:-1,V=8+(J()*46|0),X=J()*W|0,q=J()*W|0,ye=[[X,q]],Ce=0,m=(S,O)=>{for(let H=0;H<Ve;H++)if(ae[Re(x?S+H:S,x?O:O+H)])return!1;return!0};if(m(X,q)){for(let S=0;S<V;S++){Ce===0&&J()<.12&&(Ce=(J()<.5?-1:1)*(2+(J()*5|0)));let O=Math.sign(Ce);Ce&&(Ce-=O);let H=x?X+O:X+F,ne=x?q+F:q+O;if(!m(H,ne))break;X=H,q=ne,ye.push([X,q])}if(!(ye.length<5))for(let S=0;S<Ve;S++){let O=.1+J()*.9,H=ye.map(([ne,Pe])=>x?[ne+S,Pe]:[ne,Pe+S]);H.forEach(([ne,Pe])=>ae[Re(ne,Pe)]=1);for(let ne=1;ne<H.length;ne++)Ge(...H[ne-1],...H[ne],ne/H.length,O);Ke(...H[0],O),Ke(...H[H.length-1],O)}}}}),Y=new pt(new yi(420,420),new an({uniforms:{...C,map:{value:j}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:B+`uniform sampler2D map;varying vec3 w;void main(){vec4 c=texture2D(map,w.xz*.052);float l=c.r,ph=c.g/max(l,.02),id=c.b/max(l,.02);vec2 e=lit(w.xz);float x=fract(ph*.9-t*(.22+.2*id)+id*9.),pu=pow(x,9.);
  vec3 col=vec3(.0012,.0024,.0048)*(1.+e.x*2.2)+l*(vec3(.006,.03,.075)*(.35+e.x*2.6)+vec3(.10,.50,1.35)*pu*e.x*2.6+vec3(.25,.95,2.2)*e.y*1.5)+vec3(.01,.05,.12)*e.y;gl_FragColor=vec4(mist(col,w),1.);}`}));Y.rotation.x=-Math.PI/2,r.add(Y);let U,$=-38,ee=-104;{let R=ic(4242),J=2100,W=new Fn(1,1,1);W.translate(0,.5,0);let K=new vt,ae=new Rn,Re=new Float32Array(J),Ge=new or(W,new an({uniforms:C,vertexShader:"attribute float seed;varying vec3 w,nr;varying vec2 u,dm;varying float sd;void main(){vec3 s=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;nr=normal;sd=seed;u=uv;dm=abs(normal.y)>.5?s.xz:abs(normal.x)>.5?s.zy:s.xy;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:B+`varying vec3 w,nr;varying vec2 u,dm;varying float sd;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
   void main(){vec2 a=u*dm,b=(1.-u)*dm;float d=min(min(a.x,a.y),min(b.x,b.y)),f=fwidth(d)*1.1,ed=1.-smoothstep(.018,.018+f+.012,d);vec2 e=lit(w.xz);float top=step(.5,nr.y);
   vec3 c=mix(vec3(.0012,.0025,.0050),vec3(.0022,.0050,.010),top)*(1.+e.x*2.);
   if(top<.5){vec2 g=vec2(a.x*3.4,a.y*2.8),id=floor(g),q=fract(g);float r=h(id+floor(sd*997.)),on=step(.80,r)*step(.12,q.x)*step(q.x,.88)*step(.34,q.y)*step(q.y,.66);float tw=.55+.45*sin(t*(.5+r*2.)+r*50.),far=smoothstep(60.,12.,distance(w,cameraPosition));c+=on*tw*(.12+far*far)*vec3(.06,.36,.95)*e.x*1.7;}
   else{vec2 g=abs(fract(a*3.)-.5);c+=smoothstep(.40,.5,max(g.x,g.y))*vec3(.006,.03,.075)*(e.x*1.3);}
   c+=ed*(vec3(.015,.09,.24)*(.10+e.x*1.9)+vec3(.25,.95,2.2)*e.y*1.2);gl_FragColor=vec4(mist(c,w),1.);}`}),J),Ke=0;for(let Be=0;Be<4e4&&Ke<J;Be++){let Ve=18-R()*165,x=(R()*2-1)*(()=>{let O=R();return O<.3?6.5:O<.55?18:62})(),F=Math.abs(x),V=.5+R()*R()*2.2,X=.5+R()*R()*2.2,q=Math.hypot(x,Ve),ye=Math.hypot(x,Ve-$),Ce=Math.hypot(x,Ve-ee);if(F-V/2<1.75||q<7.2+V||ye<6.4+V||Ce<11+V||Ve>-2&&q<15&&R()<.75)continue;let m=bt((F-1.7)/9),S=.18+R()*.5+Math.pow(R(),3.2)*m*(Ve>-6?2:9);K.compose(new N(Math.round(x*2)/2,0,Math.round(Ve*2)/2),ae,new N(V,S,X)),Ge.setMatrixAt(Ke,K),Re[Ke++]=R()}U=Ge,Ge.count=Ke,W.setAttribute("seed",new Ts(Re,1)),Ge.frustumCulled=!1,r.add(Ge)}let re=new pt(new Oa(260,24,16),new an({side:Kt,depthWrite:!1,uniforms:C,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:"uniform float dawn;uniform vec3 sky;varying vec3 d;void main(){vec3 n=normalize(d);float f=max(0.,-n.z),y=max(n.y,0.);vec3 c=mix(sky,vec3(.0012,.002,.0036),1.-exp(-y*7.));c+=dawn*(vec3(.02,.17,.52)*exp(-y*5.5)*pow(f,3.)+vec3(.16,.5,.95)*exp(-y*15.)*pow(f,14.)*.40);gl_FragColor=vec4(c,1.);}"}));re.frustumCulled=!1,r.add(re);{let R=ic(99),J=700,W=new Float32Array(J*3);for(let Re=0;Re<J;Re++)W[Re*3]=(R()*2-1)*13,W[Re*3+1]=.3+R()*11,W[Re*3+2]=14-R()*125;let K=new Nt;K.setAttribute("position",new Wt(W,3));let ae=new lr(K,new As({map:T,size:.075,color:"#7cc6ff",transparent:!0,opacity:.55,depthWrite:!1,blending:Fi}));ae.name="dust",r.add(ae)}let le=new mn;le.rotation.x=-Math.PI/2,le.position.y=.44,r.add(le);let G=[];{let R=new pt(new Fn(4.9,4.9,.16),new Jn({color:"#070b12",metalness:.55,roughness:.42,clearcoat:.6,envMapIntensity:.9}));R.position.z=-.36,le.add(R);{let Ve=new yi(3.95,3.95),x=Ve.attributes.uv;for(let V=0;V<x.count;V++)x.setXY(V,x.getX(V)*3.1,x.getY(V)*3.1);let F=new pt(Ve,new Jn({color:"#8b9bb3",map:d,roughnessMap:g,metalness:.8,roughness:.6,clearcoat:.4}));F.position.z=-.2765,le.add(F)}[[4.9,-.278],[3.95,-.274]].forEach(([Ve,x])=>{let F=Ve/2,V=new Oi({color:"#5cb5ff",transparent:!0});G.push([V,.5]),le.add(new La(new Nt().setFromPoints([[-F,-F],[F,-F],[F,F],[-F,F]].map(([X,q])=>new N(X,q,x))),V))});let J=new or(new Fn(.09,.26,.05),new Ps({color:"#cfe6ff",metalness:1,roughness:.25}),80),W=new vt,K=new Rn,ae=new xs,Re=new N(1,1,1),Ge=0,Ke=[];le.paths=[];for(let Ve=0;Ve<4;Ve++)for(let x=0;x<20;x++){let F=-2.1+x*.2211,V=Ve*Math.PI/2,X=Math.cos(V),q=Math.sin(V);K.setFromEuler(ae.set(0,0,V)),W.compose(new N(X*F-q*2.55,q*F+X*2.55,-.38),K,Re),J.setMatrixAt(Ge++,W);let ye=[[F,2.42],[F,2.05-Math.abs(F)*.12],[F*.62,1.62]].map(([Ce,m])=>new N(X*Ce-q*m,q*Ce+X*m,-.272));le.paths.push(ye),Ke.push(ye[0],ye[1],ye[1],ye[2])}le.add(J);let Be=new Oi({color:"#2a9dff",transparent:!0});G.push([Be,.75]),le.add(new Es(new Nt().setFromPoints(Ke),Be))}let he=new Float32Array(240),I=new Nt;I.setAttribute("position",new Wt(he,3));let te=new lr(I,new As({map:T,size:.2,transparent:!0,depthWrite:!1,blending:Fi}));le.add(te);let Ee=(R,J,W)=>{let K=new vi,ae=-R/2,Re=-J/2;return K.moveTo(ae+W,Re),K.lineTo(ae+R-W,Re),K.absarc(ae+R-W,Re+W,W,-Math.PI/2,0),K.lineTo(ae+R,Re+J-W),K.absarc(ae+R-W,Re+J-W,W,0,Math.PI/2),K.lineTo(ae+W,Re+J),K.absarc(ae+W,Re+J-W,W,Math.PI/2,Math.PI),K.lineTo(ae,Re+W),K.absarc(ae+W,Re+W,W,Math.PI,Math.PI*1.5),K},ge=(R,J,W)=>{let K=new Rs(Ee(R,J,W),10),ae=K.attributes.position,Re=K.attributes.uv;for(let Ge=0;Ge<ae.count;Ge++)Re.setXY(Ge,ae.getX(Ge)/R+.5,ae.getY(Ge)/J+.5);return K},de=new mn,Ie=new mn;de.position.set(0,3.35,$),de.add(Ie),r.add(de);let Ae=new Jn({color:"#8ea0b8",metalness:1,roughness:.26,clearcoat:.4,envMapIntensity:1.3}),Fe=new Jn({color:"#0a1424",metalness:.75,roughness:.3,clearcoat:.7,clearcoatRoughness:.34,envMapIntensity:1.3});{let R=new Cs(Ee(1.46,3.02,.22),{depth:.09,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:5,curveSegments:16});R.translate(0,0,-.045),Ie.add(new pt(R,Ae));let J=new pt(ge(1.475,3.035,.225),new Ps({color:"#000",roughness:.2,metalness:.2}));J.position.z=.0815,Ie.add(J);let W=new pt(ge(1.44,3,.21),Fe);W.position.z=-.0815,W.rotation.y=Math.PI,Ie.add(W);let K=new mn;K.rotation.y=Math.PI,K.position.z=-.083,Ie.add(K);let ae=new rn({color:new tt("#29a7ff").multiplyScalar(1.5)});h(.00115).forEach(Ge=>K.add(new pt(new Rs(Ge),ae)));{let Ge=w(.00115,new rn({color:"#0a3352"}));Ge.position.z=.002,K.add(Ge)}let Re=new Jn({color:"#04070d",metalness:.4,roughness:.35,clearcoat:.3,envMapIntensity:.35});{let Ge=new Cs(Ee(.46,.22,.11),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:4,curveSegments:16}),Ke=new pt(Ge,Fe);Ke.position.set(0,1.19,0),K.add(Ke),[-.1].forEach(Ve=>{let x=new pt(new dr(.078,.082,.03,40),Ae),F=new pt(new dr(.064,.064,.032,40),Re),V=new pt(new ur(.012,20),new rn({color:"#1b5f9c"}));x.rotation.x=F.rotation.x=Math.PI/2,x.position.set(Ve,1.19,.04),F.position.set(Ve,1.19,.042),V.position.set(Ve-.018,1.208,.0595),K.add(x,F,V)});let Be=new pt(new ur(.02,24),new rn({color:"#c4dcf2"}));Be.position.set(.11,1.19,.0335),K.add(Be)}[[.62,.42],[.14,.24]].forEach(([Ge,Ke])=>{let Be=new pt(new Fn(.03,Ke,.055),Ae);Be.position.set(.775,Ge,0),Ie.add(Be)})}let ze=640,He=1336,De=i.screens(ze,He).map(R=>{let J=new _i(R);return J.colorSpace=Ft,J.anisotropy=8,J}),D=new pt(ge(1.4,1.4*He/ze,.185),new rn({map:De[0],color:new tt(.86,.86,.86),fog:!1}));D.position.z=.083,Ie.add(D);let Se=(()=>{let R=document.createElement("canvas");R.width=R.height=256;let J=R.getContext("2d"),W=J.createLinearGradient(0,0,256,150);return[[0,0],[.3,0],[.44,1],[.52,.55],[.6,.8],[.72,0],[1,0]].forEach(([K,ae])=>W.addColorStop(K,`rgba(255,255,255,${ae})`)),J.fillStyle="#000",J.fillRect(0,0,256,256),J.fillStyle=W,J.fillRect(0,0,256,256),new _i(R)})(),ie=new pt(ge(1.44,2.99,.2),new rn({map:Se,color:"#9cc4ee",transparent:!0,opacity:.075,blending:Fi,depthWrite:!1,fog:!1}));ie.position.z=.0845,Ie.add(ie);let ue=i.cards().map((R,J)=>{let W=new _i(R);W.colorSpace=Ft,W.anisotropy=8;let K=1.02,ae=K*R.height/R.width,Re=new pt(ge(K,ae,.075),new rn({map:W,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return Re.renderOrder=5,de.add(Re),{m:Re,t:W,i:J}}),ce=new za("#dff0ff",1.1);ce.position.set(2,4,5);let _e=new _r("#4db6ff",40,0,2),we=new _r("#ffffff",15,0,2);r.add(ce,_e,we);let Me=new pt(new yi(2,2)),Ne=new bs(-1,1,1,-1,0,1),et=new ws;et.add(Me),Me.frustumCulled=!1;let yt="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",P=(R,J,W)=>new an({vertexShader:yt,fragmentShader:"varying vec2 u;"+R,uniforms:J,depthTest:!1,depthWrite:!1,toneMapped:!!W}),M=P("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(texture2D(a,u+px*vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.62,1.5,l),1.);}",{a:{value:null},px:{value:new xe}}),Z=P("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+px*1.385).rgb+texture2D(a,u-px*1.385).rgb)*.316;c+=(texture2D(a,u+px*3.231).rgb+texture2D(a,u-px*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new xe}}),me=P(`uniform sampler2D a,b,c;uniform float k,z;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 o=texture2D(a,u).rgb+k*(texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.75);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(h(u*917.+z)-.5)/170.;}`,{a:{value:null},b:{value:null},c:{value:null},k:{value:.5},z:{value:0}},1),Q,fe,ke,pe,Te,Ze=(R,J,W)=>new Cn(Math.max(2,R|0),Math.max(2,J|0),{type:Ni,samples:W,depthBuffer:W!==void 0}),Je=(R,J,W,K,ae)=>{Me.material=R,W&&(R.uniforms.a.value=W.texture,R.uniforms.px.value.set(K/W.width,ae/W.height)),s.setRenderTarget(J),s.render(et,Ne)},se=(R,J,W)=>new N(R,J,W),ot=[[1.5,4],[1.2,4],[.95,2],[.75,0]],We=new Map,$e=0,Xe=0,Oe=0,lt=(R,J)=>{let W=R+"x"+J+":"+$e,K=We.get(W);if(K)We.delete(W);else{if(We.size>1){let[ae,Re]=We.entries().next().value;Re.forEach(Ge=>Ge.dispose()),We.delete(ae)}K=[Ze(R,J,ot[$e][1]),Ze(R/4,J/4),Ze(R/4,J/4),Ze(R/10,J/10),Ze(R/10,J/10)]}We.set(W,K),[Q,fe,ke,pe,Te]=K},z=R=>{let J=R.cv.clientWidth,W=R.cv.clientHeight;if(!J||!W)return!1;if(J===R.w&&W===R.h&&$e===R.lvl)return!0;Object.assign(R,{w:J,h:W,lvl:$e});let K=R.dpr||Math.min(devicePixelRatio||1,ot[$e][0]);R.x=Math.round(J*K),R.y=Math.round(W*K),R.cv.width=R.x,R.cv.height=R.y,!t&&(R.x>Xe||R.y>Oe)&&(Xe=Math.max(Xe,R.x),Oe=Math.max(Oe,R.y),s.setSize(Xe,Oe,!1));let ae=R.wide=innerWidth>=900,Re=J/W,Ge=ae?9.2:bt(6.2/(Re*1.02),9.4,13.6),Ke=ae?15:bt(7.4/Re,14,19),Be=ae?8.6:bt(5.35/Re,9.2,12),Ve=Math.SQRT1_2,x=.62,F=ae?1.55*Re*.92:0;if(R.key=[{p:se(-F,ae?5.05:5-Ge*.098,Ge),l:se(-F,ae?5.05:5-Ge*.098,0),x:0,y:0,via:[se(-3-F*.6,8,Ge*.95)]},{p:se(-Ve*Ke*Math.cos(x),Ke*Math.sin(x),Ve*Ke*Math.cos(x)),l:se(0,.2,0),x:ae?.2:0,y:ae?0:.17,via:[se(-4.6,2.3,6.6),se(-.6,2.7,-2)]},{p:se(ae?.5:.3,2.1,-15),l:se(0,ae?2.6:2.5,-30),x:ae?.12:0,y:ae?0:.1,via:[se(.7,2.5,-21)]},{p:se(0,3.35,$+Be),l:se(0,3.35,$),x:ae?.215:0,y:ae?0:.143},{p:se(ae?-1.4:-.9,3.9,$+Be*.985),l:se(0,3.35,$),x:ae?.215:0,y:ae?0:.143},{p:se(ae?1:.6,3.1,$+Be*.99),l:se(0,3.35,$),x:ae?.215:0,y:ae?0:.143,via:[se(5.2,5.4,$+3),se(4.2,5.6,$-9)]},{p:se(0,ae?10.5:14,ee+(ae?39:bt(29/Re,50,64))),l:se(0,ae?9.3:8.6,ee),x:ae?.2:0,y:ae?0:.115}],R.block&&!ae){let V=Math.max(6.75,3.3/(.536*Re));[3,5].forEach(X=>Object.assign(R.key[X],{p:se(0,3.35,$+V),x:0,y:0}))}return!0},Ue=se(),be=se(),oe=(R,J,W)=>{let K=Math.min(R.length-2,Math.floor(J)),ae=Ln(bt((J-K-.1)/.8)),Re=R[K],Ge=R[K+1];return Re.via?new hr([Re.p,...Re.via,Ge.p],!1,"centripetal").getPoint(ae,W):W.copy(Re.p).lerp(Ge.p,ae),{i:K,k:ae,a:Re,b:Ge}},ve=0,qe=0;addEventListener("pointermove",R=>{R.pointerType==="mouse"&&(ve=R.clientX/innerWidth-.5,qe=R.clientY/innerHeight-.5)},{passive:!0});let dt=(R,J,W)=>{let K=R.p,ae=R.wide,Re=R.w,Ge=R.h;C.t.value=J;let{i:Ke,k:Be,a:Ve,b:x}=oe(R.key,K,Ue);be.copy(Ve.l).lerp(x.l,Be),Ke===5&&be.copy(Ve.l).lerp(x.l,Ln(bt(Be*1.5))),Ke===1&&be.set(jt(Ve.l.x,x.l.x,Be),jt(Ve.l.y,x.l.y,Be),jt(Ve.l.z,x.l.z,Be*Be));let F=jt(Ve.x,x.x,Be),V=jt(Ve.y,x.y,Be),X=Xa?0:1;a.aspect=Re/Ge,a.position.copy(Ue),a.position.x+=(ve*.5+Math.sin(J*.21)*.07)*X,a.position.y+=(-qe*.35+Math.sin(J*.27)*.05)*X,a.up.set(0,1,0),a.lookAt(be),a.setViewOffset(Re,Ge,-F*Re,V*Ge,Re,Ge),a.fov=30+(Ke===1?Math.sin(Be*Math.PI)*20:Ke===2?Math.sin(Be*Math.PI)*8:Ke===5?Math.sin(Be*Math.PI)*16:0),a.updateProjectionMatrix(),a.updateMatrixWorld(),R.lean=R.lean||0,R.vel=R.vel||0;let q=K>2.5&&K<5.5;if(R.hold)R.vel*=.8;else{let Qe=q&&R.flip||0;R.lean+=R.vel,R.vel*=Math.pow(.02,W),R.lean+=(Qe-R.lean)*(1-Math.exp(-W*(R.vel*R.vel>4e-4?1:5)))}R.lean=bt(R.lean,-Math.PI*1.08,Math.PI*1.08);let ye=R.lean,Ce=K<2.6,m=Ln(bt((K-.12)/.62)),S=1-m,O=Ln(bt((K-.74)/.24)),H=Ln(bt((K-5.62)/.36)),ne=bt(K*1.4);if(Ce){p.visible=!0;let Qe=Ln(bt((K-.18)/.6));p.position.set(0,jt(5,.725,Qe),0),p.rotation.set(jt(.06+qe*.1,-Math.PI/2,m),(-.52+Math.sin(J*.45)*.34+(K<.6?ye:0)+ve*.2)*S,0),p.scale.setScalar(jt(ae?1:.86,1,m))}else p.visible=K>5.12,p.position.set(0,jt(-9,9.6,Ln(bt((K-5.12)/.62))),ee),p.rotation.set(0,Math.sin(J*.3)*.16+(K>5.5?ye:0),0),p.scale.setScalar(4.6);k[0].set(0,0,O*O*190,.95),b[0]=O>0?1:0;let Pe=Ln(bt((K-1.6)/.5));k[1].set(0,$,14*Pe,.9),b[1]=Pe,k[2].set(0,ee,H*150,1.35),b[2]=H>0?1:0;let Ye=J%5.2/5.2;k[3].set(0,0,Ye*34,0),b[3]=K<1.7&&!Xa?O*Math.pow(1-Ye,1.6)*.55:0;for(let Qe=0;Qe<2;Qe++){let it=R.tap&&R.tap[Qe],st=it?J-it.t:9;k[4+Qe].set(it?it.x:0,it?it.z:0,st*(K>5?20:13),1),b[4+Qe]=it&&st<5?Math.pow(1-st/5,1.5)*1.4:0}E.emissive.setRGB(...Ce?[jt(1,.24,O),jt(1,.5,O),1]:[.24,.5,1]),E.emissiveIntensity=Ce?.2+1.6*O*(1+.1*Math.sin(J*2.1)):.12+H*2.3,E.envMapIntensity=Ce?1.25-O*.6:1.2-H*.9,_.opacity=Ce?.4+O*.45:.3+H*.6,C.rev.value=bt((K-.03)*4),C.dawn.value=.075*bt((K-2)/1.2)+H*(R.trip?ae?.62:.4:ae?.13:.11),C.sky.value.setRGB(jt(.0012,.0018,ne)+H*.004,jt(.002,.0042,ne)+H*(R.trip?.016:.004),jt(.0036,.0098,ne)+H*(R.trip?.046:.012)),r.fog.color.copy(C.sky.value),Y.visible=U.visible=K>.02,A.position.copy(p.position),A.position.z-=Ce?3*S:6,A.scale.setScalar(Ce?11:27),A.material.opacity=Ce?.105*S:H*(R.trip?.2:.085),A.visible=A.material.opacity>.002,le.visible=K>.02&&K<3,G.forEach(([Qe,it])=>Qe.opacity=it*(.25+.75*O)*bt(K*4)),te.material.opacity=O,le.visible&&O>0&&(le.paths.forEach((Qe,it)=>{let st=1-(J*.42+it*.381)%1,ft=st<.4?Qe[0].clone().lerp(Qe[1],st/.4):Qe[1].clone().lerp(Qe[2],(st-.4)/.6);he.set([ft.x,ft.y,ft.z+.01],it*3)}),I.attributes.position.needsUpdate=!0),de.visible=K>1.25&&K<5.9&&!R.bare;let rt=Ln(bt((K-3.22)/.5))*Math.PI*.94+Ln(bt((K-4.28)/.5))*Math.PI*1.06,_t=Ln(bt((K-1.3)/.6)),ht=Xa?0:1;de.position.y=jt(-2.2,3.35,_t)+Math.sin(J*.9)*.085*ht,Ie.rotation.set(Math.sin(J*.7)*.045*ht+qe*.12,(ae?-.36:-.2)+rt+Math.sin(J*.55)*.12*ht+ve*.35+(q?ye:0),Math.sin(J*.8+1)*.022*ht),Se.offset.x=-Ie.rotation.y*.55,R.app=0,D.material.map=De[R.app],i.live()&&(De[0].needsUpdate=!0);let Lt=[bt((K-2.62)/.3)*bt((3.42-K)/.2),bt((K-4.66)/.28)*bt((5.32-K)/.22)],xt=bt(1-Math.abs(ye)*.9);ue.forEach(({m:Qe,i:it})=>{let st=Lt[it>>1]*xt,ft=it%2,Vt=ae||R.block;Qe.material.opacity=st,Qe.visible=st>.01&&(Vt||!ft);let Tt=ae?ft?1.2:1.34:R.block?ft?.98:1:.84;Qe.position.set(ft?-Tt:Tt,(ft?-1.02:.86)+Math.sin(J*1.05+it*1.9)*.07*ht,(ft?.62:.42)+(1-st)*-.6),Qe.rotation.set(0,(ft?.34:-.34)+ve*.2,0),Qe.scale.setScalar(ae?1:R.block?.8:.76)});let Dt=K<1.5?p.position:K<5.5?de.position:p.position,Xt=K>5.5?4.6:1;_e.position.set(Dt.x+Math.sin(J*.6)*2.6*Xt,Dt.y+(1.2+Math.cos(J*.43)*1.4)*Xt,Dt.z+2.7*Xt),we.position.set(Dt.x+(-2.4+Math.cos(J*.37)*.8)*Xt,Dt.y+2.6*Xt,Dt.z+3.2*Xt),_e.intensity=40*Xt*Xt*(K>5.5?.3:K>1.5?.22:1),we.intensity=15*Xt*Xt*(K>5.5?.25:K>1.5?.16:1),me.uniforms.k.value=jt(.3,.9,bt(K*1.3))+H*.1,me.uniforms.z.value=J%7},Rt=(R,J)=>{if(!z(R))return!1;let W=Xa?2:J/1e3,K=R.t?bt((J-R.t)/1e3,0,.1):.05;R.t=J,dt(R,W,K),lt(R.x,R.y),s.setRenderTarget(Q),s.clear(),s.render(r,a),Je(M,fe,Q,1,1),Je(Z,ke,fe,1,0),Je(Z,fe,ke,0,1),Je(Z,Te,fe,2,0),Je(Z,pe,Te,0,1),Je(Z,Te,pe,2,0),Je(Z,pe,Te,0,2);let ae=me.uniforms;return ae.a.value=Q.texture,ae.b.value=fe.texture,ae.c.value=pe.texture,Me.material=me,s.setRenderTarget(null),t&&(e.width!==R.x||e.height!==R.y)&&s.setSize(R.x,R.y,!1),s.setViewport(0,0,R.x,R.y),s.render(et,Ne),t?(R.cx||(R.cx=R.cv.getContext("bitmaprenderer",{alpha:!1}))).transferFromImageBitmap(e.transferToImageBitmap()):(R.cx||(R.cx=R.cv.getContext("2d",{alpha:!1}))).drawImage(e,0,Oe-R.y,R.x,R.y,0,0,R.x,R.y),R.ok||(R.ok=!0,R.cv.style.opacity=1),!0},je=new Va,gt=new xe,St=(R,J)=>{let W=R.cv.getBoundingClientRect();return dt(R,(R.t||0)/1e3,0),r.updateMatrixWorld(),gt.set((J.clientX-W.left)/W.width*2-1,1-(J.clientY-W.top)/W.height*2),je.setFromCamera(gt,a),je},Qt=(R,J)=>{let W=R.cv;W.addEventListener("pointerdown",ae=>{R.hold={x:ae.clientX,y:ae.clientY,l:ae.clientX,t:performance.now(),m:0};try{W.setPointerCapture(ae.pointerId)}catch{}J()}),W.addEventListener("pointermove",ae=>{R.hold&&(R.vel=(ae.clientX-R.hold.l)*.011,R.lean=(R.lean||0)+R.vel,R.hold.l=ae.clientX,R.hold.m=Math.max(R.hold.m,Math.hypot(ae.clientX-R.hold.x,ae.clientY-R.hold.y)),J())});let K=ae=>{if(!R.hold)return;let Re=R.hold,Ge=R.p,Ke=Ge>2.5&&Ge<5.5;R.hold=null;let Be=R.lean+R.vel*9;if(R.flip=Ke&&Math.abs(Be)>Math.PI/2?Math.sign(Be)*Math.PI:0,J(),ae.type!=="pointerup"||Re.m>8||performance.now()-Re.t>500)return;let Ve=St(R,ae);if(Ke){let F=Ve.intersectObjects([D,Ie.children[0]])[0];if(F){F.object===D&&F.uv&&i.tap(R.app,F.uv.x,1-F.uv.y);return}}if(Ge<.5)return;let x=se();Ve.ray.intersectPlane(new Tn(se(0,1,0),0),x)&&x.distanceTo(a.position)<150&&(R.tap=R.tap||[],R.n=((R.n||0)+1)%2,R.tap[R.n]={x:x.x,z:x.z,t:(R.t||0)/1e3})};W.addEventListener("pointerup",K),W.addEventListener("pointercancel",K)};return De.forEach(R=>s.initTexture(R)),{draw:Rt,touch:Qt,canvas:e,compile:()=>s.compile(r,a),fonts:()=>De.concat(ue.map(R=>R.t)).forEach(R=>R.needsUpdate=!0),slower:()=>$e<ot.length-1?($e++,We.forEach(R=>R.forEach(J=>J.dispose())),We.clear(),Xe=Oe=0,!0):!1}}var qa={refresh:'<path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>',arrow_drop_down:'<path d="m7 10 5 5 5-5z"/>',more_vert:'<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>',content_copy:'<path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>',push_pin:'<path fill-rule="evenodd" d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/>',close:'<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>',add:'<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>',mic:'<path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>',send:'<path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/>',stop:'<path d="M6 6h12v12H6z"/>',camera_alt:'<circle cx="12" cy="12" r="3.2"/><path d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>',photo_library:'<path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4 2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/>',insert_drive_file:'<path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"/>',tune:'<path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/>',edit_note:'<path d="M3 10h11v2H3v-2zm0-2h11V6H3v2zm0 8h7v-2H3v2zm15.01-3.13.71-.71a.996.996 0 0 1 1.41 0l.71.71c.39.39.39 1.02 0 1.41l-.71.71-2.12-2.12zm-.71.71-5.3 5.3V21h2.12l5.3-5.3-2.12-2.12z"/>',quiz:'<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z"/><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5.99 13c-.59 0-1.05-.47-1.05-1.05 0-.59.47-1.04 1.05-1.04.59 0 1.04.45 1.04 1.04-.01.58-.45 1.05-1.04 1.05zm2.5-6.17c-.63.93-1.23 1.21-1.56 1.81-.13.24-.18.4-.18 1.18h-1.52c0-.41-.06-1.08.26-1.65.41-.73 1.18-1.16 1.63-1.8.48-.68.21-1.94-1.14-1.94-.88 0-1.32.67-1.5 1.23l-1.37-.57C11.51 5.96 12.52 5 13.99 5c1.23 0 2.08.56 2.51 1.26.37.61.58 1.73.01 2.57z"/>',auto_fix_high:'<path d="M7.5 5.6 10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7zm12 9.8L17 14l1.4 2.5L17 19l2.5-1.4L22 19l-1.4-2.5L22 14zM22 2l-2.5 1.4L17 2l1.4 2.5L17 7l2.5-1.4L22 7l-1.4-2.5zm-7.63 5.29a.996.996 0 0 0-1.41 0L1.29 18.96a.996.996 0 0 0 0 1.41l2.34 2.34c.39.39 1.02.39 1.41 0L16.7 11.05a.996.996 0 0 0 0-1.41l-2.33-2.35zm-1.03 5.49-2.12-2.12 2.44-2.44 2.12 2.12-2.44 2.44z"/>',psychology_alt:'<path d="M19.94 9.06C19.5 5.73 16.57 3 13 3 9.47 3 6.57 5.61 6.08 9l-1.93 3.48c-.41.66.07 1.52.85 1.52h1v2c0 1.1.9 2 2 2h1v3h7v-4.68a7.016 7.016 0 0 0 3.94-7.26zM12.5 14c-.41 0-.74-.33-.74-.74s.33-.73.74-.73.73.32.73.73-.31.74-.73.74zm1.76-4.32c-.44.65-.86.85-1.09 1.27-.09.17-.13.28-.13.82h-1.06c0-.29-.04-.75.18-1.16.28-.51.83-.81 1.14-1.26.33-.47.15-1.36-.8-1.36-.62 0-.92.47-1.05.86l-.96-.4c.27-.78.97-1.45 2.01-1.45.86 0 1.45.39 1.75.88.26.43.41 1.22.01 1.8z"/>',play_circle_outline:'<path d="m10 16.5 6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>',ios_share:'<path d="m16 5-1.42 1.42-1.59-1.59V16h-1.98V4.83L9.42 6.42 8 5l4-4 4 4zm4 5v11c0 1.1-.9 2-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h3v2H6v11h12V10h-3V8h3a2 2 0 0 1 2 2z"/>',sync:'<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>',summarize:'<path d="M15 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V9l-6-6zM8 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 1V4.5l5.5 5.5H14z"/>',search:'<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',folder_open:'<path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/>',school:'<path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z"/>',style:'<path d="m2.53 19.65 1.34.56v-9.03l-2.43 5.86c-.41 1.02.08 2.19 1.09 2.61zm19.5-3.7L17.07 3.98a2.013 2.013 0 0 0-1.81-1.23c-.26 0-.53.04-.79.15L7.1 5.95a1.999 1.999 0 0 0-1.08 2.6l4.96 11.97a1.998 1.998 0 0 0 2.6 1.08l7.36-3.05a1.994 1.994 0 0 0 1.09-2.6zM7.88 8.75c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-2 11c0 1.1.9 2 2 2h1.45l-3.45-8.34v6.34z"/>',collections_bookmark:'<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z"/><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 10-2.5-1.5L15 12V4h5v8z"/>',chevron_right:'<path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',keyboard_arrow_up:'<path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>',keyboard_arrow_down:'<path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>',expand_less:'<path d="m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"/>',expand_more:'<path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/>',chat_bubble_outline:'<path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>',help_outline:'<path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/>',check:'<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',wifi_tethering:'<path d="M12 11c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 2c0-3.31-2.69-6-6-6s-6 2.69-6 6c0 2.22 1.21 4.15 3 5.19l1-1.74c-1.19-.7-2-1.97-2-3.45 0-2.21 1.79-4 4-4s4 1.79 4 4c0 1.48-.81 2.75-2 3.45l1 1.74c1.79-1.04 3-2.97 3-5.19zM12 3C6.48 3 2 7.48 2 13c0 3.7 2.01 6.92 4.99 8.65l1-1.73C5.61 18.53 4 15.96 4 13c0-4.42 3.58-8 8-8s8 3.58 8 8c0 2.96-1.61 5.53-4 6.92l1 1.73c2.99-1.73 5-4.95 5-8.65 0-5.52-4.48-10-10-10z"/>',visibility:'<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',vibration:'<path d="M0 15h2V9H0v6zm3 2h2V7H3v10zm19-8v6h2V9h-2zm-3 8h2V7h-2v10zM16.5 3h-9C6.67 3 6 3.67 6 4.5v15c0 .83.67 1.5 1.5 1.5h9c.83 0 1.5-.67 1.5-1.5v-15c0-.83-.67-1.5-1.5-1.5zM16 19H8V5h8v14z"/>',play_arrow:'<path d="M8 5v14l11-7z"/>',restore:'<path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>',receipt_long:'<path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"/><path d="M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"/>',delete_outline:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5-1-1h-5l-1 1H5v2h14V4z"/>',mail_outline:'<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>',arrow_upward:'<path d="m4 12 1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/>',arrow_downward:'<path d="m20 12-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"/>',keyboard_backspace:'<path d="M21 11H6.83l3.58-3.59L9 6l-6 6 6 6 1.41-1.41L6.83 13H21z"/>',bolt:'<path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"/>',wb_cloudy:'<path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z"/>',place:'<path d="M12 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6-1.8C18 6.57 15.35 4 12 4s-6 2.57-6 6.2c0 2.34 1.95 5.44 6 9.14 4.05-3.7 6-6.8 6-9.14zM12 2c4.2 0 8 3.22 8 8.2 0 3.32-2.67 7.25-8 11.8-5.33-4.55-8-8.48-8-11.8C4 5.22 7.8 2 12 2z"/>',pin_o:'<path d="M14 4v5c0 1.12.37 2.16 1 3H9c.65-.86 1-1.9 1-3V4h4m3-2H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3V4h1c.55 0 1-.45 1-1s-.45-1-1-1z"/>',warn:'<path d="M12 5.99 19.53 19H4.47L12 5.99M12 2 1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"/>',palette:'<path d="M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.04 10 9c0 3.31-2.69 6-6 6h-1.77c-.28 0-.5.22-.5.5 0 .12.05.23.13.33.41.47.64 1.06.64 1.67A2.5 2.5 0 0 1 12 22zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8c.28 0 .5-.22.5-.5a.54.54 0 0 0-.14-.35c-.41-.46-.63-1.05-.63-1.65a2.5 2.5 0 0 1 2.5-2.5H16c2.21 0 4-1.79 4-4 0-3.86-3.59-7-8-7z"/><circle cx="6.5" cy="11.5" r="1.5"/><circle cx="9.5" cy="7.5" r="1.5"/><circle cx="14.5" cy="7.5" r="1.5"/><circle cx="17.5" cy="11.5" r="1.5"/>',key:'<path d="M21 10h-8.35A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H13l2 2 2-2 2 2 4-4.04L21 10zM7 15c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3z"/>',pay:'<path d="M19 14V6c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zm-2 0H3V6h14v8zm-7-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm13 0v11c0 1.1-.9 2-2 2H4v-2h17V7h2z"/>',backup:'<path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.469 5.469 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zM8 13h2.55v3h2.9v-3H16l-4-4z"/>',edit_o:'<path d="m14.06 9.02.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83a.996.996 0 0 0 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"/>',circle_o:'<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>',person:'<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>',flag_o:'<path d="m12.36 6 .4 2H18v6h-3.36l-.4-2H7V6h5.36M14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6L14 4z"/>',flag:'<path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/>',sell:'<path d="m21.41 11.41-8.83-8.83c-.37-.37-.88-.58-1.41-.58H4c-1.1 0-2 .9-2 2v7.17c0 .53.21 1.04.59 1.41l8.83 8.83c.78.78 2.05.78 2.83 0l7.17-7.17c.78-.78.78-2.04-.01-2.83zM12.83 20 4 11.17V4h7.17L20 12.83 12.83 20zM6.5 5a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z"/>',menu_book:'<path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.500V8c1.35-.85 3.8-1.500 5.5-1.500 1.2 0 2.4.15 3.5.5v11.500z"/>',system_update:'<path d="M17 1.010 7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.990-2-1.990zM17 19H7V5h10v14zm-1-6h-3V8h-2v5H8l4 4 4-4z"/>',ticket:'<path d="M22 10V6c0-1.11-.9-2-2-2H4c-1.1 0-1.990.89-1.990 2v4c1.1 0 1.990.9 1.990 2s-.89 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-2-1.460c-1.190.690-2 1.990-2 3.460s.81 2.770 2 3.460V18H4v-2.540c1.190-.690 2-1.990 2-3.460 0-1.480-.8-2.770-1.990-3.460L4 6h16v2.540z"/>'};var Ds={London:{now:12,lo:10,hi:13,rain:40,k:"cloud",sun:1,d:"Partly cloudy",tz:"Europe/London",in:"United Kingdom"},Paris:{now:9,lo:7,hi:11,rain:85,k:"rain",d:"Light rain",tz:"Europe/Paris",in:"France"},Tokyo:{now:8,lo:3,hi:11,rain:0,k:"clear",d:"Clear sky",tz:"Asia/Tokyo",in:"Japan"},Manchester:{now:10,lo:8,hi:11,rain:70,k:"cloud",d:"Overcast",tz:"Europe/London",in:"United Kingdom"},Lagos:{now:30,lo:25,hi:32,rain:5,k:"clear",d:"Clear sky",tz:"Africa/Lagos",in:"Nigeria"},Nairobi:{now:22,lo:14,hi:25,rain:20,k:"cloud",sun:1,d:"Partly cloudy",tz:"Africa/Nairobi",in:"Kenya"},"New York":{now:-1,lo:-4,hi:2,rain:60,k:"snow",d:"Light snow",tz:"America/New_York",in:"United States"},Toronto:{now:-5,lo:-9,hi:-2,rain:50,k:"snow",d:"Snow",tz:"America/Toronto",in:"Canada"},Mumbai:{now:28,lo:22,hi:31,rain:0,k:"fog",d:"Mist",tz:"Asia/Kolkata",in:"India"},Sydney:{now:24,lo:19,hi:27,rain:65,k:"storm",d:"Thunderstorm",tz:"Australia/Sydney",in:"Australia"},Dubai:{now:23,lo:17,hi:26,rain:0,k:"clear",d:"Clear sky",tz:"Asia/Dubai",in:"United Arab Emirates"},Berlin:{now:3,lo:0,hi:5,rain:30,k:"cloud",d:"Overcast",tz:"Europe/Berlin",in:"Germany"}},Uy={clear:["#FFFFFF","#FFB800"],cloud:["#FFFFFF","#9AA7B8"],rain:["#FFFFFF","#3FA2FF"],snow:["#FFFFFF","#8CC8FF"],storm:["#FFFFFF","#8A6CFF"],fog:["#FFFFFF","#AEB6C2"]},Fy={clear:["#0B1220","#E8D9A0"],cloud:["#0E1622","#6F7F95"],rain:["#0B1626","#3FA2FF"],snow:["#0E1826","#9FD3FF"],storm:["#0D0F1E","#8A6CFF"],fog:["#121821","#7C8797"]},Ny="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z";function Pu(i){let e="",t=12;try{e=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:i.tz}).format(new Date),t=+e.slice(0,2)}catch{e=new Date().toTimeString().slice(0,5),t=+e.slice(0,2)}let n=t>=7&&t<17,s=i.k,[r,a]=(n?Uy:Fy)[s],o=[],l=(v,h,p,E,_,w,T,A="")=>o.push(`<i style="left:${v}px;top:${h}px;width:${p}px;height:${E}px;border-radius:${_}px;background:${w};${A}" ${T?`data-v='${JSON.stringify(T)}'`:""}></i>`),c=(v,h,p="ease-in-out")=>`transition:${v} ${h}ms ${p};`,u=n?"#C4CFDD":"#F4F7FB",f=n?"#DEE5EE":"#AEB9C7",d=n?"#2F8BFF":"#3FA2FF",g=n?"#8CC8FF":"#FFFFFF",y=n?"#B3BBC7":"#8E9AAB";if(s==="clear"&&n){l(39,26,32,32,16,"#FFC21A",[{transform:"scale(1)"},{transform:"scale(1.08)"}],c("transform",1700));let v="";for(let h=0;h<10;h++){let p=h*Math.PI/5;v+=`<i style="left:${55+29*Math.cos(p)-2}px;top:${42+29*Math.sin(p)-6}px;width:4px;height:12px;border-radius:2px;background:#FFA400;box-shadow:0 0 11px #ffa400d9;transform:rotate(${p+Math.PI/2}rad);opacity:${h%2?.45:1};${c("opacity",1600)}" data-v='${JSON.stringify([{opacity:h%2?.45:1},{opacity:h%2?1:.45}])}'></i>`}o.push(`<i style="left:0;top:0;width:110px;height:84px;${c("transform",1700,"linear")}" data-v='[{},{},1]'>${v}</i>`)}else if(s==="clear")l(34,24,34,34,17,"#F4F1DE"),l(46,17,30,30,15,r),[[16,18],[84,22],[78,62],[22,60],[60,10]].forEach(([v,h],p)=>l(v,h,4,4,2,"#FFFFFF",[{opacity:p%2?1:.3},{opacity:p%2?.3:1}],`opacity:${p%2?1:.3};box-shadow:0 0 8px #ffffffcc;`+c("opacity",1600)));else{let v=i.sun;if(v&&n){for(let _=0;_<8;_++){let w=_*Math.PI/4;l(80+19*Math.cos(w)-1.5,24+19*Math.sin(w)-4,3,8,2,"#FFA400",[{opacity:_%2?.45:1},{opacity:_%2?1:.45}],`transform:rotate(${w+Math.PI/2}rad);opacity:${_%2?.45:1};`+c("opacity",1600))}l(68,12,24,24,12,"#FFC21A")}else v&&(l(70,8,24,24,12,"#F4F1DE"),l(78,4,21,21,11,r));let h=s==="storm",p=h?n?"#9AA6B6":"#C9D1DC":u;if(l(44,v?28:22,50,25,12.5,h?n?"#B8C2CF":"#8792A3":f,[{left:"46px"},{left:"32px"}],c("left",2400)),l(14,v?18:10,58,29,14.5,p,[{left:"14px"},{left:"26px"}],c("left",2400)),h||s==="rain")for(let _=0;_<4;_++)l(26+_*14,52,3,11,2,d,[{top:"50px",opacity:1},{top:"72px",opacity:0}],`transition:top ${900+_*120}ms ease-in,opacity 900ms ease-in;`);if(s==="snow")for(let _=0;_<4;_++)l(24+_*16,52,7,7,4,g,[{top:"50px",left:24+_*16+"px",opacity:1},{top:"72px",left:30+_*16+"px",opacity:0}],`transition:top ${1500+_*150}ms ease-in-out,left ${1500+_*150}ms ease-in-out,opacity 1500ms ease-in;`);if(h&&o.push(`<i style="left:44px;top:40px;opacity:0;${c("opacity",200,"linear")}" data-v='[{"opacity":0},{"opacity":1}]'><svg width="28" height="28" viewBox="0 0 24 24" fill="${n?"#FFB800":"#FFD60A"}"><path d="${Ny}"/></svg></i>`),s==="fog")for(let _=0;_<3;_++)l(18,50+_*9,64,5,3,y,[{left:10+_*6+"px"},{left:30-_*6+"px"}],"opacity:.8;"+c("left",2400))}return{html:`<div class="scn" style="background:${r};border-color:${a}">${o.join("")}</div>`,said:`${i.d}
${n?"Day":"Night"}  |  ${e} there
${i.lo}° to ${i.hi}°  |  rain chance today ${i.rain}%`,day:n,bg:r,line:a}}var Lu={start:["Press anything","This is the app as you see it on the first day. Press the S at the top to open the menu."],side:["The menu","Your chats and every screen live here. Press outside it, or Back, to close it."],refresh:["Refresh","Rebuilds the screen in about a second if anything ever looks stuck. Your chat stays where it was."],models:["Choose the AI","Selux Free is the one everybody has. Claude is planned for Selux Plus, much later."],plus:["Selux Free and Plus","Everything here is about the free one. Plus is planned for later, with no date and no price yet."],flag:["Is this answer wrong?","It shows you exactly what would be sent: one question and one answer, without your name. Nothing goes until you press Send."],s_you:["About you","Your name, your code, and what you use Selux for. Everyday hides the study parts."],b_myname:["Your name","Type any name to try it. Then open a new chat, or the menu."],model:["Model changed","The next reply comes from this one. You can switch in the middle of a chat."],dots:["Tools for this chat","Summarise it, search inside it, see its pinned messages and files, or turn it into flashcards."],tools:["The + button","Add photos and files, change how it answers, or start a study tool. The list scrolls."],ask:["Pick a sample question","This copy has five answers ready, so trying it costs nothing. The real app takes any question."],reply:["A reply","The icons under it copy it, pin it, tell us it is wrong, or ask for a different answer."],card:["It asks before it acts","The email is only a draft. You can change every word, and your own email app sends it."],sent:["Nothing was sent","This is a copy, so no email left the page. In the real app, your email app opens with it."],memcard:["Your memory, your choice","It never saves something about you quietly. It shows you the words first."],memory:["Saved","The real app would use this in every new chat. You can ask it to forget at any time."],mic:["Speak instead of typing","The dots move with your voice. The square stops, the arrow stops and sends. Your microphone is not on here."],micdone:["Your words, ready to check","What you said waits in the box, so you can fix a word before you send it."],pin:["Pinned messages","Press the pin under any message to find it again from the three dots."],sum:["Summary","The main points of the chat, what you decided, and what is still open."],find:["Find in chat","Type a word and every place it appears is highlighted. The arrows jump between them."],files:["Files","The real app reads the typed words in PDFs, Word files, slides and spreadsheets."],photo:["Photos","Selux Free reads up to 5 photos a day. You can crop, draw, or circle one question."],subject:["Subject","Tells the app which exam style to use in this chat."],cards:["Flashcards","Made from what you just talked about. Press the card to turn it over."],mode:["How it answers","Study checks you understood. Exam week keeps it short. Chill is relaxed."],notes:["Notes","Searches the notes you have saved on your own device."],quiz:["Quiz","Asks you again about mistakes you logged, a few days later, so they stick."],mistake:["Mistake log","Write down what went wrong once. The app brings it back after 1, 3 and 7 days."],brain:["Brain dump","Type everything on your mind and it sorts it into today, this week, worries and ideas."],video:["Summarise a video","Paste a YouTube link and get the main points."],saved:["Saved messages","Messages you wrote with no internet send themselves when you are back online. You can also send them here."],tpl:["Templates","A ready start to a sentence, so you only type the end."],town:["Your towns","Pick one and the card changes. The weather here is a sample. The real app shows the sky outside right now."],new:["New chat","Every chat is separate. A new one opens with the Today card."],dash:["Dashboard","How many free messages are left today, your mistakes, and whether everything works."],d_mist:["Mistakes and topics","Shows your weakest topics once you start logging mistakes. It is empty for a new user."],d_voice:["Voice and keys","Voice typing works without a key too."],acad:["Academic","For revision: exam dates, a focus timer, and practice papers with mark schemes."],a_exam:["Exam countdown","Add an exam and it also appears on the Today card."],examadd:["Added","Open a new chat and you will see it under Coming up on the Today card."],a_study:["Study mode","A focus timer, mistakes due today, and a timed paper that cannot be paused."],focus:["Focus timer","It is really counting. Change the length while it is stopped."],timed:["Timed paper","Like the real exam: it counts down and there is no pause."],a_papers:["Practice papers","Choose how many questions and marks. It writes a new paper with its mark scheme."],a_mood:["How are you feeling?","Changes the tone for this session only. It is never saved."],a_week:["Your last 7 days","Minutes you studied each day, and your streak."],hw:["Check my working","Type it one line at a time and it marks it like an examiner."],inbox:["Memory inbox","Turn suggestions on, and things worth remembering wait here. Nothing is saved until you press the tick."],about:["About","What the app is, and where your data lives: on your own device."],set:["Settings","Press Personalization to change the colours, or About you to add a name."],s_look:["Personalization","Press Colour, Theme or a font. The whole app changes, and so does this phone."],l_accent:["Colour","Seven colours. The logo, the buttons and the glow all follow it."],l_theme:["Theme","Black or white. Every screen follows it."],l_size:["Text size","Four sizes, for the whole app."],l_reply:["Font of the answers","Only if you want the answers to look different."],l_mine:["Font","The font of the whole app."],b_theme:["Theme","Black or white. Every screen follows it."],b_logo_anim:["Logo animation","Plays when the app opens and while it thinks."],b_load_anim:["Loading animation","Press one to watch it."],b_size:["Text size","Four sizes, for the whole app."],s_keys:["Keys and email","You can start without a key. Your own free Groq key gives you more messages, and it is kept only on your device."],b_groq:["Groq key","Optional and free. With it you get about 50 to 90 messages a day."],b_claude:["Claude key","Optional, and paid. Most people leave it empty."],b_mail:["Email","Optional. Without it, email drafts open in your own email app."],nokey:["Switched off on purpose","Never type a key or password into a web page like this one. In the real app they stay on your device."],conn:["Test connection","Checks the internet and every key, and tells you in plain words what is wrong."],s_chat:["Chat behaviour","How it answers, what your voice does, your towns, vibration and the home screen widget."],b_web:["Web search","Auto looks things up only when the question needs something fresh."],b_places:["Places","Add a city and it joins the list on the Today card."],b_widget:["Home screen widget","Four designs for your home screen, all with the real sky where you live."],b_photo:["Photo detail","Sharp is better for handwriting and uses a little more credit."],b_back:["Back button","Back closes one thing at a time. Your phone’s Back works in this copy too."],buzz:["Vibration","A small tap when you send or record. On some phones you can feel it now."],s_files:["Files in all chats","Everything you ever sent, with its size, so you can delete it."],s_backup:["Backup","One file with your chats and notes. Your keys are never in it."],s_help:["Help","The user guide, how to update, and a way to write to us."],b_glow:["Glow","Reduced turns the soft lights off, which helps older phones."],b_suggest:["Suggestions","Turn this off and it never offers to remember anything."]};var vr={Gold:["#FFB000","#2B1A05"],Blue:["#3D8BFF","#0B1B33"],Green:["#22C55E","#0A2416"],White:["#FFFFFF","#2A2A31"],Red:["#F5555B","#341214"],Purple:["#A77BFF","#231339"],Pink:["#FF6DB8","#361229"]},Iu={Gold:["#9A5B00","#FFE7B3"],Blue:["#1F63D6","#D7E6FF"],Green:["#12803C","#D1F2DF"],White:["#000000","#DCDCE4"],Red:["#C42B31","#FFDADB"],Purple:["#6B3FD4","#E8DDFF"],Pink:["#C2257B","#FFDBEC"]},Bu={Georgia:"sxGelasio","Palatino Linotype":"sxGelasio",Cambria:"sxGelasio","Times New Roman":"sxCrimson","Segoe UI":"sxOpen"},Du=["Georgia","Times New Roman","Arial","Roboto","Segoe UI","Palatino Linotype","Cambria"],Ya=i=>({"Palatino Linotype":"Palatino","Same as my font":"Same as the app"})[i]||i,Uu={Small:12,Normal:14,Large:17,Huge:20},Za=i=>({sxCrimson:"sxCrimson,'Crimson Text',Georgia,serif",sxGelasio:"sxGelasio,Georgia,serif",sxOpen:"sxOpen,'Open Sans',Roboto,system-ui,sans-serif"})[Bu[i]]||(i==="Arial"?"Arial,Helvetica,sans-serif":"Roboto,system-ui,sans-serif"),Ja=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],Fu="735,527 845,493 764,540",oc=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),on=(i,e)=>`rgba(${oc(i)},${e})`,sc=(i,e,t)=>{let n=oc(i),s=oc(e);return`rgb(${n.map((r,a)=>Math.round(r+(s[a]-r)*t))})`},Ut=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),mt=(i,e=24)=>`<svg class="i" width="${e}" height="${e}" viewBox="0 0 24 24" aria-hidden="true">${qa[i]}</svg>`,Nu=i=>new Promise(e=>setTimeout(e,i)),Us=()=>new Date().toTimeString().slice(0,5),xr=matchMedia("(prefers-reduced-motion:reduce)").matches,rc=[["What can you do?",`I can help with a lot:

- **Read** your files, links and YouTube videos
- **Search** the web by itself when a question needs fresh facts
- **Draw** graphs and work through maths step by step
- **Draft** emails, and wait for you to press Send`],["Who built you?","Selux Labs, founded by Samuel. Underneath I run on an open model, which is free."],["Draft an email to Alex","Here is a draft. Your own email app sends it, when you press Send there.",{k:"email"}],["Remember that I like short answers","I can keep that.",{k:"memory"}],["Tell me something odd","A day on Venus is longer than a year on Venus. It spins that slowly."]],Ka=[["normal","Normal"],["study","Study (explain, then check I understood)"],["exam","Exam week (short, to the point, exam style)"],["chill","Chill (relaxed and light)"]],ac=[["","General"],["maths","Maths"],["physics","Physics"],["cs","Computer Science"]],Oy=[["1","On"],["0","Off"]],Ou=[["1","1 hour"],["3","3 hours"],["6","6 hours"],["12","12 hours"]],ku=()=>({accent:"Blue",theme:"dark",size:"Normal",reply:"Clean default",mine:"Georgia",name:"",use:"both",age:"1",asked:0,logo_anim:"random",load_anim:"random",mode:"normal",web:"auto",ask_cost:"5",many:"best",low:"1",recall:"1",clean:"0",digits:"1",reader:"auto",going:"1",resume:"6",fresh:"6",photo:"normal",inside:"1",vib:"1",back:"1",glow:"",suggest:"0",model:"Selux Free",balance:null,places:["London","Paris","Tokyo"],place:"London"}),ky={random:"Random mix",build:"Build up only",off:"Off"},By={random:"Random mix",orbit:"Orbit",trace:"Light trace",flip:"Flip wave"};function zu(i,e={}){i.innerHTML='<div class="sx"></div>';let t=i.firstChild,n=ku(),s="chat",r="",a="",o=[],l="",c="",u=!1,f=[],d,g=0,y=0,v=0,h={exam:1},p=[],E="normal",_="Maths",w=!1,T={min:25,left:1500,on:0,mode:"Focus"},A={left:0,on:0,note:""},L=[],k="",b="",C="",B="",j=0,Y=null,U="",$=[],ee=0,re=[],le=!1,G=m=>t.querySelector(m),he=m=>[...t.querySelectorAll(m)],I=m=>{let S=Lu[m];S&&e.tell&&e.tell(m,S[0],S[1])},te=()=>e.changed&&e.changed(),Ee=(m,S="")=>{let O=n.theme==="light"&&n.accent==="White"?"#141414":vr[n.accent][0];return`<svg class="${S}" width="${m}" height="${m}" viewBox="0 0 1280 1280" aria-hidden="true"><g fill="${O}">${Ja.map(H=>`<polygon points="${H.map(ne=>ne.join()).join(" ")}"/>`).join("")}</g><polygon points="${Fu}" fill="${sc(O,"#000000",.5)}"/></svg>`},ge=(m,S,O=24,H="",ne="")=>`<button class="ib ${ne}" data-a="${S}" aria-label="${H||S}">${mt(m,O)}</button>`,de=(m,S,O="")=>`<button class="ch ${O}" data-a="${S}">${m}</button>`,Ie=(m,S,O="",H="")=>`<input class="pi" id="sx-${S}" placeholder="${m}" value="${Ut(O)}" autocomplete="off" spellcheck="false" ${H}>`,Ae=m=>`<p class="m f12">${m}</p>`,Fe=()=>{let m=n.theme==="light",[S]=(m?Iu:vr)[n.accent],O=sc(m?"#F6F6F9":"#000000",S,.09),H=m?"#16161B":"#F2F2F2",ne={g:S,ub:O,bg:m?"#F6F6F9":"#000000",p:m?"#E8E8EE":"#15151B",t:H,m:m?"#63636E":"#8A8A93",sb:m?"#FFFFFF":"#0F0F14",sc:m?"rgba(0,0,0,.33)":"rgba(0,0,0,.4)",on:m?"#FFFFFF":"#0A0A0C",in:m?"#DCDCE2":"#212127",glow:on(S,m?.25:.4),g15:on(S,.15),g22:on(S,.22),g30:on(S,.3),g40:on(S,.4),t08:on(H,.08),t10:on(H,.1),t30:on(H,.3),bs:on(S,m?.07:.12),dl:m?"#36618E":"#A0CAFD",hd:m?"#5D5D5D":"#ABABAB",tb:m?"#303030":"#E7E7E7",tc:m?"#F1F1F1":"#1B1B1B",fs:m?`0 4px 17px rgba(0,0,0,.165),0 4px 15px ${on(S,.08)}`:`0 4px 12.5px rgba(0,0,0,.6),0 4px 15px ${on(S,.133)}`,fS:m?`0 4px 22px rgba(0,0,0,.165),0 4px 19px ${on(S,.08)}`:`0 4px 15px rgba(0,0,0,.6),0 4px 17px ${on(S,.1)}`,ss:m?"0 3px 15px rgba(0,0,0,.12)":`0 3px 15px rgba(0,0,0,.5),0 0 15px ${on(S,.08)}`,f:Za(n.mine),rf:n.reply==="Clean default"?"Roboto,system-ui,sans-serif":n.reply==="Same as my font"?Za(n.mine):Za(n.reply),ts:Uu[n.size]+"px",rl:".25px"};n.glow&&(ne.fs=ne.fS=ne.ss="none",ne.bs="transparent");for(let Pe in ne)t.style.setProperty("--"+Pe,ne[Pe]);t.classList.toggle("dim",!!n.glow),e.look&&e.look(ne,n)},ze=()=>{t.innerHTML=`<div class="hd">${ge("refresh","refresh",24,"Refresh the app","rf")}<button class="lg" data-a="side" aria-label="Menu">${Ee(48)}</button><button class="md" data-a="models" aria-label="Choose model"><span>${n.model}</span>${mt("arrow_drop_down",18)}</button>${ge("more_vert","dots",22,"More","dt")}</div>
 <div class="bd" id="sx-chat"><div class="wm">${Ee(280)}</div><div class="ls sc"></div><button class="dn" data-a="down" aria-label="Newest message" hidden>${mt("keyboard_arrow_down",22)}</button><div class="fn" hidden></div><div class="cp"></div></div>
 <div id="sx-page"></div><div class="shade" data-a="shut" hidden></div><div class="mn mm"></div><div class="mn" id="sx-dots" style="right:20px;top:64px;width:230px"></div><div class="mn" id="sx-tools" style="left:22px;bottom:138px;width:270px"></div><div class="mn" id="sx-ask" style="left:22px;bottom:138px;width:300px"></div><div class="mn pm" id="sx-town"></div>
 <div class="sm" data-a="side"></div><nav class="sb"></nav><div class="ov" data-a="unov"></div><div class="to" role="status"></div><div class="ld"></div>`;let m=G(".ls");m.onscroll=()=>{G(".dn").hidden=m.scrollHeight-m.scrollTop-m.clientHeight<90},Ze()},He=()=>{let m=G(".cp");m.innerHTML=`<button class="bx ${k?"":"e"}" data-a="ask" aria-label="Message">${k?Ut(k):"Message"}</button>`+(j===1?`<div class="br">${ge("close","rec:x",22,"Cancel")}<div class="wv" style="gap:4px">${"<i></i>".repeat(26)}</div><button class="ib" style="width:34px;height:34px;background:var(--t14,var(--t10));color:var(--t);margin:0 4px" data-a="rec:stop" aria-label="Stop">${mt("stop",18)}</button>${ge("arrow_upward","rec:send",20,"Send","sd")}</div>`:`<div class="br">${ge("add","tools",24,"Add and tools")}<s></s>${ge("mic","mic",20,"Speak")}${g?ge("stop","stop",20,"Stop","sd"):ge("send","send",20,"Send","sd")}</div>`)},De=()=>{let m=new Date().getHours();return(m<12?"Good morning":m<18?"Good afternoon":"Good evening")+(n.name?", "+n.name:"")+". What are we working on?"},D=m=>((m.match(/\*\*/g)||[]).length%2&&(m+="**"),m.split(`

`).map(S=>/^- /.test(S)?`<ul>${S.split(`
`).map(O=>`<li>${Se(O.replace(/^-\s?/,""))}</li>`).join("")}</ul>`:`<p>${Se(S)}</p>`).join("")),Se=m=>(m=Ut(m).replace(/\*\*(.*?)\*\*/g,(S,O)=>O?`<b>${O}</b>`:""),u&&U?m.replace(new RegExp(U.replace(/[^\w ]/g,"")||"\0","gi"),S=>`<mark>${S}</mark>`):m),ie=(m,S,O)=>`<div class="ft"><span>${m.t}</span><button data-a="copy:${S}" aria-label="Copy">${mt("content_copy",15)}</button>${m.sys?"":`<button data-a="pin:${S}" class="${m.pin?"on":""}" aria-label="Pin this message">${mt(m.pin?"push_pin":"pin_o",15)}</button>`}${m.sys||m.me?"":`<button data-a="flag:${S}" class="${m.flag?"on":""}" aria-label="Is this answer wrong?">${mt(m.flag?"flag":"flag_o",15)}</button>`}${O?`<button data-a="again" aria-label="Answer again">${mt("refresh",15)}</button>`:""}</div>`,ue=(m,S)=>{let O=m.card,H=O.done,ne=(...rt)=>H?"":`<div class="chips">${rt.map(([_t,ht])=>de(_t,ht+":"+S)).join("")}</div>`,Pe="",Ye=O.say||Pe?`<p class="m f12">${O.say||Pe}</p>`:"";return O.k==="email"?`<div class="cd"><div class="hx">${mt("mail_outline",20)}Email draft</div><div class="fl"><small>To</small>${Ie("","to","alex@example.com",H?"readonly":"")}</div><div class="fl"><small>Subject</small>${Ie("","sub","Running a little late",H?"readonly":"")}</div><div class="fl"><small>Message</small><textarea class="pi" rows="6" ${H?"readonly":""}>Hi Alex,

My train is delayed, so I will be about 15 minutes late. Please start without me.

See you soon</textarea></div>${ne(["Open in my email app","esend"],["Dismiss","edis"])}${Ye}</div>`:`<div class="cd"><div class="hx">${mt("psychology_alt",20)}Save to memory?</div><div class="fl"><small>Memory (you can edit it)</small>${Ie("","mem",O.text||"Prefers short answers",(H?"readonly ":"")+'style="height:48px;border-radius:16px"')}</div>${ne(["Save","msave"],["Dismiss","mdis"])}${Ye}</div>`},ce=(m,S,O)=>m.day?'<div class="day">Today</div>':m.today?et()+(d.kept?"":'<p class="m f12" style="text-align:center;padding:2px 24px">Selux is an AI and can make mistakes. Check anything important.</p>'):m.think?`<div class="th" id="sx-think">${n.logo_anim==="off"?"":`<span class="spin">${Ee(26)}</span>`}Thinking...</div>`:m.me?`<div class="me" data-i="${S}"><p>${Se(m.x)}</p>${ie(m,S)}</div>`:`<div class="bb" data-i="${S}">${D(m.x)}${m.card&&!m.live?ue(m,S):""}${m.live?`<div class="ft" style="height:16px"><span>${m.t}</span></div>`:ie(m,S,O&&!m.sys)}</div>`,_e=m=>{let S=G(".ls"),O=S.scrollTop,H=d.msgs.map((ne,Pe)=>!ne.me&&!ne.sys&&!ne.day&&!ne.today&&!ne.think?Pe:-1).filter(ne=>ne>=0).pop();S.innerHTML=d.msgs.map((ne,Pe)=>ce(ne,Pe,Pe===H)).join(""),S.scrollTop=m?1e6:O,yt(),G(".dn").hidden=S.scrollHeight-S.scrollTop-S.clientHeight<90},we=()=>{g++,g=0,d={title:"",msgs:[{x:De(),t:Us(),sys:1},{today:1}]},k="",_e(),G(".ls").scrollTop=0,He()},Me=m=>{d.msgs.push({x:m,t:Us(),sys:1}),_e(1)},Ne=async(m,S)=>{if(g)return;let O=g=Date.now(),H=d,ne=S||rc.find(Lt=>Lt[0]===m)||[m,"This is the virtual copy, so I can only answer the sample questions. In the real app you can ask me anything here."];H.kept||(H.kept=1,H.title=m.slice(0,30),f.unshift(H),H.msgs.push({day:1})),H.msgs.push({me:1,x:m,t:Us()}),k="",He();let Pe={think:1};H.msgs.push(Pe),_e(1);let Ye=()=>g===O&&H===d,rt=0,_t=setInterval(()=>{let Lt=G(".spin");Lt?Lt.style.transform=`scaleX(${Math.max(.08,Math.abs(Math.cos(rt+=.11)))})`:clearInterval(_t)},60);if(await Nu(1150),clearInterval(_t),H.msgs.splice(H.msgs.indexOf(Pe),1),!Ye()){H===d&&_e(1);return}let ht={x:"",t:Us(),live:1,card:ne[2]&&{...ne[2]}};H.msgs.push(ht),_e(1);let at=ne[1].split(/(?<= )|(?<=\n)/);for(let Lt=0;Lt<at.length&&Ye();Lt++){ht.x+=at[Lt];let xt=he(".bb").pop();if(xt){xt.innerHTML=D(ht.x)+`<div class="ft" style="height:16px"><span>${ht.t}</span></div>`;let Dt=G(".ls");Dt.scrollHeight-Dt.scrollTop-Dt.clientHeight<120&&(Dt.scrollTop=1e6)}await Nu(xr?0:45)}g===O&&(g=0,He()),ht.live=0,H===d&&_e(1),ne[2]?I(ne[2].k==="email"?"card":"memcard"):I("reply")},et=()=>{let m=Ds[n.place]||Ds.London,S=Pu(m,n.place);return`<div class="td"><div class="tr"><div class="tw"><p class="tt" style="font-size:${Math.max(15,Math.min(26,Math.floor(129/(.6*Math.max(4,...n.place.split(" ").map(H=>H.length))))))}px">${m.now}°C  ${Ut(n.place)}</p><p class="ds">${S.said}</p></div>${S.html}</div>${n.places.length>1?`<button class="pl" data-a="town" aria-label="Choose the town">${mt("place",14)}${Ut(n.place)}${mt("arrow_drop_down",18)}</button>`:""}${p.length?`<div class="cu"><p class="m">Coming up</p>${p.slice(0,3).map(H=>`<p>${Ut(H.n)}:&nbsp; ${H.d?H.d+" days":"today"}</p>`).join("")}</div>`:""}</div>`},yt=()=>{he(".scn i").forEach(m=>{let S=m.dataset.v&&JSON.parse(m.dataset.v);S&&(m._v=S)})},P=()=>{!i.isConnected||i.offsetParent===null||document.hidden||(y++,he(".scn i").forEach(m=>{let S=m._v;if(!S)return;let O=S[y%2];for(let H in O)m.style[H]=O[H];S[2]&&(m.style.transform=`rotate(${y*36}deg)`)}))},M=(m,S,O)=>`<button class="it" data-a="${O}">${mt(m,22)}<span>${S}</span></button>`,Z='<div class="hr"></div>',me={models:()=>[".mm",[["Selux Free","a free key gives you more"],["Claude","Selux Plus, planned for later"]].map(([m,S])=>`<button class="op" data-a="model:${m}">${m}<small>${S}</small></button>`).join("")],dots:()=>["#sx-dots",M("summarize","Summarise this chat","sum")+M("search","Find in chat","find")+M("push_pin",`Pinned messages (${d.msgs.filter(m=>m.pin).length})`,"pins")+M("folder_open","Files in this chat (0)","cfiles")+M("school","Subject: "+ac.find(m=>m[0]===(d.subj||""))[1],"subject")+M("style","Make flashcards","cards")+M("collections_bookmark","My flashcards","decks")+M("ios_share","Export this chat","export")],subject:()=>["#sx-dots",ac.map(([m,S])=>M(m===(d.subj||"")?"check":"circle_o",S,"subj:"+m)).join("")],tools:()=>["#sx-tools",`<div class="sc" style="height:330px">${M("camera_alt","Camera","cam")+M("photo_library","Photos","photos")+M("insert_drive_file","Files","files")+M("tune","Mode: "+Ka.find(m=>m[0]===n.mode)[1].split(" (")[0],"mode")+Z+M("edit_note","Notes","notes")+M("quiz","Quiz","quiz")+M("warn","Log a mistake","logm")+M("auto_fix_high","Find my mistakes","findm")+M("psychology_alt","Brain dump","brain")+M("play_circle_outline","Summarise video","video")+M("ios_share","Export this chat","export")+M("sync","Send saved messages","saved")+Z}<p class="m f12" style="padding:2px 0 4px 14px">Templates</p><div class="chips" style="padding:0 8px 6px">${["Explain simply","Exam question","Check my work","Revision plan"].map(m=>de(m,"tpl:"+m)).join("")}</div></div>`],ask:()=>["#sx-ask",`<p class="m f12" style="padding:8px 14px 6px">Sample questions, so nothing is spent</p>${rc.map(([m],S)=>M("chat_bubble_outline",m,"q:"+S)).join("")}`],town:()=>["#sx-town",n.places.map(m=>`<button data-a="place:${Ut(m)}" ${m===n.place?'style="color:var(--g);font-weight:700"':""}>${Ut(m)}</button>`).join("")]},Q=()=>{l="",he(".mn").forEach(m=>m.classList.remove("on")),G(".shade").hidden=!0},fe=m=>{Q();let[S,O]=me[m](),H=G(S);if(H.innerHTML=O,m==="town"){let ne=t.getBoundingClientRect(),Pe=ne.width/384,Ye=G(".pl").getBoundingClientRect();H.style.left=(Ye.left-ne.left)/Pe+"px",H.style.top=Math.max(60,(Ye.top-ne.top)/Pe)+"px"}(m==="tools"||m==="ask")&&(H.style.bottom=G(".cp").offsetHeight+24+"px"),H.classList.add("on"),G(".shade").hidden=!1,l=m},ke=()=>{let m=(G("#sx-find")||{}).value||"",S=f.filter(O=>O.title.toLowerCase().includes(m.toLowerCase())).sort((O,H)=>(H.pin||0)-(O.pin||0));G(".sb").innerHTML=`<div class="sh"><b class="g">SELUX</b><span>${ge("refresh","refresh",24,"Refresh the app")}${ge("close","side",24,"Close menu","m")}</span></div><button class="ch nc" data-a="new">+ New chat</button>${Ie("Search chats...","find",m)}<p class="m f12">Recent chats</p><div class="sc" id="sx-rows" style="height:${Math.max(40,34*Math.max(1,S.length)+6)}px;max-height:200px">${pe(S,m)}</div><div class="ln"></div>${[["Dashboard","dash"],...n.use==="everyday"?[]:[["Academic","acad"]],["Memory inbox","inbox"],["Settings","set"],["About","about"]].map(([O,H])=>`<button class="nv" data-a="go:${H}">${O}</button>`).join("")}<div style="flex:1;min-height:12px"></div><div class="ln"></div><button class="pf" data-a="you"><i>${n.name?Ut(n.name[0].toUpperCase()):mt("person",20)}</i><span><b>${n.name?Ut(n.name):"Add your name"}</b><small>Selux Free</small></span></button>`,G("#sx-find").oninput=O=>{let H=O.target.value;G("#sx-rows").innerHTML=pe(f.filter(ne=>ne.title.toLowerCase().includes(H.toLowerCase())),H)}},pe=(m,S)=>m.length?m.map(O=>{let H=f.indexOf(O);return C===O?`<div class="rw">${Ie("","name",O.title,'style="flex:1;border-color:var(--g)"')}<button data-a="named:${H}" aria-label="Save name" class="on2">${mt("check",16)}</button></div>`:`<div class="rw"><button class="nm ${O===d?"on":""}" data-a="chat:${H}">${Ut(O.title)}</button><button data-a="cpin:${H}" class="${O.pin?"on2":""}" aria-label="Pin chat">${mt(O.pin?"push_pin":"pin_o",14)}</button><button data-a="cname:${H}" aria-label="Rename chat">${mt("edit_o",14)}</button><button data-a="cdel:${H}" class="${b===O?"ask":""}" aria-label="Delete chat">${mt("delete_outline",14)}</button></div>`}).join(""):`<p class="m f12">${S?"No matches.":"No chats yet."}</p>`,Te=m=>{le=m,m&&(b=C="",ke()),t.classList.toggle("so",m)},Ze=()=>{let m=null,S=0,O=G(".sb"),H=G(".sm"),ne=()=>t.getBoundingClientRect().width/384,Pe=_t=>{le&&(m=_t.clientX,S=0)},Ye=_t=>{m!==null&&(S=Math.min(0,(_t.clientX-m)/ne()),S<-6&&(O.style.transition=H.style.transition="none",O.style.transform=`translateX(${S}px)`,H.style.opacity=1+S/260))},rt=()=>{m!==null&&(m=null,O.style.cssText=H.style.cssText="",S<-80&&(Te(!1),te()))};[O,H].forEach(_t=>{_t.onpointerdown=Pe,_t.onpointermove=Ye,_t.onpointerup=_t.onpointercancel=rt})},Je=(m,S,O,H,ne={})=>{let Pe=a===m,Ye=String(O).length>16;return`<div>${`<button class="bh ${Pe?"on":""}" data-a="${ne.act||"bar:"+m}" ${ne.act?"":`aria-expanded="${Pe}"`}><span>${S}${Ye?`<small class="g sc">${Ut(O)}</small>`:""}${ne.hint?`<small>${ne.hint}</small>`:""}</span>${!Ye&&O?`<u>${Ut(O)}</u>`:""}${mt(ne.icon||(Pe?"keyboard_arrow_up":"keyboard_arrow_down"),22)}</button>`}${Pe&&H?`<div class="bi ${ne.r?"r":""}">${H}</div>`:""}</div>`},se=(m,S,O,H="",ne)=>{let Pe=Object.fromEntries(O),Ye=n[m];return Je(m,S,Pe[Ye]||Ye+(Ye==="1"?" hour":" hours"),O.map(([rt,_t])=>`<button class="oo ${rt===Ye?"on":""}" data-a="set:${m}:${rt}"><span>${_t}</span>${rt===Ye?mt("check",18):""}</button>`).join("")+(ne?`<p class="hn" style="padding-top:8px">Your own hours</p><div class="fx" style="padding:0 0 2px 6px;gap:4px">${Ie("e.g. 2","own","",'inputmode="decimal"')}<button class="g" style="padding:8px" data-a="own:${m}">Save</button></div>`:"")+(H?`<p class="hn">${H}</p>`:""),{r:1})},ot=(m,S,O)=>se(m,S,Oy,O),We=(m,S,O,H)=>Je(S,m,"","",{act:S,icon:O,hint:H}),$e=m=>`<p class="gp">${m}</p>`,Xe=m=>`<div class="ey"><input class="pi" readonly placeholder="${m}" data-a="nokey" aria-label="${m}">${mt("visibility",20)}</div>`,Oe=[["The AI","Groq, or a free AI without a key","Claude, and Groq too"],["Chat and voice","Yes","Yes"],["Web search","Yes","Yes"],["Study tools","Yes","Yes"],["Messages","About 50 to 90 a day with your own free Groq key, 15 without","About 1,000 a month with Claude, then Groq"],["Typed files","About the first 2 pages","The whole file"],["Photos","5 a day","Yes"],["Scans and handwriting","In a photo","Yes"],["Diagrams in papers","In a photo","Yes"],["Practice papers","Up to 20 marks","Up to 80 marks"]],lt={you:["About you","person",()=>`${n.name?Ut(n.name):"No name yet"}, ${{study:"Study",everyday:"Everyday",both:"Both"}[n.use]}`,"",()=>Je("myname","My name",n.name||"Not set",Ie("Your first name","me",n.name)+`<div class="chips">${de("Save","saveme")}</div>`)+We("My code","mycode","ticket","See it, or type another one")+se("use","I use Selux for",[["study","Study"],["everyday","Everyday"],["both","Both"]],"Everyday hides the study parts. Nothing you made in them is deleted.")+se("age","My age",[["1","18 or over"],["0","Under 18"]],"Under 18, answers are kept right for your age and only Selux Free is used.")+Ae("Your town is in Chat behaviour, under Places.")],plans:["Selux Free and Plus","sell",()=>"What each one can do","",()=>""],look:["Personalization","palette",()=>`${n.theme==="light"?"White":"Black"}, ${n.accent}, ${Ya(n.mine)}`,"",()=>Je("colour","Colour",n.accent,"",{act:"sheet:colour"})+se("theme","Theme",[["dark","Black"],["light","White"]])+$e("Animations")+se("logo_anim","Logo animation",Object.entries(ky),"Plays while the app opens and while it thinks.")+se("load_anim","Loading animation",Object.entries(By),"Tap one to see it.")+$e("Text")+se("size","Text size",Object.keys(Uu).map(m=>[m,m]),"Changes the whole app.")+Je("mf","Font",Ya(n.mine),"",{act:"sheet:mine"})+Je("rf","Font of the answers",Ya(n.reply),"",{act:"sheet:reply"})],keys:["Keys and email","key",()=>"Groq: add your free key","",()=>Je("groq","Groq key","You don't need one",Xe("Paste your Groq key")+`<div class="chips">${de("Save key","nokey")}</div>`+Ae("Selux gives you 15 messages a day without a key. With your own free key you get about 50 to 90."))+Je("claude","Claude key","Optional",Xe("Paste your Claude key")+`<div class="chips">${de("Save key","nokey")}</div>`+Ae("Only if you want to pay for Claude yourself, at platform.claude.com. It can see photos and read whole files."))+We("Test connection","conn","wifi_tethering","Checks the internet and your keys")+Je("mail","Email","Not set up",Ae("Optional. Sends only the emails you approve, and reads your mail only when you ask in a chat. Without it, email drafts open in your own email app.")+Xe("Your Gmail address")+Xe("Google app password (16 letters)")+`<div class="chips">${de("Save email details","nokey")}${de("Remove","nokey")}</div>`)],chat:["Chat behaviour","chat_bubble_outline",()=>"Web search: "+n.web,"mode, vibration, voice tidy-up, weather places (Today card), web search, coming-back animation, photo detail, memory, back button",()=>$e("Replies")+se("mode","Mode",Ka.map(([m,S])=>[m,S.split(" (")[0]]),"Study: explains, then checks you understood. Exam week: short, exam style. Chill: relaxed and light.")+se("web","Web search",[["auto","Auto"],["always","Always"],["off","Off"]],"Auto searches only when a question needs fresh facts.")+ot("recall","Look in other chats when I ask")+$e("Voice typing")+ot("clean","Tidy the words","A second quick pass over what you said. Uses one more of your free messages each time.")+ot("digits","Write spoken numbers as digits",'"twenty five newtons" becomes 25 newtons.')+$e("Leaving and coming back")+ot("going","Keep replying when I leave","The answer is finished while you use other apps.")+se("resume","Play the logo after",[["0","Every time"],...Ou],"Come back sooner than this and you land straight on your last reply.",1)+se("fresh","Start a new chat after",[...Ou,["0","Never"]],"Away for longer than this, the app opens a new chat with the Today card.",1)+We("Play the logo now","logo","play_arrow")+$e("Photos and files")+se("photo","Photo detail",[["normal","Normal"],["sharp","Sharp"]],"Sharp reads handwriting and small print better, and uses more credit.")+ot("inside","Choose files inside Selux","So the app never reloads when you pick a file.")+$e("Today card")+Je("places","Places",n.places.join(", "),Ae("Tap a place to remove it.")+`<div class="chips">${n.places.map(m=>`<button class="ch" style="display:flex;align-items:center;gap:6px;padding:7px 10px 7px 12px" data-a="unplace:${Ut(m)}">${Ut(m)}<span class="m">${mt("close",14)}</span></button>`).join("")}</div>`+Ie("Add a place, e.g. Manchester","addp")+`<div id="sx-sugg"></div><div class="chips">${de("Add place","addplace")}</div>`+(B?Ae(B):""))+$e("Phone")+ot("vib","Small vibration","When you send, record or tick.")+We("Test the vibration","buzz","vibration")+ot("back","Back button goes back","Close and reopen the app after changing this.")+Je("widget","Home screen widget","How to add it",["Four designs: Round, Living sky, Orbit and Sky in my S. All show the weather where you live, and your S starts a new chat.","1. Press and hold an empty place on your home screen.","2. Tap Widgets and find Selux Chatbot. All four are there, and you can use more than one.","3. Press and hold it, then drop it where you want it.","They show the real sky, using a satellite, rain radar, nearby airports and the forecast, checked about every 15 minutes.","Weather data by Open-Meteo, RainViewer and aviationweather.gov."].map(Ae).join(""))],files:["Files in all chats","folder_open",()=>"See, open and delete everything you sent","every chat with its files and photos, and how much space they use",()=>Ae("No files or photos in any chat yet. Anything you send in a chat shows up here.")],backup:["Backup","backup",()=>"Back up, save a copy, restore","back up now, save a copy to Drive, restore from a backup",()=>Ae("Chats, files, notes, mistakes, memory and study log. Never your keys.")+We("Back up now","bk1","backup")+We("Save a copy","bk2","ios_share","To Drive, Downloads and other places")+We("Restore from a backup","bk3","restore")+(B?Ae(B):"")],help:["Help","help_outline",()=>"User guide, updates, write to us","",()=>We("User guide","guide","menu_book","Opens on the Selux website. You can save it as a PDF there.")+We("How to update","howup","system_update")+We("Write to us","write","mail_outline","A problem, a question or an idea. Your chats are never sent.")+Ae("Screen glitching or freezing? Reduce the glow, then close and reopen the app.")+se("glow","Glow",[["","Normal"],["1","Reduced"]])+Ae("Selux Chatbot 1.0")]},z=()=>r?`<div style="--sp:10px" class="pg sc"><div class="chips">${de("&lt; Settings","setback")}</div><h3>${lt[r][0]}</h3>${lt[r][4]()}</div>`:`<div class="pg sc"><h3>Settings</h3>${Object.entries(lt).map(([m,[S,O,H]])=>`<button class="bx1" data-a="${m==="plans"?"plans":"setpg:"+m}">${mt(O,22)}<span><b>${S}</b><small>${H()}</small></span>${mt("chevron_right")}</button>`).join("")}<div class="ln"></div>${Ae("Made by")}<div class="pj"><b>Selux Labs</b>${Ae("AI and robotics education platform")}${de("Visit website","site")}</div></div>`,Ue=m=>[...Array(m)].map((S,O)=>{let H=new Date;return H.setDate(H.getDate()-(m-1-O)),H}),be=m=>Ue(7).map(S=>`<div class="wk"><span>${S.toDateString().slice(0,3)}</span><em class="m f12" style="font-style:normal">${m}</em></div>`).join(""),oe={"":()=>`<h3>Dashboard</h3>${[["plans","Free messages left today",n.asked?`About ${Math.max(0,15-n.asked)} of 15`:"Send a message first, then it shows here."],...n.use==="everyday"?[]:[["dash:mist","Mistakes and topics","0 mistakes, 0 due for review, 0 notes"]],["dash:voice","Voice and keys","Test your key and see what's left"]].map(([m,S,O])=>`<button class="bx1 dc" data-a="${m}"><i></i><span><b>${S}</b><small>${O}</small></span>${mt("chevron_right")}</button>`).join("")}`,mist:()=>`<h3>Mistakes and topics</h3><p>Mistakes logged: 0</p><p>Due for review today: 0</p><p>Notes saved: 0</p><p>Chats saved: ${f.length}</p>${Ae("By subject")}<p class="m">None yet. Log some mistakes first.</p>${Ae("Weakest topics")}<p class="m">None yet.</p>`,voice:()=>`<h3>Voice and keys</h3>${Ae("Voice typing works without a key too.")}<div class="chips">${de("Check my keys","vk")}${de("Voice usage left","vk")}${de("Test speed","vk")}</div><p class="f13">Groq: no key needed<br><br>${B||"Press a button above."}</p>`},ve=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"),qe=(m,S,O,H)=>`<div class="ac"><button class="ah" data-a="acad:${m}" aria-expanded="${!!h[m]}"><span><b>${S}</b><small>${O}</small></span>${mt(h[m]?"expand_less":"expand_more",22)}</button>${h[m]?`<div class="ab">${H()}</div>`:""}</div>`,dt=()=>{let m=(ne,Pe)=>parseInt((G("#sx-"+ne)||{value:Pe}).value)||0,S=m("mk",n.mk||20),O=m("qn",n.qn||5),H="";return S>20&&(S=20,H="Selux Free makes papers of up to 20 marks. "),S=Math.max(1,S),O=Math.max(1,Math.min(O,S,20)),`${H}${O} question${O>1?"s":""}, ${S} mark${S>1?"s":""} in all.`},Rt={plans:()=>`<div class="pg sc" style="--sp:10px"><div class="chips">${de("&lt; Back","unplans")}</div><h3>Selux Free and Plus</h3><div class="tbx"><div><span></span><b>Selux Free</b><b>Selux Plus</b></div>${[["Price","£0","Not decided yet"],...Oe].map(([m,S,O])=>`<div><span>${m}</span><p class="${S==="No"?"m":""}">${S}</p><p>${O}</p></div>`).join("")}</div>${Ae("The message numbers are estimates.")}<div class="pj"><p class="f13">Want Selux Plus? Tell us, and we will let you know when it is ready. You pay nothing now.</p>${de("Tell me when it's ready","tellme")}</div><div class="pj"><b>Coming next</b><p class="f13">•&nbsp; A version for iPhone</p><p class="f13">•&nbsp; Updates that arrive by themselves</p><p class="f13">•&nbsp; Selux Plus, much later</p>${Ae("No dates yet.")}</div></div>`,dash:()=>`<div class="pg sc" style="--sp:${r&&r!=="voice"?10:12}px">${r?`<div class="chips">${de("&lt; Back","dash:")}</div>`:""}${oe[r]()}</div>`,set:z,inbox:()=>`<div class="pg sc" style="--sp:10px"><h3 class="b">Memory inbox</h3><p class="m f12">Things I think are worth remembering about you. Nothing is saved until you press the tick. I never suggest passwords, PINs or ID numbers.<br><br>Tip: press and hold a suggestion's text to edit it before you press the tick.</p>${ot("suggest","Suggest things to remember")}<p class="m f13">Nothing waiting. Say "remember that..." in a chat and I'll keep it. Or turn on suggestions above.</p>${L.length?Ae("Saved in this demo: "+Ut(L.join(", "))):""}</div>`,about:()=>`<div class="pg sc f13" style="--sp:10px"><div class="bigs">${Ee(96)}</div><h3 class="b" style="font-size:26px;text-align:center">Selux Chatbot</h3><p class="m f12" style="text-align:center">Version 1.0</p><p style="text-align:center;font-size:14px">A personal AI assistant, built from scratch.</p><div class="ln"></div><p>Selux Chatbot is an AI assistant made by Selux Labs, an AI and robotics education platform founded by Samuel.</p><p>Your chats, notes and memory live on your own device. Your keys stay in a separate file and are never included in backups. Selux Labs can’t see what is in them.</p><p>Selux is an AI and can make mistakes. Check anything important.</p><div class="ln"></div>${Ae("What it can do")}${["Answers, ideas, messages and plans","Voice typing","Web search when a question needs fresh facts","Reads your files, links and YouTube videos","Lists, reminders, graphs and email drafts","Real weather, and four home screen widgets","Memory: you decide what it keeps",...n.use==="everyday"?[]:["Quizzes, flashcards, a mistake log and practice papers","Exam countdown, focus timer and weekly progress"]].map(m=>`<p>•&nbsp; ${m}</p>`).join("")}<div class="ln"></div><div class="chips" style="justify-content:center">${de("Visit Selux Labs","site")}</div></div>`,acad:()=>`<div class="pg sc"><h3 class="b">Academic</h3>${qe("exam","Exam countdown","Days left to each exam",()=>`${p.length?p.map((m,S)=>`<div class="ex"><span>${Ut(m.n)}<small class="m f11" style="display:block">${m.s}</small></span><b>${m.d?m.d+" days":"today"}</b>${ge("close","unexam:"+S,16,"Remove","m")}</div>`).join(""):Ae("No exams added yet.")}${Ie("Exam, e.g. Physics Paper 1","en")}<div class="fx">${Ie("Date: 2027-05-14","ed","",'style="width:160px"')}${de("Add","addexam")}</div><p class="f12" style="color:#E5484D;min-height:17px">${B}</p>`)}
   ${qe("study","Study mode","Focus timer, mistake review, timed paper",()=>`${Ae(`Focus timer (${T.min} min work, 5 min break)`)}<div class="fx" style="align-items:flex-end;gap:12px"><b class="g" id="sx-clock" style="font-size:48px">${ve(T.left)}</b><span class="m f13">${T.mode}</span></div><div class="chips">${de("Start / Pause","fgo")}${de("Reset","freset")}</div><div class="chips">${de("-5","fstep:-5")}${de("+5","fstep:5")}<input class="pi" id="sx-fm" style="width:84px;margin-top:1px" placeholder="min" inputmode="numeric" autocomplete="off">${de("Set","fset")}${de("Back to 25","fstep:0")}</div><p class="m f12" style="min-height:17px">${B}</p><div class="ln" style="margin-top:42px"></div>${Ae("Mistakes to review today")}${Ae("Nothing is due for review today. Mistakes come back 1, 3 and 7 days after you log them.")}<div class="ln"></div>${Ae("Timed paper (counts down, no pausing)")}<div class="fx" style="margin-top:14px">${Ie("Paper, e.g. Physics Paper 1","pn")}<div class="fl" style="width:100px;flex:none"><small>Minutes</small>${Ie("","pm","90",'inputmode="numeric"')}</div></div><div class="fx" style="gap:12px"><b class="g" id="sx-pc" style="font-size:34px">${ve(A.left)}</b>${de("Start","pgo")}${de("Stop","pstop")}</div><p class="m f12" style="min-height:17px">${A.note}</p><div class="ln" style="margin-top:20px"></div>${Ae("Quick helpers")}<div class="chips">${de("Check my working","hw")}${de("Explain it back","hw")}</div>`)}
   ${qe("papers","Practice papers","Make an exam-style paper and mark scheme, or one from your mistakes",()=>`${Ae("Subject")}<div class="chips">${["Maths","Physics","Computer Science"].map(m=>`<button class="ch f12 ${m===_?"on":""}" style="padding:7px 12px;height:31px;line-height:17px" data-a="board:${m}">${m}</button>`).join("")}</div><div class="ac" style="border:0;box-shadow:none"><button class="ah" style="padding:10px 12px 10px 16px" data-a="mlog"><span><b style="font-size:14px">${w?"Hide":"Show"} mistake log</b><small>0 saved</small></span>${mt(w?"expand_less":"expand_more",22)}</button>${w?`<div class="ab" style="margin:0 6px 6px;padding:10px">${Ae("Nothing saved yet. Use the + menu &gt; Log a mistake, or find them from your chats.")}<div class="chips">${de("Find mistakes from my chats","findm")}</div></div>`:""}</div><textarea class="pi" rows="3" placeholder="What should be in it? Name the topic and the kind of questions, or leave it empty"></textarea><div class="fx" style="margin-top:9px"><div class="fl" style="width:112px"><small>Questions</small>${Ie("","qn",n.qn||"5",'inputmode="numeric"')}</div><div class="fl" style="width:112px"><small>Marks in all</small>${Ie("","mk",n.mk||"20",'inputmode="numeric"')}</div></div><p class="m f12" id="sx-tot" style="min-height:17px">${dt()}</p><div class="chips">${de("Make paper + mark scheme","mkpaper")}</div><p class="m f12" style="min-height:17px">${A.made||""}</p>`)}
   ${qe("mood","How are you feeling?","Changes my tone, never saved",()=>`<div class="chips">${["Good","Tired","Stressed","Unmotivated"].map(m=>de(m,"mood:"+m)).join("")}</div>${Ae("Tone for this session: "+E+(E==="normal"?"":" (not saved anywhere)"))}`)}
   ${qe("week","Your last 7 days","Minutes studied, streak, mistakes",()=>`<div class="wks">${be("0 min")}${Ae("This week: 0 min studied. Streak: 0 day(s). Mistakes logged: 0.")}</div>`)}<div style="height:10px"></div></div>`},je=m=>{let S=G("#sx-page"),O=S.firstChild,H=O&&!m?O.scrollTop:0,ne=s==="chat";G("#sx-chat").style.visibility=ne?"":"hidden",G(".dt").hidden=!ne,t.classList.toggle("np",!ne),S.innerHTML=ne?"":Rt[s](),S.firstChild&&(S.firstChild.scrollTop=H);let Pe=G("#sx-addp");Pe&&(Pe.oninput=()=>{let Ye=Pe.value.trim().toLowerCase();G("#sx-sugg").innerHTML=Ye.length<2?"":Object.keys(Ds).filter(rt=>rt.toLowerCase().includes(Ye)&&!n.places.includes(rt)).slice(0,4).map(rt=>`<button class="ch" style="display:flex;gap:8px;align-items:center;margin-top:6px;color:var(--t);height:36px;width:100%" data-a="pick:${rt}"><span class="g">${mt("place",16)}</span>${rt}, ${Ds[rt].in}</button>`).join("")||Ae("This copy only knows a few cities. The real app finds any town in the world.")})},gt=()=>{let m=G(".bh.on"),S=G("#sx-page").firstChild;if(!m||!S)return;let O=m.parentNode.offsetTop+m.parentNode.offsetHeight-S.scrollTop-S.clientHeight+12;O>0&&S.scrollBy({top:O,behavior:xr?"auto":"smooth"})},St=(m,S="",O)=>{!O&&m!==s&&o.push([s,r]),s=m,r=S,a=B="",je(1),m==="chat"&&(o=[])},Qt=(m,S)=>{let O=G(".ov");O.innerHTML=m,c=S,O.offsetWidth,O.classList.add("on")},R=()=>{c="",G(".ov").classList.remove("on")},J=0,W=m=>{let S=G(".to");S.textContent=m,S.classList.add("on"),clearTimeout(J),J=setTimeout(()=>S.classList.remove("on"),2400)},K=m=>m==="colour"?`<div class="st" data-a=""><p class="m f13">Colour</p><div class="sw">${Object.keys(vr).map(S=>`<button data-a="set:accent:${S}" aria-label="${S}" style="background:${(n.theme==="light"?Iu:vr)[S][0]}">${S===n.accent?mt("check",22):""}</button>`).join("")}</div></div>`:`<div class="st" data-a=""><p class="m f13">${m==="reply"?"Font of the answers":"Font"}</p><div class="ol ${m==="reply"?"r":"g2"}">${(m==="reply"?["Clean default","Same as my font",...Du]:Du).map(S=>`<button data-a="set:${m}:${S}" style="font-family:${Bu[S]?Za(S):"inherit"}"><span>${Ya(S)}</span>${S===n[m]?mt("check",20):""}</button>`).join("")}</div></div>`,ae=(m,S,O=[["Close","unov"]])=>Qt(`<div class="dg" data-a=""><h4>${m}</h4>${S}<div class="rr">${O.map(([H,ne])=>`<button data-a="${ne}">${H}</button>`).join("")}</div></div>`,"dialog"),Re=0,Ge=m=>"M"+m.map(S=>S.join()).join("L")+"Z",Ke=m=>{let S=[],O=m.length;for(let H=0;H<O;H++)for(let ne=0;ne<8;ne++){let Pe=m[H],Ye=m[(H+1)%O];S.push([Pe[0]+(Ye[0]-Pe[0])*ne/8,Pe[1]+(Ye[1]-Pe[1])*ne/8])}return S},Be=(m,S)=>{let O=++Re,H=G(".ld"),ne=n.theme==="light"&&n.accent==="White"?"#141414":vr[n.accent][0],Pe=m==="random"?["orbit","trace","flip"][Math.floor(Math.random()*3)]:m;H.innerHTML=`<svg width="176" height="176" viewBox="140 180 1000 1000" fill="${ne}">${Ja.map(Qe=>`<path d="${Ge(Qe)}"/>`).join("")}<polygon points="${Fu}" fill="${sc(ne,"#000000",.5)}"/></svg>`,H.classList.add("on");let Ye=[...H.querySelectorAll("path")],rt=H.querySelector("polygon"),_t=performance.now(),ht=Ja.map(Qe=>[(Math.min(...Qe.map(it=>it[0]))+Math.max(...Qe.map(it=>it[0])))/2,(Math.min(...Qe.map(it=>it[1]))+Math.max(...Qe.map(it=>it[1])))/2]),at=Ja.map(Ke),Lt=Qe=>Qe<0?0:Qe>1?1:Qe*Qe*(3-2*Qe),xt=Ye.map(Qe=>Qe.getTotalLength()),Dt=at.map((Qe,it)=>{let st=Qe.length,ft=st>>1,Vt=[1.35,3.45,5.5][it];return Qe.map((Tt,qt)=>{let ti=qt<ft,ni=ti?qt/(ft-1):(qt-ft)/(st-ft-1),wi=Vt+(ti?ni:1-ni)*1.75,Bs=ti?470:335;return[637+Math.cos(wi)*Bs,676+Math.sin(wi)*Bs]})}),Xt=Qe=>{if(O!==Re)return;let it=(Qe-_t)/1e3;if(Pe==="flip")Ye.forEach((st,ft)=>{let Vt=((it/1.5-ft*.11)%1+1)%1,Tt=Math.cos(Math.PI*2*Lt(Math.min(1,Vt*1.4)));st.setAttribute("transform",`translate(${ht[ft][0]} 0) scale(${Math.abs(Tt)<.03?.03:Tt} 1) translate(${-ht[ft][0]} 0)`),ft||(rt.style.opacity=0)});else if(Pe==="trace"){rt.style.opacity=0;let st=it%2.4;Ye.forEach((ft,Vt)=>{let Tt=Lt(st/1.1),qt=Lt((st-1)/.35)*(1-Lt((st-1.9)/.4));ft.style.cssText=`stroke:${ne};stroke-width:12;stroke-dasharray:${xt[Vt]*Tt} ${xt[Vt]};fill-opacity:${qt};stroke-opacity:${1-Lt((st-2)/.35)}`})}else if(Pe==="orbit"){rt.style.opacity=0;let st=it%2.6,ft=Lt(st/.6)*(1-Lt((st-2)/.6)),Vt=Lt(st/2.6)*Math.PI*2*1;Ye.forEach((Tt,qt)=>{let ti=Math.cos(Vt),ni=Math.sin(Vt);Tt.setAttribute("d",Ge(at[qt].map((wi,Bs)=>{let vc=wi[0]+(Dt[qt][Bs][0]-wi[0])*ft-637,xc=wi[1]+(Dt[qt][Bs][1]-wi[1])*ft-676;return[(637+vc*ti-xc*ni).toFixed(1),(676+vc*ni+xc*ti).toFixed(1)]})))})}else{let st=[it/.42,(it-.4)/.42,(it-.8)/.42];Ye.forEach((Vt,Tt)=>{let qt=1-Math.pow(1-Math.min(1,Math.max(0,st[Tt])),2);Vt.style.opacity=qt,Vt.setAttribute("transform",`translate(0 ${(1-qt)*250})`)}),rt.style.opacity=st[2]>=1?1:0;let ft=it>1.2&&it<1.35?1+.07*(it-1.2)/.15:it>=1.35&&it<1.55?1.07-.07*(it-1.35)/.2:1;H.firstChild.style.transform=`scale(${ft})`}it*1e3<S?requestAnimationFrame(Xt):H.classList.remove("on")};if(xr){setTimeout(()=>H.classList.remove("on"),350);return}requestAnimationFrame(Xt)},Ve=()=>{let m=n.load_anim;Q(),R(),Te(!1),n.load_anim!=="off"&&Be(m,1500),setTimeout(()=>{Fe();let S=d;ze(),d=S,s="chat",r=a=B="",o=[],G(".ld").classList.add("on");let O=G(".ld");_e(1),d.msgs.length<3&&(G(".ls").scrollTop=0),He(),je(),Be(m,1100),te()},xr?0:240)},x="This is only the virtual copy, so nothing leaves this page.",F=(m,S)=>{m.card.say=S,_e()},V={refresh:()=>{I("refresh"),Ve()},side:()=>{Te(!le),le&&I("side")},shut:()=>{Q()},unov:()=>{R()},models:()=>{l==="models"?Q():(fe("models"),I("models"))},model:m=>{if(Q(),m==="Claude"){St("plans"),I("plus");return}n.model=m,G(".md span").textContent=m,s==="chat"?Me(`Switched to ${m}.`):(d.msgs.push({x:`Switched to ${m}.`,t:Us(),sys:1}),_e(1)),I("model")},dots:()=>{l?Q():(fe("dots"),I("dots"))},tools:()=>{l==="tools"?Q():(fe("tools"),I("tools"))},plans:()=>{St("plans"),I("plus")},unplans:()=>Ce.back(),tellme:()=>W("In the real app this opens Write to us."),you:()=>{Te(!1),St("set","you"),I("s_you")},saveme:()=>{n.name=G("#sx-me").value.trim().replace(/\s+/g," ").slice(0,30),a="",je(),W("Saved. You'll see it in your next new chat.")},mycode:()=>{W("In the real app you see your own code here.")},guide:()=>{e.guide?e.guide():W("The user guide opens here.")},howup:()=>{ae("How to update",'<p class="f13" style="padding:0 10px">When there is a new version, Selux tells you with a pop-up. Press Get it, open the file, and press Update. Put it over the old app. Never delete the old app first, because that deletes your chats.</p>')},write:()=>{ae("Write to us",'<p class="f13" style="padding:0 10px">In the real app you type a problem, a question or an idea here, and the answer comes back inside the app.</p>')},flag:m=>{let S=d.msgs[m],O=d.msgs[m-1]||{};if(S.flag)return W("You have sent this one already.");ae("Is this answer wrong?",`<p class="m f13" style="padding:0 10px 8px">Only this goes to Selux Labs, nothing else from your chat:</p><div style="background:var(--bg);border-radius:14px;padding:12px;margin:0 10px;max-height:150px;overflow:auto" class="f13"><b>${Ut(O.x||"")}</b><p style="margin-top:8px">${Ut(S.x.replace(/\*\*/g,""))}</p></div>`,[["Cancel","unov"],["Send","flagged:"+m]]),I("flag")},flagged:m=>{d.msgs[m].flag=1,R(),_e(),W("Virtual copy: nothing was sent.")},ask:()=>{g||j||(l==="ask"?Q():(fe("ask"),I("ask")))},q:m=>{Q(),k=rc[m][0],He(),setTimeout(()=>k&&V.send(),380)},send:()=>{let m=k.trim();if(!m){fe("ask"),I("ask");return}if(Q(),m==="/quiz"){k="",He(),d.msgs.push({me:1,x:m,t:Us()}),Me("No mistakes logged yet. Use Log a mistake first.");return}n.asked++,Ne(m)},stop:()=>{g=0,He();let m=d.msgs[d.msgs.length-1];m&&(m.live=0),_e(1)},down:()=>G(".ls").scrollTo({top:1e6,behavior:xr?"auto":"smooth"}),mic:()=>{if(g)return;j=1,He(),I("mic");let m=()=>{j===1&&(he(".wv i").forEach(S=>{let O=3+Math.random()*Math.random()*16;S.style.height=O+"px",S.style.background=O>5?"var(--g)":"var(--m)"}),setTimeout(m,130))};m()},rec:m=>{j=0,m!=="x"&&(k="What can you do?"),He(),m==="send"?V.send():m==="stop"&&I("micdone")},copy:async m=>{try{await navigator.clipboard.writeText(d.msgs[m].x.replace(/\*\*/g,""))}catch{}W("Copied")},pin:m=>{let S=d.msgs[m];S.pin=!S.pin,_e(),W(S.pin?"Message pinned. Find it in the three-dot menu > Pinned messages.":"Message unpinned"),I("pin")},again:()=>{let m=d.msgs.length-1;for(;m>=0&&!d.msgs[m].me;)m--;if(m<0||g)return;let S=d.msgs[m].x;d.msgs.length=m,Ne(S)},esend:m=>{let S=d.msgs[m];S.card.done=1,F(S,"Virtual copy: nothing was opened. In the real app your own email app opens with this in it, and you press Send there."),I("sent")},eatt:()=>{W("In the real app your files open here.")},erem:()=>W("No files attached."),edis:m=>{let S=d.msgs[m];S.card.done=1,F(S,"Dismissed. Nothing was sent.")},msave:m=>{let S=d.msgs[m],O=(G(`[data-i="${m}"] #sx-mem`)||{}).value||"Prefers short answers";S.card.text=O,S.card.done=1,L.push(O),F(S,"Saved to memory."),I("memory")},mdis:m=>{let S=d.msgs[m];S.card.done=1,F(S,"Not saved.")},sum:()=>{if(Q(),d.msgs.filter(m=>!m.sys&&m.x).length<2)return Me("There's nothing to summarise yet. Chat a bit first.");Ne("Summarise this chat so far.",["","You tried the virtual app and asked a few sample questions. Nothing was decided and nothing is still open."]),I("sum")},find:()=>{Q(),u=!0,U="";let m=G(".fn");m.hidden=!1,m.innerHTML=`${mt("search",18)}<input class="pi" id="sx-q" placeholder="Find in chat" autocomplete="off"><span class="f12" id="sx-n"></span>${ge("keyboard_arrow_up","step:-1",20)}${ge("keyboard_arrow_down","step:1",20)}${ge("close","unfind",18,"Close")}`;let S=G("#sx-q");S.focus({preventScroll:!0}),S.oninput=()=>{U=S.value.trim(),ee=0,q()},I("find")},step:m=>{$.length&&(ee=(ee+ +m+$.length)%$.length,q())},unfind:()=>{u=!1,U="",G(".fn").hidden=!0,_e()},pins:()=>{Q();let m=d.msgs.map((S,O)=>[S,O]).filter(([S])=>S.pin);if(!m.length){W("No pinned messages yet. Tap the pin under a message."),I("pin");return}ae("Pinned messages",m.map(([S,O])=>`<button class="mo on" data-a="jumpto:${O}"><span><small class="m f11">${S.me?"You":"Reply"}&nbsp; ${S.t}</small><br><span class="f13">${Ut(S.x.replace(/\*\*/g,"").slice(0,120))}</span><br><b class="g f11">Go to this message</b></span>${mt("chevron_right",26)}</button>`).join(""))},jumpto:m=>{R();let S=G(`[data-i="${m}"]`);S&&G(".ls").scrollTo({top:S.offsetTop-10,behavior:"smooth"})},cfiles:()=>{Q(),W("No files in this chat yet."),I("files")},subject:()=>{fe("subject"),I("subject")},subj:m=>{Q(),d.subj=m,W(`This chat is now set to ${ac.find(S=>S[0]===m)[1]}.`)},cards:()=>{if(Q(),d.msgs.filter(m=>!m.sys&&m.x).length<2)return Me("There's nothing to make cards from yet. Chat a bit first.");Y={t:d.title,at:0,flip:0,ok:0,c:[["What has to happen before an email is sent?","You press Send"],["What does Selux Free cost?","Nothing"],["Where are your chats kept?","On your own device"]]},X(),I("cards")},decks:()=>{if(Q(),!Y){W("No flashcards yet. Use 'Make flashcards'.");return}Y.at=Y.flip=Y.ok=0,X(),I("cards")},flip:()=>{Y.at<Y.c.length&&(Y.flip^=1,X())},got:m=>{Y.ok+=+m,+m||Y.c.push(Y.c[Y.at]),Y.at++,Y.flip=0,X()},export:()=>{if(Q(),!d.kept)return Me("There's nothing to export yet. Send a message first.");W("The real app saves this chat as a text file.")},cam:()=>{Q(),W("In the real app you take or pick a photo here."),I("photo")},photos:()=>{Q(),W("In the real app you take or pick a photo here."),I("photo")},files:()=>{Q(),W("In the real app your files open here."),I("files")},mode:()=>{Q(),ae("Mode: how I answer",Ka.map(([m,S])=>`<button class="mo ${m===n.mode?"on":""}" data-a="mode2:${m}"><span>${S}</span>${m===n.mode?mt("check",20):""}</button>`).join("")),I("mode")},mode2:m=>{n.mode=m,R(),W(`Mode: ${Ka.find(S=>S[0]===m)[1].split(" (")[0]}. It applies from your next message.`)},put:m=>{Q(),k=m,He()},notes:()=>{V.put("/notes "),I("notes")},quiz:()=>{Q(),k="/quiz",V.send(),I("quiz")},logm:()=>{V.put("/mistake Physics | Moments | What went wrong"),I("mistake")},findm:()=>{Q(),W("It reads your chats and lists mistakes you can tick."),I("mistake")},brain:()=>{V.put("Brain dump: I'm going to type everything on my mind. Sort it into: do today, do this week, worries, and ideas. Pick the ONE thing to start with."),I("brain")},video:()=>{V.put("Summarise this video: "),I("video")},saved:()=>{Q(),W("No saved messages waiting."),I("saved")},tpl:m=>{V.put({"Explain simply":"Explain this to me step by step, in simple words: ","Exam question":"Give me one exam-style question on: ","Check my work":"Check my working and tell me where I went wrong: ","Revision plan":"Make me a short revision plan for: "}[m]),I("tpl")},town:()=>{fe("town"),I("town")},place:m=>{Q(),n.place=m;let S=G(".td");S&&(S.outerHTML=et(),yt())},new:()=>{Te(!1),St("chat"),we(),I("new")},go:m=>{Te(!1),St(m),I(m)},chat:m=>{Te(!1),d=f[m],St("chat"),_e(1)},cpin:m=>{let S=f[m];S.pin=S.pin?0:1,ke(),W(S.pin?"Chat pinned to the top":"Chat unpinned")},cname:m=>{C=f[m],ke(),G("#sx-name").focus({preventScroll:!0})},named:m=>{let S=G("#sx-name").value.trim();S&&(f[m].title=S),C="",ke(),W("Chat renamed")},cdel:m=>{let S=f[m];if(b!==S){b=S,ke();return}f.splice(m,1),b="",S===d&&we(),ke()},dash:m=>{r=m||"",B="",je(1),I(m?"d_"+m:"dash")},vk:()=>{B="Groq: you don't need one, Selux answers you without it",je(),I("d_voice")},setpg:m=>{r=m,a=B="",je(1),I("s_"+m)},setback:()=>{r="",a=B="",je(1)},bar:m=>{a=a===m?"":m,je(),a&&(gt(),I("b_"+m))},set:(m,S)=>{if(c&&R(),n[m]=S,a="",["accent","theme","size","reply","mine"].includes(m)){W(`Saved: ${S==="dark"?"Black theme":S==="light"?"White theme":S}. Applying...`),I("l_"+m),setTimeout(Ve,420);return}je(),m==="glow"&&(Fe(),ze(),_e(),He(),s=s,je(),W(S?"Glow reduced.":"Glow back to normal.")),m==="load_anim"&&Be(S,2900),m==="logo_anim"&&S!=="off"&&Be("build",1750),m==="vib"&&S==="1"&&V.buzz()},own:m=>{let S=parseFloat(G("#sx-own").value);S>=0&&S<=720?(n[m]=String(S),a=""):W("Type a number of hours, like 2 or 0.5."),je()},sheet:m=>{a="",je(),Qt(K(m),"sheet"),I("l_"+(m==="colour"?"accent":m))},nokey:()=>{W("Keys and passwords are switched off here."),I("nokey")},conn:()=>{W("Selux service: reachable; no key needed"),I("conn")},logo:()=>Be("build",1750),buzz:()=>{try{navigator.vibrate&&navigator.vibrate(35)}catch{}W("Sent the buzz. Did you feel it?"),I("buzz")},unplace:m=>{n.places.length<2?B="Keep at least one place.":(n.places=n.places.filter(S=>S!==m),n.place===m&&(n.place=n.places[0]),B=m+" removed."),je(),_e()},pick:m=>{n.places.length>5?B="Six places is the most. Tap one to remove it first.":(n.places.push(m),B=m+" added. Pick it on the Today card or on the widget."),je(),_e()},addplace:()=>{let m=G("#sx-addp").value.trim().toLowerCase(),S=Object.keys(Ds).find(O=>O.toLowerCase()===m);S&&!n.places.includes(S)?V.pick(S):W("Type a city, then tap the one you mean.")},bk1:()=>{B="Backed up. Your keys are never included.",je(),I("s_backup")},bk2:()=>{W("The real app opens the Share sheet here.")},bk3:()=>{W("The real app lets you pick a backup here.")},site:()=>e.site&&e.site(),acad:m=>{h[m]=!h[m],B="",je(),h[m]&&I("a_"+m)},addexam:()=>{let m=G("#sx-en").value.trim(),S=G("#sx-ed").value.trim(),O=/^\d{4}-\d\d?-\d\d?$/.test(S)?new Date(S+"T00:00"):null;if(!m)B="Give the exam a name.";else if(!O||isNaN(O))B="Write the date like 2027-05-14.";else{let H=new Date;H.setHours(0,0,0,0);let ne=Math.round((O-H)/864e5);ne<0?B="That date has passed.":(p.push({n:m,s:S,d:ne}),p.sort((Pe,Ye)=>Pe.d-Ye.d),B="",I("examadd"))}je(),_e()},unexam:m=>{p.splice(m,1),je(),_e()},fgo:()=>{T.on^=1,je(),I("focus")},freset:()=>{T={...T,on:0,mode:"Focus",left:T.min*60},je()},fstep:m=>{if(T.on)return B="Pause the timer first, then change the length.",je();T.min=+m?Math.max(1,Math.min(180,T.min+ +m)):25,T.left=T.min*60,B="",je()},fset:()=>{let m=parseInt(G("#sx-fm").value);if(!m)return B="Type a number of minutes, like 40.",je();T.min=Math.max(1,Math.min(180,m)),T.left=T.min*60,B="",je()},pgo:()=>{if(A.on)return;let m=Math.max(1,Math.min(240,parseInt(G("#sx-pm").value)||90));A={left:m*60,tot:m*60,on:1,note:"Started. No pausing, like the real thing."},je(),I("timed")},pstop:()=>{A.on&&(A.on=0,A.note=`Stopped after ${Math.floor((A.tot-A.left)/60)} min.`,je())},hw:()=>{St("chat"),k="I'll type my working, one line at a time. Check it line by line like an examiner.",He(),I("hw")},board:m=>{_=m,je()},mlog:()=>{w=!w,je()},mkpaper:()=>{n.qn=G("#sx-qn").value,n.mk=G("#sx-mk").value,A.made="In the real app the paper and its mark scheme open here as PDFs.",je(),I("a_papers")},mood:m=>{E=m.toLowerCase(),je(),I("a_mood")}},X=()=>{let m=Y.at>=Y.c.length,S=Y.c[Y.at];ae(Ut(Y.t||"Flashcards"),`<p class="m f12" style="padding:0 10px">${m?"Finished":`Card ${Y.at+1} of ${Y.c.length}`}</p><button class="fc" data-a="flip">${m?`You know ${Y.ok} cards.`:`<small>${Y.flip?"ANSWER":"QUESTION (tap the card to flip)"}</small>${S[Y.flip]}`}</button>`,[...Y.flip&&!m?[["Again","got:0"],["Got it","got:1"]]:[],["Close","unov"]])},q=()=>{if($=U?d.msgs.map((m,S)=>m.x&&!m.sys&&m.x.toLowerCase().includes(U.toLowerCase())?S:-1).filter(m=>m>=0):[],_e(),G("#sx-n").textContent=$.length?`${ee+1} of ${$.length}`:U?"No matches":"",$.length){let m=G(`[data-i="${$[ee]}"]`);m&&G(".ls").scrollTo({top:m.offsetTop-50})}};t.addEventListener("click",m=>{let S=m.target.closest("[data-a]");if(!S||!t.contains(S))return;let O=S.dataset.a;if(he(".ring").forEach(Ye=>Ye.classList.remove("ring")),!O)return;let H=O.indexOf(":"),ne=H<0?O:O.slice(0,H),Pe=H<0?"":O.slice(H+1);if(ne==="set"){let Ye=Pe.indexOf(":");V.set(Pe.slice(0,Ye),Pe.slice(Ye+1))}else V[ne]&&V[ne](Pe);e.did&&e.did(ne,Pe),te()}),t.addEventListener("keydown",m=>{if(m.key==="Enter"&&m.target.id){let S={"sx-ed":"addexam","sx-en":"addexam","sx-me":"saveme","sx-fm":"fset","sx-addp":"addplace","sx-q":"step"}[m.target.id];m.target.id==="sx-name"?V.named(f.indexOf(C)):S==="step"?V.step(1):S&&V[S]()}}),t.addEventListener("input",m=>{["sx-qn","sx-mk"].includes(m.target.id)&&(n[m.target.id.slice(3)]=m.target.value,G("#sx-tot").textContent=dt())}),setInterval(P,1700),setInterval(()=>{if(T.on){--T.left<=0&&(T={...T,on:0,mode:T.mode==="Focus"?"Break":"Focus",left:T.mode==="Focus"?300:T.min*60});let m=G("#sx-clock");m&&(m.textContent=ve(T.left))}if(A.on){--A.left<=0&&(A.on=0,A.note="Time is up. Stop writing, then mark it.");let m=G("#sx-pc");m&&(m.textContent=ve(A.left))}},1e3);let ye=[[()=>c,R],[()=>l,Q],[()=>le,()=>Te(!1)],[()=>j,()=>V.rec("x")],[()=>u,V.unfind],[()=>a,()=>{a="",je()}],[()=>r,()=>{r="",je(1)}],[()=>s!=="chat",()=>{let[m,S]=o.pop()||["chat",""];St(m,S,1)}]];Fe(),ze(),we();let Ce={deep:()=>ye.some(([m])=>m()),back:()=>{let m=ye.find(([S])=>S());return m?(m[1](),!0):!1},size:m=>{t.style.height=m+"px"},reset:()=>{n=ku(),f=[],p=[],L=[],Y=null,k="",h={exam:1},T={min:25,left:1500,on:0,mode:"Focus"},A={left:0,on:0,note:""},E="normal",Fe(),ze(),s="chat",r=a=B=l=c="",o=[],le=!1,u=!1,we(),je(),te()},intro:()=>Be("build",1750),home:()=>{for(;Ce.deep();)Ce.back()},point:m=>{Ce.home(),setTimeout(()=>{let S=G(m);S&&(he(".ring").forEach(O=>O.classList.remove("ring")),S.classList.add("ring"))},60)},press:m=>{let[S,...O]=m.split(":");S==="set"?V.set(O[0],O.slice(1).join(":")):V[S](O.join(":")),te()},point2:m=>setTimeout(()=>{let S=G(m);S&&(he(".ring").forEach(O=>O.classList.remove("ring")),S.classList.add("ring"))},60),root:t,go:St,st:()=>({D:n,scr:s,page:r})};return Ce}var nt=i=>document.getElementById(i),sn=(i,e=document)=>[...e.querySelectorAll(i)],ks=matchMedia("(prefers-reduced-motion:reduce)").matches,go=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mi=(i,e,t)=>i+(e-i)*t;var zy=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],ro="#29a7ff",Vu=(()=>{let i,e,t,n,s,r=!0,a="'Chakra Petch',system-ui,sans-serif",o="Inter,system-ui,sans-serif",l="sxCrimson,'Crimson Text',Georgia,serif",c="sxGelasio,Georgia,serif",u="#3D8BFF",f=(h,p,E,_,w,T,A,L,k=1)=>{h.beginPath(),h.roundRect(p,E,_,w,T),A&&(h.fillStyle=A,h.fill()),L&&(h.strokeStyle=L,h.lineWidth=k,h.stroke())},d=()=>{let h=s[0],p=new Date,E=p.toTimeString().slice(0,5),_=p.getHours(),w=_>=7&&_<17,T=(B,j,Y,U,$,ee=.25)=>{h.font=U,h.fillStyle=$,"letterSpacing"in h&&(h.letterSpacing=ee*t+"px"),h.fillText(B,j,Y)},A=(B,j,Y,U,$)=>{h.save(),h.translate(j,Y),h.scale(U/24,U/24),h.fillStyle=$;for(let ee of qa[B].match(/ d="[^"]+/g))h.fill(new Path2D(ee.slice(4)));h.restore()},L=(B,j,Y,U,$)=>{h.save(),h.translate(B,j),h.scale(Y/1280,Y/1280),h.fillStyle=U,zy.forEach(ee=>{h.beginPath(),ee.forEach(([re,le],G)=>h[G?"lineTo":"moveTo"](re,le)),h.fill()}),$&&(h.fillStyle="#1e457f",h.beginPath(),h.moveTo(735,527),h.lineTo(845,493),h.lineTo(764,540),h.fill()),h.restore()},k=(B,j,Y)=>{h.save(),h.shadowBlur=B*t,h.shadowColor=j,Y(),h.restore()};h.setTransform(t,0,0,t,0,0),h.fillStyle="#000000",h.fillRect(0,0,i,e),h.textBaseline="alphabetic",h.textAlign="left",T(E,24,23,`600 13px ${o}`,"#f2f2f2",0),h.beginPath(),h.arc(i/2,17,6.5,0,7),h.fillStyle="#000",h.fill(),f(h,i-46,12,20,10,3,null,"#f2f2f2",1),f(h,i-44,14,12,6,1,"#f2f2f2"),h.save(),h.translate(0,34),h.save(),h.shadowBlur=24*t,h.shadowColor="#3D8BFFa6",h.shadowOffsetX=1e4,h.fillStyle="#000",h.fillRect(168-1e4/t,4,48,48),h.restore(),L(168,4,48,"#7ab6ff",1),A("refresh",16,16,24,u),f(h,244,11,98,34,16,"#1f202a"),T("Selux Free",254,32.5,`400 12px ${l}`,u),A("arrow_drop_down",322,19,18,u),A("more_vert",348,17,22,u),f(h,12,66,356,86,12,"#1f202a"),T(`Good ${_<12?"morning":_<18?"afternoon":"evening"}. What are we working on?`,24,95.5,`400 17px ${c}`,"#F2F2F2"),T(E,24,127,`400 11px ${l}`,"#a9a9b3"),A("content_copy",60,117,15,"#a9a9b3"),h.save(),h.globalAlpha=.14,L(52,261,280,u),h.restore(),k(15,"#3D8BFF30",()=>f(h,18,162,336,160,18,"#000000")),f(h,18.5,162.5,335,159,17.5,"#000000","#3D8BFF8c",1),T("12°C  London",33,200,`700 26px ${l}`,"#F2F2F2"),[["Partly cloudy",227],[`${w?"Day":"Night"}  |  ${E} there`,246],["10° to 13°  |  rain chance today 40%",265]].forEach(([B,j])=>T(B,33,j,`400 13px ${l}`,"#a9a9b3"));let b=230,C=182;if(h.save(),f(h,b,C,110,84,16,w?"#fff":"#0E1622"),h.clip(),h.translate(b+2.5,C+2.5),w){h.fillStyle="#FFA400";for(let B=0;B<8;B++)h.save(),h.translate(80,24),h.rotate(B*Math.PI/4),h.globalAlpha=B%2?.45:1,h.fillRect(15,-1.5,8,3),h.restore();h.fillStyle="#FFC21A",h.beginPath(),h.arc(80,24,12,0,7),h.fill()}else h.fillStyle="#F4F1DE",h.beginPath(),h.arc(82,20,12,0,7),h.fill(),h.fillStyle="#0E1622",h.beginPath(),h.arc(88.5,14.5,10.5,0,7),h.fill();f(h,40,28,50,25,12.5,w?"#DEE5EE":"#AEB9C7"),f(h,18,18,58,29,14.5,w?"#C4CFDD":"#F4F7FB"),h.restore(),f(h,b+1.25,C+1.25,107.5,81.5,14.7,null,w?"#9AA7B8":"#6F7F95",2.5),f(h,33.5,277.5,96,29,14.5,null,"#3D8BFFa0",1),A("place",43,285,14,u),T("London",61,296.5,`700 12px ${l}`,u),A("arrow_drop_down",106,283,18,u),k(15,"#3D8BFF30",()=>f(h,18,618,348,114,26,"#1f202a")),f(h,18.5,618.5,347,113,25.5,"#1f202a","#44454f",1),T("Message",39,657,`400 17px ${l}`,"#a9a9b3",.5),A("add",41,691,24,"#a9a9b3"),A("mic",285,693,20,"#a9a9b3"),h.beginPath(),h.arc(337,703,20,0,7),h.fillStyle=u,h.fill(),A("send",327,693,20,"#000000"),h.restore(),"letterSpacing"in h&&(h.letterSpacing="0px"),f(h,i/2-50,e-10,100,4,2,"#ffffff80"),r=!0},g=(h,p)=>{let E=document.createElement("canvas");E.width=512,E.height=h;let _=()=>{let w=E.getContext("2d");w.clearRect(0,0,512,h);let T=w.createLinearGradient(0,0,512,h);T.addColorStop(0,"#10243de8"),T.addColorStop(1,"#070d18ee"),w.fillStyle=T,w.fillRect(0,0,512,h),w.strokeStyle="#5cb5ff99",w.lineWidth=5,w.beginPath(),w.roundRect(1.5,1.5,509,h-3,37),w.stroke(),p(w,h)};return _(),E.redo=_,E},y;return{screens(h,p){return i=384,t=h/i,e=p/t,n=[0].map(()=>{let E=document.createElement("canvas");return E.width=h,E.height=p,E}),s=n.map(E=>E.getContext("2d")),d(),n},cards:()=>y=[g(330,h=>{h.fillStyle="#eaf5ff",h.font=`600 118px ${a}`,h.fillText("12°",30,130),h.font=`500 36px ${o}`,h.fillText("London, sample",216,78),h.fillStyle="#93a3b8",h.font=`400 32px ${o}`,h.fillText("Partly cloudy",216,124),["Forecast","Satellite","Rain radar","Airport"].forEach((p,E)=>{let _=38+E%2*236,w=202+(E>>1)*62;h.fillStyle="#38e7a4",h.beginPath(),h.arc(_+8,w,9,0,7),h.fill(),h.fillStyle="#dcecff",h.font=`500 33px ${o}`,h.fillText(p,_+32,w+12)})}),g(300,h=>{h.fillStyle="#93a3b8",h.font=`500 32px ${o}`,h.fillText("Remember this?",36,64),h.fillStyle="#eaf5ff",h.font=`600 42px ${a}`,h.fillText("You like short",36,122),h.fillText("answers",36,170),h.fillStyle=ro,h.beginPath(),h.roundRect(36,206,210,64,32),h.fill(),h.strokeStyle="#ffffff55",h.lineWidth=3,h.beginPath(),h.roundRect(264,206,210,64,32),h.stroke(),h.textAlign="center",h.font=`600 32px ${o}`,h.fillStyle="#04070d",h.fillText("Keep",141,249),h.fillStyle="#eaf5ff",h.fillText("Forget",369,249),h.textAlign="left"}),g(340,(h,p)=>{h.fillStyle="#eaf5ff",h.font=`600 40px ${a}`,h.fillText("Gold",36,66),h.fillStyle="#93a3b8",h.font=`400 30px ${o}`,h.textAlign="right",h.fillText("Sample data",476,64),h.textAlign="left";let E=190,_=11,w=()=>(_=_*16807%2147483647)/2147483647;for(let T=0;T<19;T++){let A=E;E=go(E-(w()-.42)*46,112,284);let L=E<A;h.fillStyle=h.strokeStyle=L?"#38e7a4":"#5d7ea6",h.lineWidth=3;let k=44+T*23;h.beginPath(),h.moveTo(k,Math.min(A,E)-6-w()*16),h.lineTo(k,Math.max(A,E)+6+w()*16),h.stroke(),h.fillRect(k-7,Math.min(A,E),14,Math.max(5,Math.abs(E-A)))}}),g(270,h=>{h.fillStyle="#93a3b8",h.font=`500 32px ${o}`,h.fillText("Signal, sample data",36,62),h.fillStyle="#d7b56d",h.font=`600 84px ${a}`,h.fillText("Wait",34,146),h.fillStyle="#dcecff",h.font=`400 33px ${o}`,h.fillText("No clear setup yet, so it",36,196),h.fillText("says so instead of guessing.",36,236)})],tap(h){h===0&&document.querySelector("#menu [data-go=app]").click()},live(){let h=r;return r=!1,h},redraw(h){d(),y.forEach(p=>p.redo())}}})(),vn=46,Gi=66;function $u(i,e,t){let n=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],s=(w,T,A)=>{let L=!1;for(let k=0,b=w.length-1;k<w.length;b=k++){let[C,B]=w[k],[j,Y]=w[b];B>A!=Y>A&&T<(j-C)*(A-B)/(Y-B)+C&&(L=!L)}return L},r=[[764,540],[844,494],[742,527]],a=(w,T)=>{let A=637.5+w*400,L=676.5+T*400;return n.some(k=>s(k,A,L))&&!s(r,A,L)?1:0};function o(w,T,A,L){let k=L,b=()=>(k=k*16807%2147483647)/2147483647,C=()=>Math.sqrt(-2*Math.log(b()))*Math.cos(6.2831853*b()),B=w*2+2,j=Float32Array.from({length:w*2},()=>C()*A),Y=[B,T,T,1],U=[],$=[],ee=[],re=[],le=[],G=[],he=[],I=[];for(let Fe=0;Fe<3;Fe++){let ze=Y[Fe],He=Y[Fe+1];U.push(Float32Array.from({length:ze*He},()=>C()*Math.sqrt(1/ze))),$.push(new Float32Array(ze*He)),ee.push(new Float32Array(ze*He)),re.push(new Float32Array(ze*He)),le.push(new Float32Array(He)),G.push(new Float32Array(He)),he.push(new Float32Array(He)),I.push(new Float32Array(He))}let te=Y.map(Fe=>new Float32Array(Fe)),Ee=Y.map(Fe=>new Float32Array(Fe)),ge=0,de=(Fe,ze)=>{let He=te[0];He[0]=Fe,He[1]=ze;for(let De=0;De<w;De++){let D=j[2*De]*Fe+j[2*De+1]*ze;He[2+2*De]=Math.sin(D),He[3+2*De]=Math.cos(D)}for(let De=0;De<3;De++){let D=Y[De],Se=Y[De+1],ie=U[De],ue=te[De],ce=te[De+1];for(let _e=0;_e<Se;_e++){let we=le[De][_e],Me=_e*D;for(let Ne=0;Ne<D;Ne++)we+=ie[Me+Ne]*ue[Ne];ce[_e]=De<2?Math.tanh(we):1/(1+Math.exp(-we))}}return te[3][0]};return{f:de,step:(Fe,ze,He)=>{let De=0;for(let ue=0;ue<ze;ue++){let ce=b()*2.2-1.1,_e=b()*3.3-1.65,we=Fe(ce,_e),Me=de(ce,_e);De-=Math.log(we?Me+1e-7:1-Me+1e-7),Ee[3][0]=Me-we;for(let Ne=2;Ne>=0;Ne--){let et=Y[Ne],yt=Y[Ne+1],P=U[Ne],M=$[Ne],Z=te[Ne],me=Ee[Ne];Ne&&me.fill(0);for(let Q=0;Q<yt;Q++){let fe=Ee[Ne+1][Q]*(Ne<2?1-te[Ne+1][Q]**2:1),ke=Q*et;G[Ne][Q]+=fe;for(let pe=0;pe<et;pe++)M[ke+pe]+=fe*Z[pe],Ne&&(me[pe]+=fe*P[ke+pe])}}}ge++;let D=1-.9**ge,Se=1-.999**ge,ie=(ue,ce,_e,we)=>{for(let Me=0;Me<ue.length;Me++){let Ne=ce[Me]/ze;_e[Me]=.9*_e[Me]+.1*Ne,we[Me]=.999*we[Me]+.001*Ne*Ne,ue[Me]-=He*(_e[Me]/D)/(Math.sqrt(we[Me]/Se)+1e-8),ce[Me]=0}};for(let ue=0;ue<3;ue++)ie(U[ue],$[ue],ee[ue],re[ue]),ie(le[ue],G[ue],he[ue],I[ue]);return De/ze},peek:()=>0,count:U.reduce((Fe,ze)=>Fe+ze.length,0)+le.reduce((Fe,ze)=>Fe+ze.length,0)}}let l,c=a,u=!1,f=null,d=0,g=.69,y=()=>{l=o(24,32,4.6,1+Math.floor(Math.random()*2e9)),d=0,g=.69},v=(w,T)=>{let A=Math.floor((w/2.2+.5)*e),L=Math.floor((T/3.16+.5)*t);return A>=0&&L>=0&&A<e&&L<t?f[L*e+A]:0},h=()=>{let w=new Float32Array(e*t),T=0,A=0;for(let L=0;L<t;L++)for(let k=0;k<e;k++){let b=((k+.5)/e-.5)*2.2,C=((L+.5)/t-.5)*3.16,B=l.f(b,C),j=B>.5,Y=c(b,C)>0;w[L*e+k]=B,T+=j&&Y,A+=j||Y}i.post({f:w,n:d,L:g,acc:A?T/A:0,w:l.peek()},[w.buffer])},p=0,E=0,_=w=>{if(!(!u||w!==E)){if(d<1400){let T=d<60?1:d<300?2:5;for(let A=0;A<T;A++)g=g*.94+l.step(c,56,d<500?.006:.003)*.06,d++;(++p%2===0||d>=1400)&&h()}setTimeout(()=>_(w),30)}};i.on=w=>{let T=w.data;if(T.mask&&(f=T.mask,c=v,y(),h()),T.logo&&(c=a,y(),h()),"on"in T){let A=u;u=T.on,u&&!A&&_(++E)}},y(),h()}var ei=nt("net"),Xu=i=>{let e=Math.min(devicePixelRatio||1,2),t=i.clientWidth,n=i.clientHeight;(i.width!==Math.round(t*e)||i.height!==Math.round(n*e))&&(i.width=Math.round(t*e),i.height=Math.round(n*e));let s=i.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,n),[s,t,n]},dc=null,Mr=new Float32Array(vn*Gi).fill(.5),qu=null,In="logo",Vi=null,xn=null,Kn="",Yu=i=>{dc=i.data.f,qu=i.data,In!=="draw"&&Hy()},Hu=()=>{let i={post:e=>Yu({data:e})};xn={postMessage:e=>i.on({data:e})},$u(i,vn,Gi),Kn==="net"&&In!=="draw"&&xn.postMessage({on:!0})},Vy=()=>{if(!xn)try{xn=new Worker(URL.createObjectURL(new Blob([`const io={post:(m,t)=>postMessage(m,t)};(${$u})(io,${vn},${Gi});onmessage=e=>io.on(e)`],{type:"text/javascript"}))),xn.onmessage=Yu,xn.onerror=i=>{i.preventDefault(),xn.onerror=null,Hu()}}catch{Hu()}};function Hy(){let i=qu;nt("acc").textContent=Math.round(i.acc*100)+"%",nt("stp").textContent=i.n.toLocaleString("en-GB"),nt("state").textContent=i.acc<.25?"Guessing":i.acc<.86?"Learning the shape":i.n<1400?"Sharpening the edges":In==="own"?"Done. It learned your drawing.":"Done. It learned the logo."}var Gy=[...Array(33)].map((i,e)=>{let t=e/32;return`rgb(${[Mi(16,t>.7?Mi(41,234,(t-.7)/.3):41,t),Mi(52,t>.7?Mi(167,245,(t-.7)/.3):167,t),Mi(96,255,t)].map(Math.round)})`});function Wy(){let[i,e,t]=Xu(ei),n=e/vn,s=t/Gi;if(In==="draw"){for(let a=0;a<Vi.length;a++){let o=(a%vn+.5)*n,l=(Math.floor(a/vn)+.5)*s;i.fillStyle=Vi[a]?ro:"#1b3150",Vi[a]?(i.beginPath(),i.arc(o,l,n*.46,0,7),i.fill()):i.fillRect(o-.7,l-.7,1.4,1.4)}return}if(dc)for(let a=0;a<Mr.length;a++)Mr[a]+=(dc[a]-Mr[a])*(ks?1:.22);let r=Array.from({length:33},()=>[]);for(let a=0;a<Mr.length;a++)r[Math.round(go(Mr[a])*32)].push(a);r.forEach((a,o)=>{if(!a.length)return;i.fillStyle=Gy[o],i.beginPath();let l=n*(.07+.42*Math.pow(o/32,.8));for(let c of a){let u=(c%vn+.5)*n,f=(Math.floor(c/vn)+.5)*s;i.moveTo(u+l,f),i.arc(u,f,l,0,7)}i.fill()})}var to=nt("own"),ao=nt("again");to.onclick=()=>{In!=="draw"?(In="draw",Vi=new Uint8Array(vn*Gi),ei.classList.add("dr"),xn.postMessage({on:!1}),to.textContent="Learn my drawing",ao.textContent="Back to the logo",nt("state").textContent="Draw something simple in the box"):Vi.some(i=>i)?(In="own",ei.classList.remove("dr"),xn.postMessage({mask:Vi.slice(),on:!0}),to.textContent="Draw again",ao.textContent="Back to the logo"):nt("state").textContent="Draw a line first, then tap Learn my drawing"};ao.onclick=()=>{ei.classList.remove("dr"),In="logo",to.textContent="Draw your own",ao.textContent="Start again",xn.postMessage({logo:1,on:!0})};var oo=null,Zu=i=>{let e=ei.getBoundingClientRect(),t=(i.clientX-e.left)/e.width*vn,n=(i.clientY-e.top)/e.height*Gi,[s,r]=oo||[t,n],a=Math.max(1,Math.ceil(Math.hypot(t-s,n-r)));for(let o=0;o<=a;o++){let l=Mi(s,t,o/a),c=Mi(r,n,o/a);for(let u=-3;u<=3;u++)for(let f=-3;f<=3;f++){let d=Math.floor(l+f),g=Math.floor(c+u);f*f+u*u<7&&d>=0&&g>=0&&d<vn&&g<Gi&&(Vi[g*vn+d]=1)}}oo=[t,n]};ei.onpointerdown=i=>{In==="draw"&&(ei.setPointerCapture(i.pointerId),oo=null,Zu(i))};ei.onpointermove=i=>{In==="draw"&&i.buttons&&Zu(i)};ei.onpointerup=()=>oo=null;var $y=nt("bal"),pc=36,Ju=12,Xy=14,Ot=[],lo=1,co=0,Nn=!1,Cr=0;var _n=null,Sr=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2831853*Math.random()),ho=i=>({g:i,x:Sr()*.3,v:Sr()*.2,a:(Math.random()-.5)*.6,w:Sr()*.25,t:0,up:!0,f:0}),qy=i=>Math.tanh(i.g[0]*i.x+i.g[1]*i.v+i.g[2]*i.a+i.g[3]*i.w),Ku=()=>{lo=1,co=0,Nn=!1,Cr=0,_n=null,Ot=Array.from({length:pc},()=>ho([0,0,0,0].map(()=>Sr()*.12)))},Yy=(i,e)=>{let t=qy(i),n=t*11,s=.12,r=.62,a=1.12,o=Math.sin(i.a),l=Math.cos(i.a),c=(n+s*r*i.w*i.w*o)/a,u=(9.8*o-l*c)/(r*(4/3-s*l*l/a)),f=c-s*r*u*l/a;i.f=t,i.v+=f*e,i.x+=i.v*e,i.w+=u*e,i.a+=i.w*e,i.t+=e,(Math.abs(i.x)>2.6||Math.abs(i.a)>.95)&&(i.up=!1)},Zy=()=>{let i=Ot.slice().sort((t,n)=>n.t-Math.abs(n.x)*.3-(t.t-Math.abs(t.x)*.3)),e=i.slice(0,7);if(co=Math.max(co,i[0].t),Ot.filter(t=>t.up).length>=Xy){Nn=!0,_n=i.find(t=>t.up)||i[0],Ot=[Object.assign(ho(_n.g),{x:_n.up?_n.x:0,v:_n.up?_n.v:0,a:_n.up?_n.a:.02,w:_n.up?_n.w:0,up:!0})],Cr=0;return}lo++,Cr=0,Ot=Array.from({length:pc},(t,n)=>{let s=e[n%7].g;return ho(n<4?s.slice():s.map(r=>r+Sr()*(.35+Math.abs(r)*.3)))})},Jy=i=>{let e=Nn?1:3;for(let t=0;t<e;t++){let n=i/2;for(let s=0;s<2;s++)Ot.forEach(r=>r.up&&Yy(r,n));if(Cr+=i,Nn)Ot[0].up||(Ot[0].gone=(Ot[0].gone||0)+i,Ot[0].gone>1.1&&(Ot=[ho(_n.g)],Ot[0].a=.03,Ot[0].x=0));else if((Cr>=Ju||!Ot.some(s=>s.up))&&(Zy(),Nn))break}};function Ky(){let[i,e,t]=Xu($y),n=Math.min(e/5.8,t/2.9),s=c=>e/2+c*n,r=t*.74;i.strokeStyle="#5cb5ff44",i.lineWidth=2,i.beginPath(),i.moveTo(s(-2.7),r+n*.17),i.lineTo(s(2.7),r+n*.17),i.stroke(),i.lineWidth=1;for(let c=-5;c<=5;c++)i.beginPath(),i.moveTo(s(c*.5),r+n*.17),i.lineTo(s(c*.5),r+n*.25),i.stroke();let a=Ot.filter(c=>c.up),o=Nn?Ot[0]:a.sort((c,u)=>Math.abs(c.a)+Math.abs(c.x)*.2-Math.abs(u.a)-Math.abs(u.x)*.2)[0],l=(c,u,f)=>{let d=s(c.x),g=n*1.3,y=d+Math.sin(c.a)*g,v=r-Math.cos(c.a)*g;if(i.globalAlpha=u,i.fillStyle=f?"#eaf5ff":ro,i.beginPath(),i.roundRect(d-n*.24,r-n*.1,n*.48,n*.2,n*.05),i.fill(),i.strokeStyle=f?ro:"#29a7ff",i.lineWidth=f?n*.055:n*.03,i.lineCap="round",i.beginPath(),i.moveTo(d,r),i.lineTo(y,v),i.stroke(),f){let h=i.createRadialGradient(y,v,0,y,v,n*.34);h.addColorStop(0,"#29a7ffaa"),h.addColorStop(1,"#29a7ff00"),i.fillStyle=h,i.beginPath(),i.arc(y,v,n*.34,0,7),i.fill(),i.fillStyle="#fff"}i.beginPath(),i.arc(y,v,f?n*.095:n*.05,0,7),i.fill(),f&&[-1,1].forEach(h=>{i.fillStyle="#050913",i.beginPath(),i.arc(d+h*n*.14,r+n*.11,n*.055,0,7),i.fill(),i.strokeStyle="#eaf5ff",i.lineWidth=1.5,i.stroke()}),i.globalAlpha=1};Ot.forEach(c=>c.up&&c!==o&&l(c,.22)),o&&l(o,1,1),nt("gen").textContent=lo,nt("left").textContent=Nn?"1 champion":a.length+" of "+pc,nt("long").textContent=(Nn?Ju:Math.max(co,...Ot.map(c=>c.t))).toFixed(1)+" s",nt("bst").textContent=Nn?Ot[0].up?"It has learned to balance. Try to knock it over.":"Knocked over. It’s getting back up.":lo<2?"First try: nobody knows how to balance":"Copying the best and trying again"}nt("push").onclick=()=>{let i=(Math.random()<.5?-1:1)*(Nn?1.6+Math.random()*1.1:1.1);Ot.forEach(e=>{e.up&&(e.w+=i)})};nt("rebal").onclick=Ku;var no="the robot opens the door . the robot walks to the window . the robot looks at the city . the city is bright at night . the city is quiet in the morning . a small light moves across the city . the light shows the robot the way home . the chip sends a small signal . the signal opens the door . the signal moves across the chip . the robot waits for the signal . the door is open in the morning . the window is open at night . the robot asks a question . the question is small . the answer is simple . the robot asks for the answer . the chip finds the answer . the light is bright in the window . the robot walks across the city at night . the robot waits at the door . the way home is quiet .".split(" "),wr={},io={};no.forEach((i,e)=>{let t=no[e+1];if(t&&((wr[i]=wr[i]||{})[t]=(wr[i][t]||0)+1,e)){let n=no[e-1]+" "+i;(io[n]=io[n]||{})[t]=(io[n][t]||0)+1}});var On=["the","robot"],ju=()=>{let i=On[On.length-1],e=io[On[On.length-2]+" "+i]||wr[i]||wr["."],t=Object.values(e).reduce((n,s)=>n+s,0);return Object.entries(e).sort((n,s)=>s[1]-n[1]).slice(0,3).map(([n,s])=>[n,s/t])},mc=()=>{let i=On.join(" ").replace(/ \./g,".");nt("sent").textContent=i[0].toUpperCase()+i.slice(1).replace(/\. (\w)/g,(e,t)=>". "+t.toUpperCase()),nt("next").innerHTML=ju().map(([e,t])=>`<button class="b" data-w="${e}">${e==="."?"full stop":e}<i>${Math.round(t*100)}%</i></button>`).join("")},Qu=i=>{On.push(i),On.length>46&&(On=On.slice(-46)),mc()};nt("next").onclick=i=>{let e=i.target.closest("button");e&&Qu(e.dataset.w)};nt("wfresh").onclick=()=>{On=["the","robot"],mc()};var lc=0;nt("wauto").onclick=()=>{clearInterval(lc);let i=0;lc=setInterval(()=>{let e=ju(),t=Math.random()*e.reduce((s,r)=>s+r[1],0),n=e[0][0];for(let[s,r]of e)if(t-=r,t<=0){n=s;break}Qu(n),(++i>24||i>5&&n===".")&&clearInterval(lc)},ks?0:260)};nt("wcount").textContent=no.length;mc();var xi="and",ed=[1,0],ln=(i,e)=>`<path d="${i}" class="${e?"on":""}"/>`,Fs=(i,e,t,n)=>`<g class="k" data-k="${n}" role="button" tabindex="0" aria-pressed="${!!t}" aria-label="Switch ${n?"B":"A"}"><rect x="${i-12}" y="${e-44}" width="84" height="70" fill="transparent"/><circle cx="${i}" cy="${e}" r="5"/><circle cx="${i+60}" cy="${e}" r="5"/><path d="M${i} ${e}L${t?i+60:i+50} ${t?e:e-30}" class="${t?"on":""}"/><text x="${i+30}" y="${e+27}">${n?"B":"A"}</text></g>`,ja=(i,e,t,n)=>`<circle cx="${i}" cy="${e}" r="24" class="lamp ${t?"lit":""}"/><text x="${i}" y="${e+48}">${n}</text>`,gc=()=>{let[i,e]=ed,t=xi==="and"?i&e:xi==="or"?i|e:0,n="";xi==="and"?n=ln("M20 90H110",1)+Fs(110,90,i,0)+ln("M170 90H230",i)+Fs(230,90,e,1)+ln("M290 90H376",t)+ja(400,90,t,t?"On":"Off"):xi==="or"?n=ln("M20 90H100V50H150",1)+ln("M100 90V140H150",1)+Fs(150,50,i,0)+Fs(150,140,e,1)+ln("M210 50H300V90",i)+ln("M210 140H300V90",e)+ln("M300 90H376",t)+ja(400,90,t,t?"On":"Off"):n=Fs(40,60,i,0)+Fs(40,140,e,1)+ln("M100 60H250",i)+ln("M100 140H250",e)+ln("M150 60V108H250",i)+ln("M190 140V92H250",e)+'<rect x="250" y="38" width="80" height="66" class="box"/><text x="290" y="77">both</text><rect x="250" y="82" width="0" height="0"/><rect x="250" y="116" width="80" height="40" class="box"/><text x="290" y="142">only one</text>'+ln("M330 70H396",i&e)+ln("M330 136H396",i^e)+ja(420,60,i&e,"2")+ja(420,140,i^e,"1"),nt("gsvg").innerHTML=n,nt("gsay").textContent=xi==="and"?t?"Both switches are closed, so the current gets through.":"One open switch is enough to stop the current.":xi==="or"?t?"Any closed switch gives the current a way through.":"Both ways are open, so nothing gets through.":`${i} + ${e} = ${i+e}. In a chip that is written ${i&e}${i^e}.`,sn("[data-gate]").forEach(s=>s.setAttribute("aria-selected",s.dataset.gate===xi))},td=i=>{let e=i.target.closest(".k");if(!e||i.type==="keydown"&&i.key!==" "&&i.key!=="Enter")return;i.preventDefault();let t=e.dataset.k;ed[t]^=1,gc(),i.type==="keydown"&&nt("gsvg").querySelector(`[data-k="${t}"]`).focus()};nt("gsvg").onclick=td;nt("gsvg").onkeydown=td;sn("[data-gate]").forEach(i=>i.onclick=()=>{xi=i.dataset.gate,gc()});gc();sn(".quiz").forEach(i=>i.onclick=e=>{let t=e.target.closest("button");t&&(sn("button",i).forEach(n=>n.classList.toggle("no",n===t&&!("ok"in t.dataset))),"ok"in t.dataset&&t.classList.add("ok"),i.querySelector("p").textContent=t.dataset.r)});var Os=0,Gu=0,yc=i=>{if(Os=0,!Kn||document.hidden)return;let e=Math.min(.033,(i-Gu)/1e3||.016);Gu=i,Kn==="net"?Wy():(Jy(e),Ky()),Os=requestAnimationFrame(yc)},jy=i=>{Kn=i==="learn-training"?"net":i==="learn-robots"?"bal":"",Kn==="net"&&Vy(),Kn==="bal"&&!Ot.length&&Ku(),Kn&&!Os&&(Os=requestAnimationFrame(yc)),xn&&xn.postMessage({on:Kn==="net"&&In!=="draw"})},Qa=navigator,Qy=Qa.connection&&Qa.connection.saveData||Qa.deviceMemory&&Qa.deviceMemory<=2,jn=null,Mn="home",uo=0,eo=0,bi=0,so=!1,Qn=sn(".bg").map(i=>({cv:i.querySelector("canvas"),el:i,p:+i.dataset.p,block:"block"in i.dataset,bare:"bare"in i.dataset,trip:"trip"in i.dataset,on:!1,last:0})),fo=Qn.find(i=>i.trip),e_=sn("#explore .step"),t_=[0,1,2,3,4,6],Tr=0,Er=0,fc=0,cc=1,nd=()=>t_[go(Math.round((scrollY-nt("explore").offsetTop)/innerHeight),0,e_.length-1)],n_=i=>{let e=nd();e!==Er&&(Tr=fo.p,Er=e,fc=i,cc=Math.min(3400,1250+650*(Math.abs(e-Tr)-1))*(ks?0:1));let t=cc?go((i-fc)/cc):1;return fo.p=Mi(Tr,Er,t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2),t<1},hc=()=>{jn=null,document.body.classList.add("lite"),Qn.forEach(i=>i.cv.style.opacity=0)},id=i=>{if(uo=0,!jn||document.hidden)return;let e=Qn.filter(s=>s.on);if(!e.length)return;let t=null,n=-1;for(let s of e){let r=s.trip?n_(i):s.hold||Math.abs(s.vel||0)>.002||s.tap&&s.tap.some(o=>o&&i/1e3-o.t<5),a=i-s.last-(r?0:so?s.ok?1e9:0:31);a>n&&(n=a,t=s)}if(t&&n>=0&&(t.last=i,jn.draw(t,i)),bi){let s=i-bi;s>44&&s<500?++eo>40&&(eo=0,jn.slower()||(so=!0)):eo>0&&(eo-=.34)}if(bi=i,so&&!ks&&Qn.every(s=>!s.on||s.ok)&&!e.some(s=>s.trip||s.hold||Math.abs(s.vel||0)>.002)){bi=0;return}uo=requestAnimationFrame(id)},Hi=()=>{uo||(uo=requestAnimationFrame(id))},i_=()=>{if(Qy){hc();return}try{jn=Ru(Vu),jn.canvas.addEventListener("webglcontextlost",hc),Qn.forEach(e=>jn.touch(e,Hi));let i=new IntersectionObserver(e=>{e.forEach(t=>{let n=Qn.find(s=>s.el===t.target);n.on=t.isIntersecting}),bi=0,Hi()},{rootMargin:"12% 0px"});Qn.forEach(e=>i.observe(e.el)),document.fonts&&document.fonts.ready.then(()=>{jn&&(Vu.redraw(),jn.fonts(),Qn.forEach(e=>e.ok=!1),Hi())})}catch{hc()}};document.addEventListener("visibilitychange",()=>{bi=0,Hi(),Kn&&!Os&&(Os=requestAnimationFrame(yc))});addEventListener("scroll",()=>{so&&Hi()},{passive:!0});addEventListener("resize",()=>{bi=0,Qn.forEach(i=>i.ok=!1),Hi()});var po=(()=>{let i=null,e=!1,t=!1,n=document.documentElement,s=matchMedia("(max-width:899px)"),r=(v,h)=>{nt("tt").textContent=v,nt("tp").textContent=h},a=[["side","Open the menu",()=>i.point(".lg")],["accent","Change the colour",()=>{i.home(),i.go("set","look"),i.point2('[data-a="sheet:colour"]')}],["q","Ask a question",()=>i.point(".bx")],["email","See it draft an email",()=>{i.home(),i.press("new"),i.press("q:2")}],["model","See Selux Free and Plus",()=>i.point(".md")],["place","Choose another town",()=>{i.home(),i.press("new"),i.point(".pl")}],["addexam","Add an exam date",()=>{i.home(),i.go("acad"),i.point2("#sx-en")}]],o=new Set,l=()=>nt("td").innerHTML=a.map(([v,h],p)=>`<li><button data-try="${p}" class="${o.has(v)?"ok":""}"><i></i>${h}</button></li>`).join(""),c=v=>nt("tw").classList.toggle("on",v),u=(v,h)=>{let p=v==="set"&&h.startsWith("accent")?"accent":v==="q"&&h==="2"?"email":v==="side"?"side":v;a.some(E=>E[0]===p)&&!o.has(p)&&(o.add(p),p==="email"&&o.add("q"),l())},f=()=>{if(!i||Mn!=="app")return;let v=s.matches,h=v?5:10,p=innerHeight,E=sn(".fr")[0],_=sn(".gl")[0],w=sn(".sb0")[0],T=sn(".nb0")[0],A,L,k,b;if(v){let U=sn(".demo .ph")[0].getBoundingClientRect().height-2*h-6;k=U>640?26:0,b=U>560?34:0,A=Math.min((Math.min(innerWidth,innerHeight<520?300:9e3)-14-2*h-3)/384,1.12),L=(U-k-b)/A,L<520&&(A=Math.max(.72,(U-k-b)/520),L=(U-k-b)/A),L=Math.min(L,790)}else{k=30,b=40;let Y=p-96-36-2*h-3-k-b;A=Math.min(1.06,Math.max(.88,Y/748)),L=Math.min(748,Math.max(600,Y/A))}let C=Math.round(384*A),B=Math.round(L*A);_.style.width=C+"px",_.style.height=B+k+b+"px",E.style.width=C+2*h+3+"px",w.style.display=k?"":"none",T.style.display=b?"":"none",w.style.height=k+"px",T.style.height=b+"px";let j=nt("sxw");j.style.top=k+"px",j.style.width="384px",j.style.height=L+"px",j.style.transform=`scale(${C/384})`,i.size(L)},d=()=>{let v=i.deep();v&&!e?(Ar("pushState",{r:"app",g:1},"app"),e=!0):!v&&e&&setTimeout(()=>{e&&Mn==="app"&&!i.deep()&&(e=!1,t=!0,history.back())},320)},g=()=>{i=zu(nt("sxw"),{tell:(h,p,E)=>r(p,E),did:u,changed:d,look:h=>{let p=sn(".gl")[0];p.style.setProperty("--sx",h.bg),p.style.setProperty("--sxt",h.t)},site:()=>y("home"),guide:()=>y("guide")}),l(),r("Press anything","This is the app as a new user sees it. Press the S at the top to open the menu.");let v=()=>nt("sbt").textContent=new Date().toTimeString().slice(0,5);v(),setInterval(v,15e3)},y=v=>{Ar("pushState",{r:v},v),yo(v)};return nt("td").onclick=v=>{let h=v.target.closest("button");if(!h)return;c(!1);let p=a[h.dataset.try];p[2](),p[0]!=="email"&&r(p[1],"Press the part that is glowing."),d()},nt("mt").onclick=()=>c(!nt("tw").classList.contains("on")),nt("cl").onclick=()=>c(!1),nt("anew").onclick=()=>{c(!1),o.clear(),l(),i.reset(),i.intro(),r("A fresh start","Everything is back to how a new user sees it.")},nt("nbb").onclick=()=>{i.back(),d()},nt("nbh").onclick=()=>{i.home(),d()},addEventListener("resize",()=>f()),addEventListener("keydown",v=>{v.key==="Escape"&&Mn==="app"&&i&&!Si&&(nt("tw").classList.contains("on")?c(!1):(i.back(),d()))}),{open(v){let h=!i;h&&g(),n.classList.add("app"),requestAnimationFrame(f),f(),v!==void 0?(i.home(),v||i.press("new"),v.split(";").filter(Boolean).forEach(p=>{let[E,_,...w]=p.split(":");E==="go"?i.go(_,w[0]||""):(_==="q"&&i.press("new"),i.press([_,...w].join(":")))}),d()):h&&i.intro()},close(){n.classList.remove("app"),e=!1,c(!1)},pop(){return t?(t=!1,!0):e?(e=!1,nt("tw").classList.contains("on")?c(!1):i.back(),i.deep()&&(Ar("pushState",{r:"app",g:1},"app"),e=!0),!0):!1},get A(){return i}}})(),Ns={};sn("[data-page]").forEach(i=>Ns[i.dataset.page]=i);var Wu={},s_=nt("menu"),_c=nt("mb"),Si=!1,mo=i=>{Si=i,s_.hidden=!i,_c.setAttribute("aria-expanded",i),document.documentElement.classList.toggle("lock",i)},yo=(i,e)=>{if(Ns[i]||(i="home"),Si&&mo(!1),i!==Mn){let t=Mn;Wu[Mn]=scrollY,Ns[Mn].hidden=!0,Mn=i,Ns[i].hidden=!1;let n=e==="back"&&Wu[i]||0;i==="explore"&&(Tr=Er=fo.p=0,fc=0),document.documentElement.classList.toggle("snap",i==="explore"),scrollTo({top:n,behavior:"instant"}),i==="explore"&&(Er=Tr=fo.p=nd()),document.title=Ns[i].dataset.title+(i==="home"?"":" | Selux Labs"),sn("nav [data-go],footer [data-go]").forEach(s=>s.dataset.go===i||s.dataset.go==="learn"&&i.startsWith("learn-")?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")),jy(i),i==="app"?po.open():t==="app"&&po.close(),bi=0,Hi()}else e!=="back"&&scrollTo({top:0,behavior:ks?"auto":"smooth"})},Ar=(i,e,t)=>{try{history[i](e,"","#"+t)}catch{}};try{history.scrollRestoration="manual"}catch{}document.addEventListener("click",i=>{let e=i.target.closest("[data-go]");if(!e)return;i.preventDefault();let t=e.dataset.go;t!==Mn?Ar(Si?"replaceState":"pushState",{r:t},t):Si&&history.back(),yo(t),"demo"in e.dataset&&po.open(e.dataset.demo)});_c.onclick=()=>{if(Si){try{history.back()}catch{}mo(!1)}else Ar("pushState",{r:Mn,m:1},Mn),mo(!0)};addEventListener("keydown",i=>{i.key==="Escape"&&Si&&_c.click()});addEventListener("popstate",i=>{if(Si){mo(!1);return}Mn==="app"&&po.pop()||yo(i.state&&i.state.r||location.hash.slice(1)||"home","back")});var br="8dc69fa7-4c83-49a7-b7eb-53a5b3672593",r_=br.length>20;sn("form[data-mail]").forEach(i=>{let e=i.querySelector("button"),t=i.querySelector("output"),n=br?"Send email":"Write the email",s=()=>{let l=new FormData(i),c=u=>String(l.get(u)||"").trim();return{name:c("Name"),email:c("Email"),topic:c("topic")||"Hello",message:c("Message"),bot:l.get("botcheck")}},r=(l,c="")=>{t.className=c,t.textContent=l},a=l=>`mailto:${i.dataset.mail}?subject=${encodeURIComponent("Selux: "+l.topic)}&body=${encodeURIComponent((l.message?l.message+`

`:"")+l.name+`
`+l.email)}`,o=()=>r(br?"Goes straight to Selux, and we only use it to answer you. Web3Forms delivers it and may keep a copy.":`This opens your own email app with the message ready to send to ${i.dataset.mail}.`);e.textContent=n,o(),i.oninput=()=>{t.className&&o()},i.onsubmit=async l=>{if(l.preventDefault(),e.disabled)return;let c=s();if(!br){location.href=a(c),r("Your email app should open with the message ready. It only goes when you press send there.");return}if(!r_){r("This is the preview, so nothing was sent. On the live website this goes straight to Selux.","ok");return}e.disabled=!0,e.textContent="Sending",r("");let u=new AbortController,f=setTimeout(()=>u.abort(),2e4),d=!1;try{let g=await fetch("https://api.web3forms.com/submit",{method:"POST",signal:u.signal,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:br,subject:`Selux: ${c.topic} (${c.name})`,from_name:"Selux website",name:c.name,email:c.email,about:c.topic,message:c.message||"(no message)",botcheck:!!c.bot})});d=g.ok&&(await g.json()).success===!0}catch{}if(clearTimeout(f),e.disabled=!1,e.textContent=n,d)i.reset(),r(`Sent. Thank you, ${c.name}. The answer will come to ${c.email}.`,"ok");else{r(navigator.onLine===!1?"You seem to be offline. Your message is still here, so press Send email again when you’re connected.":"That didn’t go through. Your message is still here, so you can try again.","no");let g=document.createElement("a");g.className="more",g.href=a(c),g.textContent="Send it from my email app instead",t.append(document.createElement("br"),g)}}});document.addEventListener("click",i=>{let e=i.target.closest("[data-sec]");e&&(i.preventDefault(),nt("g-"+e.dataset.sec).scrollIntoView({behavior:ks?"auto":"smooth"}))});var uc=location.hash.slice(1);Ns[uc]&&uc!=="home"&&yo(uc);i_();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
