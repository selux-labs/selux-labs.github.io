var sd=0,Mc=1,rd=2;var au=1,ad=2,Gn=3,mi=0,jt=1,fn=2;var ui=0,fs=1,Fi=2,bc=3,Sc=4,od=5,Pi=100,ld=101,cd=102,wc=103,Tc=104,hd=200,ud=201,dd=202,fd=203,nl=204,il=205,pd=206,md=207,gd=208,yd=209,_d=210,vd=211,xd=212,Md=213,bd=214,Sd=0,wd=1,Td=2,da=3,Ed=4,Ad=5,Cd=6,Rd=7,ou=0,Pd=1,Ld=2,di=0,Id=1,Dd=2,Ud=3,Jl=4,Fd=5;var lu=300,gs=301,ys=302,sl=303,rl=304,Ha=306,tr=1e3,En=1001,al=1002,nn=1003,Ec=1004;var _o=1005;var dn=1006,Nd=1007;var nr=1008;var fi=1009,Od=1010,kd=1011,Kl=1012,cu=1013,li=1014,ci=1015,Ni=1016,hu=1017,uu=1018,Ii=1020,Bd=1021,An=1023,zd=1024,Vd=1025,Di=1026,_s=1027,Hd=1028,du=1029,Gd=1030,fu=1031,pu=1033,vo=33776,xo=33777,Mo=33778,bo=33779,Ac=35840,Cc=35841,Rc=35842,Pc=35843,Wd=36196,Lc=37492,Ic=37496,Dc=37808,Uc=37809,Fc=37810,Nc=37811,Oc=37812,kc=37813,Bc=37814,zc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,$c=37820,Xc=37821,So=36492,qc=36494,Yc=36495,$d=36283,Zc=36284,Jc=36285,Kc=36286;var fa=2300,pa=2301,wo=2302,jc=2400,Qc=2401,eh=2402;var mu=3e3,Ui=3001,Xd=3200,qd=3201,gu=0,Yd=1,pn="",Ot="srgb",qn="srgb-linear",jl="display-p3",Ga="display-p3-linear",ma="linear",Lt="srgb",ga="rec709",ya="p3";var Wi=7680;var th=519,Zd=512,Jd=513,Kd=514,jd=515,Qd=516,ef=517,tf=518,nf=519,ol=35044;var nh="300 es",ll=1035,$n=2e3,_a=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,cl=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Wt(i,e,t){return Math.max(e,Math.min(t,i))}function sf(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function ih(i){return(i&i-1)===0&&i!==0}function hl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],g=n[5],y=n[8],v=s[0],h=s[3],p=s[6],E=s[1],_=s[4],b=s[7],T=s[2],A=s[5],L=s[8];return r[0]=a*v+o*E+l*T,r[3]=a*h+o*_+l*A,r[6]=a*p+o*b+l*L,r[1]=c*v+u*E+f*T,r[4]=c*h+u*_+f*A,r[7]=c*p+u*b+f*L,r[2]=d*v+g*E+y*T,r[5]=d*h+g*_+y*A,r[8]=d*p+g*b+y*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,g=c*r-a*l,y=t*f+n*d+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new ut;function yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=va("canvas");return i.style.display="block",i}var sh={};function Ks(i){i in sh||(sh[i]=!0,console.warn(i))}var rh=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ah=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rr={[qn]:{transfer:ma,primaries:ga,toReference:i=>i,fromReference:i=>i},[Ot]:{transfer:Lt,primaries:ga,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ga]:{transfer:ma,primaries:ya,toReference:i=>i.applyMatrix3(ah),fromReference:i=>i.applyMatrix3(rh)},[jl]:{transfer:Lt,primaries:ya,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ah),fromReference:i=>i.applyMatrix3(rh).convertLinearToSRGB()}},af=new Set([qn,Ga]),wt={enabled:!0,_workingColorSpace:qn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!af.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Rr[e].toReference,s=Rr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Rr[i].primaries},getTransfer:function(i){return i===pn?ma:Rr[i].transfer}};function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,xa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=va("canvas")),$i.width=e.width,$i.height=e.height;let n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},of=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Xn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,gn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=dn,a=nr,o=An,l=fi,c=i.DEFAULT_ANISOTROPY,u=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Xn(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ui?Ot:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ot?Ui:mu}set encoding(e){Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ui?Ot:pn}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=lu;gn.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],g=l[5],y=l[9],v=l[2],h=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(y-h)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(y+h)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(g+1)/2,T=(p+1)/2,A=(u+d)/4,L=(f+v)/4,N=(y+h)/4;return _>b&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=L/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=N/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=L/r,s=N/r),this.set(n,s,r,t),this}let E=Math.sqrt((h-y)*(h-y)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(h-y)/E,this.y=(f-v)/E,this.z=(d-u)/E,this.w=Math.acos((c+g+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Ks("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ui?Ot:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dl=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],y=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=g,e[t+2]=y,e[t+3]=v;return}if(f!==v||l!==d||c!==g||u!==y){let h=1-o,p=l*d+c*g+u*y+f*v,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,p*E);h=Math.sin(h*A)/T,o=Math.sin(o*A)/T}let b=o*E;if(l=l*h+d*b,c=c*h+g*b,u=u*h+y*b,f=f*h+v*b,h===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],g=r[a+2],y=r[a+3];return e[t]=o*y+u*f+l*g-c*d,e[t+1]=l*y+u*d+c*f-o*g,e[t+2]=c*y+u*g+o*d-l*f,e[t+3]=u*y-o*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),g=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*g*y,this._y=c*g*f-d*u*y,this._z=c*u*y+d*g*f,this._w=c*u*f-d*g*y;break;case"YXZ":this._x=d*u*f+c*g*y,this._y=c*g*f-d*u*y,this._z=c*u*y-d*g*f,this._w=c*u*f+d*g*y;break;case"ZXY":this._x=d*u*f-c*g*y,this._y=c*g*f+d*u*y,this._z=c*u*y+d*g*f,this._w=c*u*f-d*g*y;break;case"ZYX":this._x=d*u*f-c*g*y,this._y=c*g*f+d*u*y,this._z=c*u*y-d*g*f,this._w=c*u*f+d*g*y;break;case"YZX":this._x=d*u*f+c*g*y,this._y=c*g*f+d*u*y,this._z=c*u*y-d*g*f,this._w=c*u*f-d*g*y;break;case"XZY":this._x=d*u*f-c*g*y,this._y=c*g*f-d*u*y,this._z=c*u*y+d*g*f,this._w=c*u*f+d*g*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new F,oh=new Rn,Yn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Lr.subVectors(this.max,zs),Xi.subVectors(e.a,zs),qi.subVectors(e.b,zs),Yi.subVectors(e.c,zs),ii.subVectors(qi,Xi),si.subVectors(Yi,qi),Ti.subVectors(Xi,Yi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ti.z,Ti.y,ii.z,0,-ii.x,si.z,0,-si.x,Ti.z,0,-Ti.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ti.y,Ti.x,0];return!Po(t,Xi,qi,Yi,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Po(t,Xi,qi,Yi,Lr))?!1:(Ir.crossVectors(ii,si),t=[Ir.x,Ir.y,Ir.z],Po(t,Xi,qi,Yi,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new F,new F,new F,new F,new F,new F,new F,new F],bn=new F,Pr=new Yn,Xi=new F,qi=new F,Yi=new F,ii=new F,si=new F,Ti=new F,zs=new F,Lr=new F,Ir=new F,Ei=new F;function Po(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cf=new Yn,Vs=new F,Lo=new F,Zn=class{constructor(e=new F,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Lo)),this.expandByPoint(Vs.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new F,Io=new F,Dr=new F,ri=new F,Do=new F,Ur=new F,Uo=new F,vs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Io.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Io);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Dr),o=ri.dot(this.direction),l=-ri.dot(Dr),c=ri.lengthSq(),u=Math.abs(1-a*a),f,d,g,y;if(u>0)if(f=a*l-o,d=a*o-l,y=r*u,f>=0)if(d>=-y)if(d<=y){let v=1/u;f*=v,d*=v,g=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d<=-y?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=y?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Io).addScaledVector(Dr,d),g}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){Do.subVectors(t,e),Ur.subVectors(n,e),Uo.crossVectors(Do,Ur);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);let l=o*this.direction.dot(Ur.crossVectors(ri,Ur));if(l<0)return null;let c=o*this.direction.dot(Do.cross(ri));if(c<0||l+c>a)return null;let u=-o*ri.dot(Uo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,s,r,a,o,l,c,u,f,d,g,y,v,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,d,g,y,v,h)}set(e,t,n,s,r,a,o,l,c,u,f,d,g,y,v,h){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=g,p[7]=y,p[11]=v,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,g=a*f,y=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=g+y*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=y+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,g=l*f,y=c*u,v=c*f;t[0]=d+v*o,t[4]=y*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=g*o-y,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,g=l*f,y=c*u,v=c*f;t[0]=d-v*o,t[4]=-a*f,t[8]=y+g*o,t[1]=g+y*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,g=a*f,y=o*u,v=o*f;t[0]=l*u,t[4]=y*c-g,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=g*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,y=o*l,v=o*c;t[0]=l*u,t[4]=v-d*f,t[8]=y*f+g,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*f+y,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*l,g=a*c,y=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=a*u,t[9]=g*f-y,t[2]=y*f-g,t[6]=o*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,uf)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),Fr.crossVectors(cn,ai),s[0]=ai.x,s[4]=Fr.x,s[8]=cn.x,s[1]=ai.y,s[5]=Fr.y,s[9]=cn.y,s[2]=ai.z,s[6]=Fr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],g=n[13],y=n[2],v=n[6],h=n[10],p=n[14],E=n[3],_=n[7],b=n[11],T=n[15],A=s[0],L=s[4],N=s[8],S=s[12],R=s[1],k=s[5],Q=s[9],G=s[13],U=s[2],X=s[6],j=s[10],ie=s[14],de=s[3],H=s[7],ce=s[11],I=s[15];return r[0]=a*A+o*R+l*U+c*de,r[4]=a*L+o*k+l*X+c*H,r[8]=a*N+o*Q+l*j+c*ce,r[12]=a*S+o*G+l*ie+c*I,r[1]=u*A+f*R+d*U+g*de,r[5]=u*L+f*k+d*X+g*H,r[9]=u*N+f*Q+d*j+g*ce,r[13]=u*S+f*G+d*ie+g*I,r[2]=y*A+v*R+h*U+p*de,r[6]=y*L+v*k+h*X+p*H,r[10]=y*N+v*Q+h*j+p*ce,r[14]=y*S+v*G+h*ie+p*I,r[3]=E*A+_*R+b*U+T*de,r[7]=E*L+_*k+b*X+T*H,r[11]=E*N+_*Q+b*j+T*ce,r[15]=E*S+_*G+b*ie+T*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],g=e[14],y=e[3],v=e[7],h=e[11],p=e[15];return y*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*g-n*l*g)+v*(+t*l*g-t*c*d+r*a*d-s*a*g+s*c*u-r*l*u)+h*(+t*c*f-t*o*g-r*a*f+n*a*g+r*o*u-n*c*u)+p*(-s*o*u-t*l*f+t*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],g=e[11],y=e[12],v=e[13],h=e[14],p=e[15],E=f*h*c-v*d*c+v*l*g-o*h*g-f*l*p+o*d*p,_=y*d*c-u*h*c-y*l*g+a*h*g+u*l*p-a*d*p,b=u*v*c-y*f*c+y*o*g-a*v*g-u*o*p+a*f*p,T=y*f*l-u*v*l-y*o*d+a*v*d+u*o*h-a*f*h,A=t*E+n*_+s*b+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=E*L,e[1]=(v*d*r-f*h*r-v*s*g+n*h*g+f*s*p-n*d*p)*L,e[2]=(o*h*r-v*l*r+v*s*c-n*h*c-o*s*p+n*l*p)*L,e[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*g-n*l*g)*L,e[4]=_*L,e[5]=(u*h*r-y*d*r+y*s*g-t*h*g-u*s*p+t*d*p)*L,e[6]=(y*l*r-a*h*r-y*s*c+t*h*c+a*s*p-t*l*p)*L,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*g+t*l*g)*L,e[8]=b*L,e[9]=(y*f*r-u*v*r-y*n*g+t*v*g+u*n*p-t*f*p)*L,e[10]=(a*v*r-y*o*r+y*n*c-t*v*c-a*n*p+t*o*p)*L,e[11]=(u*o*r-a*f*r-u*n*c+t*f*c+a*n*g-t*o*g)*L,e[12]=T*L,e[13]=(u*v*s-y*f*s+y*n*d-t*v*d-u*n*h+t*f*h)*L,e[14]=(y*o*s-a*v*s-y*n*l+t*v*l+a*n*h-t*o*h)*L,e[15]=(a*f*s-u*o*s+u*n*l-t*f*l-a*n*d+t*o*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,g=r*u,y=r*f,v=a*u,h=a*f,p=o*f,E=l*c,_=l*u,b=l*f,T=n.x,A=n.y,L=n.z;return s[0]=(1-(v+p))*T,s[1]=(g+b)*T,s[2]=(y-_)*T,s[3]=0,s[4]=(g-b)*A,s[5]=(1-(d+p))*A,s[6]=(h+E)*A,s[7]=0,s[8]=(y+_)*L,s[9]=(h-E)*L,s[10]=(1-(d+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,u=1/a,f=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,t.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$n){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(o===$n)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_a)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n){let l=this.elements,c=1/(t-e),u=1/(n-s),f=1/(a-r),d=(t+e)*c,g=(n+s)*u,y,v;if(o===$n)y=(a+r)*f,v=-2*f;else if(o===_a)y=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new F,Sn=new Mt,hf=new F(0,0,0),uf=new F(1,1,1),ai=new F,Fr=new F,cn=new F,lh=new Mt,ch=new Rn,xs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},df=0,hh=new F,Ji=new Rn,zn=new Mt,Nr=new F,Hs=new F,ff=new F,pf=new Rn,uh=new F(1,0,0),dh=new F(0,1,0),fh=new F(0,0,1),mf={type:"added"},gf={type:"removed"},Xt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new xs,n=new Rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ut}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nr.copy(e):Nr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Hs,Nr,this.up):zn.lookAt(Nr,Hs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(zn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(mf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let s=0,r=this.children.length;s<r;s++){let a=this.children[s].getObjectsByProperty(e,t);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),g=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new F(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new F,Vn=new F,Fo=new F,Hn=new F,Ki=new F,ji=new F,ph=new F,No=new F,Oo=new F,ko=new F,Or=!1,hi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Vn.subVectors(n,t),Fo.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Vn),l=wn.dot(Fo),c=Vn.dot(Vn),u=Vn.dot(Fo),f=a*c-o*o;if(f===0)return r.set(-2,-1,-1);let d=1/f,g=(c*l-o*u)*d,y=(a*u-o*l)*d;return r.set(1-g-y,y,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn),Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getUV(e,t,n,s,r,a,o,l){return Or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Or=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hn),l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Vn.subVectors(e,t),wn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),wn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Or=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),ji.subVectors(r,n),No.subVectors(e,n);let l=Ki.dot(No),c=ji.dot(No);if(l<=0&&c<=0)return t.copy(n);Oo.subVectors(e,s);let u=Ki.dot(Oo),f=ji.dot(Oo);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ki,a);ko.subVectors(e,r);let g=Ki.dot(ko),y=ji.dot(ko);if(y>=0&&g<=y)return t.copy(r);let v=g*c-l*y;if(v<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(ji,o);let h=u*y-g*f;if(h<=0&&f-u>=0&&g-y>=0)return ph.subVectors(r,s),o=(f-u)/(f-u+(g-y)),t.copy(s).addScaledVector(ph,o);let p=1/(h+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Ki,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=sf(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return wt.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Wt(Jt.r*255,0,255))*65536+Math.round(Wt(Jt.g*255,0,255))*256+Math.round(Wt(Jt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Ot){wt.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(kr);let n=To(oi.h,kr.h,t),s=To(oi.s,kr.s,t),r=To(oi.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new it;it.NAMES=_u;var yf=0,Un=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=fs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new F,Br=new ve,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ol,this.updateRange={offset:0,count:-1},this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}};var Sa=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var _f=0,un=new Mt,zo=new Xt,Qi=new F,hn=new Yn,Gs=new Yn,Gt=new F,kt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?wa:Sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(hn.min,Gs.min),hn.expandByPoint(Gt),Gt.addVectors(hn.max,Gs.max),hn.expandByPoint(Gt)):(hn.expandByPoint(Gs.min),hn.expandByPoint(Gs.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Gt.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(e,c),Gt.add(Qi)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let R=0;R<o;R++)c[R]=new F,u[R]=new F;let f=new F,d=new F,g=new F,y=new ve,v=new ve,h=new ve,p=new F,E=new F;function _(R,k,Q){f.fromArray(s,R*3),d.fromArray(s,k*3),g.fromArray(s,Q*3),y.fromArray(a,R*2),v.fromArray(a,k*2),h.fromArray(a,Q*2),d.sub(f),g.sub(f),v.sub(y),h.sub(y);let G=1/(v.x*h.y-h.x*v.y);isFinite(G)&&(p.copy(d).multiplyScalar(h.y).addScaledVector(g,-v.y).multiplyScalar(G),E.copy(g).multiplyScalar(v.x).addScaledVector(d,-h.x).multiplyScalar(G),c[R].add(p),c[k].add(p),c[Q].add(p),u[R].add(E),u[k].add(E),u[Q].add(E))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let R=0,k=b.length;R<k;++R){let Q=b[R],G=Q.start,U=Q.count;for(let X=G,j=G+U;X<j;X+=3)_(n[X+0],n[X+1],n[X+2])}let T=new F,A=new F,L=new F,N=new F;function S(R){L.fromArray(r,R*3),N.copy(L);let k=c[R];T.copy(k),T.sub(L.multiplyScalar(L.dot(k))).normalize(),A.crossVectors(N,k);let G=A.dot(u[R])<0?-1:1;l[R*4]=T.x,l[R*4+1]=T.y,l[R*4+2]=T.z,l[R*4+3]=G}for(let R=0,k=b.length;R<k;++R){let Q=b[R],G=Q.start,U=Q.count;for(let X=G,j=G+U;X<j;X+=3)S(n[X+0]),S(n[X+1]),S(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let d=0,g=e.count;d<g;d+=3){let y=e.getX(d+0),v=e.getX(d+1),h=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,h),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),g=0,y=0;for(let v=0,h=l.length;v<h;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let p=0;p<u;p++)d[y++]=c[g++]}return new $t(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mh=new Mt,Ai=new vs,zr=new Zn,gh=new F,es=new F,ts=new F,ns=new F,Vo=new F,Vr=new F,Hr=new ve,Gr=new ve,Wr=new ve,yh=new F,_h=new F,vh=new F,$r=new F,Xr=new F,yt=class extends Xt{constructor(e=new kt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Vo.fromBufferAttribute(f,e),a?Vr.addScaledVector(Vo,u):Vr.addScaledVector(Vo.sub(t),u))}t.add(Vr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(zr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(zr,gh)===null||Ai.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=d.length;y<v;y++){let h=d[y],p=a[h.materialIndex],E=Math.max(h.start,g.start),_=Math.min(o.count,Math.min(h.start+h.count,g.start+g.count));for(let b=E,T=_;b<T;b+=3){let A=o.getX(b),L=o.getX(b+1),N=o.getX(b+2);s=qr(this,p,e,n,c,u,f,A,L,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let h=y,p=v;h<p;h+=3){let E=o.getX(h),_=o.getX(h+1),b=o.getX(h+2);s=qr(this,a,e,n,c,u,f,E,_,b),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,v=d.length;y<v;y++){let h=d[y],p=a[h.materialIndex],E=Math.max(h.start,g.start),_=Math.min(l.count,Math.min(h.start+h.count,g.start+g.count));for(let b=E,T=_;b<T;b+=3){let A=b,L=b+1,N=b+2;s=qr(this,p,e,n,c,u,f,A,L,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let h=y,p=v;h<p;h+=3){let E=h,_=h+1,b=h+2;s=qr(this,a,e,n,c,u,f,E,_,b),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function vf(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,es),i.getVertexPosition(l,ts),i.getVertexPosition(c,ns);let u=vf(i,e,t,n,es,ts,ns,$r);if(u){s&&(Hr.fromBufferAttribute(s,o),Gr.fromBufferAttribute(s,l),Wr.fromBufferAttribute(s,c),u.uv=hi.getInterpolation($r,es,ts,ns,Hr,Gr,Wr,new ve)),r&&(Hr.fromBufferAttribute(r,o),Gr.fromBufferAttribute(r,l),Wr.fromBufferAttribute(r,c),u.uv1=hi.getInterpolation($r,es,ts,ns,Hr,Gr,Wr,new ve),u.uv2=u.uv1),a&&(yh.fromBufferAttribute(a,o),_h.fromBufferAttribute(a,l),vh.fromBufferAttribute(a,c),u.normal=hi.getInterpolation($r,es,ts,ns,yh,_h,vh,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};hi.getNormal(es,ts,ns,f.normal),u.face=f}return u}var Fn=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,g=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function y(v,h,p,E,_,b,T,A,L,N,S){let R=b/L,k=T/N,Q=b/2,G=T/2,U=A/2,X=L+1,j=N+1,ie=0,de=0,H=new F;for(let ce=0;ce<j;ce++){let I=ce*k-G;for(let ee=0;ee<X;ee++){let be=ee*R-Q;H[v]=be*E,H[h]=I*_,H[p]=U,c.push(H.x,H.y,H.z),H[v]=0,H[h]=0,H[p]=A>0?1:-1,u.push(H.x,H.y,H.z),f.push(ee/L),f.push(1-ce/N),ie+=1}}for(let ce=0;ce<N;ce++)for(let I=0;I<L;I++){let ee=d+I+X*ce,be=d+I+X*(ce+1),me=d+(I+1)+X*(ce+1),fe=d+(I+1)+X*ce;l.push(ee,be,fe),l.push(be,me,fe),de+=6}o.addGroup(g,de,S),g+=de,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){return i.getRenderTarget()===null?i.outputColorSpace:wt.workingColorSpace}var Mf={clone:Ms,merge:tn},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ta=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kt=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,fl=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Kt(is,ss,e,t);r.layers=this.layers,this.add(r);let a=new Kt(is,ss,e,t);a.layers=this.layers,this.add(a);let o=new Kt(is,ss,e,t);o.layers=this.layers,this.add(o);let l=new Kt(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new Kt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,g),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ea=class extends gn{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Ks("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ui?Ot:pn),this.texture=new Ea(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ui});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===nr&&(t.minFilter=dn),new fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ho=new F,wf=new F,Tf=new ut,Tn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ho.subVectors(n,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tf.getNormalMatrix(e),s=this.coplanarPoint(Ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Zn,Yr=new F,sr=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],g=s[8],y=s[9],v=s[10],h=s[11],p=s[12],E=s[13],_=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,h-g,b-p).normalize(),n[1].setComponents(l+r,d+c,h+g,b+p).normalize(),n[2].setComponents(l+a,d+u,h+y,b+E).normalize(),n[3].setComponents(l-a,d-u,h-y,b-E).normalize(),n[4].setComponents(l-o,d-f,h-v,b-_).normalize(),t===$n)n[5].setComponents(l+o,d+f,h+v,b+_).normalize();else if(t===_a)n[5].setComponents(o,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ef(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,u){let f=c.array,d=c.usage,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,d),c.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,f){let d=u.array,g=u.updateRange;i.bindBuffer(f,c),g.count===-1?i.bufferSubData(f,0,d):(t?i.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):i.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);f===void 0?n.set(c,s(c,u)):f.version<c.version&&(r(f.buffer,c,u),f.version=c.version)}return{get:a,remove:o,update:l}}var yi=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,g=[],y=[],v=[],h=[];for(let p=0;p<u;p++){let E=p*d-a;for(let _=0;_<c;_++){let b=_*f-r;y.push(b,-E,0),v.push(0,0,1),h.push(_/o),h.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let _=E+c*p,b=E+c*(p+1),T=E+1+c*(p+1),A=E+1+c*p;g.push(_,b,A),g.push(b,T,A)}this.setIndex(g),this.setAttribute("position",new Rt(y,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Af=`#ifdef USE_ALPHAHASH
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
}`,lt={alphahash_fragment:Af,alphahash_pars_fragment:Cf,alphamap_fragment:Rf,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:If,aomap_fragment:Df,aomap_pars_fragment:Uf,begin_vertex:Ff,beginnormal_vertex:Nf,bsdfs:Of,iridescence_fragment:kf,bumpmap_pars_fragment:Bf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Gf,color_fragment:Wf,color_pars_fragment:$f,color_pars_vertex:Xf,color_vertex:qf,common:Yf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:yp,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:Mp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Tp,lights_fragment_maps:Ep,lights_fragment_end:Ap,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Fp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Op,morphcolor_vertex:kp,morphnormal_vertex:Bp,morphtarget_pars_vertex:zp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:$p,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Kp,opaque_fragment:jp,packing:Qp,premultiplied_alpha_fragment:em,project_vertex:tm,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:dm,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:ym,transmission_fragment:_m,transmission_pars_fragment:vm,uv_pars_fragment:xm,uv_pars_vertex:Mm,uv_vertex:bm,worldpos_vertex:Sm,background_vert:wm,background_frag:Tm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Lm,distanceRGBA_vert:Im,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Fm,linedashed_vert:Nm,linedashed_frag:Om,meshbasic_vert:km,meshbasic_frag:Bm,meshlambert_vert:zm,meshlambert_frag:Vm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:$m,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:Jm,meshtoon_frag:Km,points_vert:jm,points_frag:Qm,shadow_vert:eg,shadow_frag:tg,sprite_vert:ng,sprite_frag:ig},Le={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Dn={basic:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:tn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:tn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:tn([Le.points,Le.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:tn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:tn([Le.common,Le.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:tn([Le.sprite,Le.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:tn([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:tn([Le.lights,Le.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Dn.physical={uniforms:tn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Zr={r:0,b:0,g:0};function sg(i,e,t,n,s,r,a){let o=new it(0),l=r===!0?0:1,c,u,f=null,d=0,g=null;function y(h,p){let E=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ha)?(u===void 0&&(u=new yt(new Fn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ms(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=wt.getTransfer(_.colorSpace)!==Lt,(f!==_||d!==_.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,g=i.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new yt(new yi(2,2),new an({name:"BackgroundMaterial",uniforms:Ms(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=wt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,g=i.toneMapping),c.layers.enableAll(),h.unshift(c,c.geometry,c.material,0,0,null))}function v(h,p){h.getRGB(Zr,vu(i)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(h,p=1){o.set(h),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(h){l=h,v(o,l)},render:y}}function rg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=h(null),c=l,u=!1;function f(U,X,j,ie,de){let H=!1;if(a){let ce=v(ie,j,X);c!==ce&&(c=ce,g(c.object)),H=p(U,ie,j,de),H&&E(U,ie,j,de)}else{let ce=X.wireframe===!0;(c.geometry!==ie.id||c.program!==j.id||c.wireframe!==ce)&&(c.geometry=ie.id,c.program=j.id,c.wireframe=ce,H=!0)}de!==null&&t.update(de,i.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,N(U,X,j,ie),de!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(de).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function y(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,X,j){let ie=j.wireframe===!0,de=o[U.id];de===void 0&&(de={},o[U.id]=de);let H=de[X.id];H===void 0&&(H={},de[X.id]=H);let ce=H[ie];return ce===void 0&&(ce=h(d()),H[ie]=ce),ce}function h(U){let X=[],j=[],ie=[];for(let de=0;de<s;de++)X[de]=0,j[de]=0,ie[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:j,attributeDivisors:ie,object:U,attributes:{},index:null}}function p(U,X,j,ie){let de=c.attributes,H=X.attributes,ce=0,I=j.getAttributes();for(let ee in I)if(I[ee].location>=0){let me=de[ee],fe=H[ee];if(fe===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor)),me===void 0||me.attribute!==fe||fe&&me.data!==fe.data)return!0;ce++}return c.attributesNum!==ce||c.index!==ie}function E(U,X,j,ie){let de={},H=X.attributes,ce=0,I=j.getAttributes();for(let ee in I)if(I[ee].location>=0){let me=H[ee];me===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(me=U.instanceColor));let fe={};fe.attribute=me,me&&me.data&&(fe.data=me.data),de[ee]=fe,ce++}c.attributes=de,c.attributesNum=ce,c.index=ie}function _(){let U=c.newAttributes;for(let X=0,j=U.length;X<j;X++)U[X]=0}function b(U){T(U,0)}function T(U,X){let j=c.newAttributes,ie=c.enabledAttributes,de=c.attributeDivisors;j[U]=1,ie[U]===0&&(i.enableVertexAttribArray(U),ie[U]=1),de[U]!==X&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,X),de[U]=X)}function A(){let U=c.newAttributes,X=c.enabledAttributes;for(let j=0,ie=X.length;j<ie;j++)X[j]!==U[j]&&(i.disableVertexAttribArray(j),X[j]=0)}function L(U,X,j,ie,de,H,ce){ce===!0?i.vertexAttribIPointer(U,X,j,de,H):i.vertexAttribPointer(U,X,j,ie,de,H)}function N(U,X,j,ie){if(n.isWebGL2===!1&&(U.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let de=ie.attributes,H=j.getAttributes(),ce=X.defaultAttributeValues;for(let I in H){let ee=H[I];if(ee.location>=0){let be=de[I];if(be===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),be!==void 0){let me=be.normalized,fe=be.itemSize,He=t.get(be);if(He===void 0)continue;let Ae=He.buffer,Ie=He.type,Be=He.bytesPerElement,Ge=n.isWebGL2===!0&&(Ie===i.INT||Ie===i.UNSIGNED_INT||be.gpuType===cu);if(be.isInterleavedBufferAttribute){let Ue=be.data,D=Ue.stride,xe=be.offset;if(Ue.isInstancedInterleavedBuffer){for(let se=0;se<ee.locationSize;se++)T(ee.location+se,Ue.meshPerAttribute);U.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let se=0;se<ee.locationSize;se++)b(ee.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let se=0;se<ee.locationSize;se++)L(ee.location+se,fe/ee.locationSize,Ie,me,D*Be,(xe+fe/ee.locationSize*se)*Be,Ge)}else{if(be.isInstancedBufferAttribute){for(let Ue=0;Ue<ee.locationSize;Ue++)T(ee.location+Ue,be.meshPerAttribute);U.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ue=0;Ue<ee.locationSize;Ue++)b(ee.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Ue=0;Ue<ee.locationSize;Ue++)L(ee.location+Ue,fe/ee.locationSize,Ie,me,fe*Be,fe/ee.locationSize*Ue*Be,Ge)}}else if(ce!==void 0){let me=ce[I];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(ee.location,me);break;case 3:i.vertexAttrib3fv(ee.location,me);break;case 4:i.vertexAttrib4fv(ee.location,me);break;default:i.vertexAttrib1fv(ee.location,me)}}}}A()}function S(){Q();for(let U in o){let X=o[U];for(let j in X){let ie=X[j];for(let de in ie)y(ie[de].object),delete ie[de];delete X[j]}delete o[U]}}function R(U){if(o[U.id]===void 0)return;let X=o[U.id];for(let j in X){let ie=X[j];for(let de in ie)y(ie[de].object),delete ie[de];delete X[j]}delete o[U.id]}function k(U){for(let X in o){let j=o[X];if(j[U.id]===void 0)continue;let ie=j[U.id];for(let de in ie)y(ie[de].object),delete ie[de];delete j[U.id]}}function Q(){G(),u=!0,c!==l&&(c=l,g(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:Q,resetDefaultState:G,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfProgram:k,initAttributes:_,enableAttribute:b,disableUnusedAttributes:A}}function ag(i,e,t,n){let s=n.isWebGL2,r;function a(c){r=c}function o(c,u){i.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,c,u,f),t.update(u,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function og(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),h=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,b=a||e.has("OES_texture_float"),T=_&&b,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:h,maxVaryings:p,maxFragmentUniforms:E,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:T,maxSamples:A}}function lg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,g){let y=f.clippingPlanes,v=f.clipIntersection,h=f.clipShadows,p=i.get(f);if(!s||y===null||y.length===0||r&&!h)r?u(null):c();else{let E=r?0:n,_=E*4,b=p.clippingState||null;l.value=b,b=u(y,d,_,g);for(let T=0;T!==_;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,g,y){let v=f!==null?f.length:0,h=null;if(v!==0){if(h=l.value,y!==!0||h===null){let p=g+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(h===null||h.length<p)&&(h=new Float32Array(p));for(let _=0,b=g;_!==v;++_,b+=4)a.copy(f[_]).applyMatrix4(E,o),a.normal.toArray(h,b),h[b+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,h}}function cg(i){let e=new WeakMap;function t(a,o){return o===sl?a.mapping=gs:o===rl&&(a.mapping=ys),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){let o=a.mapping;if(o===sl||o===rl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pl(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var bs=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},us=4,xh=[.125,.215,.35,.446,.526,.582],Li=20,Go=new bs,Mh=new it,Wo=null,$o=0,Xo=0,Ri=(1+Math.sqrt(5))/2,rs=1/Ri,bh=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Ri,rs),new F(0,Ri,-rs),new F(rs,0,Ri),new F(-rs,0,Ri),new F(Ri,rs,0),new F(-Ri,rs,0)],Ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,$o,Xo),e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ni,format:An,colorSpace:qn,depthBuffer:!1},s=Sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(r)),this._blurMaterial=ug(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s){let o=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Mh),u.toneMapping=di,u.autoClear=!1;let g=new rn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),y=new yt(new Fn,g),v=!1,h=e.background;h?h.isColor&&(g.color.copy(h),e.background=null,v=!0):(g.color.copy(Mh),v=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Jr(s,E*_,p>2?_:0,_,_),u.setRenderTarget(s),v&&u.render(y,o),u.render(e,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gs||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Jr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bh[(s-1)%bh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new yt(this._lodPlanes[s],c),d=c.uniforms,g=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Li-1),v=r/y,h=isFinite(r)?1+Math.floor(u*v):Li;h>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Li}`);let p=[],E=0;for(let L=0;L<Li;++L){let N=L/v,S=Math.exp(-N*N/2);p.push(S),L===0?E+=S:L<h&&(E+=2*S)}for(let L=0;L<p.length;L++)p[L]=p[L]/E;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=y,d.mipInt.value=_-n;let b=this._sizeLods[s],T=3*b*(s>_-us?s-_+us:0),A=4*(this._cubeSize-b);Jr(t,T,A,3*b,2*b),l.setRenderTarget(t),l.render(f,Go)}};function hg(i){let e=[],t=[],n=[],s=i,r=i-us+1+xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-us?l=xh[a-i+us-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],g=6,y=6,v=3,h=2,p=1,E=new Float32Array(v*y*g),_=new Float32Array(h*y*g),b=new Float32Array(p*y*g);for(let A=0;A<g;A++){let L=A%3*2/3-1,N=A>2?0:-1,S=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];E.set(S,v*y*A),_.set(d,h*y*A);let R=[A,A,A,A,A,A];b.set(R,p*y*A)}let T=new kt;T.setAttribute("position",new $t(E,v)),T.setAttribute("uv",new $t(_,h)),T.setAttribute("faceIndex",new $t(b,p)),e.push(T),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sh(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ug(i,e,t){let n=new Float32Array(Li),s=new F(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
	`}function dg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===sl||l===rl,u=l===gs||l===ys;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=e.get(o);return t===null&&(t=new Ss(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),e.set(o,f),f.texture}else{if(e.has(o))return e.get(o).texture;{let f=o.image;if(c&&f&&f.height>0||u&&f&&s(f)){t===null&&(t=new Ss(i));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);for(let y in d.morphAttributes){let v=d.morphAttributes[y];for(let h=0,p=v.length;h<p;h++)e.remove(v[h])}d.removeEventListener("dispose",a),delete s[d.id];let g=r.get(d);g&&(e.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let y in d)e.update(d[y],i.ARRAY_BUFFER);let g=f.morphAttributes;for(let y in g){let v=g[y];for(let h=0,p=v.length;h<p;h++)e.update(v[h],i.ARRAY_BUFFER)}}function c(f){let d=[],g=f.index,y=f.attributes.position,v=0;if(g!==null){let E=g.array;v=g.version;for(let _=0,b=E.length;_<b;_+=3){let T=E[_+0],A=E[_+1],L=E[_+2];d.push(T,A,A,L,L,T)}}else if(y!==void 0){let E=y.array;v=y.version;for(let _=0,b=E.length/3-1;_<b;_+=3){let T=_+0,A=_+1,L=_+2;d.push(T,A,A,L,L,T)}}else return;let h=new(yu(d)?wa:Sa)(d,1);h.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,h)}function u(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function mg(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function u(d,g){i.drawElements(r,g,o,d*l),t.update(g,r,1)}function f(d,g,y){if(y===0)return;let v,h;if(s)v=i,h="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[h](r,g,o,d*l,y),t.update(g,r,y)}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=f}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,e){return i[0]-e[0]}function _g(i,e){return Math.abs(e[1])-Math.abs(i[1])}function vg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Ct,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,f){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=g!==void 0?g.length:0,v=r.get(u);if(v===void 0||v.count!==y){let U=function(){Q.dispose(),r.delete(u),u.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();let E=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],L=u.morphAttributes.color||[],N=0;E===!0&&(N=1),_===!0&&(N=2),b===!0&&(N=3);let S=u.attributes.position.count*N,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let k=new Float32Array(S*R*4*y),Q=new ba(k,S,R,y);Q.type=ci,Q.needsUpdate=!0;let G=N*4;for(let X=0;X<y;X++){let j=T[X],ie=A[X],de=L[X],H=S*R*4*X;for(let ce=0;ce<j.count;ce++){let I=ce*G;E===!0&&(a.fromBufferAttribute(j,ce),k[H+I+0]=a.x,k[H+I+1]=a.y,k[H+I+2]=a.z,k[H+I+3]=0),_===!0&&(a.fromBufferAttribute(ie,ce),k[H+I+4]=a.x,k[H+I+5]=a.y,k[H+I+6]=a.z,k[H+I+7]=0),b===!0&&(a.fromBufferAttribute(de,ce),k[H+I+8]=a.x,k[H+I+9]=a.y,k[H+I+10]=a.z,k[H+I+11]=de.itemSize===4?a.w:1)}}v={count:y,texture:Q,size:new ve(S,R)},r.set(u,v),u.addEventListener("dispose",U)}let h=0;for(let E=0;E<d.length;E++)h+=d[E];let p=u.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",d),f.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let g=d===void 0?0:d.length,y=n[u.id];if(y===void 0||y.length!==g){y=[];for(let _=0;_<g;_++)y[_]=[_,0];n[u.id]=y}for(let _=0;_<g;_++){let b=y[_];b[0]=_,b[1]=d[_]}y.sort(_g);for(let _=0;_<8;_++)_<g&&y[_][1]?(o[_][0]=y[_][0],o[_][1]=y[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(yg);let v=u.morphAttributes.position,h=u.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let b=o[_],T=b[0],A=b[1];T!==Number.MAX_SAFE_INTEGER&&A?(v&&u.getAttribute("morphTarget"+_)!==v[T]&&u.setAttribute("morphTarget"+_,v[T]),h&&u.getAttribute("morphNormal"+_)!==h[T]&&u.setAttribute("morphNormal"+_,h[T]),s[_]=A,p+=A):(v&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),h&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let E=u.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",E),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function xg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Mu=new gn,bu=new ba,Su=new dl,wu=new Ea,Eh=[],Ah=[],Ch=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function Is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Ht(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Ht(t,n)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Ht(t,n)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2D(e||Mu,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Su,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wu,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bu,s)}function zg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){let t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){let t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xg(i,e){let t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){let t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function Zg(i,e){i.uniform2iv(this.addr,e)}function Jg(i,e){i.uniform3iv(this.addr,e)}function Kg(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function Qg(i,e){i.uniform2uiv(this.addr,e)}function e0(i,e){i.uniform3uiv(this.addr,e)}function t0(i,e){i.uniform4uiv(this.addr,e)}function n0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Mu,r[a])}function i0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Su,r[a])}function s0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||wu,r[a])}function r0(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bu,r[a])}function a0(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return $g;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}var ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=zg(t.type)}},gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=a0(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function o0(i,e,t){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lh(t,c===void 0?new ml(o,i,e):new gl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new yl(o),Lh(t,f)),t=f}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);o0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ih(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l0=37297,c0=0;function h0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function u0(i){let e=wt.getPrimaries(wt.workingColorSpace),t=wt.getPrimaries(i),n;switch(e===t?n="":e===ya&&t===ga?n="LinearDisplayP3ToLinearSRGB":e===ga&&t===ya&&(n="LinearSRGBToLinearDisplayP3"),i){case qn:case Ga:return[n,"LinearTransferOETF"];case Ot:case jl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h0(i.getShaderSource(e),a)}else return s}function d0(i,e){let t=u0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function f0(i,e){let t;switch(e){case Id:t="Linear";break;case Dd:t="Reinhard";break;case Ud:t="OptimizedCineon";break;case Jl:t="ACESFilmic";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function p0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Js).join(`
`)}function m0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Js(i){return i!==""}function Uh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(y0,v0)}var _0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function v0(i,e){let t=lt[e];if(t===void 0){let n=_0.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _l(t)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(x0,M0)}function M0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e="precision "+i.precision+` float;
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
`),p=[g,Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?lt.tonemapping_pars_fragment:"",t.toneMapping!==di?f0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,d0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=_l(a),a=Uh(a,t),a=Fh(a,t),o=_l(o),o=Uh(o,t),o=Fh(o,t),a=Nh(a),o=Nh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,h=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+h+a,b=E+p+o,T=Ih(s,s.VERTEX_SHADER,_),A=Ih(s,s.FRAGMENT_SHADER,b);s.attachShader(v,T),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(k){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(A).trim(),X=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,A);else{let ie=Dh(s,T,"vertex"),de=Dh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+ie+`
`+de)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(G===""||U==="")&&(j=!1);j&&(k.diagnostics={runnable:X,programLog:Q,vertexShader:{log:G,prefix:h},fragmentShader:{log:U,prefix:p}})}s.deleteShader(T),s.deleteShader(A),N=new ms(s,v),S=g0(s,v)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,l0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var C0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function R0(i,e,t,n,s,r,a){let o=new ir,l=new vl,c=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function h(S,R,k,Q,G){let U=Q.fog,X=G.geometry,j=S.isMeshStandardMaterial?Q.environment:null,ie=(S.isMeshStandardMaterial?t:e).get(S.envMap||j),de=ie&&ie.mapping===Ha?ie.image.height:null,H=y[S.type];S.precision!==null&&(g=s.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,I=ce!==void 0?ce.length:0,ee=0;X.morphAttributes.position!==void 0&&(ee=1),X.morphAttributes.normal!==void 0&&(ee=2),X.morphAttributes.color!==void 0&&(ee=3);let be,me,fe,He;if(H){let Pt=Dn[H];be=Pt.vertexShader,me=Pt.fragmentShader}else be=S.vertexShader,me=S.fragmentShader,l.update(S),fe=l.getVertexShaderID(S),He=l.getFragmentShaderID(S);let Ae=i.getRenderTarget(),Ie=G.isInstancedMesh===!0,Be=!!S.map,Ge=!!S.matcap,Ue=!!ie,D=!!S.aoMap,xe=!!S.lightMap,se=!!S.bumpMap,le=!!S.normalMap,oe=!!S.displacementMap,ye=!!S.emissiveMap,we=!!S.metalnessMap,Me=!!S.roughnessMap,Fe=S.anisotropy>0,nt=S.clearcoat>0,xt=S.iridescence>0,P=S.sheen>0,x=S.transmission>0,Y=Fe&&!!S.anisotropyMap,pe=nt&&!!S.clearcoatMap,ne=nt&&!!S.clearcoatNormalMap,ue=nt&&!!S.clearcoatRoughnessMap,Ne=xt&&!!S.iridescenceMap,ge=xt&&!!S.iridescenceThicknessMap,Te=P&&!!S.sheenColorMap,Oe=P&&!!S.sheenRoughnessMap,et=!!S.specularMap,he=!!S.specularColorMap,rt=!!S.specularIntensityMap,qe=x&&!!S.transmissionMap,Xe=x&&!!S.thicknessMap,Ye=!!S.gradientMap,Ve=!!S.alphaMap,ot=S.alphaTest>0,B=!!S.alphaHash,De=!!S.extensions,_e=!!X.attributes.uv1,re=!!X.attributes.uv2,Se=!!X.attributes.uv3,Ze=di;return S.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Ze=i.toneMapping),{isWebGL2:u,shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:be,fragmentShader:me,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:He,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,instancing:Ie,instancingColor:Ie&&G.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:qn,map:Be,matcap:Ge,envMap:Ue,envMapMode:Ue&&ie.mapping,envMapCubeUVHeight:de,aoMap:D,lightMap:xe,bumpMap:se,normalMap:le,displacementMap:d&&oe,emissiveMap:ye,normalMapObjectSpace:le&&S.normalMapType===Yd,normalMapTangentSpace:le&&S.normalMapType===gu,metalnessMap:we,roughnessMap:Me,anisotropy:Fe,anisotropyMap:Y,clearcoat:nt,clearcoatMap:pe,clearcoatNormalMap:ne,clearcoatRoughnessMap:ue,iridescence:xt,iridescenceMap:Ne,iridescenceThicknessMap:ge,sheen:P,sheenColorMap:Te,sheenRoughnessMap:Oe,specularMap:et,specularColorMap:he,specularIntensityMap:rt,transmission:x,transmissionMap:qe,thicknessMap:Xe,gradientMap:Ye,opaque:S.transparent===!1&&S.blending===fs,alphaMap:Ve,alphaTest:ot,alphaHash:B,combine:S.combine,mapUv:Be&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:xe&&v(S.lightMap.channel),bumpMapUv:se&&v(S.bumpMap.channel),normalMapUv:le&&v(S.normalMap.channel),displacementMapUv:oe&&v(S.displacementMap.channel),emissiveMapUv:ye&&v(S.emissiveMap.channel),metalnessMapUv:we&&v(S.metalnessMap.channel),roughnessMapUv:Me&&v(S.roughnessMap.channel),anisotropyMapUv:Y&&v(S.anisotropyMap.channel),clearcoatMapUv:pe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(S.sheenRoughnessMap.channel),specularMapUv:et&&v(S.specularMap.channel),specularColorMapUv:he&&v(S.specularColorMap.channel),specularIntensityMapUv:rt&&v(S.specularIntensityMap.channel),transmissionMapUv:qe&&v(S.transmissionMap.channel),thicknessMapUv:Xe&&v(S.thicknessMap.channel),alphaMapUv:Ve&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(le||Fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:_e,vertexUv2s:re,vertexUv3s:Se,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(Be||Ve),fog:!!U,useFog:S.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ee,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&wt.getTransfer(S.map.colorSpace)===Lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===fn,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:De&&S.extensions.derivatives===!0,extensionFragDepth:De&&S.extensions.fragDepth===!0,extensionDrawBuffers:De&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:De&&S.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let k in S.defines)R.push(k),R.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(E(R,S),_(R,S),R.push(i.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function E(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function _(S,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),S.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function b(S){let R=y[S.type],k;if(R){let Q=Dn[R];k=Mf.clone(Q.uniforms)}else k=S.uniforms;return k}function T(S,R){let k;for(let Q=0,G=c.length;Q<G;Q++){let U=c[Q];if(U.cacheKey===R){k=U,++k.usedTimes;break}}return k===void 0&&(k=new A0(i,R,S,r),c.push(k)),k}function A(S){if(--S.usedTimes===0){let R=c.indexOf(S);c[R]=c[c.length-1],c.pop(),S.destroy()}}function L(S){l.remove(S)}function N(){l.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:A,releaseShaderCache:L,programs:c,dispose:N}}function P0(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function L0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,g,y,v,h){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:g,groupOrder:y,renderOrder:f.renderOrder,z:v,group:h},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=g,p.groupOrder=y,p.renderOrder=f.renderOrder,p.z=v,p.group=h),e++,p}function o(f,d,g,y,v,h){let p=a(f,d,g,y,v,h);g.transmission>0?n.push(p):g.transparent===!0?s.push(p):t.push(p)}function l(f,d,g,y,v,h){let p=a(f,d,g,y,v,h);g.transmission>0?n.unshift(p):g.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||L0),n.length>1&&n.sort(d||kh),s.length>1&&s.sort(d||kh)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function I0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bh,i.set(n,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new it};break;case"SpotLight":t={position:new F,direction:new F,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function U0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F0=0;function N0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O0(i,e){let t=new D0,n=U0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new F);let r=new F,a=new Mt,o=new Mt;function l(u,f){let d=0,g=0,y=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let v=0,h=0,p=0,E=0,_=0,b=0,T=0,A=0,L=0,N=0,S=0;u.sort(N0);let R=f===!0?Math.PI:1;for(let Q=0,G=u.length;Q<G;Q++){let U=u[Q],X=U.color,j=U.intensity,ie=U.distance,de=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=X.r*j*R,g+=X.g*j*R,y+=X.b*j*R;else if(U.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(U.sh.coefficients[H],j);S++}else if(U.isDirectionalLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity*R),U.castShadow){let ce=U.shadow,I=n.get(U);I.shadowBias=ce.bias,I.shadowNormalBias=ce.normalBias,I.shadowRadius=ce.radius,I.shadowMapSize=ce.mapSize,s.directionalShadow[v]=I,s.directionalShadowMap[v]=de,s.directionalShadowMatrix[v]=U.shadow.matrix,b++}s.directional[v]=H,v++}else if(U.isSpotLight){let H=t.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(X).multiplyScalar(j*R),H.distance=ie,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,s.spot[p]=H;let ce=U.shadow;if(U.map&&(s.spotLightMap[L]=U.map,L++,ce.updateMatrices(U),U.castShadow&&N++),s.spotLightMatrix[p]=ce.matrix,U.castShadow){let I=n.get(U);I.shadowBias=ce.bias,I.shadowNormalBias=ce.normalBias,I.shadowRadius=ce.radius,I.shadowMapSize=ce.mapSize,s.spotShadow[p]=I,s.spotShadowMap[p]=de,A++}p++}else if(U.isRectAreaLight){let H=t.get(U);H.color.copy(X).multiplyScalar(j),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),s.rectArea[E]=H,E++}else if(U.isPointLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity*R),H.distance=U.distance,H.decay=U.decay,U.castShadow){let ce=U.shadow,I=n.get(U);I.shadowBias=ce.bias,I.shadowNormalBias=ce.normalBias,I.shadowRadius=ce.radius,I.shadowMapSize=ce.mapSize,I.shadowCameraNear=ce.camera.near,I.shadowCameraFar=ce.camera.far,s.pointShadow[h]=I,s.pointShadowMap[h]=de,s.pointShadowMatrix[h]=U.shadow.matrix,T++}s.point[h]=H,h++}else if(U.isHemisphereLight){let H=t.get(U);H.skyColor.copy(U.color).multiplyScalar(j*R),H.groundColor.copy(U.groundColor).multiplyScalar(j*R),s.hemi[_]=H,_++}}E>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=g,s.ambient[2]=y;let k=s.hash;(k.directionalLength!==v||k.pointLength!==h||k.spotLength!==p||k.rectAreaLength!==E||k.hemiLength!==_||k.numDirectionalShadows!==b||k.numPointShadows!==T||k.numSpotShadows!==A||k.numSpotMaps!==L||k.numLightProbes!==S)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=E,s.point.length=h,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=A+L-N,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=S,k.directionalLength=v,k.pointLength=h,k.spotLength=p,k.rectAreaLength=E,k.hemiLength=_,k.numDirectionalShadows=b,k.numPointShadows=T,k.numSpotShadows=A,k.numSpotMaps=L,k.numLightProbes=S,s.version=F0++)}function c(u,f){let d=0,g=0,y=0,v=0,h=0,p=f.matrixWorldInverse;for(let E=0,_=u.length;E<_;E++){let b=u[E];if(b.isDirectionalLight){let T=s.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(b.isSpotLight){let T=s.spot[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),y++}else if(b.isRectAreaLight){let T=s.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let T=s.point[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){let T=s.hemi[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),h++}}}return{setup:l,setupView:c,state:s}}function zh(i,e){let t=new O0(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){t.setup(n,f)}function c(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k0(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new zh(i,e),t.set(r,[l])):a>=o.length?(l=new zh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ml=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},B0=`void main() {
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
}`;function V0(i,e,t){let n=new sr,s=new ve,r=new ve,a=new Ct,o=new Ml({depthPacking:qd}),l=new bl,c={},u=t.maxTextureSize,f={[mi]:jt,[jt]:mi,[fn]:fn},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:B0,fragmentShader:z0}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let y=new kt;y.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yt(y,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(T,A,L){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||T.length===0)return;let N=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ui),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Q=p!==Gn&&this.type===Gn,G=p===Gn&&this.type!==Gn;for(let U=0,X=T.length;U<X;U++){let j=T[U],ie=j.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let de=ie.getFrameExtents();if(s.multiply(de),r.copy(ie.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,ie.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,ie.mapSize.y=r.y)),ie.map===null||Q===!0||G===!0){let ce=this.type!==Gn?{minFilter:nn,magFilter:nn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Cn(s.x,s.y,ce),ie.map.texture.name=j.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let H=ie.getViewportCount();for(let ce=0;ce<H;ce++){let I=ie.getViewport(ce);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),k.viewport(a),ie.updateMatrices(j,ce),n=ie.getFrustum(),b(A,L,ie.camera,j,this.type)}ie.isPointLightShadow!==!0&&this.type===Gn&&E(ie,L),ie.needsUpdate=!1}p=this.type,h.needsUpdate=!1,i.setRenderTarget(N,S,R)};function E(T,A){let L=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,v,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,g,v,null)}function _(T,A,L,N){let S=null,R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=S.uuid,Q=A.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let U=G[Q];U===void 0&&(U=S.clone(),G[Q]=U),S=U}if(S.visible=A.visible,S.wireframe=A.wireframe,N===Gn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=i.properties.get(S);k.light=L}return S}function b(T,A,L,N,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let Q=e.update(T),G=T.material;if(Array.isArray(G)){let U=Q.groups;for(let X=0,j=U.length;X<j;X++){let ie=U[X],de=G[ie.materialIndex];if(de&&de.visible){let H=_(T,de,N,S);i.renderBufferDirect(L,null,Q,H,T,ie)}}}else if(G.visible){let U=_(T,G,N,S);i.renderBufferDirect(L,null,Q,U,T,null)}}let k=T.children;for(let Q=0,G=k.length;Q<G;Q++)b(k[Q],A,L,N,S)}}function H0(i,e,t){let n=t.isWebGL2;function s(){let B=!1,De=new Ct,_e=null,re=new Ct(0,0,0,0);return{setMask:function(Se){_e!==Se&&!B&&(i.colorMask(Se,Se,Se,Se),_e=Se)},setLocked:function(Se){B=Se},setClear:function(Se,Ze,dt,Pt,Qe){Qe===!0&&(Se*=Pt,Ze*=Pt,dt*=Pt),De.set(Se,Ze,dt,Pt),re.equals(De)===!1&&(i.clearColor(Se,Ze,dt,Pt),re.copy(De))},reset:function(){B=!1,_e=null,re.set(-1,0,0,0)}}}function r(){let B=!1,De=null,_e=null,re=null;return{setTest:function(Se){Se?Be(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Se){De!==Se&&!B&&(i.depthMask(Se),De=Se)},setFunc:function(Se){if(_e!==Se){switch(Se){case Sd:i.depthFunc(i.NEVER);break;case wd:i.depthFunc(i.ALWAYS);break;case Td:i.depthFunc(i.LESS);break;case da:i.depthFunc(i.LEQUAL);break;case Ed:i.depthFunc(i.EQUAL);break;case Ad:i.depthFunc(i.GEQUAL);break;case Cd:i.depthFunc(i.GREATER);break;case Rd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Se}},setLocked:function(Se){B=Se},setClear:function(Se){re!==Se&&(i.clearDepth(Se),re=Se)},reset:function(){B=!1,De=null,_e=null,re=null}}}function a(){let B=!1,De=null,_e=null,re=null,Se=null,Ze=null,dt=null,Pt=null,Qe=null;return{setTest:function(vt){B||(vt?Be(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(vt){De!==vt&&!B&&(i.stencilMask(vt),De=vt)},setFunc:function(vt,C,Z){(_e!==vt||re!==C||Se!==Z)&&(i.stencilFunc(vt,C,Z),_e=vt,re=C,Se=Z)},setOp:function(vt,C,Z){(Ze!==vt||dt!==C||Pt!==Z)&&(i.stencilOp(vt,C,Z),Ze=vt,dt=C,Pt=Z)},setLocked:function(vt){B=vt},setClear:function(vt){Qe!==vt&&(i.clearStencil(vt),Qe=vt)},reset:function(){B=!1,De=null,_e=null,re=null,Se=null,Ze=null,dt=null,Pt=null,Qe=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,f=new WeakMap,d={},g={},y=new WeakMap,v=[],h=null,p=!1,E=null,_=null,b=null,T=null,A=null,L=null,N=null,S=new it(0,0,0),R=0,k=!1,Q=null,G=null,U=null,X=null,j=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),de=!1,H=0,ce=i.getParameter(i.VERSION);ce.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(ce)[1]),de=H>=1):ce.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),de=H>=2);let I=null,ee={},be=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),fe=new Ct().fromArray(be),He=new Ct().fromArray(me);function Ae(B,De,_e,re){let Se=new Uint8Array(4),Ze=i.createTexture();i.bindTexture(B,Ze),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<_e;dt++)n&&(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)?i.texImage3D(De,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(De+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ze}let Ie={};Ie[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ie[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Be(i.DEPTH_TEST),l.setFunc(da),we(!1),Me(Mc),Be(i.CULL_FACE),oe(ui);function Be(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function Ge(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Ue(B,De){return g[B]!==De?(i.bindFramebuffer(B,De),g[B]=De,n&&(B===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=De),B===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=De)),!0):!1}function D(B,De){let _e=v,re=!1;if(B)if(_e=y.get(De),_e===void 0&&(_e=[],y.set(De,_e)),B.isWebGLMultipleRenderTargets){let Se=B.texture;if(_e.length!==Se.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Ze=0,dt=Se.length;Ze<dt;Ze++)_e[Ze]=i.COLOR_ATTACHMENT0+Ze;_e.length=Se.length,re=!0}}else _e[0]!==i.COLOR_ATTACHMENT0&&(_e[0]=i.COLOR_ATTACHMENT0,re=!0);else _e[0]!==i.BACK&&(_e[0]=i.BACK,re=!0);re&&(t.isWebGL2?i.drawBuffers(_e):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(_e))}function xe(B){return h!==B?(i.useProgram(B),h=B,!0):!1}let se={[Pi]:i.FUNC_ADD,[ld]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};if(n)se[wc]=i.MIN,se[Tc]=i.MAX;else{let B=e.get("EXT_blend_minmax");B!==null&&(se[wc]=B.MIN_EXT,se[Tc]=B.MAX_EXT)}let le={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(B,De,_e,re,Se,Ze,dt,Pt,Qe,vt){if(B===ui){p===!0&&(Ge(i.BLEND),p=!1);return}if(p===!1&&(Be(i.BLEND),p=!0),B!==od){if(B!==E||vt!==k){if((_!==Pi||A!==Pi)&&(i.blendEquation(i.FUNC_ADD),_=Pi,A=Pi),vt)switch(B){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,T=null,L=null,N=null,S.set(0,0,0),R=0,E=B,k=vt}return}Se=Se||De,Ze=Ze||_e,dt=dt||re,(De!==_||Se!==A)&&(i.blendEquationSeparate(se[De],se[Se]),_=De,A=Se),(_e!==b||re!==T||Ze!==L||dt!==N)&&(i.blendFuncSeparate(le[_e],le[re],le[Ze],le[dt]),b=_e,T=re,L=Ze,N=dt),(Pt.equals(S)===!1||Qe!==R)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Qe),S.copy(Pt),R=Qe),E=B,k=!1}function ye(B,De){B.side===fn?Ge(i.CULL_FACE):Be(i.CULL_FACE);let _e=B.side===jt;De&&(_e=!_e),we(_e),B.blending===fs&&B.transparent===!1?oe(ui):oe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),o.setMask(B.colorWrite);let re=B.stencilWrite;c.setTest(re),re&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),nt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(B){Q!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),Q=B)}function Me(B){B!==sd?(Be(i.CULL_FACE),B!==G&&(B===Mc?i.cullFace(i.BACK):B===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),G=B}function Fe(B){B!==U&&(de&&i.lineWidth(B),U=B)}function nt(B,De,_e){B?(Be(i.POLYGON_OFFSET_FILL),(X!==De||j!==_e)&&(i.polygonOffset(De,_e),X=De,j=_e)):Ge(i.POLYGON_OFFSET_FILL)}function xt(B){B?Be(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+ie-1),I!==B&&(i.activeTexture(B),I=B)}function x(B,De,_e){_e===void 0&&(I===null?_e=i.TEXTURE0+ie-1:_e=I);let re=ee[_e];re===void 0&&(re={type:void 0,texture:void 0},ee[_e]=re),(re.type!==B||re.texture!==De)&&(I!==_e&&(i.activeTexture(_e),I=_e),i.bindTexture(B,De||Ie[B]),re.type=B,re.texture=De)}function Y(){let B=ee[I];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(B){fe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),fe.copy(B))}function Xe(B){He.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),He.copy(B))}function Ye(B,De){let _e=f.get(De);_e===void 0&&(_e=new WeakMap,f.set(De,_e));let re=_e.get(B);re===void 0&&(re=i.getUniformBlockIndex(De,B.name),_e.set(B,re))}function Ve(B,De){let re=f.get(De).get(B);u.get(De)!==re&&(i.uniformBlockBinding(De,re,B.__bindingPointIndex),u.set(De,re))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},I=null,ee={},g={},y=new WeakMap,v=[],h=null,p=!1,E=null,_=null,b=null,T=null,A=null,L=null,N=null,S=new it(0,0,0),R=0,k=!1,Q=null,G=null,U=null,X=null,j=null,fe.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Be,disable:Ge,bindFramebuffer:Ue,drawBuffers:D,useProgram:xe,setBlending:oe,setMaterial:ye,setFlipSided:we,setCullFace:Me,setLineWidth:Fe,setPolygonOffset:nt,setScissorTest:xt,activeTexture:P,bindTexture:x,unbindTexture:Y,compressedTexImage2D:pe,compressedTexImage3D:ne,texImage2D:he,texImage3D:rt,updateUBOMapping:Ye,uniformBlockBinding:Ve,texStorage2D:Oe,texStorage3D:et,texSubImage2D:ue,texSubImage3D:Ne,compressedTexSubImage2D:ge,compressedTexSubImage3D:Te,scissor:qe,viewport:Xe,reset:ot}}function G0(i,e,t,n,s,r,a){let o=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,u=s.maxTextureSize,f=s.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),y=new WeakMap,v,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,x){return p?new OffscreenCanvas(P,x):va("canvas")}function _(P,x,Y,pe){let ne=1;if((P.width>pe||P.height>pe)&&(ne=pe/Math.max(P.width,P.height)),ne<1||x===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let ue=x?hl:Math.floor,Ne=ue(ne*P.width),ge=ue(ne*P.height);v===void 0&&(v=E(Ne,ge));let Te=Y?E(Ne,ge):v;return Te.width=Ne,Te.height=ge,Te.getContext("2d").drawImage(P,0,0,Ne,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Ne+"x"+ge+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function b(P){return ih(P.width)&&ih(P.height)}function T(P){return o?!1:P.wrapS!==En||P.wrapT!==En||P.minFilter!==nn&&P.minFilter!==dn}function A(P,x){return P.generateMipmaps&&x&&P.minFilter!==nn&&P.minFilter!==dn}function L(P){i.generateMipmap(P)}function N(P,x,Y,pe,ne=!1){if(o===!1)return x;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue=x;if(x===i.RED&&(Y===i.FLOAT&&(ue=i.R32F),Y===i.HALF_FLOAT&&(ue=i.R16F),Y===i.UNSIGNED_BYTE&&(ue=i.R8)),x===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.R8UI),Y===i.UNSIGNED_SHORT&&(ue=i.R16UI),Y===i.UNSIGNED_INT&&(ue=i.R32UI),Y===i.BYTE&&(ue=i.R8I),Y===i.SHORT&&(ue=i.R16I),Y===i.INT&&(ue=i.R32I)),x===i.RG&&(Y===i.FLOAT&&(ue=i.RG32F),Y===i.HALF_FLOAT&&(ue=i.RG16F),Y===i.UNSIGNED_BYTE&&(ue=i.RG8)),x===i.RGBA){let Ne=ne?ma:wt.getTransfer(pe);Y===i.FLOAT&&(ue=i.RGBA32F),Y===i.HALF_FLOAT&&(ue=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ue=Ne===Lt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function S(P,x,Y){return A(P,Y)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==dn?Math.log2(Math.max(x.width,x.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?x.mipmaps.length:1}function R(P){return P===nn||P===Ec||P===_o?i.NEAREST:i.LINEAR}function k(P){let x=P.target;x.removeEventListener("dispose",k),G(x),x.isVideoTexture&&y.delete(x)}function Q(P){let x=P.target;x.removeEventListener("dispose",Q),X(x)}function G(P){let x=n.get(P);if(x.__webglInit===void 0)return;let Y=P.source,pe=h.get(Y);if(pe){let ne=pe[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&U(P),Object.keys(pe).length===0&&h.delete(Y)}n.remove(P)}function U(P){let x=n.get(P);i.deleteTexture(x.__webglTexture);let Y=P.source,pe=h.get(Y);delete pe[x.__cacheKey],a.memory.textures--}function X(P){let x=P.texture,Y=n.get(P),pe=n.get(x);if(pe.__webglTexture!==void 0&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(Y.__webglFramebuffer[ne]))for(let ue=0;ue<Y.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(Y.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(Y.__webglFramebuffer[ne]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[ne])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ne=0;ne<Y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(Y.__webglFramebuffer[ne]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ne=0;ne<Y.__webglColorRenderbuffer.length;ne++)Y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[ne]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ne=0,ue=x.length;ne<ue;ne++){let Ne=n.get(x[ne]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(x[ne])}n.remove(x),n.remove(P)}let j=0;function ie(){j=0}function de(){let P=j;return P>=l&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l),j+=1,P}function H(P){let x=[];return x.push(P.wrapS),x.push(P.wrapT),x.push(P.wrapR||0),x.push(P.magFilter),x.push(P.minFilter),x.push(P.anisotropy),x.push(P.internalFormat),x.push(P.format),x.push(P.type),x.push(P.generateMipmaps),x.push(P.premultiplyAlpha),x.push(P.flipY),x.push(P.unpackAlignment),x.push(P.colorSpace),x.join()}function ce(P,x){let Y=n.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let pe=P.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Be(Y,P,x);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+x)}function I(P,x){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Be(Y,P,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+x)}function ee(P,x){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Be(Y,P,x);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+x)}function be(P,x){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Ge(Y,P,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+x)}let me={[tr]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},fe={[nn]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Nd]:i.LINEAR_MIPMAP_NEAREST,[nr]:i.LINEAR_MIPMAP_LINEAR},He={[Zd]:i.NEVER,[nf]:i.ALWAYS,[Jd]:i.LESS,[jd]:i.LEQUAL,[Kd]:i.EQUAL,[tf]:i.GEQUAL,[Qd]:i.GREATER,[ef]:i.NOTEQUAL};function Ae(P,x,Y){if(Y?(i.texParameteri(P,i.TEXTURE_WRAP_S,me[x.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,me[x.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,me[x.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[x.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[x.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==En||x.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,R(x.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,R(x.minFilter)),x.minFilter!==nn&&x.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,He[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let pe=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===nn||x.minFilter!==_o&&x.minFilter!==nr||x.type===ci&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===Ni&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(P,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function Ie(P,x){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,x.addEventListener("dispose",k));let pe=x.source,ne=h.get(pe);ne===void 0&&(ne={},h.set(pe,ne));let ue=H(x);if(ue!==P.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ne[ue].usedTimes++;let Ne=ne[P.__cacheKey];Ne!==void 0&&(ne[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&U(x)),P.__cacheKey=ue,P.__webglTexture=ne[ue].texture}return Y}function Be(P,x,Y){let pe=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(pe=i.TEXTURE_3D);let ne=Ie(P,x),ue=x.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+Y);let Ne=n.get(ue);if(ue.version!==Ne.__version||ne===!0){t.activeTexture(i.TEXTURE0+Y);let ge=wt.getPrimaries(wt.workingColorSpace),Te=x.colorSpace===pn?null:wt.getPrimaries(x.colorSpace),Oe=x.colorSpace===pn||ge===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let et=T(x)&&b(x.image)===!1,he=_(x.image,et,!1,u);he=xt(x,he);let rt=b(he)||o,qe=r.convert(x.format,x.colorSpace),Xe=r.convert(x.type),Ye=N(x.internalFormat,qe,Xe,x.colorSpace,x.isVideoTexture);Ae(pe,x,rt);let Ve,ot=x.mipmaps,B=o&&x.isVideoTexture!==!0,De=Ne.__version===void 0||ne===!0,_e=S(x,he,rt);if(x.isDepthTexture)Ye=i.DEPTH_COMPONENT,o?x.type===ci?Ye=i.DEPTH_COMPONENT32F:x.type===li?Ye=i.DEPTH_COMPONENT24:x.type===Ii?Ye=i.DEPTH24_STENCIL8:Ye=i.DEPTH_COMPONENT16:x.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Di&&Ye===i.DEPTH_COMPONENT&&x.type!==Kl&&x.type!==li&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=li,Xe=r.convert(x.type)),x.format===_s&&Ye===i.DEPTH_COMPONENT&&(Ye=i.DEPTH_STENCIL,x.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Ii,Xe=r.convert(x.type))),De&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ye,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ye,he.width,he.height,0,qe,Xe,null));else if(x.isDataTexture)if(ot.length>0&&rt){B&&De&&t.texStorage2D(i.TEXTURE_2D,_e,Ye,ot[0].width,ot[0].height);for(let re=0,Se=ot.length;re<Se;re++)Ve=ot[re],B?t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ve.width,Ve.height,qe,Xe,Ve.data):t.texImage2D(i.TEXTURE_2D,re,Ye,Ve.width,Ve.height,0,qe,Xe,Ve.data);x.generateMipmaps=!1}else B?(De&&t.texStorage2D(i.TEXTURE_2D,_e,Ye,he.width,he.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,qe,Xe,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,he.width,he.height,0,qe,Xe,he.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){B&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ye,ot[0].width,ot[0].height,he.depth);for(let re=0,Se=ot.length;re<Se;re++)Ve=ot[re],x.format!==An?qe!==null?B?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ve.width,Ve.height,he.depth,qe,Ve.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ye,Ve.width,Ve.height,he.depth,0,Ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ve.width,Ve.height,he.depth,qe,Xe,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ye,Ve.width,Ve.height,he.depth,0,qe,Xe,Ve.data)}else{B&&De&&t.texStorage2D(i.TEXTURE_2D,_e,Ye,ot[0].width,ot[0].height);for(let re=0,Se=ot.length;re<Se;re++)Ve=ot[re],x.format!==An?qe!==null?B?t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Ve.width,Ve.height,qe,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ye,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ve.width,Ve.height,qe,Xe,Ve.data):t.texImage2D(i.TEXTURE_2D,re,Ye,Ve.width,Ve.height,0,qe,Xe,Ve.data)}else if(x.isDataArrayTexture)B?(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ye,he.width,he.height,he.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,qe,Xe,he.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,he.width,he.height,he.depth,0,qe,Xe,he.data);else if(x.isData3DTexture)B?(De&&t.texStorage3D(i.TEXTURE_3D,_e,Ye,he.width,he.height,he.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,qe,Xe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,he.width,he.height,he.depth,0,qe,Xe,he.data);else if(x.isFramebufferTexture){if(De)if(B)t.texStorage2D(i.TEXTURE_2D,_e,Ye,he.width,he.height);else{let re=he.width,Se=he.height;for(let Ze=0;Ze<_e;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,Ye,re,Se,0,qe,Xe,null),re>>=1,Se>>=1}}else if(ot.length>0&&rt){B&&De&&t.texStorage2D(i.TEXTURE_2D,_e,Ye,ot[0].width,ot[0].height);for(let re=0,Se=ot.length;re<Se;re++)Ve=ot[re],B?t.texSubImage2D(i.TEXTURE_2D,re,0,0,qe,Xe,Ve):t.texImage2D(i.TEXTURE_2D,re,Ye,qe,Xe,Ve);x.generateMipmaps=!1}else B?(De&&t.texStorage2D(i.TEXTURE_2D,_e,Ye,he.width,he.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,Xe,he)):t.texImage2D(i.TEXTURE_2D,0,Ye,qe,Xe,he);A(x,rt)&&L(pe),Ne.__version=ue.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function Ge(P,x,Y){if(x.image.length!==6)return;let pe=Ie(P,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let ue=n.get(ne);if(ne.version!==ue.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let Ne=wt.getPrimaries(wt.workingColorSpace),ge=x.colorSpace===pn?null:wt.getPrimaries(x.colorSpace),Te=x.colorSpace===pn||Ne===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Oe=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,he=[];for(let re=0;re<6;re++)!Oe&&!et?he[re]=_(x.image[re],!1,!0,c):he[re]=et?x.image[re].image:x.image[re],he[re]=xt(x,he[re]);let rt=he[0],qe=b(rt)||o,Xe=r.convert(x.format,x.colorSpace),Ye=r.convert(x.type),Ve=N(x.internalFormat,Xe,Ye,x.colorSpace),ot=o&&x.isVideoTexture!==!0,B=ue.__version===void 0||pe===!0,De=S(x,rt,qe);Ae(i.TEXTURE_CUBE_MAP,x,qe);let _e;if(Oe){ot&&B&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ve,rt.width,rt.height);for(let re=0;re<6;re++){_e=he[re].mipmaps;for(let Se=0;Se<_e.length;Se++){let Ze=_e[Se];x.format!==An?Xe!==null?ot?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,Ze.width,Ze.height,Xe,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,Ve,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,Ze.width,Ze.height,Xe,Ye,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,Ve,Ze.width,Ze.height,0,Xe,Ye,Ze.data)}}}else{_e=x.mipmaps,ot&&B&&(_e.length>0&&De++,t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ve,he[0].width,he[0].height));for(let re=0;re<6;re++)if(et){ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,he[re].width,he[re].height,Xe,Ye,he[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ve,he[re].width,he[re].height,0,Xe,Ye,he[re].data);for(let Se=0;Se<_e.length;Se++){let dt=_e[Se].image[re].image;ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,dt.width,dt.height,Xe,Ye,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,Ve,dt.width,dt.height,0,Xe,Ye,dt.data)}}else{ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Xe,Ye,he[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ve,Xe,Ye,he[re]);for(let Se=0;Se<_e.length;Se++){let Ze=_e[Se];ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,Xe,Ye,Ze.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,Ve,Xe,Ye,Ze.image[re])}}}A(x,qe)&&L(i.TEXTURE_CUBE_MAP),ue.__version=ne.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function Ue(P,x,Y,pe,ne,ue){let Ne=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),Te=N(Y.internalFormat,Ne,ge,Y.colorSpace);if(!n.get(x).__hasExternalTextures){let et=Math.max(1,x.width>>ue),he=Math.max(1,x.height>>ue);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,Te,et,he,x.depth,0,Ne,ge,null):t.texImage2D(ne,ue,Te,et,he,0,Ne,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Fe(x)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ne,n.get(Y).__webglTexture,0,Me(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ne,n.get(Y).__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(P,x,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),x.depthBuffer&&!x.stencilBuffer){let pe=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||Fe(x)){let ne=x.depthTexture;ne&&ne.isDepthTexture&&(ne.type===ci?pe=i.DEPTH_COMPONENT32F:ne.type===li&&(pe=i.DEPTH_COMPONENT24));let ue=Me(x);Fe(x)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,pe,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,pe,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,pe,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(x.depthBuffer&&x.stencilBuffer){let pe=Me(x);Y&&Fe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,i.DEPTH24_STENCIL8,x.width,x.height):Fe(x)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let pe=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let ne=0;ne<pe.length;ne++){let ue=pe[ne],Ne=r.convert(ue.format,ue.colorSpace),ge=r.convert(ue.type),Te=N(ue.internalFormat,Ne,ge,ue.colorSpace),Oe=Me(x);Y&&Fe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Te,x.width,x.height):Fe(x)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Te,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Te,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(P,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ce(x.depthTexture,0);let pe=n.get(x.depthTexture).__webglTexture,ne=Me(x);if(x.depthTexture.format===Di)Fe(x)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(x.depthTexture.format===_s)Fe(x)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function se(P){let x=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!x.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");xe(x.__webglFramebuffer,P)}else if(Y){x.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[pe]),x.__webglDepthbuffer[pe]=i.createRenderbuffer(),D(x.__webglDepthbuffer[pe],P,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),D(x.__webglDepthbuffer,P,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(P,x,Y){let pe=n.get(P);x!==void 0&&Ue(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&se(P)}function oe(P){let x=P.texture,Y=n.get(P),pe=n.get(x);P.addEventListener("dispose",Q),P.isWebGLMultipleRenderTargets!==!0&&(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=x.version,a.memory.textures++);let ne=P.isWebGLCubeRenderTarget===!0,ue=P.isWebGLMultipleRenderTargets===!0,Ne=b(P)||o;if(ne){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(o&&x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let Te=0;Te<x.mipmaps.length;Te++)Y.__webglFramebuffer[ge][Te]=i.createFramebuffer()}else Y.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<x.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ue)if(s.drawBuffers){let ge=P.texture;for(let Te=0,Oe=ge.length;Te<Oe;Te++){let et=n.get(ge[Te]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&Fe(P)===!1){let ge=ue?x:[x];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<ge.length;Te++){let Oe=ge[Te];Y.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);let et=r.convert(Oe.format,Oe.colorSpace),he=r.convert(Oe.type),rt=N(Oe.internalFormat,et,he,Oe.colorSpace,P.isXRRenderTarget===!0),qe=Me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),D(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,x,Ne);for(let ge=0;ge<6;ge++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)Ue(Y.__webglFramebuffer[ge][Te],P,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Te);else Ue(Y.__webglFramebuffer[ge],P,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);A(x,Ne)&&L(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){let ge=P.texture;for(let Te=0,Oe=ge.length;Te<Oe;Te++){let et=ge[Te],he=n.get(et);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Ae(i.TEXTURE_2D,et,Ne),Ue(Y.__webglFramebuffer,P,et,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),A(et,Ne)&&L(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,pe.__webglTexture),Ae(ge,x,Ne),o&&x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)Ue(Y.__webglFramebuffer[Te],P,x,i.COLOR_ATTACHMENT0,ge,Te);else Ue(Y.__webglFramebuffer,P,x,i.COLOR_ATTACHMENT0,ge,0);A(x,Ne)&&L(ge),t.unbindTexture()}P.depthBuffer&&se(P)}function ye(P){let x=b(P)||o,Y=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let pe=0,ne=Y.length;pe<ne;pe++){let ue=Y[pe];if(A(ue,x)){let Ne=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ge=n.get(ue).__webglTexture;t.bindTexture(Ne,ge),L(Ne),t.unbindTexture()}}}function we(P){if(o&&P.samples>0&&Fe(P)===!1){let x=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],Y=P.width,pe=P.height,ne=i.COLOR_BUFFER_BIT,ue=[],Ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(P),Te=P.isWebGLMultipleRenderTargets===!0;if(Te)for(let Oe=0;Oe<x.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Oe=0;Oe<x.length;Oe++){ue.push(i.COLOR_ATTACHMENT0+Oe),P.depthBuffer&&ue.push(Ne);let et=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(et===!1&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Te&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Oe]),et===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ne]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ne])),Te){let he=n.get(x[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,ne,i.NEAREST),g&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Oe=0;Oe<x.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Oe]);let et=n.get(x[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function Me(P){return Math.min(f,P.samples)}function Fe(P){let x=n.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function nt(P){let x=a.render.frame;y.get(P)!==x&&(y.set(P,x),P.update())}function xt(P,x){let Y=P.colorSpace,pe=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===ll||Y!==qn&&Y!==pn&&(wt.getTransfer(Y)===Lt?o===!1?e.has("EXT_sRGB")===!0&&pe===An?(P.format=ll,P.minFilter=dn,P.generateMipmaps=!1):x=xa.sRGBToLinear(x):(pe!==An||ne!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),x}this.allocateTextureUnit=de,this.resetTextureUnits=ie,this.setTexture2D=ce,this.setTexture2DArray=I,this.setTexture3D=ee,this.setTextureCube=be,this.rebindTextures=le,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Fe}function W0(i,e,t){let n=t.isWebGL2;function s(r,a=pn){let o,l=wt.getTransfer(a);if(r===fi)return i.UNSIGNED_BYTE;if(r===hu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Od)return i.BYTE;if(r===kd)return i.SHORT;if(r===Kl)return i.UNSIGNED_SHORT;if(r===cu)return i.INT;if(r===li)return i.UNSIGNED_INT;if(r===ci)return i.FLOAT;if(r===Ni)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Bd)return i.ALPHA;if(r===An)return i.RGBA;if(r===zd)return i.LUMINANCE;if(r===Vd)return i.LUMINANCE_ALPHA;if(r===Di)return i.DEPTH_COMPONENT;if(r===_s)return i.DEPTH_STENCIL;if(r===ll)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Hd)return i.RED;if(r===du)return i.RED_INTEGER;if(r===Gd)return i.RG;if(r===fu)return i.RG_INTEGER;if(r===pu)return i.RGBA_INTEGER;if(r===vo||r===xo||r===Mo||r===bo)if(l===Lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ac||r===Cc||r===Rc||r===Pc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Rc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lc||r===Ic)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Lc)return l===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ic)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dc||r===Uc||r===Fc||r===Nc||r===Oc||r===kc||r===Bc||r===zc||r===Vc||r===Hc||r===Gc||r===Wc||r===$c||r===Xc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Dc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Uc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Fc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$c)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===So||r===qc||r===Yc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===So)return l===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$d||r===Zc||r===Jc||r===Kc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===So)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Zc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ii?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Sl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let h=t.getJointPose(v,n),p=this._getHandJoint(c,v);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,y=.005;c.inputState.pinching&&d>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wl=class extends gn{constructor(e,t,n,s,r,a,o,l,c,u){if(u=u!==void 0?u:Di,u!==Di&&u!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Di&&(n=li),n===void 0&&u===_s&&(n=Ii),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tl=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,g=null,y=null,v=t.getContextAttributes(),h=null,p=null,E=[],_=[],b=new Kt;b.layers.enable(1),b.viewport=new Ct;let T=new Kt;T.layers.enable(2),T.viewport=new Ct;let A=[b,T],L=new Sl;L.layers.enable(1),L.layers.enable(2);let N=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let ee=E[I];return ee===void 0&&(ee=new js,E[I]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(I){let ee=E[I];return ee===void 0&&(ee=new js,E[I]=ee),ee.getGripSpace()},this.getHand=function(I){let ee=E[I];return ee===void 0&&(ee=new js,E[I]=ee),ee.getHandSpace()};function R(I){let ee=_.indexOf(I.inputSource);if(ee===-1)return;let be=E[ee];be!==void 0&&(be.update(I.inputSource,I.frame,c||a),be.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let I=0;I<E.length;I++){let ee=_[I];ee!==null&&(_[I]=null,E[I].disconnect(ee))}N=null,S=null,e.setRenderTarget(h),g=null,d=null,f=null,s=null,p=null,ce.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:g}),p=new Cn(g.framebufferWidth,g.framebufferHeight,{format:An,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ee=null,be=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?_s:Di,be=v.stencil?Ii:li);let fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(fe),s.updateRenderState({layers:[d]}),p=new Cn(d.textureWidth,d.textureHeight,{format:An,type:fi,depthTexture:new wl(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let He=e.properties.get(p);He.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Q(I){for(let ee=0;ee<I.removed.length;ee++){let be=I.removed[ee],me=_.indexOf(be);me>=0&&(_[me]=null,E[me].disconnect(be))}for(let ee=0;ee<I.added.length;ee++){let be=I.added[ee],me=_.indexOf(be);if(me===-1){for(let He=0;He<E.length;He++)if(He>=_.length){_.push(be),me=He;break}else if(_[He]===null){_[He]=be,me=He;break}if(me===-1)break}let fe=E[me];fe&&fe.connect(be)}}let G=new F,U=new F;function X(I,ee,be){G.setFromMatrixPosition(ee.matrixWorld),U.setFromMatrixPosition(be.matrixWorld);let me=G.distanceTo(U),fe=ee.projectionMatrix.elements,He=be.projectionMatrix.elements,Ae=fe[14]/(fe[10]-1),Ie=fe[14]/(fe[10]+1),Be=(fe[9]+1)/fe[5],Ge=(fe[9]-1)/fe[5],Ue=(fe[8]-1)/fe[0],D=(He[8]+1)/He[0],xe=Ae*Ue,se=Ae*D,le=me/(-Ue+D),oe=le*-Ue;ee.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(oe),I.translateZ(le),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let ye=Ae+le,we=Ie+le,Me=xe-oe,Fe=se+(me-oe),nt=Be*Ie/we*ye,xt=Ge*Ie/we*ye;I.projectionMatrix.makePerspective(Me,Fe,nt,xt,ye,we),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function j(I,ee){ee===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(ee.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;L.near=T.near=b.near=I.near,L.far=T.far=b.far=I.far,(N!==L.near||S!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,S=L.far);let ee=I.parent,be=L.cameras;j(L,ee);for(let me=0;me<be.length;me++)j(be[me],ee);be.length===2?X(L,b,T):L.projectionMatrix.copy(b.projectionMatrix),ie(I,L,ee)};function ie(I,ee,be){be===null?I.matrix.copy(ee.matrixWorld):(I.matrix.copy(be.matrixWorld),I.matrix.invert(),I.matrix.multiply(ee.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(ee.projectionMatrix),I.projectionMatrixInverse.copy(ee.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=cl*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=I)};let de=null;function H(I,ee){if(u=ee.getViewerPose(c||a),y=ee,u!==null){let be=u.views;g!==null&&(e.setRenderTargetFramebuffer(p,g.framebuffer),e.setRenderTarget(p));let me=!1;be.length!==L.cameras.length&&(L.cameras.length=0,me=!0);for(let fe=0;fe<be.length;fe++){let He=be[fe],Ae=null;if(g!==null)Ae=g.getViewport(He);else{let Be=f.getViewSubImage(d,He);Ae=Be.viewport,fe===0&&(e.setRenderTargetTextures(p,Be.colorTexture,d.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(p))}let Ie=A[fe];Ie===void 0&&(Ie=new Kt,Ie.layers.enable(fe),Ie.viewport=new Ct,A[fe]=Ie),Ie.matrix.fromArray(He.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(He.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),fe===0&&(L.matrix.copy(Ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),me===!0&&L.cameras.push(Ie)}}for(let be=0;be<E.length;be++){let me=_[be],fe=E[be];me!==null&&fe!==void 0&&fe.update(me,ee,c||a)}de&&de(I,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),y=null}let ce=new xu;ce.setAnimationLoop(H),this.setAnimationLoop=function(I){de=I},this.dispose=function(){}}};function X0(i,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function n(h,p){p.color.getRGB(h.fogColor.value,vu(i)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function s(h,p,E,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(h,p):p.isMeshToonMaterial?(r(h,p),f(h,p)):p.isMeshPhongMaterial?(r(h,p),u(h,p)):p.isMeshStandardMaterial?(r(h,p),d(h,p),p.isMeshPhysicalMaterial&&g(h,p,b)):p.isMeshMatcapMaterial?(r(h,p),y(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),v(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(a(h,p),p.isLineDashedMaterial&&o(h,p)):p.isPointsMaterial?l(h,p,E,_):p.isSpriteMaterial?c(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===jt&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===jt&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);let E=e.get(p).envMap;if(E&&(h.envMap.value=E,h.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap){h.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;h.lightMapIntensity.value=p.lightMapIntensity*_,t(p.lightMap,h.lightMapTransform)}p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function a(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function o(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function l(h,p,E,_){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*E,h.scale.value=_*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function c(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function u(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function f(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function d(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),e.get(p).envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function g(h,p,E){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&h.clearcoatNormalScale.value.negate())),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=E.texture,h.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function y(h,p){p.matcap&&(h.matcap.value=p.matcap)}function v(h,p){let E=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(E.matrixWorld),h.nearDistance.value=E.shadow.camera.near,h.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,_){let b=_.program;n.uniformBlockBinding(E,b)}function c(E,_){let b=s[E.id];b===void 0&&(y(E),b=u(E),s[E.id]=b,E.addEventListener("dispose",h));let T=_.program;n.updateUBOMapping(E,T);let A=e.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function u(E){let _=f();E.__bindingPointIndex=_;let b=i.createBuffer(),T=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=s[E.id],b=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,L=b.length;A<L;A++){let N=b[A];if(g(N,A,T)===!0){let S=N.__offset,R=Array.isArray(N.value)?N.value:[N.value],k=0;for(let Q=0;Q<R.length;Q++){let G=R[Q],U=v(G);typeof G=="number"?(N.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,S+k,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=G.elements[0],N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=G.elements[0],N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=G.elements[0]):(G.toArray(N.__data,k),k+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,N.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,_,b){let T=E.value;if(b[_]===void 0){if(typeof T=="number")b[_]=T;else{let A=Array.isArray(T)?T:[T],L=[];for(let N=0;N<A.length;N++)L.push(A[N].clone());b[_]=L}return!0}else if(typeof T=="number"){if(b[_]!==T)return b[_]=T,!0}else{let A=Array.isArray(b[_])?b[_]:[b[_]],L=Array.isArray(T)?T:[T];for(let N=0;N<A.length;N++){let S=A[N];if(S.equals(L[N])===!1)return S.copy(L[N]),!0}}return!1}function y(E){let _=E.uniforms,b=0,T=16,A=0;for(let L=0,N=_.length;L<N;L++){let S=_[L],R={boundary:0,storage:0},k=Array.isArray(S.value)?S.value:[S.value];for(let Q=0,G=k.length;Q<G;Q++){let U=k[Q],X=v(U);R.boundary+=X.boundary,R.storage+=X.storage}if(S.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=b,L>0){A=b%T;let Q=T-A;A!==0&&Q-R.boundary<0&&(b+=T-A,S.__offset=b)}b+=R.storage}return A=b%T,A>0&&(b+=T-A),E.__size=b,E.__cache={},this}function v(E){let _={boundary:0,storage:0};return typeof E=="number"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function h(E){let _=E.target;_.removeEventListener("dispose",h);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var rr=class{constructor(e={}){let{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let g=new Uint32Array(4),y=new Int32Array(4),v=null,h=null,p=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this._useLegacyLights=!1,this.toneMapping=di,this.toneMappingExposure=1;let _=this,b=!1,T=0,A=0,L=null,N=-1,S=null,R=new Ct,k=new Ct,Q=null,G=new it(0),U=0,X=t.width,j=t.height,ie=1,de=null,H=null,ce=new Ct(0,0,X,j),I=new Ct(0,0,X,j),ee=!1,be=new sr,me=!1,fe=!1,He=null,Ae=new Mt,Ie=new ve,Be=new F,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ue(){return L===null?ie:1}let D=n;function xe(w,z){for(let V=0;V<w.length;V++){let W=w[V],q=t.getContext(W,z);if(q!==null)return q}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r158"),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",De,!1),D===null){let z=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&z.shift(),D=xe(z,w),D===null)throw xe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let se,le,oe,ye,we,Me,Fe,nt,xt,P,x,Y,pe,ne,ue,Ne,ge,Te,Oe,et,he,rt,qe,Xe;function Ye(){se=new fg(D),le=new og(D,se,e),se.init(le),rt=new W0(D,se,le),oe=new H0(D,se,le),ye=new gg(D),we=new P0,Me=new G0(D,se,oe,we,le,rt,ye),Fe=new cg(_),nt=new dg(_),xt=new Ef(D,le),qe=new rg(D,se,xt,le),P=new pg(D,xt,ye,qe),x=new xg(D,P,xt,ye),Oe=new vg(D,le,Me),Ne=new lg(we),Y=new R0(_,Fe,nt,se,le,qe,Ne),pe=new X0(_,we),ne=new I0,ue=new k0(se,le),Te=new sg(_,Fe,nt,oe,x,d,l),ge=new V0(_,x,le),Xe=new q0(D,ye,le,oe),et=new ag(D,se,ye,le),he=new mg(D,se,ye,le),ye.programs=Y.programs,_.capabilities=le,_.extensions=se,_.properties=we,_.renderLists=ne,_.shadowMap=ge,_.state=oe,_.info=ye}Ye();let Ve=new Tl(_,D);this.xr=Ve,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(w){w!==void 0&&(ie=w,this.setSize(X,j,!1))},this.getSize=function(w){return w.set(X,j)},this.setSize=function(w,z,V=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,j=z,t.width=Math.floor(w*ie),t.height=Math.floor(z*ie),V===!0&&(t.style.width=w+"px",t.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(X*ie,j*ie).floor()},this.setDrawingBufferSize=function(w,z,V){X=w,j=z,ie=V,t.width=Math.floor(w*V),t.height=Math.floor(z*V),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,z,V,W){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,z,V,W),oe.viewport(R.copy(ce).multiplyScalar(ie).floor())},this.getScissor=function(w){return w.copy(I)},this.setScissor=function(w,z,V,W){w.isVector4?I.set(w.x,w.y,w.z,w.w):I.set(w,z,V,W),oe.scissor(k.copy(I).multiplyScalar(ie).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){oe.setScissorTest(ee=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){H=w},this.getClearColor=function(w){return w.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(w=!0,z=!0,V=!0){let W=0;if(w){let q=!1;if(L!==null){let Ce=L.texture.format;q=Ce===pu||Ce===fu||Ce===du}if(q){let Ce=L.texture.type,Pe=Ce===fi||Ce===li||Ce===Kl||Ce===Ii||Ce===hu||Ce===uu,m=Te.getClearColor(),M=Te.getClearAlpha(),O=m.r,$=m.g,ae=m.b;Pe?(g[0]=O,g[1]=$,g[2]=ae,g[3]=M,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=O,y[1]=$,y[2]=ae,y[3]=M,D.clearBufferiv(D.COLOR,0,y))}else W|=D.COLOR_BUFFER_BIT}z&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ne.dispose(),ue.dispose(),we.dispose(),Fe.dispose(),nt.dispose(),x.dispose(),qe.dispose(),Xe.dispose(),Y.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",Qe),Ve.removeEventListener("sessionend",vt),He&&(He.dispose(),He=null),C.stop()};function ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=ye.autoReset,z=ge.enabled,V=ge.autoUpdate,W=ge.needsUpdate,q=ge.type;Ye(),ye.autoReset=w,ge.enabled=z,ge.autoUpdate=V,ge.needsUpdate=W,ge.type=q}function De(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let z=w.target;z.removeEventListener("dispose",_e),re(z)}function re(w){Se(w),we.remove(w)}function Se(w){let z=we.get(w).programs;z!==void 0&&(z.forEach(function(V){Y.releaseProgram(V)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,V,W,q,Ce){z===null&&(z=Ge);let Pe=q.isMesh&&q.matrixWorld.determinant()<0,m=$e(w,z,V,W,q);oe.setMaterial(W,Pe);let M=V.index,O=1;if(W.wireframe===!0){if(M=P.getWireframeAttribute(V),M===void 0)return;O=2}let $=V.drawRange,ae=V.attributes.position,ke=$.start*O,Ke=($.start+$.count)*O;Ce!==null&&(ke=Math.max(ke,Ce.start*O),Ke=Math.min(Ke,(Ce.start+Ce.count)*O)),M!==null?(ke=Math.max(ke,0),Ke=Math.min(Ke,M.count)):ae!=null&&(ke=Math.max(ke,0),Ke=Math.min(Ke,ae.count));let tt=Ke-ke;if(tt<0||tt===1/0)return;qe.setup(q,W,m,V,M);let bt,mt=et;if(M!==null&&(bt=xt.get(M),mt=he,mt.setIndex(bt)),q.isMesh)W.wireframe===!0?(oe.setLineWidth(W.wireframeLinewidth*Ue()),mt.setMode(D.LINES)):mt.setMode(D.TRIANGLES);else if(q.isLine){let at=W.linewidth;at===void 0&&(at=1),oe.setLineWidth(at*Ue()),q.isLineSegments?mt.setMode(D.LINES):q.isLineLoop?mt.setMode(D.LINE_LOOP):mt.setMode(D.LINE_STRIP)}else q.isPoints?mt.setMode(D.POINTS):q.isSprite&&mt.setMode(D.TRIANGLES);if(q.isInstancedMesh)mt.renderInstances(ke,tt,q.count);else if(V.isInstancedBufferGeometry){let at=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,at);mt.renderInstances(ke,tt,St)}else mt.render(ke,tt)};function Ze(w,z,V){w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,ze(w,z,V),w.side=mi,w.needsUpdate=!0,ze(w,z,V),w.side=fn):ze(w,z,V)}this.compile=function(w,z,V=null){V===null&&(V=w),h=ue.get(V),h.init(),E.push(h),V.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),w!==V&&w.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),h.setupLights(_._useLegacyLights);let W=new Set;return w.traverse(function(q){let Ce=q.material;if(Ce)if(Array.isArray(Ce))for(let Pe=0;Pe<Ce.length;Pe++){let m=Ce[Pe];Ze(m,V,q),W.add(m)}else Ze(Ce,V,q),W.add(Ce)}),E.pop(),h=null,W},this.compileAsync=function(w,z,V=null){let W=this.compile(w,z,V);return new Promise(q=>{function Ce(){if(W.forEach(function(Pe){we.get(Pe).currentProgram.isReady()&&W.delete(Pe)}),W.size===0){q(w);return}setTimeout(Ce,10)}se.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let dt=null;function Pt(w){dt&&dt(w)}function Qe(){C.stop()}function vt(){C.start()}let C=new xu;C.setAnimationLoop(Pt),typeof self<"u"&&C.setContext(self),this.setAnimationLoop=function(w){dt=w,Ve.setAnimationLoop(w),w===null?C.stop():C.start()},Ve.addEventListener("sessionstart",Qe),Ve.addEventListener("sessionend",vt),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(z),z=Ve.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,L),h=ue.get(w,E.length),h.init(),E.push(h),Ae.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),be.setFromProjectionMatrix(Ae),fe=this.localClippingEnabled,me=Ne.init(this.clippingPlanes,fe),v=ne.get(w,p.length),v.init(),p.push(v),Z(w,z,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(de,H),this.info.render.frame++,me===!0&&Ne.beginShadows();let V=h.state.shadowsArray;if(ge.render(V,w,z),me===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),Te.render(v,w),h.setupLights(_._useLegacyLights),z.isArrayCamera){let W=z.cameras;for(let q=0,Ce=W.length;q<Ce;q++){let Pe=W[q];K(v,w,Pe,Pe.viewport)}}else K(v,w,z);L!==null&&(Me.updateMultisampleRenderTarget(L),Me.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(_,w,z),qe.resetDefaultState(),N=-1,S=null,E.pop(),E.length>0?h=E[E.length-1]:h=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Z(w,z,V,W){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||be.intersectsSprite(w)){W&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ae);let Pe=x.update(w),m=w.material;m.visible&&v.push(w,Pe,m,V,Be.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||be.intersectsObject(w))){let Pe=x.update(w),m=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Be.copy(Pe.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Ae)),Array.isArray(m)){let M=Pe.groups;for(let O=0,$=M.length;O<$;O++){let ae=M[O],ke=m[ae.materialIndex];ke&&ke.visible&&v.push(w,Pe,ke,V,Be.z,ae)}}else m.visible&&v.push(w,Pe,m,V,Be.z,null)}}let Ce=w.children;for(let Pe=0,m=Ce.length;Pe<m;Pe++)Z(Ce[Pe],z,V,W)}function K(w,z,V,W){let q=w.opaque,Ce=w.transmissive,Pe=w.transparent;h.setupLightsView(V),me===!0&&Ne.setGlobalState(_.clippingPlanes,V),Ce.length>0&&te(q,Ce,z,V),W&&oe.viewport(R.copy(W)),q.length>0&&J(q,z,V),Ce.length>0&&J(Ce,z,V),Pe.length>0&&J(Pe,z,V),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function te(w,z,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let Ce=le.isWebGL2;He===null&&(He=new Cn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")?Ni:fi,minFilter:nr,samples:Ce?4:0})),_.getDrawingBufferSize(Ie),Ce?He.setSize(Ie.x,Ie.y):He.setSize(hl(Ie.x),hl(Ie.y));let Pe=_.getRenderTarget();_.setRenderTarget(He),_.getClearColor(G),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let m=_.toneMapping;_.toneMapping=di,J(w,V,W),Me.updateMultisampleRenderTarget(He),Me.updateRenderTargetMipmap(He);let M=!1;for(let O=0,$=z.length;O<$;O++){let ae=z[O],ke=ae.object,Ke=ae.geometry,tt=ae.material,bt=ae.group;if(tt.side===fn&&ke.layers.test(W.layers)){let mt=tt.side;tt.side=jt,tt.needsUpdate=!0,Re(ke,V,W,Ke,tt,bt),tt.side=mt,tt.needsUpdate=!0,M=!0}}M===!0&&(Me.updateMultisampleRenderTarget(He),Me.updateRenderTargetMipmap(He)),_.setRenderTarget(Pe),_.setClearColor(G,U),_.toneMapping=m}function J(w,z,V){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Ce=w.length;q<Ce;q++){let Pe=w[q],m=Pe.object,M=Pe.geometry,O=W===null?Pe.material:W,$=Pe.group;m.layers.test(V.layers)&&Re(m,z,V,M,O,$)}}function Re(w,z,V,W,q,Ce){w.onBeforeRender(_,z,V,W,q,Ce),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(_,z,V,W,w,Ce),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=jt,q.needsUpdate=!0,_.renderBufferDirect(V,z,W,q,w,Ce),q.side=mi,q.needsUpdate=!0,_.renderBufferDirect(V,z,W,q,w,Ce),q.side=fn):_.renderBufferDirect(V,z,W,q,w,Ce),w.onAfterRender(_,z,V,W,q,Ce)}function ze(w,z,V){z.isScene!==!0&&(z=Ge);let W=we.get(w),q=h.state.lights,Ce=h.state.shadowsArray,Pe=q.state.version,m=Y.getParameters(w,q.state,Ce,z,V),M=Y.getProgramCacheKey(m),O=W.programs;W.environment=w.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(w.isMeshStandardMaterial?nt:Fe).get(w.envMap||W.environment),O===void 0&&(w.addEventListener("dispose",_e),O=new Map,W.programs=O);let $=O.get(M);if($!==void 0){if(W.currentProgram===$&&W.lightsStateVersion===Pe)return We(w,m),$}else m.uniforms=Y.getUniforms(w),w.onBuild(V,m,_),w.onBeforeCompile(m,_),$=Y.acquireProgram(m,M),O.set(M,$),W.uniforms=m.uniforms;let ae=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ae.clippingPlanes=Ne.uniform),We(w,m),W.needsLights=Je(w),W.lightsStateVersion=Pe,W.needsLights&&(ae.ambientLightColor.value=q.state.ambient,ae.lightProbe.value=q.state.probe,ae.directionalLights.value=q.state.directional,ae.directionalLightShadows.value=q.state.directionalShadow,ae.spotLights.value=q.state.spot,ae.spotLightShadows.value=q.state.spotShadow,ae.rectAreaLights.value=q.state.rectArea,ae.ltc_1.value=q.state.rectAreaLTC1,ae.ltc_2.value=q.state.rectAreaLTC2,ae.pointLights.value=q.state.point,ae.pointLightShadows.value=q.state.pointShadow,ae.hemisphereLights.value=q.state.hemi,ae.directionalShadowMap.value=q.state.directionalShadowMap,ae.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ae.spotShadowMap.value=q.state.spotShadowMap,ae.spotLightMatrix.value=q.state.spotLightMatrix,ae.spotLightMap.value=q.state.spotLightMap,ae.pointShadowMap.value=q.state.pointShadowMap,ae.pointShadowMatrix.value=q.state.pointShadowMatrix),W.currentProgram=$,W.uniformsList=null,$}function je(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function We(w,z){let V=we.get(w);V.outputColorSpace=z.outputColorSpace,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function $e(w,z,V,W,q){z.isScene!==!0&&(z=Ge),Me.resetTextureUnits();let Ce=z.fog,Pe=W.isMeshStandardMaterial?z.environment:null,m=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:qn,M=(W.isMeshStandardMaterial?nt:Fe).get(W.envMap||Pe),O=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,$=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ae=!!V.morphAttributes.position,ke=!!V.morphAttributes.normal,Ke=!!V.morphAttributes.color,tt=di;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(tt=_.toneMapping);let bt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=bt!==void 0?bt.length:0,at=we.get(W),St=h.state.lights;if(me===!0&&(fe===!0||w!==S)){let Dt=w===S&&W.id===N;Ne.setState(W,w,Dt)}let ft=!1;W.version===at.__version?(at.needsLights&&at.lightsStateVersion!==St.state.version||at.outputColorSpace!==m||q.isInstancedMesh&&at.instancing===!1||!q.isInstancedMesh&&at.instancing===!0||q.isSkinnedMesh&&at.skinning===!1||!q.isSkinnedMesh&&at.skinning===!0||q.isInstancedMesh&&at.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&at.instancingColor===!1&&q.instanceColor!==null||at.envMap!==M||W.fog===!0&&at.fog!==Ce||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ne.numPlanes||at.numIntersection!==Ne.numIntersection)||at.vertexAlphas!==O||at.vertexTangents!==$||at.morphTargets!==ae||at.morphNormals!==ke||at.morphColors!==Ke||at.toneMapping!==tt||le.isWebGL2===!0&&at.morphTargetsCount!==mt)&&(ft=!0):(ft=!0,at.__version=W.version);let ht=at.currentProgram;ft===!0&&(ht=ze(W,z,q));let Ft=!1,pt=!1,ct=!1,gt=ht.getUniforms(),Et=at.uniforms;if(oe.useProgram(ht.program)&&(Ft=!0,pt=!0,ct=!0),W.id!==N&&(N=W.id,pt=!0),Ft||S!==w){gt.setValue(D,"projectionMatrix",w.projectionMatrix),gt.setValue(D,"viewMatrix",w.matrixWorldInverse);let Dt=gt.map.cameraPosition;Dt!==void 0&&Dt.setValue(D,Be.setFromMatrixPosition(w.matrixWorld)),le.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,pt=!0,ct=!0)}if(q.isSkinnedMesh){gt.setOptional(D,q,"bindMatrix"),gt.setOptional(D,q,"bindMatrixInverse");let Dt=q.skeleton;Dt&&(le.floatVertexTextures?(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(D,"boneTexture",Dt.boneTexture,Me),gt.setValue(D,"boneTextureSize",Dt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let qt=V.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0&&le.isWebGL2===!0)&&Oe.update(q,V,ht),(pt||at.receiveShadow!==q.receiveShadow)&&(at.receiveShadow=q.receiveShadow,gt.setValue(D,"receiveShadow",q.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Et.envMap.value=M,Et.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1),pt&&(gt.setValue(D,"toneMappingExposure",_.toneMappingExposure),at.needsLights&&Ee(Et,ct),Ce&&W.fog===!0&&pe.refreshFogUniforms(Et,Ce),pe.refreshMaterialUniforms(Et,W,ie,j,He),ms.upload(D,je(at),Et,Me)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ms.upload(D,je(at),Et,Me),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(D,"center",q.center),gt.setValue(D,"modelViewMatrix",q.modelViewMatrix),gt.setValue(D,"normalMatrix",q.normalMatrix),gt.setValue(D,"modelMatrix",q.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Dt=W.uniformsGroups;for(let Yt=0,ti=Dt.length;Yt<ti;Yt++)if(le.isWebGL2){let ni=Dt[Yt];Xe.update(ni,ht),Xe.bind(ni,ht)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ht}function Ee(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Je(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,z,V){we.get(w.texture).__webglTexture=z,we.get(w.depthTexture).__webglTexture=V;let W=we.get(w);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,z){let V=we.get(w);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,V=0){L=w,T=z,A=V;let W=!0,q=null,Ce=!1,Pe=!1;if(w){let M=we.get(w);M.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(D.FRAMEBUFFER,null),W=!1):M.__webglFramebuffer===void 0?Me.setupRenderTarget(w):M.__hasExternalTextures&&Me.rebindTextures(w,we.get(w.texture).__webglTexture,we.get(w.depthTexture).__webglTexture);let O=w.texture;(O.isData3DTexture||O.isDataArrayTexture||O.isCompressedArrayTexture)&&(Pe=!0);let $=we.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($[z])?q=$[z][V]:q=$[z],Ce=!0):le.isWebGL2&&w.samples>0&&Me.useMultisampledRTT(w)===!1?q=we.get(w).__webglMultisampledFramebuffer:Array.isArray($)?q=$[V]:q=$,R.copy(w.viewport),k.copy(w.scissor),Q=w.scissorTest}else R.copy(ce).multiplyScalar(ie).floor(),k.copy(I).multiplyScalar(ie).floor(),Q=ee;if(oe.bindFramebuffer(D.FRAMEBUFFER,q)&&le.drawBuffers&&W&&oe.drawBuffers(w,q),oe.viewport(R),oe.scissor(k),oe.setScissorTest(Q),Ce){let M=we.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,M.__webglTexture,V)}else if(Pe){let M=we.get(w.texture),O=z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,M.__webglTexture,V||0,O)}N=-1},this.readRenderTargetPixels=function(w,z,V,W,q,Ce,Pe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let m=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(m=m[Pe]),m){oe.bindFramebuffer(D.FRAMEBUFFER,m);try{let M=w.texture,O=M.format,$=M.type;if(O!==An&&rt.convert(O)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ae=$===Ni&&(se.has("EXT_color_buffer_half_float")||le.isWebGL2&&se.has("EXT_color_buffer_float"));if($!==fi&&rt.convert($)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!($===ci&&(le.isWebGL2||se.has("OES_texture_float")||se.has("WEBGL_color_buffer_float")))&&!ae){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-W&&V>=0&&V<=w.height-q&&D.readPixels(z,V,W,q,rt.convert(O),rt.convert($),Ce)}finally{let M=L!==null?we.get(L).__webglFramebuffer:null;oe.bindFramebuffer(D.FRAMEBUFFER,M)}}},this.copyFramebufferToTexture=function(w,z,V=0){let W=Math.pow(2,-V),q=Math.floor(z.image.width*W),Ce=Math.floor(z.image.height*W);Me.setTexture2D(z,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,w.x,w.y,q,Ce),oe.unbindTexture()},this.copyTextureToTexture=function(w,z,V,W=0){let q=z.image.width,Ce=z.image.height,Pe=rt.convert(V.format),m=rt.convert(V.type);Me.setTexture2D(V,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment),z.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,W,w.x,w.y,q,Ce,Pe,m,z.image.data):z.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,W,w.x,w.y,z.mipmaps[0].width,z.mipmaps[0].height,Pe,z.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,W,w.x,w.y,Pe,m,z.image),W===0&&V.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(w,z,V,W,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ce=w.max.x-w.min.x+1,Pe=w.max.y-w.min.y+1,m=w.max.z-w.min.z+1,M=rt.convert(W.format),O=rt.convert(W.type),$;if(W.isData3DTexture)Me.setTexture3D(W,0),$=D.TEXTURE_3D;else if(W.isDataArrayTexture)Me.setTexture2DArray(W,0),$=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let ae=D.getParameter(D.UNPACK_ROW_LENGTH),ke=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ke=D.getParameter(D.UNPACK_SKIP_PIXELS),tt=D.getParameter(D.UNPACK_SKIP_ROWS),bt=D.getParameter(D.UNPACK_SKIP_IMAGES),mt=V.isCompressedTexture?V.mipmaps[0]:V.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,w.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,w.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,w.min.z),V.isDataTexture||V.isData3DTexture?D.texSubImage3D($,q,z.x,z.y,z.z,Ce,Pe,m,M,O,mt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D($,q,z.x,z.y,z.z,Ce,Pe,m,M,mt.data)):D.texSubImage3D($,q,z.x,z.y,z.z,Ce,Pe,m,M,O,mt),D.pixelStorei(D.UNPACK_ROW_LENGTH,ae),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ke),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,bt),q===0&&W.generateMipmaps&&D.generateMipmap($),oe.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?Me.setTextureCube(w,0):w.isData3DTexture?Me.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Me.setTexture2DArray(w,0):Me.setTexture2D(w,0),oe.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,oe.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jl?"display-p3":"srgb",t.unpackColorSpace=wt.workingColorSpace===Ga?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ot?Ui:mu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ui?Ot:qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},El=class extends rr{};El.prototype.isWebGL1Renderer=!0;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Al=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new F,Ca=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Ws=new F,os=new F,ls=new F,cs=new ve,$s=new ve,Tu=new Mt,Kr=new F,Xs=new F,jr=new F,Vh=new ve,Yo=new ve,Hh=new ve,Ra=class extends Xt{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Al(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Ca(n,3,0,!1)),as.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qr(Kr.set(-.5,-.5,0),ls,a,os,s,r),Qr(Xs.set(.5,-.5,0),ls,a,os,s,r),Qr(jr.set(.5,.5,0),ls,a,os,s,r),Vh.set(0,0),Yo.set(1,0),Hh.set(1,1);let o=e.ray.intersectTriangle(Kr,Xs,jr,!1,Ws);if(o===null&&(Qr(Xs.set(-.5,.5,0),ls,a,os,s,r),Yo.set(0,1),o=e.ray.intersectTriangle(Kr,jr,Xs,!1,Ws),o===null))return;let l=e.ray.origin.distanceTo(Ws);l<e.near||l>e.far||t.push({distance:l,point:Ws.clone(),uv:hi.getInterpolation(Ws,Kr,Xs,jr,Vh,Yo,Hh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(i,e,t,n,s,r){cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($s.x=r*cs.x-s*cs.y,$s.y=s*cs.x+r*cs.y):$s.copy(cs),i.copy(e),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(Tu)}var Ts=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new Mt,Gh=new Mt,ea=[],Wh=new Yn,Y0=new Mt,qs=new yt,Ys=new Zn,or=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Wh.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Ys.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Gh.multiplyMatrices(n,hs),qs.matrixWorld=Gh,qs.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$h=new F,Xh=new F,qh=new Mt,Zo=new vs,ta=new Zn,Pa=class extends Xt{constructor(e=new kt,t=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$h.fromBufferAttribute(t,s-1),Xh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$h.distanceTo(Xh);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;qh.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new F,u=new F,f=new F,d=new F,g=this.isLineSegments?2:1,y=n.index,h=n.attributes.position;if(y!==null){let p=Math.max(0,a.start),E=Math.min(y.count,a.start+a.count);for(let _=p,b=E-1;_<b;_+=g){let T=y.getX(_),A=y.getX(_+1);if(c.fromBufferAttribute(h,T),u.fromBufferAttribute(h,A),Zo.distanceSqToSegment(c,u,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let N=e.ray.origin.distanceTo(d);N<e.near||N>e.far||t.push({distance:N,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),E=Math.min(h.count,a.start+a.count);for(let _=p,b=E-1;_<b;_+=g){if(c.fromBufferAttribute(h,_),u.fromBufferAttribute(h,_+1),Zo.distanceSqToSegment(c,u,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(d);A<e.near||A>e.far||t.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Yh=new F,Zh=new F,Es=class extends Pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yh.fromBufferAttribute(t,s),Zh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yh.distanceTo(Zh);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends Pa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},As=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jh=new Mt,Cl=new vs,na=new Zn,ia=new F,lr=class extends Xt{constructor(e=new kt,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Jh.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(Jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let y=d,v=g;y<v;y++){let h=c.getX(y);ia.fromBufferAttribute(f,h),Kh(ia,h,l,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,v=g;y<v;y++)ia.fromBufferAttribute(f,y),Kh(ia,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kh(i,e,t,n,s,r,a){let o=Cl.distanceSqToPoint(i);if(o<t){let l=new F;Cl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var _i=class extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,g=(a-u)/d;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,l=new Mt;for(let g=0;g<=e;g++){let y=g/e;s[g]=this.getTangentAt(y,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Wt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,y))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Wt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],g*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new ve,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,g=c-this.aY;l=d*u-g*f+this.aX,c=d*f+g*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,g*=u,s(a,o,d,g)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sa=new F,Jo=new ec,Ko=new ec,jo=new ec,hr=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(f),g),v=Math.pow(f.distanceToSquared(d),g),h=Math.pow(d.distanceToSquared(u),g);v<1e-4&&(v=1),y<1e-4&&(y=v),h<1e-4&&(h=v),Jo.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,y,v,h),Ko.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,y,v,h),jo.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,y,v,h)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ko.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),jo.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Jo.calc(l),Ko.calc(l),jo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Z0(i,e){let t=1-i;return t*t*e}function J0(i,e){return 2*(1-i)*i*e}function K0(i,e){return i*i*e}function Qs(i,e,t,n){return Z0(i,e)+J0(i,t)+K0(i,n)}function j0(i,e){let t=1-i;return t*t*t*e}function Q0(i,e){let t=1-i;return 3*t*t*i*e}function ey(i,e){return 3*(1-i)*i*i*e}function ty(i,e){return i*i*i*e}function er(i,e,t,n,s){return j0(i,e)+Q0(i,t)+ey(i,n)+ty(i,s)}var Ia=class extends yn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends yn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y),er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends yn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends yn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends yn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends yn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y),Qs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(jh(o,l.x,c.x,u.x,f.x),jh(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:hr,CubicBezierCurve:Ia,CubicBezierCurve3:Pl,EllipseCurve:cr,LineCurve:Da,LineCurve3:Ll,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Il,SplineCurve:Fa}),Ul=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dl[s.type]().fromJSON(s))}return this}},Na=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ua(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ia(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ur=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,u=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let g=n+f/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dr=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],g=[],y=0,v=[],h=n/2,p=0;E(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(g,2));function E(){let b=new F,T=new F,A=0,L=(t-e)/n;for(let N=0;N<=r;N++){let S=[],R=N/r,k=R*(t-e)+e;for(let Q=0;Q<=s;Q++){let G=Q/s,U=G*l+o,X=Math.sin(U),j=Math.cos(U);T.x=k*X,T.y=-R*n+h,T.z=k*j,f.push(T.x,T.y,T.z),b.set(X,L,j).normalize(),d.push(b.x,b.y,b.z),g.push(G,1-R),S.push(y++)}v.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){let R=v[S][N],k=v[S+1][N],Q=v[S+1][N+1],G=v[S][N+1];u.push(R,k,G),u.push(k,Q,G),A+=6}c.addGroup(p,A,0),p+=A}function _(b){let T=y,A=new ve,L=new F,N=0,S=b===!0?e:t,R=b===!0?1:-1;for(let Q=1;Q<=s;Q++)f.push(0,h*R,0),d.push(0,R,0),g.push(.5,.5),y++;let k=y;for(let Q=0;Q<=s;Q++){let U=Q/s*l+o,X=Math.cos(U),j=Math.sin(U);L.x=S*j,L.y=h*R,L.z=S*X,f.push(L.x,L.y,L.z),d.push(0,R,0),A.x=X*.5+.5,A.y=j*.5*R+.5,g.push(A.x,A.y),y++}for(let Q=0;Q<s;Q++){let G=T+Q,U=k+Q;b===!0?u.push(U,U+1,G):u.push(U+1,U,G),N+=3}c.addGroup(p,N,b===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ra=new F,aa=new F,Qo=new F,oa=new hi,fr=class extends kt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ua*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},g=[];for(let y=0;y<l;y+=3){a?(c[0]=a.getX(y),c[1]=a.getX(y+1),c[2]=a.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:v,b:h,c:p}=oa;if(v.fromBufferAttribute(o,c[0]),h.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),oa.getNormal(Qo),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){let _=(E+1)%3,b=f[E],T=f[_],A=oa[u[E]],L=oa[u[_]],N=`${b}_${T}`,S=`${T}_${b}`;S in d&&d[S]?(Qo.dot(d[S].normal)<=r&&(g.push(A.x,A.y,A.z),g.push(L.x,L.y,L.z)),d[S]=null):N in d||(d[N]={index0:c[E],index1:c[_],normal:Qo.clone()})}}for(let y in d)if(d[y]){let{index0:v,index1:h}=d[y];ra.fromBufferAttribute(o,v),aa.fromBufferAttribute(o,h),g.push(ra.x,ra.y,ra.z),g.push(aa.x,aa.y,aa.z)}this.setAttribute("position",new Rt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vi=class extends Na{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}},ny={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Eu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,d,g;if(n&&(r=oy(i,e,r,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let y=t;y<s;y+=t)f=i[y],d=i[y+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);g=Math.max(c-o,u-l),g=g!==0?32767/g:0}return pr(r,a,t,o,l,g,0),a}};function Eu(i,e,t,n,s){let r,a;if(s===_y(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Qh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Qh(r,i[r],i[r+1],a);return a&&$a(a,a.next)&&(gr(a),a=a.next),a}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($a(t,t.next)||Ut(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&dy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sy(i,n,s,r):iy(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ry(ki(i),e,t),pr(i,e,t,n,s,r,2)):a===2&&ay(i,e,t,n,s,r):pr(ki(i),e,t,n,s,r,1);break}}}function iy(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,g=o>l?o>c?o:c:l>c?l:c,y=n.next;for(;y!==e;){if(y.x>=u&&y.x<=d&&y.y>=f&&y.y<=g&&ds(s,o,r,l,a,c,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function sy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,g=o<l?o<c?o:c:l<c?l:c,y=u<f?u<d?u:d:f<d?f:d,v=o>l?o>c?o:c:l>c?l:c,h=u>f?u>d?u:d:f>d?f:d,p=Fl(g,y,e,t,n),E=Fl(v,h,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=p&&b&&b.z<=E;){if(_.x>=g&&_.x<=v&&_.y>=y&&_.y<=h&&_!==s&&_!==a&&ds(o,u,l,f,c,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=g&&b.x<=v&&b.y>=y&&b.y<=h&&b!==s&&b!==a&&ds(o,u,l,f,c,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=g&&_.x<=v&&_.y>=y&&_.y<=h&&_!==s&&_!==a&&ds(o,u,l,f,c,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=E;){if(b.x>=g&&b.x<=v&&b.y>=y&&b.y<=h&&b!==s&&b!==a&&ds(o,u,l,f,c,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ry(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!$a(s,r)&&Au(s,n,n.next,r)&&mr(s,r)&&mr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),gr(n),gr(n.next),n=i=r),n=n.next}while(n!==i);return ki(n)}function ay(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&my(a,o)){let l=Cu(a,o);a=ki(a,a.next),l=ki(l,l.next),pr(a,e,t,n,s,r,0),pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function oy(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Eu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(py(c));for(s.sort(ly),r=0;r<s.length;r++)t=cy(s[r],t);return t}function ly(i,e){return i.x-e.x}function cy(i,e){let t=hy(i,e);if(!t)return e;let n=Cu(t,i);return ki(n,n.next),ki(t,t.next)}function hy(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ds(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(r-t.x),mr(t,i)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&uy(s,t)))&&(s=t,u=f)),t=t.next;while(t!==o);return s}function uy(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function dy(i,e,t,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fy(s)}function fy(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function py(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ds(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function my(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gy(i,e)&&(mr(i,e)&&mr(e,i)&&yy(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||$a(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $a(i,e){return i.x===e.x&&i.y===e.y}function Au(i,e,t,n){let s=ca(Ut(i,e,t)),r=ca(Ut(i,e,n)),a=ca(Ut(t,n,i)),o=ca(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&la(i,t,e)||r===0&&la(i,n,e)||a===0&&la(t,i,n)||o===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ca(i){return i>0?1:i<0?-1:0}function gy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function yy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cu(i,e){let t=new Nl(i.i,i.x,i.y),n=new Nl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qh(i,e,t,n){let s=new Nl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _y(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];eu(e),tu(n,e);let a=e.length;t.forEach(eu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,tu(n,t[l]);let o=ny.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends kt{constructor(e=new vi([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:g-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:vy,_,b=!1,T,A,L,N;p&&(_=p.getSpacedPoints(u),b=!0,d=!1,T=p.computeFrenetFrames(u,!1),A=new F,L=new F,N=new F),d||(h=0,g=0,y=0,v=0);let S=o.extractPoints(c),R=S.shape,k=S.holes;if(!pi.isClockWise(R)){R=R.reverse();for(let D=0,xe=k.length;D<xe;D++){let se=k[D];pi.isClockWise(se)&&(k[D]=se.reverse())}}let G=pi.triangulateShape(R,k),U=R;for(let D=0,xe=k.length;D<xe;D++){let se=k[D];R=R.concat(se)}function X(D,xe,se){return xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(xe,se)}let j=R.length,ie=G.length;function de(D,xe,se){let le,oe,ye,we=D.x-xe.x,Me=D.y-xe.y,Fe=se.x-D.x,nt=se.y-D.y,xt=we*we+Me*Me,P=we*nt-Me*Fe;if(Math.abs(P)>Number.EPSILON){let x=Math.sqrt(xt),Y=Math.sqrt(Fe*Fe+nt*nt),pe=xe.x-Me/x,ne=xe.y+we/x,ue=se.x-nt/Y,Ne=se.y+Fe/Y,ge=((ue-pe)*nt-(Ne-ne)*Fe)/(we*nt-Me*Fe);le=pe+we*ge-D.x,oe=ne+Me*ge-D.y;let Te=le*le+oe*oe;if(Te<=2)return new ve(le,oe);ye=Math.sqrt(Te/2)}else{let x=!1;we>Number.EPSILON?Fe>Number.EPSILON&&(x=!0):we<-Number.EPSILON?Fe<-Number.EPSILON&&(x=!0):Math.sign(Me)===Math.sign(nt)&&(x=!0),x?(le=-Me,oe=we,ye=Math.sqrt(xt)):(le=we,oe=Me,ye=Math.sqrt(xt/2))}return new ve(le/ye,oe/ye)}let H=[];for(let D=0,xe=U.length,se=xe-1,le=D+1;D<xe;D++,se++,le++)se===xe&&(se=0),le===xe&&(le=0),H[D]=de(U[D],U[se],U[le]);let ce=[],I,ee=H.concat();for(let D=0,xe=k.length;D<xe;D++){let se=k[D];I=[];for(let le=0,oe=se.length,ye=oe-1,we=le+1;le<oe;le++,ye++,we++)ye===oe&&(ye=0),we===oe&&(we=0),I[le]=de(se[le],se[ye],se[we]);ce.push(I),ee=ee.concat(I)}for(let D=0;D<h;D++){let xe=D/h,se=g*Math.cos(xe*Math.PI/2),le=y*Math.sin(xe*Math.PI/2)+v;for(let oe=0,ye=U.length;oe<ye;oe++){let we=X(U[oe],H[oe],le);Ae(we.x,we.y,-se)}for(let oe=0,ye=k.length;oe<ye;oe++){let we=k[oe];I=ce[oe];for(let Me=0,Fe=we.length;Me<Fe;Me++){let nt=X(we[Me],I[Me],le);Ae(nt.x,nt.y,-se)}}}let be=y+v;for(let D=0;D<j;D++){let xe=d?X(R[D],ee[D],be):R[D];b?(L.copy(T.normals[0]).multiplyScalar(xe.x),A.copy(T.binormals[0]).multiplyScalar(xe.y),N.copy(_[0]).add(L).add(A),Ae(N.x,N.y,N.z)):Ae(xe.x,xe.y,0)}for(let D=1;D<=u;D++)for(let xe=0;xe<j;xe++){let se=d?X(R[xe],ee[xe],be):R[xe];b?(L.copy(T.normals[D]).multiplyScalar(se.x),A.copy(T.binormals[D]).multiplyScalar(se.y),N.copy(_[D]).add(L).add(A),Ae(N.x,N.y,N.z)):Ae(se.x,se.y,f/u*D)}for(let D=h-1;D>=0;D--){let xe=D/h,se=g*Math.cos(xe*Math.PI/2),le=y*Math.sin(xe*Math.PI/2)+v;for(let oe=0,ye=U.length;oe<ye;oe++){let we=X(U[oe],H[oe],le);Ae(we.x,we.y,f+se)}for(let oe=0,ye=k.length;oe<ye;oe++){let we=k[oe];I=ce[oe];for(let Me=0,Fe=we.length;Me<Fe;Me++){let nt=X(we[Me],I[Me],le);b?Ae(nt.x,nt.y+_[u-1].y,_[u-1].x+se):Ae(nt.x,nt.y,f+se)}}}me(),fe();function me(){let D=s.length/3;if(d){let xe=0,se=j*xe;for(let le=0;le<ie;le++){let oe=G[le];Ie(oe[2]+se,oe[1]+se,oe[0]+se)}xe=u+h*2,se=j*xe;for(let le=0;le<ie;le++){let oe=G[le];Ie(oe[0]+se,oe[1]+se,oe[2]+se)}}else{for(let xe=0;xe<ie;xe++){let se=G[xe];Ie(se[2],se[1],se[0])}for(let xe=0;xe<ie;xe++){let se=G[xe];Ie(se[0]+j*u,se[1]+j*u,se[2]+j*u)}}n.addGroup(D,s.length/3-D,0)}function fe(){let D=s.length/3,xe=0;He(U,xe),xe+=U.length;for(let se=0,le=k.length;se<le;se++){let oe=k[se];He(oe,xe),xe+=oe.length}n.addGroup(D,s.length/3-D,1)}function He(D,xe){let se=D.length;for(;--se>=0;){let le=se,oe=se-1;oe<0&&(oe=D.length-1);for(let ye=0,we=u+h*2;ye<we;ye++){let Me=j*ye,Fe=j*(ye+1),nt=xe+le+Me,xt=xe+oe+Me,P=xe+oe+Fe,x=xe+le+Fe;Be(nt,xt,P,x)}}}function Ae(D,xe,se){l.push(D),l.push(xe),l.push(se)}function Ie(D,xe,se){Ge(D),Ge(xe),Ge(se);let le=s.length/3,oe=E.generateTopUV(n,s,le-3,le-2,le-1);Ue(oe[0]),Ue(oe[1]),Ue(oe[2])}function Be(D,xe,se,le){Ge(D),Ge(xe),Ge(le),Ge(xe),Ge(se),Ge(le);let oe=s.length/3,ye=E.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Ue(ye[0]),Ue(ye[1]),Ue(ye[3]),Ue(ye[1]),Ue(ye[2]),Ue(ye[3])}function Ge(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Ue(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,e.options)}},vy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[s*3],g=e[s*3+1],y=e[s*3+2],v=e[r*3],h=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-f),new ve(d,1-y),new ve(v,1-p)]:[new ve(o,1-l),new ve(u,1-f),new ve(g,1-y),new ve(h,1-p)]}};function xy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rs=class i extends kt{constructor(e=new vi([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(u){let f=s.length/3,d=u.extractPoints(t),g=d.shape,y=d.holes;pi.isClockWise(g)===!1&&(g=g.reverse());for(let h=0,p=y.length;h<p;h++){let E=y[h];pi.isClockWise(E)===!0&&(y[h]=E.reverse())}let v=pi.triangulateShape(g,y);for(let h=0,p=y.length;h<p;h++){let E=y[h];g=g.concat(E)}for(let h=0,p=g.length;h<p;h++){let E=g[h];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let h=0,p=v.length;h<p;h++){let E=v[h],_=E[0]+f,b=E[1]+f,T=E[2]+f;n.push(_,b,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return My(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function My(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Oa=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,d=new F,g=[],y=[],v=[],h=[];for(let p=0;p<=n;p++){let E=[],_=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let A=T/t;f.x=-e*Math.cos(s+A*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+A*r)*Math.sin(a+_*o),y.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),h.push(A+b,1-_),E.push(c++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=u[p][E+1],b=u[p][E],T=u[p+1][E],A=u[p+1][E+1];(p!==0||a>0)&&g.push(_,b,A),(p!==n-1||l<Math.PI)&&g.push(b,T,A)}this.setIndex(g),this.setAttribute("position",new Rt(y,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jn=class extends Ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function by(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*n-t;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,y=(n-t)/(s-t),v=y*y,h=v*y,p=-d*h+2*d*v-d*y,E=(1+d)*h+(-1.5-2*d)*v+(-.5+d)*y+1,_=(-1-g)*h+(1.5+g)*v+.5*y,b=g*h-g*v;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+E*a[c+T]+_*a[l+T]+b*a[f+T];return r}},kl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Bl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&by(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,g=f+n;for(let y=0;y!==n;++y){let v=t[f+y];if(v!==t[d+y]||v!==t[g+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=pa;var Bi=class extends Pn{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=fa;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Pn{};zl.prototype.ValueTypeName="color";var Vl=class extends Pn{};Vl.prototype.ValueTypeName="number";var Hl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yr=class extends Pn{InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.DefaultInterpolation=pa;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Pn{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fa;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Pn{};Gl.prototype.ValueTypeName="vector";var Wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],y=c[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return y}return null}}},Sy=new Wl,$l=class{constructor(e){this.manager=e!==void 0?e:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var el=new Mt,nu=new F,iu=new F,Ba=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),el.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var su=new Mt,Zs=new F,tl=new F,Xl=class extends Ba{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zs),tl.copy(n.position),tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tl),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su)}},_r=class extends ka{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ql=class extends Ba{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var tc="\\[\\]\\.:\\/",wy=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",Ty="[^"+tc.replace("\\.","")+"]",Ey=/((?:WC+[\/:])*)/.source.replace("WC",nc),Ay=/(WCOD+)?/.source.replace("WCOD",Ty),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),Py=new RegExp("^"+Ey+Ay+Cy+Ry+"$"),Ly=["material","materials","bones","map"],Yl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(e){let t=Py.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ly.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Yl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var Va=class{constructor(e,t,n=0,s=1/0){this.ray=new vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(ru),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zl(e[s],this,n,t);return n.sort(ru),n}};function ru(i,e){return i.distance-e.distance}function Zl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Zl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"158"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="158");var Dy=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],Tt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qt=(i,e,t)=>i+(e-i)*t,Ln=i=>i*i*(3-2*i),Xa=matchMedia("(prefers-reduced-motion:reduce)").matches,ic=i=>()=>(i=i*16807%2147483647)/2147483647;function Ru(i){let e=document.createElement("canvas"),t=new rr({canvas:e,antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(1),t.toneMapping=Jl,t.toneMappingExposure=1.05,t.setClearColor("#030509",1);let n=new ws,s=new Kt(30,1,.1,400),r=.0165;n.fog=new Aa("#04101f",r);{let C=new ws,Z=(te,J,Re,ze,je,We,$e)=>{let Ee=new yt(new yi(Re,ze),new rn({color:new it(te).multiplyScalar(J),side:fn}));Ee.position.set(je,We,$e),Ee.lookAt(0,0,0),C.add(Ee)};Z("#ffffff",5,7,1.4,0,7,3),Z("#29a7ff",16,1.1,9,-7,1,2),Z("#bfe3ff",5,.7,8,7,0,3),Z("#1470ff",7,8,1,0,-7,-1),Z("#ffffff",1.2,3,3,-2,3,8),Z("#29a7ff",5,9,.5,0,3,-8);let K=new Ss(t);n.environment=K.fromScene(C,.02).texture,K.dispose()}let a=(C,Z,K)=>{let te=document.createElement("canvas");te.width=te.height=C,Z(te.getContext("2d"),ic(7));let J=new _i(te);return J.wrapS=J.wrapT=tr,J.anisotropy=8,K&&(J.colorSpace=Ot),J},o=(C,Z,K)=>{let te=(J,Re,ze,je,We)=>{if(We<1||ze<54&&je<54||Z()<.1&&We<4){K(J+3,Re+3,ze-6,je-6,Z);return}let $e=.3+Z()*.4;if(ze>je){let Ee=Math.round(ze*$e);te(J,Re,Ee,je,We-1),te(J+Ee,Re,ze-Ee,je,We-1)}else{let Ee=Math.round(je*$e);te(J,Re,ze,Ee,We-1),te(J,Re+Ee,ze,je-Ee,We-1)}};te(0,0,1024,1024,6)},l=(C,Z,K,te,J,Re,ze)=>{let je=Re(),We=je<.4?5:je<.75?8:12,$e=Re()<.5;C.fillStyle=ze;for(let Ee=We;Ee<($e?te:J)-3;Ee+=We){let Je=($e?J:te)*(je>.86?.4+.6*Re():1);$e?C.fillRect(Z+Ee,K,1.4,Je):C.fillRect(Z,K+Ee,Je,1.4)}if(je<.3)for(let Ee=22;Ee<($e?J:te)-3;Ee+=22)$e?C.fillRect(Z,K+Ee,te,1.4):C.fillRect(Z+Ee,K,1.4,J)},c=(C,Z,K,te)=>{let J=a(1024,(Re,ze)=>{Re.fillStyle=C,Re.fillRect(0,0,1024,1024),o(Re,ze,(je,We,$e,Ee,Je)=>{Re.fillStyle=Z(Je()),Re.fillRect(je,We,$e,Ee),l(Re,je,We,$e,Ee,Je,K)})},te);return J.repeat.set(.36,.36),J},u=c("#0a0f18",C=>C<.5?"#101a29":C<.8?"#16253a":"#0d1420","#2c486b",1),f=c("#fff",C=>(C=95+C*90|0,`rgb(${C},${C},${C})`),"#d0d0d0"),d=c("#0b2233",C=>C<.5?"#0c3a5e":C<.8?"#0f5488":"#08263d","#7fd0ff",1),g=.0052,y=C=>Dy.map(Z=>new vi(Z.map(([K,te])=>new ve((K-637.5)*C,(676.5-te)*C)))),v=new mn;n.add(v);let h=new Jn({color:"#c4d4ea",map:u,roughnessMap:f,metalness:.86,roughness:.62,clearcoat:.55,clearcoatRoughness:.2,emissive:"#ffffff",emissiveMap:d,emissiveIntensity:.05,envMapIntensity:1.25}),p=new Oi({color:"#4db6ff",transparent:!0,opacity:.34}),E=(C,Z)=>new yt(new Rs(new vi([[764,540],[844,494],[742,527]].map(([K,te])=>new ve((K-637.5)*C,(676.5-te)*C)))),Z);{let C=new rn({color:"#010409",transparent:!0,opacity:.86,side:fn});[1,-1].forEach(Z=>{let K=E(g,C);K.position.z=Z*.268,K.renderOrder=2,K.add(new Es(new fr(K.geometry),p)),v.add(K)})}y(g).forEach(C=>{let Z=new Cs(C,{depth:.46,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:4});Z.translate(0,0,-.23);let K=new yt(Z,h);K.add(new Es(new fr(Z,32),p)),v.add(K)});let _=(()=>{let C=document.createElement("canvas");C.width=C.height=128;let Z=C.getContext("2d"),K=Z.createRadialGradient(64,64,0,64,64,64);return K.addColorStop(0,"#fff"),K.addColorStop(.25,"#9ad6ffcc"),K.addColorStop(1,"#29a7ff00"),Z.fillStyle=K,Z.fillRect(0,0,128,128),new _i(C)})(),b=new Ra(new ar({map:_,color:new it(.115,.46,1),transparent:!0,opacity:.34,depthWrite:!1,blending:Fi,fog:!1}));n.add(b);let T=6,A=Array.from({length:T},()=>new Ct(0,0,0,0)),L=new Float32Array(T),N={t:{value:0},src:{value:A},pw:{value:L},fog:{value:r},dawn:{value:0},rev:{value:0},sky:{value:new it("#04101f")}},S=`uniform float t,fog,dawn,rev;uniform vec4 src[${T}];uniform float pw[${T}];uniform vec3 sky;
 vec2 lit(vec2 p){vec2 r=vec2(0.);for(int i=0;i<${T};i++){if(pw[i]<=0.)continue;float d=distance(p,src[i].xy),e=src[i].z-d;r.x+=pw[i]*src[i].w*smoothstep(0.,5.,e)*exp(-d*.03);r.y+=pw[i]*(i>2?exp(-e*e*.16)*.9+exp(-d*d*.10)*exp(-src[i].z*.10)*1.3:exp(-e*e*.22));}return r;}
 vec3 mist(vec3 c,vec3 w){vec3 v=w-cameraPosition;float l=length(v),d=l*fog,k=exp(-d*d),f=max(0.,-v.z/l),h=(1.-k)*(1.-k);return mix(sky,c*rev,k)+h*dawn*(vec3(.02,.17,.52)*pow(f,3.)+vec3(.16,.5,.95)*pow(f,14.)*.40);}`,R=a(2048,(C,Z)=>{C.fillStyle="#000",C.fillRect(0,0,2048,2048);let K=128,te=16,J=new Uint8Array(K*K),Re=(We,$e)=>($e%K+K)%K*K+(We%K+K)%K;C.lineCap="round",C.lineWidth=3.4;let ze=(We,$e,Ee,Je,w,z)=>{C.strokeStyle=`rgb(255,${w*255|0},${z*255|0})`;for(let V of[0,-2048,2048])for(let W of[0,-2048,2048])Math.max(We,Ee)*te+V<-20||Math.min(We,Ee)*te+V>2068||Math.max($e,Je)*te+W<-20||Math.min($e,Je)*te+W>2068||(C.beginPath(),C.moveTo(We*te+V,$e*te+W),C.lineTo(Ee*te+V,Je*te+W),C.stroke())},je=(We,$e,Ee)=>{We=(We%K+K)%K*te,$e=($e%K+K)%K*te,C.fillStyle=`rgb(255,0,${Ee*255|0})`,C.beginPath(),C.arc(We,$e,6,0,7),C.fill(),C.fillStyle="#000",C.beginPath(),C.arc(We,$e,2.6,0,7),C.fill()};for(let We=0;We<620;We++){let $e=1+(Z()*Z()*7|0),Ee=Z()<.5,Je=Z()<.5?1:-1,w=8+(Z()*46|0),z=Z()*K|0,V=Z()*K|0,W=[[z,V]],q=0,Ce=(Pe,m)=>{for(let M=0;M<$e;M++)if(J[Re(Ee?Pe+M:Pe,Ee?m:m+M)])return!1;return!0};if(Ce(z,V)){for(let Pe=0;Pe<w;Pe++){q===0&&Z()<.12&&(q=(Z()<.5?-1:1)*(2+(Z()*5|0)));let m=Math.sign(q);q&&(q-=m);let M=Ee?z+m:z+Je,O=Ee?V+Je:V+m;if(!Ce(M,O))break;z=M,V=O,W.push([z,V])}if(!(W.length<5))for(let Pe=0;Pe<$e;Pe++){let m=.1+Z()*.9,M=W.map(([O,$])=>Ee?[O+Pe,$]:[O,$+Pe]);M.forEach(([O,$])=>J[Re(O,$)]=1);for(let O=1;O<M.length;O++)ze(...M[O-1],...M[O],O/M.length,m);je(...M[0],m),je(...M[M.length-1],m)}}}}),k=new yt(new yi(420,420),new an({uniforms:{...N,map:{value:R}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:S+`uniform sampler2D map;varying vec3 w;void main(){vec4 c=texture2D(map,w.xz*.052);float l=c.r,ph=c.g/max(l,.02),id=c.b/max(l,.02);vec2 e=lit(w.xz);float x=fract(ph*.9-t*(.22+.2*id)+id*9.),pu=pow(x,9.);
  vec3 col=vec3(.0012,.0024,.0048)*(1.+e.x*2.2)+l*(vec3(.006,.03,.075)*(.35+e.x*2.6)+vec3(.10,.50,1.35)*pu*e.x*2.6+vec3(.25,.95,2.2)*e.y*1.5)+vec3(.01,.05,.12)*e.y;gl_FragColor=vec4(mist(col,w),1.);}`}));k.rotation.x=-Math.PI/2,n.add(k);let Q,G=-38,U=-104;{let C=ic(4242),Z=2100,K=new Fn(1,1,1);K.translate(0,.5,0);let te=new Mt,J=new Rn,Re=new Float32Array(Z),ze=new or(K,new an({uniforms:N,vertexShader:"attribute float seed;varying vec3 w,nr;varying vec2 u,dm;varying float sd;void main(){vec3 s=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;nr=normal;sd=seed;u=uv;dm=abs(normal.y)>.5?s.xz:abs(normal.x)>.5?s.zy:s.xy;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:S+`varying vec3 w,nr;varying vec2 u,dm;varying float sd;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
   void main(){vec2 a=u*dm,b=(1.-u)*dm;float d=min(min(a.x,a.y),min(b.x,b.y)),f=fwidth(d)*1.1,ed=1.-smoothstep(.018,.018+f+.012,d);vec2 e=lit(w.xz);float top=step(.5,nr.y);
   vec3 c=mix(vec3(.0012,.0025,.0050),vec3(.0022,.0050,.010),top)*(1.+e.x*2.);
   if(top<.5){vec2 g=vec2(a.x*3.4,a.y*2.8),id=floor(g),q=fract(g);float r=h(id+floor(sd*997.)),on=step(.80,r)*step(.12,q.x)*step(q.x,.88)*step(.34,q.y)*step(q.y,.66);float tw=.55+.45*sin(t*(.5+r*2.)+r*50.),far=smoothstep(60.,12.,distance(w,cameraPosition));c+=on*tw*(.12+far*far)*vec3(.06,.36,.95)*e.x*1.7;}
   else{vec2 g=abs(fract(a*3.)-.5);c+=smoothstep(.40,.5,max(g.x,g.y))*vec3(.006,.03,.075)*(e.x*1.3);}
   c+=ed*(vec3(.015,.09,.24)*(.10+e.x*1.9)+vec3(.25,.95,2.2)*e.y*1.2);gl_FragColor=vec4(mist(c,w),1.);}`}),Z),je=0;for(let We=0;We<4e4&&je<Z;We++){let $e=18-C()*165,Ee=(C()*2-1)*(()=>{let m=C();return m<.3?6.5:m<.55?18:62})(),Je=Math.abs(Ee),w=.5+C()*C()*2.2,z=.5+C()*C()*2.2,V=Math.hypot(Ee,$e),W=Math.hypot(Ee,$e-G),q=Math.hypot(Ee,$e-U);if(Je-w/2<1.75||V<7.2+w||W<6.4+w||q<11+w||$e>-2&&V<15&&C()<.75)continue;let Ce=Tt((Je-1.7)/9),Pe=.18+C()*.5+Math.pow(C(),3.2)*Ce*($e>-6?2:9);te.compose(new F(Math.round(Ee*2)/2,0,Math.round($e*2)/2),J,new F(w,Pe,z)),ze.setMatrixAt(je,te),Re[je++]=C()}Q=ze,ze.count=je,K.setAttribute("seed",new Ts(Re,1)),ze.frustumCulled=!1,n.add(ze)}let X=new yt(new Oa(260,24,16),new an({side:jt,depthWrite:!1,uniforms:N,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:"uniform float dawn;uniform vec3 sky;varying vec3 d;void main(){vec3 n=normalize(d);float f=max(0.,-n.z),y=max(n.y,0.);vec3 c=mix(sky,vec3(.0012,.002,.0036),1.-exp(-y*7.));c+=dawn*(vec3(.02,.17,.52)*exp(-y*5.5)*pow(f,3.)+vec3(.16,.5,.95)*exp(-y*15.)*pow(f,14.)*.40);gl_FragColor=vec4(c,1.);}"}));X.frustumCulled=!1,n.add(X);{let C=ic(99),Z=700,K=new Float32Array(Z*3);for(let Re=0;Re<Z;Re++)K[Re*3]=(C()*2-1)*13,K[Re*3+1]=.3+C()*11,K[Re*3+2]=14-C()*125;let te=new kt;te.setAttribute("position",new $t(K,3));let J=new lr(te,new As({map:_,size:.075,color:"#7cc6ff",transparent:!0,opacity:.55,depthWrite:!1,blending:Fi}));J.name="dust",n.add(J)}let j=new mn;j.rotation.x=-Math.PI/2,j.position.y=.44,n.add(j);let ie=[];{let C=new yt(new Fn(4.9,4.9,.16),new Jn({color:"#070b12",metalness:.55,roughness:.42,clearcoat:.6,envMapIntensity:.9}));C.position.z=-.36,j.add(C);{let $e=new yi(3.95,3.95),Ee=$e.attributes.uv;for(let w=0;w<Ee.count;w++)Ee.setXY(w,Ee.getX(w)*3.1,Ee.getY(w)*3.1);let Je=new yt($e,new Jn({color:"#8b9bb3",map:u,roughnessMap:f,metalness:.8,roughness:.6,clearcoat:.4}));Je.position.z=-.2765,j.add(Je)}[[4.9,-.278],[3.95,-.274]].forEach(([$e,Ee])=>{let Je=$e/2,w=new Oi({color:"#5cb5ff",transparent:!0});ie.push([w,.5]),j.add(new La(new kt().setFromPoints([[-Je,-Je],[Je,-Je],[Je,Je],[-Je,Je]].map(([z,V])=>new F(z,V,Ee))),w))});let Z=new or(new Fn(.09,.26,.05),new Ps({color:"#cfe6ff",metalness:1,roughness:.25}),80),K=new Mt,te=new Rn,J=new xs,Re=new F(1,1,1),ze=0,je=[];j.paths=[];for(let $e=0;$e<4;$e++)for(let Ee=0;Ee<20;Ee++){let Je=-2.1+Ee*.2211,w=$e*Math.PI/2,z=Math.cos(w),V=Math.sin(w);te.setFromEuler(J.set(0,0,w)),K.compose(new F(z*Je-V*2.55,V*Je+z*2.55,-.38),te,Re),Z.setMatrixAt(ze++,K);let W=[[Je,2.42],[Je,2.05-Math.abs(Je)*.12],[Je*.62,1.62]].map(([q,Ce])=>new F(z*q-V*Ce,V*q+z*Ce,-.272));j.paths.push(W),je.push(W[0],W[1],W[1],W[2])}j.add(Z);let We=new Oi({color:"#2a9dff",transparent:!0});ie.push([We,.75]),j.add(new Es(new kt().setFromPoints(je),We))}let de=new Float32Array(240),H=new kt;H.setAttribute("position",new $t(de,3));let ce=new lr(H,new As({map:_,size:.2,transparent:!0,depthWrite:!1,blending:Fi}));j.add(ce);let I=(C,Z,K)=>{let te=new vi,J=-C/2,Re=-Z/2;return te.moveTo(J+K,Re),te.lineTo(J+C-K,Re),te.absarc(J+C-K,Re+K,K,-Math.PI/2,0),te.lineTo(J+C,Re+Z-K),te.absarc(J+C-K,Re+Z-K,K,0,Math.PI/2),te.lineTo(J+K,Re+Z),te.absarc(J+K,Re+Z-K,K,Math.PI/2,Math.PI),te.lineTo(J,Re+K),te.absarc(J+K,Re+K,K,Math.PI,Math.PI*1.5),te},ee=(C,Z,K)=>{let te=new Rs(I(C,Z,K),10),J=te.attributes.position,Re=te.attributes.uv;for(let ze=0;ze<J.count;ze++)Re.setXY(ze,J.getX(ze)/C+.5,J.getY(ze)/Z+.5);return te},be=new mn,me=new mn;be.position.set(0,3.35,G),be.add(me),n.add(be);let fe=new Jn({color:"#8ea0b8",metalness:1,roughness:.26,clearcoat:.4,envMapIntensity:1.3}),He=new Jn({color:"#0a1424",metalness:.75,roughness:.3,clearcoat:.7,clearcoatRoughness:.34,envMapIntensity:1.3});{let C=new Cs(I(1.46,3.02,.22),{depth:.09,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:5,curveSegments:16});C.translate(0,0,-.045),me.add(new yt(C,fe));let Z=new yt(ee(1.475,3.035,.225),new Ps({color:"#000",roughness:.2,metalness:.2}));Z.position.z=.0815,me.add(Z);let K=new yt(ee(1.44,3,.21),He);K.position.z=-.0815,K.rotation.y=Math.PI,me.add(K);let te=new mn;te.rotation.y=Math.PI,te.position.z=-.083,me.add(te);let J=new rn({color:new it("#29a7ff").multiplyScalar(1.5)});y(.00115).forEach(ze=>te.add(new yt(new Rs(ze),J)));{let ze=E(.00115,new rn({color:"#0a3352"}));ze.position.z=.002,te.add(ze)}let Re=new Jn({color:"#04070d",metalness:.4,roughness:.35,clearcoat:.3,envMapIntensity:.35});{let ze=new Cs(I(.46,.22,.11),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:4,curveSegments:16}),je=new yt(ze,He);je.position.set(0,1.19,0),te.add(je),[-.1].forEach($e=>{let Ee=new yt(new dr(.078,.082,.03,40),fe),Je=new yt(new dr(.064,.064,.032,40),Re),w=new yt(new ur(.012,20),new rn({color:"#1b5f9c"}));Ee.rotation.x=Je.rotation.x=Math.PI/2,Ee.position.set($e,1.19,.04),Je.position.set($e,1.19,.042),w.position.set($e-.018,1.208,.0595),te.add(Ee,Je,w)});let We=new yt(new ur(.02,24),new rn({color:"#c4dcf2"}));We.position.set(.11,1.19,.0335),te.add(We)}[[.62,.42],[.14,.24]].forEach(([ze,je])=>{let We=new yt(new Fn(.03,je,.055),fe);We.position.set(.775,ze,0),me.add(We)})}let Ae=640,Ie=1336,Be=i.screens(Ae,Ie).map(C=>{let Z=new _i(C);return Z.colorSpace=Ot,Z.anisotropy=8,Z}),Ge=new yt(ee(1.4,1.4*Ie/Ae,.185),new rn({map:Be[0],color:new it(.86,.86,.86),fog:!1}));Ge.position.z=.083,me.add(Ge);let Ue=(()=>{let C=document.createElement("canvas");C.width=C.height=256;let Z=C.getContext("2d"),K=Z.createLinearGradient(0,0,256,150);return[[0,0],[.3,0],[.44,1],[.52,.55],[.6,.8],[.72,0],[1,0]].forEach(([te,J])=>K.addColorStop(te,`rgba(255,255,255,${J})`)),Z.fillStyle="#000",Z.fillRect(0,0,256,256),Z.fillStyle=K,Z.fillRect(0,0,256,256),new _i(C)})(),D=new yt(ee(1.44,2.99,.2),new rn({map:Ue,color:"#9cc4ee",transparent:!0,opacity:.075,blending:Fi,depthWrite:!1,fog:!1}));D.position.z=.0845,me.add(D);let xe=i.cards().map((C,Z)=>{let K=new _i(C);K.colorSpace=Ot,K.anisotropy=8;let te=1.02,J=te*C.height/C.width,Re=new yt(ee(te,J,.075),new rn({map:K,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return Re.renderOrder=5,be.add(Re),{m:Re,t:K,i:Z}}),se=new za("#dff0ff",1.1);se.position.set(2,4,5);let le=new _r("#4db6ff",40,0,2),oe=new _r("#ffffff",15,0,2);n.add(se,le,oe);let ye=new yt(new yi(2,2)),we=new bs(-1,1,1,-1,0,1),Me=new ws;Me.add(ye),ye.frustumCulled=!1;let Fe="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",nt=(C,Z,K)=>new an({vertexShader:Fe,fragmentShader:"varying vec2 u;"+C,uniforms:Z,depthTest:!1,depthWrite:!1,toneMapped:!!K}),xt=nt("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(texture2D(a,u+px*vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.62,1.5,l),1.);}",{a:{value:null},px:{value:new ve}}),P=nt("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+px*1.385).rgb+texture2D(a,u-px*1.385).rgb)*.316;c+=(texture2D(a,u+px*3.231).rgb+texture2D(a,u-px*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new ve}}),x=nt(`uniform sampler2D a,b,c;uniform float k,z;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 o=texture2D(a,u).rgb+k*(texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.75);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(h(u*917.+z)-.5)/170.;}`,{a:{value:null},b:{value:null},c:{value:null},k:{value:.5},z:{value:0}},1),Y,pe,ne,ue,Ne,ge=(C,Z,K)=>new Cn(Math.max(2,C|0),Math.max(2,Z|0),{type:Ni,samples:K,depthBuffer:K!==void 0}),Te=(C,Z,K,te,J)=>{ye.material=C,K&&(C.uniforms.a.value=K.texture,C.uniforms.px.value.set(te/K.width,J/K.height)),t.setRenderTarget(Z),t.render(Me,we)},Oe=(C,Z,K)=>new F(C,Z,K),et=[[1.5,4],[1.2,4],[.95,2],[.75,0]],he=new Map,rt=0,qe=0,Xe=0,Ye=(C,Z)=>{let K=C+"x"+Z+":"+rt,te=he.get(K);if(te)he.delete(K);else{if(he.size>1){let[J,Re]=he.entries().next().value;Re.forEach(ze=>ze.dispose()),he.delete(J)}te=[ge(C,Z,et[rt][1]),ge(C/4,Z/4),ge(C/4,Z/4),ge(C/10,Z/10),ge(C/10,Z/10)]}he.set(K,te),[Y,pe,ne,ue,Ne]=te},Ve=C=>{let Z=C.cv.clientWidth,K=C.cv.clientHeight;if(!Z||!K)return!1;if(Z===C.w&&K===C.h&&rt===C.lvl)return!0;Object.assign(C,{w:Z,h:K,lvl:rt});let te=C.dpr||Math.min(devicePixelRatio||1,et[rt][0]);C.x=Math.round(Z*te),C.y=Math.round(K*te),C.cv.width=C.x,C.cv.height=C.y,(C.x>qe||C.y>Xe)&&(qe=Math.max(qe,C.x),Xe=Math.max(Xe,C.y),t.setSize(qe,Xe,!1));let J=C.wide=innerWidth>=900,Re=Z/K,ze=J?9.2:Tt(6.2/(Re*1.02),9.4,13.6),je=J?15:Tt(7.4/Re,14,19),We=J?8.6:Tt(5.35/Re,9.2,12),$e=Math.SQRT1_2,Ee=.62,Je=J?1.55*Re*.92:0;if(C.key=[{p:Oe(-Je,J?5.05:5-ze*.098,ze),l:Oe(-Je,J?5.05:5-ze*.098,0),x:0,y:0,via:[Oe(-3-Je*.6,8,ze*.95)]},{p:Oe(-$e*je*Math.cos(Ee),je*Math.sin(Ee),$e*je*Math.cos(Ee)),l:Oe(0,.2,0),x:J?.2:0,y:J?0:.17,via:[Oe(-4.6,2.3,6.6),Oe(-.6,2.7,-2)]},{p:Oe(J?.5:.3,2.1,-15),l:Oe(0,J?2.6:2.5,-30),x:J?.12:0,y:J?0:.1,via:[Oe(.7,2.5,-21)]},{p:Oe(0,3.35,G+We),l:Oe(0,3.35,G),x:J?.215:0,y:J?0:.143},{p:Oe(J?-1.4:-.9,3.9,G+We*.985),l:Oe(0,3.35,G),x:J?.215:0,y:J?0:.143},{p:Oe(J?1:.6,3.1,G+We*.99),l:Oe(0,3.35,G),x:J?.215:0,y:J?0:.143,via:[Oe(5.2,5.4,G+3),Oe(4.2,5.6,G-9)]},{p:Oe(0,J?10.5:14,U+(J?39:Tt(29/Re,50,64))),l:Oe(0,J?9.3:8.6,U),x:J?.2:0,y:J?0:.115}],C.block&&!J){let w=Math.max(6.75,3.3/(.536*Re));[3,5].forEach(z=>Object.assign(C.key[z],{p:Oe(0,3.35,G+w),x:0,y:0}))}return!0},ot=Oe(),B=Oe(),De=(C,Z,K)=>{let te=Math.min(C.length-2,Math.floor(Z)),J=Ln(Tt((Z-te-.1)/.8)),Re=C[te],ze=C[te+1];return Re.via?new hr([Re.p,...Re.via,ze.p],!1,"centripetal").getPoint(J,K):K.copy(Re.p).lerp(ze.p,J),{i:te,k:J,a:Re,b:ze}},_e=0,re=0;addEventListener("pointermove",C=>{C.pointerType==="mouse"&&(_e=C.clientX/innerWidth-.5,re=C.clientY/innerHeight-.5)},{passive:!0});let Se=(C,Z,K)=>{let te=C.p,J=C.wide,Re=C.w,ze=C.h;N.t.value=Z;let{i:je,k:We,a:$e,b:Ee}=De(C.key,te,ot);B.copy($e.l).lerp(Ee.l,We),je===5&&B.copy($e.l).lerp(Ee.l,Ln(Tt(We*1.5))),je===1&&B.set(Qt($e.l.x,Ee.l.x,We),Qt($e.l.y,Ee.l.y,We),Qt($e.l.z,Ee.l.z,We*We));let Je=Qt($e.x,Ee.x,We),w=Qt($e.y,Ee.y,We),z=Xa?0:1;s.aspect=Re/ze,s.position.copy(ot),s.position.x+=(_e*.5+Math.sin(Z*.21)*.07)*z,s.position.y+=(-re*.35+Math.sin(Z*.27)*.05)*z,s.up.set(0,1,0),s.lookAt(B),s.setViewOffset(Re,ze,-Je*Re,w*ze,Re,ze),s.fov=30+(je===1?Math.sin(We*Math.PI)*20:je===2?Math.sin(We*Math.PI)*8:je===5?Math.sin(We*Math.PI)*16:0),s.updateProjectionMatrix(),s.updateMatrixWorld(),C.lean=C.lean||0,C.vel=C.vel||0;let V=te>2.5&&te<5.5;if(C.hold)C.vel*=.8;else{let ht=V&&C.flip||0;C.lean+=C.vel,C.vel*=Math.pow(.02,K),C.lean+=(ht-C.lean)*(1-Math.exp(-K*(C.vel*C.vel>4e-4?1:5)))}C.lean=Tt(C.lean,-Math.PI*1.08,Math.PI*1.08);let W=C.lean,q=te<2.6,Ce=Ln(Tt((te-.12)/.62)),Pe=1-Ce,m=Ln(Tt((te-.74)/.24)),M=Ln(Tt((te-5.62)/.36)),O=Tt(te*1.4);if(q){v.visible=!0;let ht=Ln(Tt((te-.18)/.6));v.position.set(0,Qt(5,.725,ht),0),v.rotation.set(Qt(.06+re*.1,-Math.PI/2,Ce),(-.52+Math.sin(Z*.45)*.34+(te<.6?W:0)+_e*.2)*Pe,0),v.scale.setScalar(Qt(J?1:.86,1,Ce))}else v.visible=te>5.12,v.position.set(0,Qt(-9,9.6,Ln(Tt((te-5.12)/.62))),U),v.rotation.set(0,Math.sin(Z*.3)*.16+(te>5.5?W:0),0),v.scale.setScalar(4.6);A[0].set(0,0,m*m*190,.95),L[0]=m>0?1:0;let $=Ln(Tt((te-1.6)/.5));A[1].set(0,G,14*$,.9),L[1]=$,A[2].set(0,U,M*150,1.35),L[2]=M>0?1:0;let ae=Z%5.2/5.2;A[3].set(0,0,ae*34,0),L[3]=te<1.7&&!Xa?m*Math.pow(1-ae,1.6)*.55:0;for(let ht=0;ht<2;ht++){let Ft=C.tap&&C.tap[ht],pt=Ft?Z-Ft.t:9;A[4+ht].set(Ft?Ft.x:0,Ft?Ft.z:0,pt*(te>5?20:13),1),L[4+ht]=Ft&&pt<5?Math.pow(1-pt/5,1.5)*1.4:0}h.emissive.setRGB(...q?[Qt(1,.24,m),Qt(1,.5,m),1]:[.24,.5,1]),h.emissiveIntensity=q?.2+1.6*m*(1+.1*Math.sin(Z*2.1)):.12+M*2.3,h.envMapIntensity=q?1.25-m*.6:1.2-M*.9,p.opacity=q?.4+m*.45:.3+M*.6,N.rev.value=Tt((te-.03)*4),N.dawn.value=.075*Tt((te-2)/1.2)+M*(C.trip?J?.62:.4:J?.13:.11),N.sky.value.setRGB(Qt(.0012,.0018,O)+M*.004,Qt(.002,.0042,O)+M*(C.trip?.016:.004),Qt(.0036,.0098,O)+M*(C.trip?.046:.012)),n.fog.color.copy(N.sky.value),k.visible=Q.visible=te>.02,b.position.copy(v.position),b.position.z-=q?3*Pe:6,b.scale.setScalar(q?11:27),b.material.opacity=q?.105*Pe:M*(C.trip?.2:.085),b.visible=b.material.opacity>.002,j.visible=te>.02&&te<3,ie.forEach(([ht,Ft])=>ht.opacity=Ft*(.25+.75*m)*Tt(te*4)),ce.material.opacity=m,j.visible&&m>0&&(j.paths.forEach((ht,Ft)=>{let pt=1-(Z*.42+Ft*.381)%1,ct=pt<.4?ht[0].clone().lerp(ht[1],pt/.4):ht[1].clone().lerp(ht[2],(pt-.4)/.6);de.set([ct.x,ct.y,ct.z+.01],Ft*3)}),H.attributes.position.needsUpdate=!0),be.visible=te>1.25&&te<5.9&&!C.bare;let ke=Ln(Tt((te-3.22)/.5))*Math.PI*.94+Ln(Tt((te-4.28)/.5))*Math.PI*1.06,Ke=Ln(Tt((te-1.3)/.6)),tt=Xa?0:1;be.position.y=Qt(-2.2,3.35,Ke)+Math.sin(Z*.9)*.085*tt,me.rotation.set(Math.sin(Z*.7)*.045*tt+re*.12,(J?-.36:-.2)+ke+Math.sin(Z*.55)*.12*tt+_e*.35+(V?W:0),Math.sin(Z*.8+1)*.022*tt),Ue.offset.x=-me.rotation.y*.55,C.app=0,Ge.material.map=Be[C.app],i.live()&&(Be[0].needsUpdate=!0);let mt=[Tt((te-2.62)/.3)*Tt((3.42-te)/.2),Tt((te-4.66)/.28)*Tt((5.32-te)/.22)],at=Tt(1-Math.abs(W)*.9);xe.forEach(({m:ht,i:Ft})=>{let pt=mt[Ft>>1]*at,ct=Ft%2,gt=J||C.block;ht.material.opacity=pt,ht.visible=pt>.01&&(gt||!ct);let Et=J?ct?1.2:1.34:C.block?ct?.98:1:.84;ht.position.set(ct?-Et:Et,(ct?-1.02:.86)+Math.sin(Z*1.05+Ft*1.9)*.07*tt,(ct?.62:.42)+(1-pt)*-.6),ht.rotation.set(0,(ct?.34:-.34)+_e*.2,0),ht.scale.setScalar(J?1:C.block?.8:.76)});let St=te<1.5?v.position:te<5.5?be.position:v.position,ft=te>5.5?4.6:1;le.position.set(St.x+Math.sin(Z*.6)*2.6*ft,St.y+(1.2+Math.cos(Z*.43)*1.4)*ft,St.z+2.7*ft),oe.position.set(St.x+(-2.4+Math.cos(Z*.37)*.8)*ft,St.y+2.6*ft,St.z+3.2*ft),le.intensity=40*ft*ft*(te>5.5?.3:te>1.5?.22:1),oe.intensity=15*ft*ft*(te>5.5?.25:te>1.5?.16:1),x.uniforms.k.value=Qt(.3,.9,Tt(te*1.3))+M*.1,x.uniforms.z.value=Z%7},Ze=(C,Z)=>{if(!Ve(C))return!1;let K=Xa?2:Z/1e3,te=C.t?Tt((Z-C.t)/1e3,0,.1):.05;C.t=Z,Se(C,K,te),Ye(C.x,C.y),t.setRenderTarget(Y),t.clear(),t.render(n,s),Te(xt,pe,Y,1,1),Te(P,ne,pe,1,0),Te(P,pe,ne,0,1),Te(P,Ne,pe,2,0),Te(P,ue,Ne,0,1),Te(P,Ne,ue,2,0),Te(P,ue,Ne,0,2);let J=x.uniforms;return J.a.value=Y.texture,J.b.value=pe.texture,J.c.value=ue.texture,ye.material=x,t.setRenderTarget(null),t.setViewport(0,0,C.x,C.y),t.render(Me,we),(C.cx||(C.cx=C.cv.getContext("2d",{alpha:!1}))).drawImage(e,0,Xe-C.y,C.x,C.y,0,0,C.x,C.y),C.ok||(C.ok=!0,C.cv.style.opacity=1),!0},dt=new Va,Pt=new ve,Qe=(C,Z)=>{let K=C.cv.getBoundingClientRect();return Se(C,(C.t||0)/1e3,0),n.updateMatrixWorld(),Pt.set((Z.clientX-K.left)/K.width*2-1,1-(Z.clientY-K.top)/K.height*2),dt.setFromCamera(Pt,s),dt},vt=(C,Z)=>{let K=C.cv;K.addEventListener("pointerdown",J=>{C.hold={x:J.clientX,y:J.clientY,l:J.clientX,t:performance.now(),m:0};try{K.setPointerCapture(J.pointerId)}catch{}Z()}),K.addEventListener("pointermove",J=>{C.hold&&(C.vel=(J.clientX-C.hold.l)*.011,C.lean=(C.lean||0)+C.vel,C.hold.l=J.clientX,C.hold.m=Math.max(C.hold.m,Math.hypot(J.clientX-C.hold.x,J.clientY-C.hold.y)),Z())});let te=J=>{if(!C.hold)return;let Re=C.hold,ze=C.p,je=ze>2.5&&ze<5.5;C.hold=null;let We=C.lean+C.vel*9;if(C.flip=je&&Math.abs(We)>Math.PI/2?Math.sign(We)*Math.PI:0,Z(),J.type!=="pointerup"||Re.m>8||performance.now()-Re.t>500)return;let $e=Qe(C,J);if(je){let Je=$e.intersectObjects([Ge,me.children[0]])[0];if(Je){Je.object===Ge&&Je.uv&&i.tap(C.app,Je.uv.x,1-Je.uv.y);return}}if(ze<.5)return;let Ee=Oe();$e.ray.intersectPlane(new Tn(Oe(0,1,0),0),Ee)&&Ee.distanceTo(s.position)<150&&(C.tap=C.tap||[],C.n=((C.n||0)+1)%2,C.tap[C.n]={x:Ee.x,z:Ee.z,t:(C.t||0)/1e3})};K.addEventListener("pointerup",te),K.addEventListener("pointercancel",te)};return Be.forEach(C=>t.initTexture(C)),{draw:Ze,touch:vt,canvas:e,compile:()=>t.compile(n,s),fonts:()=>Be.concat(xe.map(C=>C.t)).forEach(C=>C.needsUpdate=!0),slower:()=>rt<et.length-1?(rt++,he.forEach(C=>C.forEach(Z=>Z.dispose())),he.clear(),qe=Xe=0,!0):!1}}var qa={refresh:'<path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>',arrow_drop_down:'<path d="m7 10 5 5 5-5z"/>',more_vert:'<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>',content_copy:'<path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>',push_pin:'<path fill-rule="evenodd" d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/>',close:'<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>',add:'<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>',mic:'<path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>',send:'<path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/>',stop:'<path d="M6 6h12v12H6z"/>',camera_alt:'<circle cx="12" cy="12" r="3.2"/><path d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>',photo_library:'<path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4 2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/>',insert_drive_file:'<path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"/>',tune:'<path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/>',edit_note:'<path d="M3 10h11v2H3v-2zm0-2h11V6H3v2zm0 8h7v-2H3v2zm15.01-3.13.71-.71a.996.996 0 0 1 1.41 0l.71.71c.39.39.39 1.02 0 1.41l-.71.71-2.12-2.12zm-.71.71-5.3 5.3V21h2.12l5.3-5.3-2.12-2.12z"/>',quiz:'<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z"/><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5.99 13c-.59 0-1.05-.47-1.05-1.05 0-.59.47-1.04 1.05-1.04.59 0 1.04.45 1.04 1.04-.01.58-.45 1.05-1.04 1.05zm2.5-6.17c-.63.93-1.23 1.21-1.56 1.81-.13.24-.18.4-.18 1.18h-1.52c0-.41-.06-1.08.26-1.65.41-.73 1.18-1.16 1.63-1.8.48-.68.21-1.94-1.14-1.94-.88 0-1.32.67-1.5 1.23l-1.37-.57C11.51 5.96 12.52 5 13.99 5c1.23 0 2.08.56 2.51 1.26.37.61.58 1.73.01 2.57z"/>',auto_fix_high:'<path d="M7.5 5.6 10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7zm12 9.8L17 14l1.4 2.5L17 19l2.5-1.4L22 19l-1.4-2.5L22 14zM22 2l-2.5 1.4L17 2l1.4 2.5L17 7l2.5-1.4L22 7l-1.4-2.5zm-7.63 5.29a.996.996 0 0 0-1.41 0L1.29 18.96a.996.996 0 0 0 0 1.41l2.34 2.34c.39.39 1.02.39 1.41 0L16.7 11.05a.996.996 0 0 0 0-1.41l-2.33-2.35zm-1.03 5.49-2.12-2.12 2.44-2.44 2.12 2.12-2.44 2.44z"/>',psychology_alt:'<path d="M19.94 9.06C19.5 5.73 16.57 3 13 3 9.47 3 6.57 5.61 6.08 9l-1.93 3.48c-.41.66.07 1.52.85 1.52h1v2c0 1.1.9 2 2 2h1v3h7v-4.68a7.016 7.016 0 0 0 3.94-7.26zM12.5 14c-.41 0-.74-.33-.74-.74s.33-.73.74-.73.73.32.73.73-.31.74-.73.74zm1.76-4.32c-.44.65-.86.85-1.09 1.27-.09.17-.13.28-.13.82h-1.06c0-.29-.04-.75.18-1.16.28-.51.83-.81 1.14-1.26.33-.47.15-1.36-.8-1.36-.62 0-.92.47-1.05.86l-.96-.4c.27-.78.97-1.45 2.01-1.45.86 0 1.45.39 1.75.88.26.43.41 1.22.01 1.8z"/>',play_circle_outline:'<path d="m10 16.5 6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>',ios_share:'<path d="m16 5-1.42 1.42-1.59-1.59V16h-1.98V4.83L9.42 6.42 8 5l4-4 4 4zm4 5v11c0 1.1-.9 2-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h3v2H6v11h12V10h-3V8h3a2 2 0 0 1 2 2z"/>',sync:'<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>',summarize:'<path d="M15 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V9l-6-6zM8 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 1V4.5l5.5 5.5H14z"/>',search:'<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',folder_open:'<path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/>',school:'<path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z"/>',style:'<path d="m2.53 19.65 1.34.56v-9.03l-2.43 5.86c-.41 1.02.08 2.19 1.09 2.61zm19.5-3.7L17.07 3.98a2.013 2.013 0 0 0-1.81-1.23c-.26 0-.53.04-.79.15L7.1 5.95a1.999 1.999 0 0 0-1.08 2.6l4.96 11.97a1.998 1.998 0 0 0 2.6 1.08l7.36-3.05a1.994 1.994 0 0 0 1.09-2.6zM7.88 8.75c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-2 11c0 1.1.9 2 2 2h1.45l-3.45-8.34v6.34z"/>',collections_bookmark:'<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z"/><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 10-2.5-1.5L15 12V4h5v8z"/>',chevron_right:'<path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',keyboard_arrow_up:'<path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>',keyboard_arrow_down:'<path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>',expand_less:'<path d="m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"/>',expand_more:'<path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/>',chat_bubble_outline:'<path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>',help_outline:'<path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/>',check:'<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',wifi_tethering:'<path d="M12 11c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 2c0-3.31-2.69-6-6-6s-6 2.69-6 6c0 2.22 1.21 4.15 3 5.19l1-1.74c-1.19-.7-2-1.97-2-3.45 0-2.21 1.79-4 4-4s4 1.79 4 4c0 1.48-.81 2.75-2 3.45l1 1.74c1.79-1.04 3-2.97 3-5.19zM12 3C6.48 3 2 7.48 2 13c0 3.7 2.01 6.92 4.99 8.65l1-1.73C5.61 18.53 4 15.96 4 13c0-4.42 3.58-8 8-8s8 3.58 8 8c0 2.96-1.61 5.53-4 6.92l1 1.73c2.99-1.73 5-4.95 5-8.65 0-5.52-4.48-10-10-10z"/>',visibility:'<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',vibration:'<path d="M0 15h2V9H0v6zm3 2h2V7H3v10zm19-8v6h2V9h-2zm-3 8h2V7h-2v10zM16.5 3h-9C6.67 3 6 3.67 6 4.5v15c0 .83.67 1.5 1.5 1.5h9c.83 0 1.5-.67 1.5-1.5v-15c0-.83-.67-1.5-1.5-1.5zM16 19H8V5h8v14z"/>',play_arrow:'<path d="M8 5v14l11-7z"/>',restore:'<path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>',receipt_long:'<path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"/><path d="M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"/>',delete_outline:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5-1-1h-5l-1 1H5v2h14V4z"/>',mail_outline:'<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>',arrow_upward:'<path d="m4 12 1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/>',arrow_downward:'<path d="m20 12-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"/>',keyboard_backspace:'<path d="M21 11H6.83l3.58-3.59L9 6l-6 6 6 6 1.41-1.41L6.83 13H21z"/>',bolt:'<path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"/>',wb_cloudy:'<path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z"/>',place:'<path d="M12 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6-1.8C18 6.57 15.35 4 12 4s-6 2.57-6 6.2c0 2.34 1.95 5.44 6 9.14 4.05-3.7 6-6.8 6-9.14zM12 2c4.2 0 8 3.22 8 8.2 0 3.32-2.67 7.25-8 11.8-5.33-4.55-8-8.48-8-11.8C4 5.22 7.8 2 12 2z"/>',pin_o:'<path d="M14 4v5c0 1.12.37 2.16 1 3H9c.65-.86 1-1.9 1-3V4h4m3-2H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3V4h1c.55 0 1-.45 1-1s-.45-1-1-1z"/>',warn:'<path d="M12 5.99 19.53 19H4.47L12 5.99M12 2 1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"/>',palette:'<path d="M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.04 10 9c0 3.31-2.69 6-6 6h-1.77c-.28 0-.5.22-.5.5 0 .12.05.23.13.33.41.47.64 1.06.64 1.67A2.5 2.5 0 0 1 12 22zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8c.28 0 .5-.22.5-.5a.54.54 0 0 0-.14-.35c-.41-.46-.63-1.05-.63-1.65a2.5 2.5 0 0 1 2.5-2.5H16c2.21 0 4-1.79 4-4 0-3.86-3.59-7-8-7z"/><circle cx="6.5" cy="11.5" r="1.5"/><circle cx="9.5" cy="7.5" r="1.5"/><circle cx="14.5" cy="7.5" r="1.5"/><circle cx="17.5" cy="11.5" r="1.5"/>',key:'<path d="M21 10h-8.35A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H13l2 2 2-2 2 2 4-4.04L21 10zM7 15c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3z"/>',pay:'<path d="M19 14V6c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zm-2 0H3V6h14v8zm-7-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm13 0v11c0 1.1-.9 2-2 2H4v-2h17V7h2z"/>',backup:'<path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.469 5.469 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zM8 13h2.55v3h2.9v-3H16l-4-4z"/>',edit_o:'<path d="m14.06 9.02.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83a.996.996 0 0 0 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"/>',circle_o:'<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>',person:'<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>',flag_o:'<path d="m12.36 6 .4 2H18v6h-3.36l-.4-2H7V6h5.36M14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6L14 4z"/>',flag:'<path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/>',sell:'<path d="m21.41 11.41-8.83-8.83c-.37-.37-.88-.58-1.41-.58H4c-1.1 0-2 .9-2 2v7.17c0 .53.21 1.04.59 1.41l8.83 8.83c.78.78 2.05.78 2.83 0l7.17-7.17c.78-.78.78-2.04-.01-2.83zM12.83 20 4 11.17V4h7.17L20 12.83 12.83 20zM6.5 5a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z"/>',menu_book:'<path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.500V8c1.35-.85 3.8-1.500 5.5-1.500 1.2 0 2.4.15 3.5.5v11.500z"/>',system_update:'<path d="M17 1.010 7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.990-2-1.990zM17 19H7V5h10v14zm-1-6h-3V8h-2v5H8l4 4 4-4z"/>',ticket:'<path d="M22 10V6c0-1.11-.9-2-2-2H4c-1.1 0-1.990.89-1.990 2v4c1.1 0 1.990.9 1.990 2s-.89 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-2-1.460c-1.190.690-2 1.990-2 3.460s.81 2.770 2 3.460V18H4v-2.540c1.190-.690 2-1.990 2-3.460 0-1.480-.8-2.770-1.990-3.460L4 6h16v2.540z"/>'};var Ds={London:{now:12,lo:10,hi:13,rain:40,k:"cloud",sun:1,d:"Partly cloudy",tz:"Europe/London",in:"United Kingdom"},Paris:{now:9,lo:7,hi:11,rain:85,k:"rain",d:"Light rain",tz:"Europe/Paris",in:"France"},Tokyo:{now:8,lo:3,hi:11,rain:0,k:"clear",d:"Clear sky",tz:"Asia/Tokyo",in:"Japan"},Manchester:{now:10,lo:8,hi:11,rain:70,k:"cloud",d:"Overcast",tz:"Europe/London",in:"United Kingdom"},Lagos:{now:30,lo:25,hi:32,rain:5,k:"clear",d:"Clear sky",tz:"Africa/Lagos",in:"Nigeria"},Nairobi:{now:22,lo:14,hi:25,rain:20,k:"cloud",sun:1,d:"Partly cloudy",tz:"Africa/Nairobi",in:"Kenya"},"New York":{now:-1,lo:-4,hi:2,rain:60,k:"snow",d:"Light snow",tz:"America/New_York",in:"United States"},Toronto:{now:-5,lo:-9,hi:-2,rain:50,k:"snow",d:"Snow",tz:"America/Toronto",in:"Canada"},Mumbai:{now:28,lo:22,hi:31,rain:0,k:"fog",d:"Mist",tz:"Asia/Kolkata",in:"India"},Sydney:{now:24,lo:19,hi:27,rain:65,k:"storm",d:"Thunderstorm",tz:"Australia/Sydney",in:"Australia"},Dubai:{now:23,lo:17,hi:26,rain:0,k:"clear",d:"Clear sky",tz:"Asia/Dubai",in:"United Arab Emirates"},Berlin:{now:3,lo:0,hi:5,rain:30,k:"cloud",d:"Overcast",tz:"Europe/Berlin",in:"Germany"}},Uy={clear:["#FFFFFF","#FFB800"],cloud:["#FFFFFF","#9AA7B8"],rain:["#FFFFFF","#3FA2FF"],snow:["#FFFFFF","#8CC8FF"],storm:["#FFFFFF","#8A6CFF"],fog:["#FFFFFF","#AEB6C2"]},Fy={clear:["#0B1220","#E8D9A0"],cloud:["#0E1622","#6F7F95"],rain:["#0B1626","#3FA2FF"],snow:["#0E1826","#9FD3FF"],storm:["#0D0F1E","#8A6CFF"],fog:["#121821","#7C8797"]},Ny="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z";function Pu(i){let e="",t=12;try{e=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:i.tz}).format(new Date),t=+e.slice(0,2)}catch{e=new Date().toTimeString().slice(0,5),t=+e.slice(0,2)}let n=t>=7&&t<17,s=i.k,[r,a]=(n?Uy:Fy)[s],o=[],l=(v,h,p,E,_,b,T,A="")=>o.push(`<i style="left:${v}px;top:${h}px;width:${p}px;height:${E}px;border-radius:${_}px;background:${b};${A}" ${T?`data-v='${JSON.stringify(T)}'`:""}></i>`),c=(v,h,p="ease-in-out")=>`transition:${v} ${h}ms ${p};`,u=n?"#C4CFDD":"#F4F7FB",f=n?"#DEE5EE":"#AEB9C7",d=n?"#2F8BFF":"#3FA2FF",g=n?"#8CC8FF":"#FFFFFF",y=n?"#B3BBC7":"#8E9AAB";if(s==="clear"&&n){l(39,26,32,32,16,"#FFC21A",[{transform:"scale(1)"},{transform:"scale(1.08)"}],c("transform",1700));let v="";for(let h=0;h<10;h++){let p=h*Math.PI/5;v+=`<i style="left:${55+29*Math.cos(p)-2}px;top:${42+29*Math.sin(p)-6}px;width:4px;height:12px;border-radius:2px;background:#FFA400;box-shadow:0 0 11px #ffa400d9;transform:rotate(${p+Math.PI/2}rad);opacity:${h%2?.45:1};${c("opacity",1600)}" data-v='${JSON.stringify([{opacity:h%2?.45:1},{opacity:h%2?1:.45}])}'></i>`}o.push(`<i style="left:0;top:0;width:110px;height:84px;${c("transform",1700,"linear")}" data-v='[{},{},1]'>${v}</i>`)}else if(s==="clear")l(34,24,34,34,17,"#F4F1DE"),l(46,17,30,30,15,r),[[16,18],[84,22],[78,62],[22,60],[60,10]].forEach(([v,h],p)=>l(v,h,4,4,2,"#FFFFFF",[{opacity:p%2?1:.3},{opacity:p%2?.3:1}],`opacity:${p%2?1:.3};box-shadow:0 0 8px #ffffffcc;`+c("opacity",1600)));else{let v=i.sun;if(v&&n){for(let _=0;_<8;_++){let b=_*Math.PI/4;l(80+19*Math.cos(b)-1.5,24+19*Math.sin(b)-4,3,8,2,"#FFA400",[{opacity:_%2?.45:1},{opacity:_%2?1:.45}],`transform:rotate(${b+Math.PI/2}rad);opacity:${_%2?.45:1};`+c("opacity",1600))}l(68,12,24,24,12,"#FFC21A")}else v&&(l(70,8,24,24,12,"#F4F1DE"),l(78,4,21,21,11,r));let h=s==="storm",p=h?n?"#9AA6B6":"#C9D1DC":u;if(l(44,v?28:22,50,25,12.5,h?n?"#B8C2CF":"#8792A3":f,[{left:"46px"},{left:"32px"}],c("left",2400)),l(14,v?18:10,58,29,14.5,p,[{left:"14px"},{left:"26px"}],c("left",2400)),h||s==="rain")for(let _=0;_<4;_++)l(26+_*14,52,3,11,2,d,[{top:"50px",opacity:1},{top:"72px",opacity:0}],`transition:top ${900+_*120}ms ease-in,opacity 900ms ease-in;`);if(s==="snow")for(let _=0;_<4;_++)l(24+_*16,52,7,7,4,g,[{top:"50px",left:24+_*16+"px",opacity:1},{top:"72px",left:30+_*16+"px",opacity:0}],`transition:top ${1500+_*150}ms ease-in-out,left ${1500+_*150}ms ease-in-out,opacity 1500ms ease-in;`);if(h&&o.push(`<i style="left:44px;top:40px;opacity:0;${c("opacity",200,"linear")}" data-v='[{"opacity":0},{"opacity":1}]'><svg width="28" height="28" viewBox="0 0 24 24" fill="${n?"#FFB800":"#FFD60A"}"><path d="${Ny}"/></svg></i>`),s==="fog")for(let _=0;_<3;_++)l(18,50+_*9,64,5,3,y,[{left:10+_*6+"px"},{left:30-_*6+"px"}],"opacity:.8;"+c("left",2400))}return{html:`<div class="scn" style="background:${r};border-color:${a}">${o.join("")}</div>`,said:`${i.d}
${n?"Day":"Night"}  |  ${e} there
${i.lo}° to ${i.hi}°  |  rain chance today ${i.rain}%`,day:n,bg:r,line:a}}var Lu={start:["Press anything","This is the app as you see it on the first day. Press the S at the top to open the menu."],side:["The menu","Your chats and every screen live here. Press outside it, or Back, to close it."],refresh:["Refresh","Rebuilds the screen in about a second if anything ever looks stuck. Your chat stays where it was."],models:["Choose the AI","Selux Free is the one everybody has. Claude is planned for Selux Plus, much later."],plus:["Selux Free and Plus","Everything here is about the free one. Plus is planned for later, with no date and no price yet."],flag:["Is this answer wrong?","It shows you exactly what would be sent: one question and one answer, without your name. Nothing goes until you press Send."],s_you:["About you","Your name, your code, and what you use Selux for. Everyday hides the study parts."],b_myname:["Your name","Type any name to try it. Then open a new chat, or the menu."],model:["Model changed","The next reply comes from this one. You can switch in the middle of a chat."],dots:["Tools for this chat","Summarise it, search inside it, see its pinned messages and files, or turn it into flashcards."],tools:["The + button","Add photos and files, change how it answers, or start a study tool. The list scrolls."],ask:["Pick a sample question","This copy has five answers ready, so trying it costs nothing. The real app takes any question."],reply:["A reply","The icons under it copy it, pin it, tell us it is wrong, or ask for a different answer."],card:["It asks before it acts","The email is only a draft. You can change every word, and your own email app sends it."],sent:["Nothing was sent","This is a copy, so no email left the page. In the real app, your email app opens with it."],memcard:["Your memory, your choice","It never saves something about you quietly. It shows you the words first."],memory:["Saved","The real app would use this in every new chat. You can ask it to forget at any time."],mic:["Speak instead of typing","The dots move with your voice. The square stops, the arrow stops and sends. Your microphone is not on here."],micdone:["Your words, ready to check","What you said waits in the box, so you can fix a word before you send it."],pin:["Pinned messages","Press the pin under any message to find it again from the three dots."],sum:["Summary","The main points of the chat, what you decided, and what is still open."],find:["Find in chat","Type a word and every place it appears is highlighted. The arrows jump between them."],files:["Files","The real app reads the typed words in PDFs, Word files, slides and spreadsheets."],photo:["Photos","Selux Free can’t see photos yet. Type the words out until then."],subject:["Subject","Tells the app which exam style to use in this chat."],cards:["Flashcards","Made from what you just talked about. Press the card to turn it over."],mode:["How it answers","Study checks you understood. Exam week keeps it short. Chill is relaxed."],notes:["Notes","Searches the notes you have saved on your own device."],quiz:["Quiz","Asks you again about mistakes you logged, a few days later, so they stick."],mistake:["Mistake log","Write down what went wrong once. The app brings it back after 1, 3 and 7 days."],brain:["Brain dump","Type everything on your mind and it sorts it into today, this week, worries and ideas."],video:["Summarise a video","Paste a YouTube link and get the main points."],saved:["Saved messages","Messages you wrote with no internet send themselves when you are back online. You can also send them here."],tpl:["Templates","A ready start to a sentence, so you only type the end."],town:["Your towns","Pick one and the card changes. The weather here is a sample. The real app shows the sky outside right now."],new:["New chat","Every chat is separate. A new one opens with the Today card."],dash:["Dashboard","How many free messages are left today, your mistakes, and whether everything works."],d_mist:["Mistakes and topics","Shows your weakest topics once you start logging mistakes. It is empty for a new user."],d_voice:["Voice and keys","Voice typing works without a key too."],acad:["Academic","For revision: exam dates, a focus timer, and practice papers with mark schemes."],a_exam:["Exam countdown","Add an exam and it also appears on the Today card."],examadd:["Added","Open a new chat and you will see it under Coming up on the Today card."],a_study:["Study mode","A focus timer, mistakes due today, and a timed paper that cannot be paused."],focus:["Focus timer","It is really counting. Change the length while it is stopped."],timed:["Timed paper","Like the real exam: it counts down and there is no pause."],a_papers:["Practice papers","Choose how many questions and marks. It writes a new paper with its mark scheme."],a_mood:["How are you feeling?","Changes the tone for this session only. It is never saved."],a_week:["Your last 7 days","Minutes you studied each day, and your streak."],hw:["Check my working","Type it one line at a time and it marks it like an examiner."],inbox:["Memory inbox","Turn suggestions on, and things worth remembering wait here. Nothing is saved until you press the tick."],about:["About","What the app is, and where your data lives: on your own device."],set:["Settings","Press Personalization to change the colours, or About you to add a name."],s_look:["Personalization","Press Colour, Theme or a font. The whole app changes, and so does this phone."],l_accent:["Colour","Seven colours. The logo, the buttons and the glow all follow it."],l_theme:["Theme","Black or white. Every screen follows it."],l_size:["Text size","Four sizes, for the whole app."],l_reply:["Font of the answers","Only if you want the answers to look different."],l_mine:["Font","The font of the whole app."],b_theme:["Theme","Black or white. Every screen follows it."],b_logo_anim:["Logo animation","Plays when the app opens and while it thinks."],b_load_anim:["Loading animation","Press one to watch it."],b_size:["Text size","Four sizes, for the whole app."],s_keys:["Keys and email","You can start without a key. Your own free Groq key gives you more messages, and it is kept only on your device."],b_groq:["Groq key","Optional and free. With it you get about 50 to 90 messages a day."],b_claude:["Claude key","Optional, and paid. Most people leave it empty."],b_mail:["Email","Optional. Without it, email drafts open in your own email app."],nokey:["Switched off on purpose","Never type a key or password into a web page like this one. In the real app they stay on your device."],conn:["Test connection","Checks the internet and every key, and tells you in plain words what is wrong."],s_chat:["Chat behaviour","How it answers, what your voice does, your towns, vibration and the home screen widget."],b_web:["Web search","Auto looks things up only when the question needs something fresh."],b_places:["Places","Add a city and it joins the list on the Today card."],b_widget:["Home screen widget","Four designs for your home screen, all with the real sky where you live."],b_photo:["Photo detail","Sharp is better for handwriting and uses a little more credit."],b_back:["Back button","Back closes one thing at a time. Your phone’s Back works in this copy too."],buzz:["Vibration","A small tap when you send or record. On some phones you can feel it now."],s_files:["Files in all chats","Everything you ever sent, with its size, so you can delete it."],s_backup:["Backup","One file with your chats and notes. Your keys are never in it."],s_help:["Help","The user guide, how to update, and a way to write to us."],b_glow:["Glow","Reduced turns the soft lights off, which helps older phones."],b_suggest:["Suggestions","Turn this off and it never offers to remember anything."]};var vr={Gold:["#FFB000","#2B1A05"],Blue:["#3D8BFF","#0B1B33"],Green:["#22C55E","#0A2416"],White:["#FFFFFF","#2A2A31"],Red:["#F5555B","#341214"],Purple:["#A77BFF","#231339"],Pink:["#FF6DB8","#361229"]},Iu={Gold:["#9A5B00","#FFE7B3"],Blue:["#1F63D6","#D7E6FF"],Green:["#12803C","#D1F2DF"],White:["#000000","#DCDCE4"],Red:["#C42B31","#FFDADB"],Purple:["#6B3FD4","#E8DDFF"],Pink:["#C2257B","#FFDBEC"]},Bu={Georgia:"sxGelasio","Palatino Linotype":"sxGelasio",Cambria:"sxGelasio","Times New Roman":"sxCrimson","Segoe UI":"sxOpen"},Du=["Georgia","Times New Roman","Arial","Roboto","Segoe UI","Palatino Linotype","Cambria"],Ya=i=>({"Palatino Linotype":"Palatino","Same as my font":"Same as the app"})[i]||i,Uu={Small:12,Normal:14,Large:17,Huge:20},Za=i=>({sxCrimson:"sxCrimson,'Crimson Text',Georgia,serif",sxGelasio:"sxGelasio,Georgia,serif",sxOpen:"sxOpen,'Open Sans',Roboto,system-ui,sans-serif"})[Bu[i]]||(i==="Arial"?"Arial,Helvetica,sans-serif":"Roboto,system-ui,sans-serif"),Ja=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],Fu="735,527 845,493 764,540",oc=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),on=(i,e)=>`rgba(${oc(i)},${e})`,sc=(i,e,t)=>{let n=oc(i),s=oc(e);return`rgb(${n.map((r,a)=>Math.round(r+(s[a]-r)*t))})`},Nt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),_t=(i,e=24)=>`<svg class="i" width="${e}" height="${e}" viewBox="0 0 24 24" aria-hidden="true">${qa[i]}</svg>`,Nu=i=>new Promise(e=>setTimeout(e,i)),Us=()=>new Date().toTimeString().slice(0,5),xr=matchMedia("(prefers-reduced-motion:reduce)").matches,rc=[["What can you do?",`I can help with a lot:

- **Read** your files, links and YouTube videos
- **Search** the web by itself when a question needs fresh facts
- **Draw** graphs and work through maths step by step
- **Draft** emails, and wait for you to press Send`],["Who built you?","Selux Labs, founded by Samuel. Underneath I run on an open model, which is free."],["Draft an email to Alex","Here is a draft. Your own email app sends it, when you press Send there.",{k:"email"}],["Remember that I like short answers","I can keep that.",{k:"memory"}],["Tell me something odd","A day on Venus is longer than a year on Venus. It spins that slowly."]],Ka=[["normal","Normal"],["study","Study (explain, then check I understood)"],["exam","Exam week (short, to the point, exam style)"],["chill","Chill (relaxed and light)"]],ac=[["","General"],["maths","Maths"],["physics","Physics"],["cs","Computer Science"]],Oy=[["1","On"],["0","Off"]],Ou=[["1","1 hour"],["3","3 hours"],["6","6 hours"],["12","12 hours"]],ku=()=>({accent:"Blue",theme:"dark",size:"Normal",reply:"Clean default",mine:"Georgia",name:"",use:"both",age:"1",asked:0,logo_anim:"random",load_anim:"random",mode:"normal",web:"auto",ask_cost:"5",many:"best",low:"1",recall:"1",clean:"0",digits:"1",reader:"auto",going:"1",resume:"6",fresh:"6",photo:"normal",inside:"1",vib:"1",back:"1",glow:"",suggest:"0",model:"Selux Free",balance:null,places:["London","Paris","Tokyo"],place:"London"}),ky={random:"Random mix",build:"Build up only",off:"Off"},By={random:"Random mix",orbit:"Orbit",trace:"Light trace",flip:"Flip wave"};function zu(i,e={}){i.innerHTML='<div class="sx"></div>';let t=i.firstChild,n=ku(),s="chat",r="",a="",o=[],l="",c="",u=!1,f=[],d,g=0,y=0,v=0,h={exam:1},p=[],E="normal",_="Maths",b=!1,T={min:25,left:1500,on:0,mode:"Focus"},A={left:0,on:0,note:""},L=[],N="",S="",R="",k="",Q=0,G=null,U="",X=[],j=0,ie=[],de=!1,H=m=>t.querySelector(m),ce=m=>[...t.querySelectorAll(m)],I=m=>{let M=Lu[m];M&&e.tell&&e.tell(m,M[0],M[1])},ee=()=>e.changed&&e.changed(),be=(m,M="")=>{let O=n.theme==="light"&&n.accent==="White"?"#141414":vr[n.accent][0];return`<svg class="${M}" width="${m}" height="${m}" viewBox="0 0 1280 1280" aria-hidden="true"><g fill="${O}">${Ja.map($=>`<polygon points="${$.map(ae=>ae.join()).join(" ")}"/>`).join("")}</g><polygon points="${Fu}" fill="${sc(O,"#000000",.5)}"/></svg>`},me=(m,M,O=24,$="",ae="")=>`<button class="ib ${ae}" data-a="${M}" aria-label="${$||M}">${_t(m,O)}</button>`,fe=(m,M,O="")=>`<button class="ch ${O}" data-a="${M}">${m}</button>`,He=(m,M,O="",$="")=>`<input class="pi" id="sx-${M}" placeholder="${m}" value="${Nt(O)}" autocomplete="off" spellcheck="false" ${$}>`,Ae=m=>`<p class="m f12">${m}</p>`,Ie=()=>{let m=n.theme==="light",[M]=(m?Iu:vr)[n.accent],O=sc(m?"#F6F6F9":"#0A0A0C",M,.09),$=m?"#16161B":"#F2F2F2",ae={g:M,ub:O,bg:m?"#F6F6F9":"#0A0A0C",p:m?"#E8E8EE":"#15151B",t:$,m:m?"#63636E":"#8A8A93",sb:m?"#FFFFFF":"#0F0F14",sc:m?"rgba(0,0,0,.33)":"rgba(0,0,0,.4)",on:m?"#FFFFFF":"#0A0A0C",in:m?"#DCDCE2":"#212127",glow:on(M,m?.25:.4),g15:on(M,.15),g22:on(M,.22),g30:on(M,.3),g40:on(M,.4),t08:on($,.08),t10:on($,.1),t30:on($,.3),bs:on(M,m?.07:.12),dl:m?"#36618E":"#A0CAFD",hd:m?"#5D5D5D":"#ABABAB",tb:m?"#303030":"#E7E7E7",tc:m?"#F1F1F1":"#1B1B1B",fs:m?`0 4px 17px rgba(0,0,0,.165),0 4px 15px ${on(M,.08)}`:`0 4px 12.5px rgba(0,0,0,.6),0 4px 15px ${on(M,.133)}`,fS:m?`0 4px 22px rgba(0,0,0,.165),0 4px 19px ${on(M,.08)}`:`0 4px 15px rgba(0,0,0,.6),0 4px 17px ${on(M,.1)}`,ss:m?"0 3px 15px rgba(0,0,0,.12)":`0 3px 15px rgba(0,0,0,.5),0 0 15px ${on(M,.08)}`,f:Za(n.mine),rf:n.reply==="Clean default"?"Roboto,system-ui,sans-serif":n.reply==="Same as my font"?Za(n.mine):Za(n.reply),ts:Uu[n.size]+"px",rl:".25px"};n.glow&&(ae.fs=ae.fS=ae.ss="none",ae.bs="transparent");for(let ke in ae)t.style.setProperty("--"+ke,ae[ke]);t.classList.toggle("dim",!!n.glow),e.look&&e.look(ae,n)},Be=()=>{t.innerHTML=`<div class="hd">${me("refresh","refresh",24,"Refresh the app","rf")}<button class="lg" data-a="side" aria-label="Menu">${be(48)}</button><button class="md" data-a="models" aria-label="Choose model"><span>${n.model}</span>${_t("arrow_drop_down",18)}</button>${me("more_vert","dots",22,"More","dt")}</div>
 <div class="bd" id="sx-chat"><div class="wm">${be(280)}</div><div class="ls sc"></div><button class="dn" data-a="down" aria-label="Newest message" hidden>${_t("keyboard_arrow_down",22)}</button><div class="fn" hidden></div><div class="cp"></div></div>
 <div id="sx-page"></div><div class="shade" data-a="shut" hidden></div><div class="mn mm"></div><div class="mn" id="sx-dots" style="right:20px;top:64px;width:230px"></div><div class="mn" id="sx-tools" style="left:22px;bottom:138px;width:270px"></div><div class="mn" id="sx-ask" style="left:22px;bottom:138px;width:300px"></div><div class="mn pm" id="sx-town"></div>
 <div class="sm" data-a="side"></div><nav class="sb"></nav><div class="ov" data-a="unov"></div><div class="to" role="status"></div><div class="ld"></div>`;let m=H(".ls");m.onscroll=()=>{H(".dn").hidden=m.scrollHeight-m.scrollTop-m.clientHeight<90},Oe()},Ge=()=>{let m=H(".cp");m.innerHTML=`<button class="bx ${N?"":"e"}" data-a="ask" aria-label="Message">${N?Nt(N):"Message"}</button>`+(Q===1?`<div class="br">${me("close","rec:x",22,"Cancel")}<div class="wv" style="gap:4px">${"<i></i>".repeat(26)}</div><button class="ib" style="width:34px;height:34px;background:var(--t14,var(--t10));color:var(--t);margin:0 4px" data-a="rec:stop" aria-label="Stop">${_t("stop",18)}</button>${me("arrow_upward","rec:send",20,"Send","sd")}</div>`:`<div class="br">${me("add","tools",24,"Add and tools")}<s></s>${me("mic","mic",20,"Speak")}${g?me("stop","stop",20,"Stop","sd"):me("send","send",20,"Send","sd")}</div>`)},Ue=()=>{let m=new Date().getHours();return(m<12?"Good morning":m<18?"Good afternoon":"Good evening")+(n.name?", "+n.name:"")+". What are we working on?"},D=m=>((m.match(/\*\*/g)||[]).length%2&&(m+="**"),m.split(`

`).map(M=>/^- /.test(M)?`<ul>${M.split(`
`).map(O=>`<li>${xe(O.replace(/^-\s?/,""))}</li>`).join("")}</ul>`:`<p>${xe(M)}</p>`).join("")),xe=m=>(m=Nt(m).replace(/\*\*(.*?)\*\*/g,(M,O)=>O?`<b>${O}</b>`:""),u&&U?m.replace(new RegExp(U.replace(/[^\w ]/g,"")||"\0","gi"),M=>`<mark>${M}</mark>`):m),se=(m,M,O)=>`<div class="ft"><span>${m.t}</span><button data-a="copy:${M}" aria-label="Copy">${_t("content_copy",15)}</button>${m.sys?"":`<button data-a="pin:${M}" class="${m.pin?"on":""}" aria-label="Pin this message">${_t(m.pin?"push_pin":"pin_o",15)}</button>`}${m.sys||m.me?"":`<button data-a="flag:${M}" class="${m.flag?"on":""}" aria-label="Is this answer wrong?">${_t(m.flag?"flag":"flag_o",15)}</button>`}${O?`<button data-a="again" aria-label="Answer again">${_t("refresh",15)}</button>`:""}</div>`,le=(m,M)=>{let O=m.card,$=O.done,ae=(...tt)=>$?"":`<div class="chips">${tt.map(([bt,mt])=>fe(bt,mt+":"+M)).join("")}</div>`,ke="",Ke=O.say||ke?`<p class="m f12">${O.say||ke}</p>`:"";return O.k==="email"?`<div class="cd"><div class="hx">${_t("mail_outline",20)}Email draft</div><div class="fl"><small>To</small>${He("","to","alex@example.com",$?"readonly":"")}</div><div class="fl"><small>Subject</small>${He("","sub","Running a little late",$?"readonly":"")}</div><div class="fl"><small>Message</small><textarea class="pi" rows="6" ${$?"readonly":""}>Hi Alex,

My train is delayed, so I will be about 15 minutes late. Please start without me.

See you soon</textarea></div>${ae(["Open in my email app","esend"],["Dismiss","edis"])}${Ke}</div>`:`<div class="cd"><div class="hx">${_t("psychology_alt",20)}Save to memory?</div><div class="fl"><small>Memory (you can edit it)</small>${He("","mem",O.text||"Prefers short answers",($?"readonly ":"")+'style="height:48px;border-radius:16px"')}</div>${ae(["Save","msave"],["Dismiss","mdis"])}${Ke}</div>`},oe=(m,M,O)=>m.day?'<div class="day">Today</div>':m.today?nt()+(d.kept?"":'<p class="m f12" style="text-align:center;padding:2px 24px">Selux is an AI and can make mistakes. Check anything important.</p>'):m.think?`<div class="th" id="sx-think">${n.logo_anim==="off"?"":`<span class="spin">${be(26)}</span>`}Thinking...</div>`:m.me?`<div class="me" data-i="${M}"><p>${xe(m.x)}</p>${se(m,M)}</div>`:`<div class="bb" data-i="${M}">${D(m.x)}${m.card&&!m.live?le(m,M):""}${m.live?`<div class="ft" style="height:16px"><span>${m.t}</span></div>`:se(m,M,O&&!m.sys)}</div>`,ye=m=>{let M=H(".ls"),O=M.scrollTop,$=d.msgs.map((ae,ke)=>!ae.me&&!ae.sys&&!ae.day&&!ae.today&&!ae.think?ke:-1).filter(ae=>ae>=0).pop();M.innerHTML=d.msgs.map((ae,ke)=>oe(ae,ke,ke===$)).join(""),M.scrollTop=m?1e6:O,xt(),H(".dn").hidden=M.scrollHeight-M.scrollTop-M.clientHeight<90},we=()=>{g++,g=0,d={title:"",msgs:[{x:Ue(),t:Us(),sys:1},{today:1}]},N="",ye(),H(".ls").scrollTop=0,Ge()},Me=m=>{d.msgs.push({x:m,t:Us(),sys:1}),ye(1)},Fe=async(m,M)=>{if(g)return;let O=g=Date.now(),$=d,ae=M||rc.find(St=>St[0]===m)||[m,"This is the virtual copy, so I can only answer the sample questions. In the real app you can ask me anything here."];$.kept||($.kept=1,$.title=m.slice(0,30),f.unshift($),$.msgs.push({day:1})),$.msgs.push({me:1,x:m,t:Us()}),N="",Ge();let ke={think:1};$.msgs.push(ke),ye(1);let Ke=()=>g===O&&$===d,tt=0,bt=setInterval(()=>{let St=H(".spin");St?St.style.transform=`scaleX(${Math.max(.08,Math.abs(Math.cos(tt+=.11)))})`:clearInterval(bt)},60);if(await Nu(1150),clearInterval(bt),$.msgs.splice($.msgs.indexOf(ke),1),!Ke()){$===d&&ye(1);return}let mt={x:"",t:Us(),live:1,card:ae[2]&&{...ae[2]}};$.msgs.push(mt),ye(1);let at=ae[1].split(/(?<= )|(?<=\n)/);for(let St=0;St<at.length&&Ke();St++){mt.x+=at[St];let ft=ce(".bb").pop();if(ft){ft.innerHTML=D(mt.x)+`<div class="ft" style="height:16px"><span>${mt.t}</span></div>`;let ht=H(".ls");ht.scrollHeight-ht.scrollTop-ht.clientHeight<120&&(ht.scrollTop=1e6)}await Nu(xr?0:45)}g===O&&(g=0,Ge()),mt.live=0,$===d&&ye(1),ae[2]?I(ae[2].k==="email"?"card":"memcard"):I("reply")},nt=()=>{let m=Ds[n.place]||Ds.London,M=Pu(m,n.place);return`<div class="td"><div class="tr"><div class="tw"><p class="tt" style="font-size:${Math.max(15,Math.min(26,Math.floor(129/(.6*Math.max(4,...n.place.split(" ").map($=>$.length))))))}px">${m.now}°C  ${Nt(n.place)}</p><p class="ds">${M.said}</p></div>${M.html}</div>${n.places.length>1?`<button class="pl" data-a="town" aria-label="Choose the town">${_t("place",14)}${Nt(n.place)}${_t("arrow_drop_down",18)}</button>`:""}${p.length?`<div class="cu"><p class="m">Coming up</p>${p.slice(0,3).map($=>`<p>${Nt($.n)}:&nbsp; ${$.d?$.d+" days":"today"}</p>`).join("")}</div>`:""}</div>`},xt=()=>{ce(".scn i").forEach(m=>{let M=m.dataset.v&&JSON.parse(m.dataset.v);M&&(m._v=M)})},P=()=>{!i.isConnected||i.offsetParent===null||document.hidden||(y++,ce(".scn i").forEach(m=>{let M=m._v;if(!M)return;let O=M[y%2];for(let $ in O)m.style[$]=O[$];M[2]&&(m.style.transform=`rotate(${y*36}deg)`)}))},x=(m,M,O)=>`<button class="it" data-a="${O}">${_t(m,22)}<span>${M}</span></button>`,Y='<div class="hr"></div>',pe={models:()=>[".mm",[["Selux Free","no key needed"],["Claude","Selux Plus, planned for later"]].map(([m,M])=>`<button class="op" data-a="model:${m}">${m}<small>${M}</small></button>`).join("")],dots:()=>["#sx-dots",x("summarize","Summarise this chat","sum")+x("search","Find in chat","find")+x("push_pin",`Pinned messages (${d.msgs.filter(m=>m.pin).length})`,"pins")+x("folder_open","Files in this chat (0)","cfiles")+x("school","Subject: "+ac.find(m=>m[0]===(d.subj||""))[1],"subject")+x("style","Make flashcards","cards")+x("collections_bookmark","My flashcards","decks")+x("ios_share","Export this chat","export")],subject:()=>["#sx-dots",ac.map(([m,M])=>x(m===(d.subj||"")?"check":"circle_o",M,"subj:"+m)).join("")],tools:()=>["#sx-tools",`<div class="sc" style="height:330px">${x("camera_alt","Camera","cam")+x("photo_library","Photos","photos")+x("insert_drive_file","Files","files")+x("tune","Mode: "+Ka.find(m=>m[0]===n.mode)[1].split(" (")[0],"mode")+Y+x("edit_note","Notes","notes")+x("quiz","Quiz","quiz")+x("warn","Log a mistake","logm")+x("auto_fix_high","Find my mistakes","findm")+x("psychology_alt","Brain dump","brain")+x("play_circle_outline","Summarise video","video")+x("ios_share","Export this chat","export")+x("sync","Send saved messages","saved")+Y}<p class="m f12" style="padding:2px 0 4px 14px">Templates</p><div class="chips" style="padding:0 8px 6px">${["Explain simply","Exam question","Check my work","Revision plan"].map(m=>fe(m,"tpl:"+m)).join("")}</div></div>`],ask:()=>["#sx-ask",`<p class="m f12" style="padding:8px 14px 6px">Sample questions, so nothing is spent</p>${rc.map(([m],M)=>x("chat_bubble_outline",m,"q:"+M)).join("")}`],town:()=>["#sx-town",n.places.map(m=>`<button data-a="place:${Nt(m)}" ${m===n.place?'style="color:var(--g);font-weight:700"':""}>${Nt(m)}</button>`).join("")]},ne=()=>{l="",ce(".mn").forEach(m=>m.classList.remove("on")),H(".shade").hidden=!0},ue=m=>{ne();let[M,O]=pe[m](),$=H(M);if($.innerHTML=O,m==="town"){let ae=t.getBoundingClientRect(),ke=ae.width/384,Ke=H(".pl").getBoundingClientRect();$.style.left=(Ke.left-ae.left)/ke+"px",$.style.top=Math.max(60,(Ke.top-ae.top)/ke)+"px"}(m==="tools"||m==="ask")&&($.style.bottom=H(".cp").offsetHeight+24+"px"),$.classList.add("on"),H(".shade").hidden=!1,l=m},Ne=()=>{let m=(H("#sx-find")||{}).value||"",M=f.filter(O=>O.title.toLowerCase().includes(m.toLowerCase())).sort((O,$)=>($.pin||0)-(O.pin||0));H(".sb").innerHTML=`<div class="sh"><b class="g">SELUX</b><span>${me("refresh","refresh",24,"Refresh the app")}${me("close","side",24,"Close menu","m")}</span></div><button class="ch nc" data-a="new">+ New chat</button>${He("Search chats...","find",m)}<p class="m f12">Recent chats</p><div class="sc" id="sx-rows" style="height:${Math.max(40,34*Math.max(1,M.length)+6)}px;max-height:200px">${ge(M,m)}</div><div class="ln"></div>${[["Dashboard","dash"],...n.use==="everyday"?[]:[["Academic","acad"]],["Memory inbox","inbox"],["Settings","set"],["About","about"]].map(([O,$])=>`<button class="nv" data-a="go:${$}">${O}</button>`).join("")}<div style="flex:1;min-height:12px"></div><div class="ln"></div><button class="pf" data-a="you"><i>${n.name?Nt(n.name[0].toUpperCase()):_t("person",20)}</i><span><b>${n.name?Nt(n.name):"Add your name"}</b><small>Selux Free</small></span></button>`,H("#sx-find").oninput=O=>{let $=O.target.value;H("#sx-rows").innerHTML=ge(f.filter(ae=>ae.title.toLowerCase().includes($.toLowerCase())),$)}},ge=(m,M)=>m.length?m.map(O=>{let $=f.indexOf(O);return R===O?`<div class="rw">${He("","name",O.title,'style="flex:1;border-color:var(--g)"')}<button data-a="named:${$}" aria-label="Save name" class="on2">${_t("check",16)}</button></div>`:`<div class="rw"><button class="nm ${O===d?"on":""}" data-a="chat:${$}">${Nt(O.title)}</button><button data-a="cpin:${$}" class="${O.pin?"on2":""}" aria-label="Pin chat">${_t(O.pin?"push_pin":"pin_o",14)}</button><button data-a="cname:${$}" aria-label="Rename chat">${_t("edit_o",14)}</button><button data-a="cdel:${$}" class="${S===O?"ask":""}" aria-label="Delete chat">${_t("delete_outline",14)}</button></div>`}).join(""):`<p class="m f12">${M?"No matches.":"No chats yet."}</p>`,Te=m=>{de=m,m&&(S=R="",Ne()),t.classList.toggle("so",m)},Oe=()=>{let m=null,M=0,O=H(".sb"),$=H(".sm"),ae=()=>t.getBoundingClientRect().width/384,ke=bt=>{de&&(m=bt.clientX,M=0)},Ke=bt=>{m!==null&&(M=Math.min(0,(bt.clientX-m)/ae()),M<-6&&(O.style.transition=$.style.transition="none",O.style.transform=`translateX(${M}px)`,$.style.opacity=1+M/260))},tt=()=>{m!==null&&(m=null,O.style.cssText=$.style.cssText="",M<-80&&(Te(!1),ee()))};[O,$].forEach(bt=>{bt.onpointerdown=ke,bt.onpointermove=Ke,bt.onpointerup=bt.onpointercancel=tt})},et=(m,M,O,$,ae={})=>{let ke=a===m,Ke=String(O).length>16;return`<div>${`<button class="bh ${ke?"on":""}" data-a="${ae.act||"bar:"+m}" ${ae.act?"":`aria-expanded="${ke}"`}><span>${M}${Ke?`<small class="g sc">${Nt(O)}</small>`:""}${ae.hint?`<small>${ae.hint}</small>`:""}</span>${!Ke&&O?`<u>${Nt(O)}</u>`:""}${_t(ae.icon||(ke?"keyboard_arrow_up":"keyboard_arrow_down"),22)}</button>`}${ke&&$?`<div class="bi ${ae.r?"r":""}">${$}</div>`:""}</div>`},he=(m,M,O,$="",ae)=>{let ke=Object.fromEntries(O),Ke=n[m];return et(m,M,ke[Ke]||Ke+(Ke==="1"?" hour":" hours"),O.map(([tt,bt])=>`<button class="oo ${tt===Ke?"on":""}" data-a="set:${m}:${tt}"><span>${bt}</span>${tt===Ke?_t("check",18):""}</button>`).join("")+(ae?`<p class="hn" style="padding-top:8px">Your own hours</p><div class="fx" style="padding:0 0 2px 6px;gap:4px">${He("e.g. 2","own","",'inputmode="decimal"')}<button class="g" style="padding:8px" data-a="own:${m}">Save</button></div>`:"")+($?`<p class="hn">${$}</p>`:""),{r:1})},rt=(m,M,O)=>he(m,M,Oy,O),qe=(m,M,O,$)=>et(M,m,"","",{act:M,icon:O,hint:$}),Xe=m=>`<p class="gp">${m}</p>`,Ye=m=>`<div class="ey"><input class="pi" readonly placeholder="${m}" data-a="nokey" aria-label="${m}">${_t("visibility",20)}</div>`,Ve=[["The AI","A free AI, no key needed","Claude, and Groq too"],["Chat and voice","Yes","Yes"],["Web search","Yes","Yes"],["Study tools","Yes","Yes"],["Messages","15 a day, or about 50 to 90 with your own free Groq key","About 1,000 a month with Claude, then Groq"],["Typed files","About the first 2 pages","The whole file"],["Photos","No","Yes"],["Scans and handwriting","No","Yes"],["Diagrams in papers","No","Yes"],["Practice papers","Up to 20 marks","Up to 80 marks"]],ot={you:["About you","person",()=>`${n.name?Nt(n.name):"No name yet"}, ${{study:"Study",everyday:"Everyday",both:"Both"}[n.use]}`,"",()=>et("myname","My name",n.name||"Not set",He("Your first name","me",n.name)+`<div class="chips">${fe("Save","saveme")}</div>`)+qe("My code","mycode","ticket","See it, or type another one")+he("use","I use Selux for",[["study","Study"],["everyday","Everyday"],["both","Both"]],"Everyday hides the study parts. Nothing you made in them is deleted.")+he("age","My age",[["1","18 or over"],["0","Under 18"]],"Under 18, answers are kept right for your age and only Selux Free is used.")+Ae("Your town is in Chat behaviour, under Places.")],plans:["Selux Free and Plus","sell",()=>"What each one can do","",()=>""],look:["Personalization","palette",()=>`${n.theme==="light"?"White":"Black"}, ${n.accent}, ${Ya(n.mine)}`,"",()=>et("colour","Colour",n.accent,"",{act:"sheet:colour"})+he("theme","Theme",[["dark","Black"],["light","White"]])+Xe("Animations")+he("logo_anim","Logo animation",Object.entries(ky),"Plays while the app opens and while it thinks.")+he("load_anim","Loading animation",Object.entries(By),"Tap one to see it.")+Xe("Text")+he("size","Text size",Object.keys(Uu).map(m=>[m,m]),"Changes the whole app.")+et("mf","Font",Ya(n.mine),"",{act:"sheet:mine"})+et("rf","Font of the answers",Ya(n.reply),"",{act:"sheet:reply"})],keys:["Keys and email","key",()=>"Groq: no key needed","",()=>et("groq","Groq key","You don't need one",Ye("Paste your Groq key")+`<div class="chips">${fe("Save key","nokey")}</div>`+Ae("Selux gives you 15 messages a day without a key. With your own free key you get about 50 to 90."))+et("claude","Claude key","Optional",Ye("Paste your Claude key")+`<div class="chips">${fe("Save key","nokey")}</div>`+Ae("Only if you want to pay for Claude yourself, at platform.claude.com. It can see photos and read whole files."))+qe("Test connection","conn","wifi_tethering","Checks the internet and your keys")+et("mail","Email","Not set up",Ae("Optional. Sends only the emails you approve, and reads your mail only when you ask in a chat. Without it, email drafts open in your own email app.")+Ye("Your Gmail address")+Ye("Google app password (16 letters)")+`<div class="chips">${fe("Save email details","nokey")}${fe("Remove","nokey")}</div>`)],chat:["Chat behaviour","chat_bubble_outline",()=>"Web search: "+n.web,"mode, vibration, voice tidy-up, weather places (Today card), web search, coming-back animation, photo detail, memory, back button",()=>Xe("Replies")+he("mode","Mode",Ka.map(([m,M])=>[m,M.split(" (")[0]]),"Study: explains, then checks you understood. Exam week: short, exam style. Chill: relaxed and light.")+he("web","Web search",[["auto","Auto"],["always","Always"],["off","Off"]],"Auto searches only when a question needs fresh facts.")+rt("recall","Look in other chats when I ask")+Xe("Voice typing")+rt("clean","Tidy the words","A second quick pass over what you said. Uses one more of your free messages each time.")+rt("digits","Write spoken numbers as digits",'"twenty five newtons" becomes 25 newtons.')+Xe("Leaving and coming back")+rt("going","Keep replying when I leave","The answer is finished while you use other apps.")+he("resume","Play the logo after",[["0","Every time"],...Ou],"Come back sooner than this and you land straight on your last reply.",1)+he("fresh","Start a new chat after",[...Ou,["0","Never"]],"Away for longer than this, the app opens a new chat with the Today card.",1)+qe("Play the logo now","logo","play_arrow")+Xe("Photos and files")+he("photo","Photo detail",[["normal","Normal"],["sharp","Sharp"]],"Sharp reads handwriting and small print better, and uses more credit.")+rt("inside","Choose files inside Selux","So the app never reloads when you pick a file.")+Xe("Today card")+et("places","Places",n.places.join(", "),Ae("Tap a place to remove it.")+`<div class="chips">${n.places.map(m=>`<button class="ch" style="display:flex;align-items:center;gap:6px;padding:7px 10px 7px 12px" data-a="unplace:${Nt(m)}">${Nt(m)}<span class="m">${_t("close",14)}</span></button>`).join("")}</div>`+He("Add a place, e.g. Manchester","addp")+`<div id="sx-sugg"></div><div class="chips">${fe("Add place","addplace")}</div>`+(k?Ae(k):""))+Xe("Phone")+rt("vib","Small vibration","When you send, record or tick.")+qe("Test the vibration","buzz","vibration")+rt("back","Back button goes back","Close and reopen the app after changing this.")+et("widget","Home screen widget","How to add it",["Four designs: Round, Living sky, Orbit and Sky in my S. All show the weather where you live, and your S starts a new chat.","1. Press and hold an empty place on your home screen.","2. Tap Widgets and find Selux Chatbot. All four are there, and you can use more than one.","3. Press and hold it, then drop it where you want it.","They show the real sky, using a satellite, rain radar, nearby airports and the forecast, checked about every 15 minutes.","Weather data by Open-Meteo, RainViewer and aviationweather.gov."].map(Ae).join(""))],files:["Files in all chats","folder_open",()=>"See, open and delete everything you sent","every chat with its files and photos, and how much space they use",()=>Ae("No files or photos in any chat yet. Anything you send in a chat shows up here.")],backup:["Backup","backup",()=>"Back up, save a copy, restore","back up now, save a copy to Drive, restore from a backup",()=>Ae("Chats, files, notes, mistakes, memory and study log. Never your keys.")+qe("Back up now","bk1","backup")+qe("Save a copy","bk2","ios_share","To Drive, Downloads and other places")+qe("Restore from a backup","bk3","restore")+(k?Ae(k):"")],help:["Help","help_outline",()=>"User guide, updates, write to us","",()=>qe("User guide","guide","menu_book","Opens on the Selux website. You can save it as a PDF there.")+qe("How to update","howup","system_update")+qe("Write to us","write","mail_outline","A problem, a question or an idea. Your chats are never sent.")+Ae("Screen glitching or freezing? Reduce the glow, then close and reopen the app.")+he("glow","Glow",[["","Normal"],["1","Reduced"]])+Ae("Selux Chatbot 1.0")]},B=()=>r?`<div style="--sp:10px" class="pg sc"><div class="chips">${fe("&lt; Settings","setback")}</div><h3>${ot[r][0]}</h3>${ot[r][4]()}</div>`:`<div class="pg sc"><h3>Settings</h3>${Object.entries(ot).map(([m,[M,O,$]])=>`<button class="bx1" data-a="${m==="plans"?"plans":"setpg:"+m}">${_t(O,22)}<span><b>${M}</b><small>${$()}</small></span>${_t("chevron_right")}</button>`).join("")}<div class="ln"></div>${Ae("Made by")}<div class="pj"><b>Selux Labs</b>${Ae("AI and robotics education platform")}${fe("Visit website","site")}</div></div>`,De=m=>[...Array(m)].map((M,O)=>{let $=new Date;return $.setDate($.getDate()-(m-1-O)),$}),_e=m=>De(7).map(M=>`<div class="wk"><span>${M.toDateString().slice(0,3)}</span><em class="m f12" style="font-style:normal">${m}</em></div>`).join(""),re={"":()=>`<h3>Dashboard</h3>${[["plans","Free messages left today",n.asked?`About ${Math.max(0,15-n.asked)} of 15`:"Send a message first, then it shows here."],...n.use==="everyday"?[]:[["dash:mist","Mistakes and topics","0 mistakes, 0 due for review, 0 notes"]],["dash:voice","Voice and keys","Test your key and see what's left"]].map(([m,M,O])=>`<button class="bx1 dc" data-a="${m}"><i></i><span><b>${M}</b><small>${O}</small></span>${_t("chevron_right")}</button>`).join("")}`,mist:()=>`<h3>Mistakes and topics</h3><p>Mistakes logged: 0</p><p>Due for review today: 0</p><p>Notes saved: 0</p><p>Chats saved: ${f.length}</p>${Ae("By subject")}<p class="m">None yet. Log some mistakes first.</p>${Ae("Weakest topics")}<p class="m">None yet.</p>`,voice:()=>`<h3>Voice and keys</h3>${Ae("Voice typing works without a key too.")}<div class="chips">${fe("Check my keys","vk")}${fe("Voice usage left","vk")}${fe("Test speed","vk")}</div><p class="f13">Groq: no key needed<br><br>${k||"Press a button above."}</p>`},Se=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"),Ze=(m,M,O,$)=>`<div class="ac"><button class="ah" data-a="acad:${m}" aria-expanded="${!!h[m]}"><span><b>${M}</b><small>${O}</small></span>${_t(h[m]?"expand_less":"expand_more",22)}</button>${h[m]?`<div class="ab">${$()}</div>`:""}</div>`,dt=()=>{let m=(ae,ke)=>parseInt((H("#sx-"+ae)||{value:ke}).value)||0,M=m("mk",n.mk||20),O=m("qn",n.qn||5),$="";return M>20&&(M=20,$="Selux Free makes papers of up to 20 marks. "),M=Math.max(1,M),O=Math.max(1,Math.min(O,M,20)),`${$}${O} question${O>1?"s":""}, ${M} mark${M>1?"s":""} in all.`},Pt={plans:()=>`<div class="pg sc" style="--sp:10px"><div class="chips">${fe("&lt; Back","unplans")}</div><h3>Selux Free and Plus</h3><div class="tbx"><div><span></span><b>Selux Free</b><b>Selux Plus</b></div>${[["Price","£0","Not decided yet"],...Ve].map(([m,M,O])=>`<div><span>${m}</span><p class="${M==="No"?"m":""}">${M}</p><p>${O}</p></div>`).join("")}</div>${Ae("The message numbers are estimates.")}<div class="pj"><p class="f13">Want Selux Plus? Tell us, and we will let you know when it is ready. You pay nothing now.</p>${fe("Tell me when it's ready","tellme")}</div><div class="pj"><b>Coming next</b><p class="f13">•&nbsp; A version for iPhone</p><p class="f13">•&nbsp; Updates that arrive by themselves</p><p class="f13">•&nbsp; Selux Plus, much later</p>${Ae("No dates yet.")}</div></div>`,dash:()=>`<div class="pg sc" style="--sp:${r&&r!=="voice"?10:12}px">${r?`<div class="chips">${fe("&lt; Back","dash:")}</div>`:""}${re[r]()}</div>`,set:B,inbox:()=>`<div class="pg sc" style="--sp:10px"><h3 class="b">Memory inbox</h3><p class="m f12">Things I think are worth remembering about you. Nothing is saved until you press the tick. I never suggest passwords, PINs or ID numbers.<br><br>Tip: press and hold a suggestion's text to edit it before you press the tick.</p>${rt("suggest","Suggest things to remember")}<p class="m f13">Nothing waiting. Say "remember that..." in a chat and I'll keep it. Or turn on suggestions above.</p>${L.length?Ae("Saved in this demo: "+Nt(L.join(", "))):""}</div>`,about:()=>`<div class="pg sc f13" style="--sp:10px"><div class="bigs">${be(96)}</div><h3 class="b" style="font-size:26px;text-align:center">Selux Chatbot</h3><p class="m f12" style="text-align:center">Version 1.0</p><p style="text-align:center;font-size:14px">A personal AI assistant, built from scratch.</p><div class="ln"></div><p>Selux Chatbot is an AI assistant made by Selux Labs, an AI and robotics education platform founded by Samuel.</p><p>Your chats, notes and memory live on your own device. Your keys stay in a separate file and are never included in backups. Selux Labs can’t see what is in them.</p><p>Selux is an AI and can make mistakes. Check anything important.</p><div class="ln"></div>${Ae("What it can do")}${["Answers, ideas, messages and plans","Voice typing","Web search when a question needs fresh facts","Reads your files, links and YouTube videos","Lists, reminders, graphs and email drafts","Real weather, and four home screen widgets","Memory: you decide what it keeps",...n.use==="everyday"?[]:["Quizzes, flashcards, a mistake log and practice papers","Exam countdown, focus timer and weekly progress"]].map(m=>`<p>•&nbsp; ${m}</p>`).join("")}<div class="ln"></div><div class="chips" style="justify-content:center">${fe("Visit Selux Labs","site")}</div></div>`,acad:()=>`<div class="pg sc"><h3 class="b">Academic</h3>${Ze("exam","Exam countdown","Days left to each exam",()=>`${p.length?p.map((m,M)=>`<div class="ex"><span>${Nt(m.n)}<small class="m f11" style="display:block">${m.s}</small></span><b>${m.d?m.d+" days":"today"}</b>${me("close","unexam:"+M,16,"Remove","m")}</div>`).join(""):Ae("No exams added yet.")}${He("Exam, e.g. Physics Paper 1","en")}<div class="fx">${He("Date: 2027-05-14","ed","",'style="width:160px"')}${fe("Add","addexam")}</div><p class="f12" style="color:#E5484D;min-height:17px">${k}</p>`)}
   ${Ze("study","Study mode","Focus timer, mistake review, timed paper",()=>`${Ae(`Focus timer (${T.min} min work, 5 min break)`)}<div class="fx" style="align-items:flex-end;gap:12px"><b class="g" id="sx-clock" style="font-size:48px">${Se(T.left)}</b><span class="m f13">${T.mode}</span></div><div class="chips">${fe("Start / Pause","fgo")}${fe("Reset","freset")}</div><div class="chips">${fe("-5","fstep:-5")}${fe("+5","fstep:5")}<input class="pi" id="sx-fm" style="width:84px;margin-top:1px" placeholder="min" inputmode="numeric" autocomplete="off">${fe("Set","fset")}${fe("Back to 25","fstep:0")}</div><p class="m f12" style="min-height:17px">${k}</p><div class="ln" style="margin-top:42px"></div>${Ae("Mistakes to review today")}${Ae("Nothing is due for review today. Mistakes come back 1, 3 and 7 days after you log them.")}<div class="ln"></div>${Ae("Timed paper (counts down, no pausing)")}<div class="fx" style="margin-top:14px">${He("Paper, e.g. Physics Paper 1","pn")}<div class="fl" style="width:100px;flex:none"><small>Minutes</small>${He("","pm","90",'inputmode="numeric"')}</div></div><div class="fx" style="gap:12px"><b class="g" id="sx-pc" style="font-size:34px">${Se(A.left)}</b>${fe("Start","pgo")}${fe("Stop","pstop")}</div><p class="m f12" style="min-height:17px">${A.note}</p><div class="ln" style="margin-top:20px"></div>${Ae("Quick helpers")}<div class="chips">${fe("Check my working","hw")}${fe("Explain it back","hw")}</div>`)}
   ${Ze("papers","Practice papers","Make an exam-style paper and mark scheme, or one from your mistakes",()=>`${Ae("Subject")}<div class="chips">${["Maths","Physics","Computer Science"].map(m=>`<button class="ch f12 ${m===_?"on":""}" style="padding:7px 12px;height:31px;line-height:17px" data-a="board:${m}">${m}</button>`).join("")}</div><div class="ac" style="border:0;box-shadow:none"><button class="ah" style="padding:10px 12px 10px 16px" data-a="mlog"><span><b style="font-size:14px">${b?"Hide":"Show"} mistake log</b><small>0 saved</small></span>${_t(b?"expand_less":"expand_more",22)}</button>${b?`<div class="ab" style="margin:0 6px 6px;padding:10px">${Ae("Nothing saved yet. Use the + menu &gt; Log a mistake, or find them from your chats.")}<div class="chips">${fe("Find mistakes from my chats","findm")}</div></div>`:""}</div><textarea class="pi" rows="3" placeholder="What should be in it? Name the topic and the kind of questions, or leave it empty"></textarea><div class="fx" style="margin-top:9px"><div class="fl" style="width:112px"><small>Questions</small>${He("","qn",n.qn||"5",'inputmode="numeric"')}</div><div class="fl" style="width:112px"><small>Marks in all</small>${He("","mk",n.mk||"20",'inputmode="numeric"')}</div></div><p class="m f12" id="sx-tot" style="min-height:17px">${dt()}</p><div class="chips">${fe("Make paper + mark scheme","mkpaper")}</div><p class="m f12" style="min-height:17px">${A.made||""}</p>`)}
   ${Ze("mood","How are you feeling?","Changes my tone, never saved",()=>`<div class="chips">${["Good","Tired","Stressed","Unmotivated"].map(m=>fe(m,"mood:"+m)).join("")}</div>${Ae("Tone for this session: "+E+(E==="normal"?"":" (not saved anywhere)"))}`)}
   ${Ze("week","Your last 7 days","Minutes studied, streak, mistakes",()=>`<div class="wks">${_e("0 min")}${Ae("This week: 0 min studied. Streak: 0 day(s). Mistakes logged: 0.")}</div>`)}<div style="height:10px"></div></div>`},Qe=m=>{let M=H("#sx-page"),O=M.firstChild,$=O&&!m?O.scrollTop:0,ae=s==="chat";H("#sx-chat").style.visibility=ae?"":"hidden",H(".dt").hidden=!ae,t.classList.toggle("np",!ae),M.innerHTML=ae?"":Pt[s](),M.firstChild&&(M.firstChild.scrollTop=$);let ke=H("#sx-addp");ke&&(ke.oninput=()=>{let Ke=ke.value.trim().toLowerCase();H("#sx-sugg").innerHTML=Ke.length<2?"":Object.keys(Ds).filter(tt=>tt.toLowerCase().includes(Ke)&&!n.places.includes(tt)).slice(0,4).map(tt=>`<button class="ch" style="display:flex;gap:8px;align-items:center;margin-top:6px;color:var(--t);height:36px;width:100%" data-a="pick:${tt}"><span class="g">${_t("place",16)}</span>${tt}, ${Ds[tt].in}</button>`).join("")||Ae("This copy only knows a few cities. The real app finds any town in the world.")})},vt=()=>{let m=H(".bh.on"),M=H("#sx-page").firstChild;if(!m||!M)return;let O=m.parentNode.offsetTop+m.parentNode.offsetHeight-M.scrollTop-M.clientHeight+12;O>0&&M.scrollBy({top:O,behavior:xr?"auto":"smooth"})},C=(m,M="",O)=>{!O&&m!==s&&o.push([s,r]),s=m,r=M,a=k="",Qe(1),m==="chat"&&(o=[])},Z=(m,M)=>{let O=H(".ov");O.innerHTML=m,c=M,O.offsetWidth,O.classList.add("on")},K=()=>{c="",H(".ov").classList.remove("on")},te=0,J=m=>{let M=H(".to");M.textContent=m,M.classList.add("on"),clearTimeout(te),te=setTimeout(()=>M.classList.remove("on"),2400)},Re=m=>m==="colour"?`<div class="st" data-a=""><p class="m f13">Colour</p><div class="sw">${Object.keys(vr).map(M=>`<button data-a="set:accent:${M}" aria-label="${M}" style="background:${(n.theme==="light"?Iu:vr)[M][0]}">${M===n.accent?_t("check",22):""}</button>`).join("")}</div></div>`:`<div class="st" data-a=""><p class="m f13">${m==="reply"?"Font of the answers":"Font"}</p><div class="ol ${m==="reply"?"r":"g2"}">${(m==="reply"?["Clean default","Same as my font",...Du]:Du).map(M=>`<button data-a="set:${m}:${M}" style="font-family:${Bu[M]?Za(M):"inherit"}"><span>${Ya(M)}</span>${M===n[m]?_t("check",20):""}</button>`).join("")}</div></div>`,ze=(m,M,O=[["Close","unov"]])=>Z(`<div class="dg" data-a=""><h4>${m}</h4>${M}<div class="rr">${O.map(([$,ae])=>`<button data-a="${ae}">${$}</button>`).join("")}</div></div>`,"dialog"),je=0,We=m=>"M"+m.map(M=>M.join()).join("L")+"Z",$e=m=>{let M=[],O=m.length;for(let $=0;$<O;$++)for(let ae=0;ae<8;ae++){let ke=m[$],Ke=m[($+1)%O];M.push([ke[0]+(Ke[0]-ke[0])*ae/8,ke[1]+(Ke[1]-ke[1])*ae/8])}return M},Ee=(m,M)=>{let O=++je,$=H(".ld"),ae=n.theme==="light"&&n.accent==="White"?"#141414":vr[n.accent][0],ke=m==="random"?["orbit","trace","flip"][Math.floor(Math.random()*3)]:m;$.innerHTML=`<svg width="176" height="176" viewBox="140 180 1000 1000" fill="${ae}">${Ja.map(pt=>`<path d="${We(pt)}"/>`).join("")}<polygon points="${Fu}" fill="${sc(ae,"#000000",.5)}"/></svg>`,$.classList.add("on");let Ke=[...$.querySelectorAll("path")],tt=$.querySelector("polygon"),bt=performance.now(),mt=Ja.map(pt=>[(Math.min(...pt.map(ct=>ct[0]))+Math.max(...pt.map(ct=>ct[0])))/2,(Math.min(...pt.map(ct=>ct[1]))+Math.max(...pt.map(ct=>ct[1])))/2]),at=Ja.map($e),St=pt=>pt<0?0:pt>1?1:pt*pt*(3-2*pt),ft=Ke.map(pt=>pt.getTotalLength()),ht=at.map((pt,ct)=>{let gt=pt.length,Et=gt>>1,qt=[1.35,3.45,5.5][ct];return pt.map((Dt,Yt)=>{let ti=Yt<Et,ni=ti?Yt/(Et-1):(Yt-Et)/(gt-Et-1),wi=qt+(ti?ni:1-ni)*1.75,Bs=ti?470:335;return[637+Math.cos(wi)*Bs,676+Math.sin(wi)*Bs]})}),Ft=pt=>{if(O!==je)return;let ct=(pt-bt)/1e3;if(ke==="flip")Ke.forEach((gt,Et)=>{let qt=((ct/1.5-Et*.11)%1+1)%1,Dt=Math.cos(Math.PI*2*St(Math.min(1,qt*1.4)));gt.setAttribute("transform",`translate(${mt[Et][0]} 0) scale(${Math.abs(Dt)<.03?.03:Dt} 1) translate(${-mt[Et][0]} 0)`),Et||(tt.style.opacity=0)});else if(ke==="trace"){tt.style.opacity=0;let gt=ct%2.4;Ke.forEach((Et,qt)=>{let Dt=St(gt/1.1),Yt=St((gt-1)/.35)*(1-St((gt-1.9)/.4));Et.style.cssText=`stroke:${ae};stroke-width:12;stroke-dasharray:${ft[qt]*Dt} ${ft[qt]};fill-opacity:${Yt};stroke-opacity:${1-St((gt-2)/.35)}`})}else if(ke==="orbit"){tt.style.opacity=0;let gt=ct%2.6,Et=St(gt/.6)*(1-St((gt-2)/.6)),qt=St(gt/2.6)*Math.PI*2*1;Ke.forEach((Dt,Yt)=>{let ti=Math.cos(qt),ni=Math.sin(qt);Dt.setAttribute("d",We(at[Yt].map((wi,Bs)=>{let vc=wi[0]+(ht[Yt][Bs][0]-wi[0])*Et-637,xc=wi[1]+(ht[Yt][Bs][1]-wi[1])*Et-676;return[(637+vc*ti-xc*ni).toFixed(1),(676+vc*ni+xc*ti).toFixed(1)]})))})}else{let gt=[ct/.42,(ct-.4)/.42,(ct-.8)/.42];Ke.forEach((qt,Dt)=>{let Yt=1-Math.pow(1-Math.min(1,Math.max(0,gt[Dt])),2);qt.style.opacity=Yt,qt.setAttribute("transform",`translate(0 ${(1-Yt)*250})`)}),tt.style.opacity=gt[2]>=1?1:0;let Et=ct>1.2&&ct<1.35?1+.07*(ct-1.2)/.15:ct>=1.35&&ct<1.55?1.07-.07*(ct-1.35)/.2:1;$.firstChild.style.transform=`scale(${Et})`}ct*1e3<M?requestAnimationFrame(Ft):$.classList.remove("on")};if(xr){setTimeout(()=>$.classList.remove("on"),350);return}requestAnimationFrame(Ft)},Je=()=>{let m=n.load_anim;ne(),K(),Te(!1),n.load_anim!=="off"&&Ee(m,1500),setTimeout(()=>{Ie();let M=d;Be(),d=M,s="chat",r=a=k="",o=[],H(".ld").classList.add("on");let O=H(".ld");ye(1),d.msgs.length<3&&(H(".ls").scrollTop=0),Ge(),Qe(),Ee(m,1100),ee()},xr?0:240)},w="This is only the virtual copy, so nothing leaves this page.",z=(m,M)=>{m.card.say=M,ye()},V={refresh:()=>{I("refresh"),Je()},side:()=>{Te(!de),de&&I("side")},shut:()=>{ne()},unov:()=>{K()},models:()=>{l==="models"?ne():(ue("models"),I("models"))},model:m=>{if(ne(),m==="Claude"){C("plans"),I("plus");return}n.model=m,H(".md span").textContent=m,s==="chat"?Me(`Switched to ${m}.`):(d.msgs.push({x:`Switched to ${m}.`,t:Us(),sys:1}),ye(1)),I("model")},dots:()=>{l?ne():(ue("dots"),I("dots"))},tools:()=>{l==="tools"?ne():(ue("tools"),I("tools"))},plans:()=>{C("plans"),I("plus")},unplans:()=>Pe.back(),tellme:()=>J("In the real app this opens Write to us."),you:()=>{Te(!1),C("set","you"),I("s_you")},saveme:()=>{n.name=H("#sx-me").value.trim().replace(/\s+/g," ").slice(0,30),a="",Qe(),J("Saved. You'll see it in your next new chat.")},mycode:()=>{J("In the real app you see your own code here.")},guide:()=>{e.guide?e.guide():J("The user guide opens here.")},howup:()=>{ze("How to update",'<p class="f13" style="padding:0 10px">When there is a new version, Selux tells you with a pop-up. Press Get it, open the file, and press Update. Put it over the old app. Never delete the old app first, because that deletes your chats.</p>')},write:()=>{ze("Write to us",'<p class="f13" style="padding:0 10px">In the real app you type a problem, a question or an idea here, and the answer comes back inside the app.</p>')},flag:m=>{let M=d.msgs[m],O=d.msgs[m-1]||{};if(M.flag)return J("You have sent this one already.");ze("Is this answer wrong?",`<p class="m f13" style="padding:0 10px 8px">Only this goes to Selux Labs, nothing else from your chat:</p><div style="background:var(--bg);border-radius:14px;padding:12px;margin:0 10px;max-height:150px;overflow:auto" class="f13"><b>${Nt(O.x||"")}</b><p style="margin-top:8px">${Nt(M.x.replace(/\*\*/g,""))}</p></div>`,[["Cancel","unov"],["Send","flagged:"+m]]),I("flag")},flagged:m=>{d.msgs[m].flag=1,K(),ye(),J("Virtual copy: nothing was sent.")},ask:()=>{g||Q||(l==="ask"?ne():(ue("ask"),I("ask")))},q:m=>{ne(),N=rc[m][0],Ge(),setTimeout(()=>N&&V.send(),380)},send:()=>{let m=N.trim();if(!m){ue("ask"),I("ask");return}if(ne(),m==="/quiz"){N="",Ge(),d.msgs.push({me:1,x:m,t:Us()}),Me("No mistakes logged yet. Use Log a mistake first.");return}n.asked++,Fe(m)},stop:()=>{g=0,Ge();let m=d.msgs[d.msgs.length-1];m&&(m.live=0),ye(1)},down:()=>H(".ls").scrollTo({top:1e6,behavior:xr?"auto":"smooth"}),mic:()=>{if(g)return;Q=1,Ge(),I("mic");let m=()=>{Q===1&&(ce(".wv i").forEach(M=>{let O=3+Math.random()*Math.random()*16;M.style.height=O+"px",M.style.background=O>5?"var(--g)":"var(--m)"}),setTimeout(m,130))};m()},rec:m=>{Q=0,m!=="x"&&(N="What can you do?"),Ge(),m==="send"?V.send():m==="stop"&&I("micdone")},copy:async m=>{try{await navigator.clipboard.writeText(d.msgs[m].x.replace(/\*\*/g,""))}catch{}J("Copied")},pin:m=>{let M=d.msgs[m];M.pin=!M.pin,ye(),J(M.pin?"Message pinned. Find it in the three-dot menu > Pinned messages.":"Message unpinned"),I("pin")},again:()=>{let m=d.msgs.length-1;for(;m>=0&&!d.msgs[m].me;)m--;if(m<0||g)return;let M=d.msgs[m].x;d.msgs.length=m,Fe(M)},esend:m=>{let M=d.msgs[m];M.card.done=1,z(M,"Virtual copy: nothing was opened. In the real app your own email app opens with this in it, and you press Send there."),I("sent")},eatt:()=>{J("In the real app your files open here.")},erem:()=>J("No files attached."),edis:m=>{let M=d.msgs[m];M.card.done=1,z(M,"Dismissed. Nothing was sent.")},msave:m=>{let M=d.msgs[m],O=(H(`[data-i="${m}"] #sx-mem`)||{}).value||"Prefers short answers";M.card.text=O,M.card.done=1,L.push(O),z(M,"Saved to memory."),I("memory")},mdis:m=>{let M=d.msgs[m];M.card.done=1,z(M,"Not saved.")},sum:()=>{if(ne(),d.msgs.filter(m=>!m.sys&&m.x).length<2)return Me("There's nothing to summarise yet. Chat a bit first.");Fe("Summarise this chat so far.",["","You tried the virtual app and asked a few sample questions. Nothing was decided and nothing is still open."]),I("sum")},find:()=>{ne(),u=!0,U="";let m=H(".fn");m.hidden=!1,m.innerHTML=`${_t("search",18)}<input class="pi" id="sx-q" placeholder="Find in chat" autocomplete="off"><span class="f12" id="sx-n"></span>${me("keyboard_arrow_up","step:-1",20)}${me("keyboard_arrow_down","step:1",20)}${me("close","unfind",18,"Close")}`;let M=H("#sx-q");M.focus({preventScroll:!0}),M.oninput=()=>{U=M.value.trim(),j=0,q()},I("find")},step:m=>{X.length&&(j=(j+ +m+X.length)%X.length,q())},unfind:()=>{u=!1,U="",H(".fn").hidden=!0,ye()},pins:()=>{ne();let m=d.msgs.map((M,O)=>[M,O]).filter(([M])=>M.pin);if(!m.length){J("No pinned messages yet. Tap the pin under a message."),I("pin");return}ze("Pinned messages",m.map(([M,O])=>`<button class="mo on" data-a="jumpto:${O}"><span><small class="m f11">${M.me?"You":"Reply"}&nbsp; ${M.t}</small><br><span class="f13">${Nt(M.x.replace(/\*\*/g,"").slice(0,120))}</span><br><b class="g f11">Go to this message</b></span>${_t("chevron_right",26)}</button>`).join(""))},jumpto:m=>{K();let M=H(`[data-i="${m}"]`);M&&H(".ls").scrollTo({top:M.offsetTop-10,behavior:"smooth"})},cfiles:()=>{ne(),J("No files in this chat yet."),I("files")},subject:()=>{ue("subject"),I("subject")},subj:m=>{ne(),d.subj=m,J(`This chat is now set to ${ac.find(M=>M[0]===m)[1]}.`)},cards:()=>{if(ne(),d.msgs.filter(m=>!m.sys&&m.x).length<2)return Me("There's nothing to make cards from yet. Chat a bit first.");G={t:d.title,at:0,flip:0,ok:0,c:[["What has to happen before an email is sent?","You press Send"],["What does Selux Free cost?","Nothing"],["Where are your chats kept?","On your own device"]]},W(),I("cards")},decks:()=>{if(ne(),!G){J("No flashcards yet. Use 'Make flashcards'.");return}G.at=G.flip=G.ok=0,W(),I("cards")},flip:()=>{G.at<G.c.length&&(G.flip^=1,W())},got:m=>{G.ok+=+m,+m||G.c.push(G.c[G.at]),G.at++,G.flip=0,W()},export:()=>{if(ne(),!d.kept)return Me("There's nothing to export yet. Send a message first.");J("The real app saves this chat as a text file.")},cam:()=>{ne(),J("Photos are planned for Selux Plus."),I("photo")},photos:()=>{ne(),J("Photos are planned for Selux Plus."),I("photo")},files:()=>{ne(),J("In the real app your files open here."),I("files")},mode:()=>{ne(),ze("Mode: how I answer",Ka.map(([m,M])=>`<button class="mo ${m===n.mode?"on":""}" data-a="mode2:${m}"><span>${M}</span>${m===n.mode?_t("check",20):""}</button>`).join("")),I("mode")},mode2:m=>{n.mode=m,K(),J(`Mode: ${Ka.find(M=>M[0]===m)[1].split(" (")[0]}. It applies from your next message.`)},put:m=>{ne(),N=m,Ge()},notes:()=>{V.put("/notes "),I("notes")},quiz:()=>{ne(),N="/quiz",V.send(),I("quiz")},logm:()=>{V.put("/mistake Physics | Moments | What went wrong"),I("mistake")},findm:()=>{ne(),J("It reads your chats and lists mistakes you can tick."),I("mistake")},brain:()=>{V.put("Brain dump: I'm going to type everything on my mind. Sort it into: do today, do this week, worries, and ideas. Pick the ONE thing to start with."),I("brain")},video:()=>{V.put("Summarise this video: "),I("video")},saved:()=>{ne(),J("No saved messages waiting."),I("saved")},tpl:m=>{V.put({"Explain simply":"Explain this to me step by step, in simple words: ","Exam question":"Give me one exam-style question on: ","Check my work":"Check my working and tell me where I went wrong: ","Revision plan":"Make me a short revision plan for: "}[m]),I("tpl")},town:()=>{ue("town"),I("town")},place:m=>{ne(),n.place=m;let M=H(".td");M&&(M.outerHTML=nt(),xt())},new:()=>{Te(!1),C("chat"),we(),I("new")},go:m=>{Te(!1),C(m),I(m)},chat:m=>{Te(!1),d=f[m],C("chat"),ye(1)},cpin:m=>{let M=f[m];M.pin=M.pin?0:1,Ne(),J(M.pin?"Chat pinned to the top":"Chat unpinned")},cname:m=>{R=f[m],Ne(),H("#sx-name").focus({preventScroll:!0})},named:m=>{let M=H("#sx-name").value.trim();M&&(f[m].title=M),R="",Ne(),J("Chat renamed")},cdel:m=>{let M=f[m];if(S!==M){S=M,Ne();return}f.splice(m,1),S="",M===d&&we(),Ne()},dash:m=>{r=m||"",k="",Qe(1),I(m?"d_"+m:"dash")},vk:()=>{k="Groq: you don't need one, Selux answers you without it",Qe(),I("d_voice")},setpg:m=>{r=m,a=k="",Qe(1),I("s_"+m)},setback:()=>{r="",a=k="",Qe(1)},bar:m=>{a=a===m?"":m,Qe(),a&&(vt(),I("b_"+m))},set:(m,M)=>{if(c&&K(),n[m]=M,a="",["accent","theme","size","reply","mine"].includes(m)){J(`Saved: ${M==="dark"?"Black theme":M==="light"?"White theme":M}. Applying...`),I("l_"+m),setTimeout(Je,420);return}Qe(),m==="glow"&&(Ie(),Be(),ye(),Ge(),s=s,Qe(),J(M?"Glow reduced.":"Glow back to normal.")),m==="load_anim"&&Ee(M,2900),m==="logo_anim"&&M!=="off"&&Ee("build",1750),m==="vib"&&M==="1"&&V.buzz()},own:m=>{let M=parseFloat(H("#sx-own").value);M>=0&&M<=720?(n[m]=String(M),a=""):J("Type a number of hours, like 2 or 0.5."),Qe()},sheet:m=>{a="",Qe(),Z(Re(m),"sheet"),I("l_"+(m==="colour"?"accent":m))},nokey:()=>{J("Keys and passwords are switched off here."),I("nokey")},conn:()=>{J("Selux service: reachable; no key needed"),I("conn")},logo:()=>Ee("build",1750),buzz:()=>{try{navigator.vibrate&&navigator.vibrate(35)}catch{}J("Sent the buzz. Did you feel it?"),I("buzz")},unplace:m=>{n.places.length<2?k="Keep at least one place.":(n.places=n.places.filter(M=>M!==m),n.place===m&&(n.place=n.places[0]),k=m+" removed."),Qe(),ye()},pick:m=>{n.places.length>5?k="Six places is the most. Tap one to remove it first.":(n.places.push(m),k=m+" added. Pick it on the Today card or on the widget."),Qe(),ye()},addplace:()=>{let m=H("#sx-addp").value.trim().toLowerCase(),M=Object.keys(Ds).find(O=>O.toLowerCase()===m);M&&!n.places.includes(M)?V.pick(M):J("Type a city, then tap the one you mean.")},bk1:()=>{k="Backed up. Your keys are never included.",Qe(),I("s_backup")},bk2:()=>{J("The real app opens the Share sheet here.")},bk3:()=>{J("The real app lets you pick a backup here.")},site:()=>e.site&&e.site(),acad:m=>{h[m]=!h[m],k="",Qe(),h[m]&&I("a_"+m)},addexam:()=>{let m=H("#sx-en").value.trim(),M=H("#sx-ed").value.trim(),O=/^\d{4}-\d\d?-\d\d?$/.test(M)?new Date(M+"T00:00"):null;if(!m)k="Give the exam a name.";else if(!O||isNaN(O))k="Write the date like 2027-05-14.";else{let $=new Date;$.setHours(0,0,0,0);let ae=Math.round((O-$)/864e5);ae<0?k="That date has passed.":(p.push({n:m,s:M,d:ae}),p.sort((ke,Ke)=>ke.d-Ke.d),k="",I("examadd"))}Qe(),ye()},unexam:m=>{p.splice(m,1),Qe(),ye()},fgo:()=>{T.on^=1,Qe(),I("focus")},freset:()=>{T={...T,on:0,mode:"Focus",left:T.min*60},Qe()},fstep:m=>{if(T.on)return k="Pause the timer first, then change the length.",Qe();T.min=+m?Math.max(1,Math.min(180,T.min+ +m)):25,T.left=T.min*60,k="",Qe()},fset:()=>{let m=parseInt(H("#sx-fm").value);if(!m)return k="Type a number of minutes, like 40.",Qe();T.min=Math.max(1,Math.min(180,m)),T.left=T.min*60,k="",Qe()},pgo:()=>{if(A.on)return;let m=Math.max(1,Math.min(240,parseInt(H("#sx-pm").value)||90));A={left:m*60,tot:m*60,on:1,note:"Started. No pausing, like the real thing."},Qe(),I("timed")},pstop:()=>{A.on&&(A.on=0,A.note=`Stopped after ${Math.floor((A.tot-A.left)/60)} min.`,Qe())},hw:()=>{C("chat"),N="I'll type my working, one line at a time. Check it line by line like an examiner.",Ge(),I("hw")},board:m=>{_=m,Qe()},mlog:()=>{b=!b,Qe()},mkpaper:()=>{n.qn=H("#sx-qn").value,n.mk=H("#sx-mk").value,A.made="In the real app the paper and its mark scheme open here as PDFs.",Qe(),I("a_papers")},mood:m=>{E=m.toLowerCase(),Qe(),I("a_mood")}},W=()=>{let m=G.at>=G.c.length,M=G.c[G.at];ze(Nt(G.t||"Flashcards"),`<p class="m f12" style="padding:0 10px">${m?"Finished":`Card ${G.at+1} of ${G.c.length}`}</p><button class="fc" data-a="flip">${m?`You know ${G.ok} cards.`:`<small>${G.flip?"ANSWER":"QUESTION (tap the card to flip)"}</small>${M[G.flip]}`}</button>`,[...G.flip&&!m?[["Again","got:0"],["Got it","got:1"]]:[],["Close","unov"]])},q=()=>{if(X=U?d.msgs.map((m,M)=>m.x&&!m.sys&&m.x.toLowerCase().includes(U.toLowerCase())?M:-1).filter(m=>m>=0):[],ye(),H("#sx-n").textContent=X.length?`${j+1} of ${X.length}`:U?"No matches":"",X.length){let m=H(`[data-i="${X[j]}"]`);m&&H(".ls").scrollTo({top:m.offsetTop-50})}};t.addEventListener("click",m=>{let M=m.target.closest("[data-a]");if(!M||!t.contains(M))return;let O=M.dataset.a;if(ce(".ring").forEach(Ke=>Ke.classList.remove("ring")),!O)return;let $=O.indexOf(":"),ae=$<0?O:O.slice(0,$),ke=$<0?"":O.slice($+1);if(ae==="set"){let Ke=ke.indexOf(":");V.set(ke.slice(0,Ke),ke.slice(Ke+1))}else V[ae]&&V[ae](ke);e.did&&e.did(ae,ke),ee()}),t.addEventListener("keydown",m=>{if(m.key==="Enter"&&m.target.id){let M={"sx-ed":"addexam","sx-en":"addexam","sx-me":"saveme","sx-fm":"fset","sx-addp":"addplace","sx-q":"step"}[m.target.id];m.target.id==="sx-name"?V.named(f.indexOf(R)):M==="step"?V.step(1):M&&V[M]()}}),t.addEventListener("input",m=>{["sx-qn","sx-mk"].includes(m.target.id)&&(n[m.target.id.slice(3)]=m.target.value,H("#sx-tot").textContent=dt())}),setInterval(P,1700),setInterval(()=>{if(T.on){--T.left<=0&&(T={...T,on:0,mode:T.mode==="Focus"?"Break":"Focus",left:T.mode==="Focus"?300:T.min*60});let m=H("#sx-clock");m&&(m.textContent=Se(T.left))}if(A.on){--A.left<=0&&(A.on=0,A.note="Time is up. Stop writing, then mark it.");let m=H("#sx-pc");m&&(m.textContent=Se(A.left))}},1e3);let Ce=[[()=>c,K],[()=>l,ne],[()=>de,()=>Te(!1)],[()=>Q,()=>V.rec("x")],[()=>u,V.unfind],[()=>a,()=>{a="",Qe()}],[()=>r,()=>{r="",Qe(1)}],[()=>s!=="chat",()=>{let[m,M]=o.pop()||["chat",""];C(m,M,1)}]];Ie(),Be(),we();let Pe={deep:()=>Ce.some(([m])=>m()),back:()=>{let m=Ce.find(([M])=>M());return m?(m[1](),!0):!1},size:m=>{t.style.height=m+"px"},reset:()=>{n=ku(),f=[],p=[],L=[],G=null,N="",h={exam:1},T={min:25,left:1500,on:0,mode:"Focus"},A={left:0,on:0,note:""},E="normal",Ie(),Be(),s="chat",r=a=k=l=c="",o=[],de=!1,u=!1,we(),Qe(),ee()},intro:()=>Ee("build",1750),home:()=>{for(;Pe.deep();)Pe.back()},point:m=>{Pe.home(),setTimeout(()=>{let M=H(m);M&&(ce(".ring").forEach(O=>O.classList.remove("ring")),M.classList.add("ring"))},60)},press:m=>{let[M,...O]=m.split(":");M==="set"?V.set(O[0],O.slice(1).join(":")):V[M](O.join(":")),ee()},point2:m=>setTimeout(()=>{let M=H(m);M&&(ce(".ring").forEach(O=>O.classList.remove("ring")),M.classList.add("ring"))},60),root:t,go:C,st:()=>({D:n,scr:s,page:r})};return Pe}var st=i=>document.getElementById(i),sn=(i,e=document)=>[...e.querySelectorAll(i)],ks=matchMedia("(prefers-reduced-motion:reduce)").matches,go=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mi=(i,e,t)=>i+(e-i)*t;var zy=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],ro="#29a7ff",Vu=(()=>{let i,e,t,n,s,r=!0,a="'Chakra Petch',system-ui,sans-serif",o="Inter,system-ui,sans-serif",l="sxCrimson,'Crimson Text',Georgia,serif",c="sxGelasio,Georgia,serif",u="#3D8BFF",f=(h,p,E,_,b,T,A,L,N=1)=>{h.beginPath(),h.roundRect(p,E,_,b,T),A&&(h.fillStyle=A,h.fill()),L&&(h.strokeStyle=L,h.lineWidth=N,h.stroke())},d=()=>{let h=s[0],p=new Date,E=p.toTimeString().slice(0,5),_=p.getHours(),b=_>=7&&_<17,T=(k,Q,G,U,X,j=.25)=>{h.font=U,h.fillStyle=X,"letterSpacing"in h&&(h.letterSpacing=j*t+"px"),h.fillText(k,Q,G)},A=(k,Q,G,U,X)=>{h.save(),h.translate(Q,G),h.scale(U/24,U/24),h.fillStyle=X;for(let j of qa[k].match(/ d="[^"]+/g))h.fill(new Path2D(j.slice(4)));h.restore()},L=(k,Q,G,U,X)=>{h.save(),h.translate(k,Q),h.scale(G/1280,G/1280),h.fillStyle=U,zy.forEach(j=>{h.beginPath(),j.forEach(([ie,de],H)=>h[H?"lineTo":"moveTo"](ie,de)),h.fill()}),X&&(h.fillStyle="#1e457f",h.beginPath(),h.moveTo(735,527),h.lineTo(845,493),h.lineTo(764,540),h.fill()),h.restore()},N=(k,Q,G)=>{h.save(),h.shadowBlur=k*t,h.shadowColor=Q,G(),h.restore()};h.setTransform(t,0,0,t,0,0),h.fillStyle="#0A0A0C",h.fillRect(0,0,i,e),h.textBaseline="alphabetic",h.textAlign="left",T(E,24,23,`600 13px ${o}`,"#f2f2f2",0),h.beginPath(),h.arc(i/2,17,6.5,0,7),h.fillStyle="#000",h.fill(),f(h,i-46,12,20,10,3,null,"#f2f2f2",1),f(h,i-44,14,12,6,1,"#f2f2f2"),h.save(),h.translate(0,34),h.save(),h.shadowBlur=24*t,h.shadowColor="#3D8BFFa6",h.shadowOffsetX=1e4,h.fillStyle="#000",h.fillRect(168-1e4/t,4,48,48),h.restore(),L(168,4,48,"#7ab6ff",1),A("refresh",16,16,24,u),f(h,244,11,98,34,16,"#1f202a"),T("Selux Free",254,32.5,`400 12px ${l}`,u),A("arrow_drop_down",322,19,18,u),A("more_vert",348,17,22,u),f(h,12,66,356,86,12,"#1f202a"),T(`Good ${_<12?"morning":_<18?"afternoon":"evening"}. What are we working on?`,24,95.5,`400 17px ${c}`,"#F2F2F2"),T(E,24,127,`400 11px ${l}`,"#a9a9b3"),A("content_copy",60,117,15,"#a9a9b3"),h.save(),h.globalAlpha=.14,L(52,261,280,u),h.restore(),N(15,"#3D8BFF30",()=>f(h,18,162,336,160,18,"#0A0A0C")),f(h,18.5,162.5,335,159,17.5,"#0A0A0C","#3D8BFF8c",1),T("12°C  London",33,200,`700 26px ${l}`,"#F2F2F2"),[["Partly cloudy",227],[`${b?"Day":"Night"}  |  ${E} there`,246],["10° to 13°  |  rain chance today 40%",265]].forEach(([k,Q])=>T(k,33,Q,`400 13px ${l}`,"#a9a9b3"));let S=230,R=182;if(h.save(),f(h,S,R,110,84,16,b?"#fff":"#0E1622"),h.clip(),h.translate(S+2.5,R+2.5),b){h.fillStyle="#FFA400";for(let k=0;k<8;k++)h.save(),h.translate(80,24),h.rotate(k*Math.PI/4),h.globalAlpha=k%2?.45:1,h.fillRect(15,-1.5,8,3),h.restore();h.fillStyle="#FFC21A",h.beginPath(),h.arc(80,24,12,0,7),h.fill()}else h.fillStyle="#F4F1DE",h.beginPath(),h.arc(82,20,12,0,7),h.fill(),h.fillStyle="#0E1622",h.beginPath(),h.arc(88.5,14.5,10.5,0,7),h.fill();f(h,40,28,50,25,12.5,b?"#DEE5EE":"#AEB9C7"),f(h,18,18,58,29,14.5,b?"#C4CFDD":"#F4F7FB"),h.restore(),f(h,S+1.25,R+1.25,107.5,81.5,14.7,null,b?"#9AA7B8":"#6F7F95",2.5),f(h,33.5,277.5,96,29,14.5,null,"#3D8BFFa0",1),A("place",43,285,14,u),T("London",61,296.5,`700 12px ${l}`,u),A("arrow_drop_down",106,283,18,u),N(15,"#3D8BFF30",()=>f(h,18,618,348,114,26,"#1f202a")),f(h,18.5,618.5,347,113,25.5,"#1f202a","#44454f",1),T("Message",39,657,`400 17px ${l}`,"#a9a9b3",.5),A("add",41,691,24,"#a9a9b3"),A("mic",285,693,20,"#a9a9b3"),h.beginPath(),h.arc(337,703,20,0,7),h.fillStyle=u,h.fill(),A("send",327,693,20,"#0A0A0C"),h.restore(),"letterSpacing"in h&&(h.letterSpacing="0px"),f(h,i/2-50,e-10,100,4,2,"#ffffff80"),r=!0},g=(h,p)=>{let E=document.createElement("canvas");E.width=512,E.height=h;let _=()=>{let b=E.getContext("2d");b.clearRect(0,0,512,h);let T=b.createLinearGradient(0,0,512,h);T.addColorStop(0,"#10243de8"),T.addColorStop(1,"#070d18ee"),b.fillStyle=T,b.fillRect(0,0,512,h),b.strokeStyle="#5cb5ff99",b.lineWidth=5,b.beginPath(),b.roundRect(1.5,1.5,509,h-3,37),b.stroke(),p(b,h)};return _(),E.redo=_,E},y;return{screens(h,p){return i=384,t=h/i,e=p/t,n=[0].map(()=>{let E=document.createElement("canvas");return E.width=h,E.height=p,E}),s=n.map(E=>E.getContext("2d")),d(),n},cards:()=>y=[g(330,h=>{h.fillStyle="#eaf5ff",h.font=`600 118px ${a}`,h.fillText("12°",30,130),h.font=`500 36px ${o}`,h.fillText("London, sample",216,78),h.fillStyle="#93a3b8",h.font=`400 32px ${o}`,h.fillText("Partly cloudy",216,124),["Forecast","Satellite","Rain radar","Airport"].forEach((p,E)=>{let _=38+E%2*236,b=202+(E>>1)*62;h.fillStyle="#38e7a4",h.beginPath(),h.arc(_+8,b,9,0,7),h.fill(),h.fillStyle="#dcecff",h.font=`500 33px ${o}`,h.fillText(p,_+32,b+12)})}),g(300,h=>{h.fillStyle="#93a3b8",h.font=`500 32px ${o}`,h.fillText("Remember this?",36,64),h.fillStyle="#eaf5ff",h.font=`600 42px ${a}`,h.fillText("You like short",36,122),h.fillText("answers",36,170),h.fillStyle=ro,h.beginPath(),h.roundRect(36,206,210,64,32),h.fill(),h.strokeStyle="#ffffff55",h.lineWidth=3,h.beginPath(),h.roundRect(264,206,210,64,32),h.stroke(),h.textAlign="center",h.font=`600 32px ${o}`,h.fillStyle="#04070d",h.fillText("Keep",141,249),h.fillStyle="#eaf5ff",h.fillText("Forget",369,249),h.textAlign="left"}),g(340,(h,p)=>{h.fillStyle="#eaf5ff",h.font=`600 40px ${a}`,h.fillText("Gold",36,66),h.fillStyle="#93a3b8",h.font=`400 30px ${o}`,h.textAlign="right",h.fillText("Sample data",476,64),h.textAlign="left";let E=190,_=11,b=()=>(_=_*16807%2147483647)/2147483647;for(let T=0;T<19;T++){let A=E;E=go(E-(b()-.42)*46,112,284);let L=E<A;h.fillStyle=h.strokeStyle=L?"#38e7a4":"#5d7ea6",h.lineWidth=3;let N=44+T*23;h.beginPath(),h.moveTo(N,Math.min(A,E)-6-b()*16),h.lineTo(N,Math.max(A,E)+6+b()*16),h.stroke(),h.fillRect(N-7,Math.min(A,E),14,Math.max(5,Math.abs(E-A)))}}),g(270,h=>{h.fillStyle="#93a3b8",h.font=`500 32px ${o}`,h.fillText("Signal, sample data",36,62),h.fillStyle="#d7b56d",h.font=`600 84px ${a}`,h.fillText("Wait",34,146),h.fillStyle="#dcecff",h.font=`400 33px ${o}`,h.fillText("No clear setup yet, so it",36,196),h.fillText("says so instead of guessing.",36,236)})],tap(h){h===0&&document.querySelector("#menu [data-go=app]").click()},live(){let h=r;return r=!1,h},redraw(h){d(),y.forEach(p=>p.redo())}}})(),vn=46,Gi=66;function $u(i,e,t){let n=[[[767,811],[856,862],[856,867],[638,992],[419,866],[419,759],[638,885]],[[419,487],[856,738],[856,862],[767,811],[419,610]],[[547,413],[638,361],[856,487],[856,610],[785,651],[680,591],[764,540]]],s=(b,T,A)=>{let L=!1;for(let N=0,S=b.length-1;N<b.length;S=N++){let[R,k]=b[N],[Q,G]=b[S];k>A!=G>A&&T<(Q-R)*(A-k)/(G-k)+R&&(L=!L)}return L},r=[[764,540],[844,494],[742,527]],a=(b,T)=>{let A=637.5+b*400,L=676.5+T*400;return n.some(N=>s(N,A,L))&&!s(r,A,L)?1:0};function o(b,T,A,L){let N=L,S=()=>(N=N*16807%2147483647)/2147483647,R=()=>Math.sqrt(-2*Math.log(S()))*Math.cos(6.2831853*S()),k=b*2+2,Q=Float32Array.from({length:b*2},()=>R()*A),G=[k,T,T,1],U=[],X=[],j=[],ie=[],de=[],H=[],ce=[],I=[];for(let Ie=0;Ie<3;Ie++){let Be=G[Ie],Ge=G[Ie+1];U.push(Float32Array.from({length:Be*Ge},()=>R()*Math.sqrt(1/Be))),X.push(new Float32Array(Be*Ge)),j.push(new Float32Array(Be*Ge)),ie.push(new Float32Array(Be*Ge)),de.push(new Float32Array(Ge)),H.push(new Float32Array(Ge)),ce.push(new Float32Array(Ge)),I.push(new Float32Array(Ge))}let ee=G.map(Ie=>new Float32Array(Ie)),be=G.map(Ie=>new Float32Array(Ie)),me=0,fe=(Ie,Be)=>{let Ge=ee[0];Ge[0]=Ie,Ge[1]=Be;for(let Ue=0;Ue<b;Ue++){let D=Q[2*Ue]*Ie+Q[2*Ue+1]*Be;Ge[2+2*Ue]=Math.sin(D),Ge[3+2*Ue]=Math.cos(D)}for(let Ue=0;Ue<3;Ue++){let D=G[Ue],xe=G[Ue+1],se=U[Ue],le=ee[Ue],oe=ee[Ue+1];for(let ye=0;ye<xe;ye++){let we=de[Ue][ye],Me=ye*D;for(let Fe=0;Fe<D;Fe++)we+=se[Me+Fe]*le[Fe];oe[ye]=Ue<2?Math.tanh(we):1/(1+Math.exp(-we))}}return ee[3][0]};return{f:fe,step:(Ie,Be,Ge)=>{let Ue=0;for(let le=0;le<Be;le++){let oe=S()*2.2-1.1,ye=S()*3.3-1.65,we=Ie(oe,ye),Me=fe(oe,ye);Ue-=Math.log(we?Me+1e-7:1-Me+1e-7),be[3][0]=Me-we;for(let Fe=2;Fe>=0;Fe--){let nt=G[Fe],xt=G[Fe+1],P=U[Fe],x=X[Fe],Y=ee[Fe],pe=be[Fe];Fe&&pe.fill(0);for(let ne=0;ne<xt;ne++){let ue=be[Fe+1][ne]*(Fe<2?1-ee[Fe+1][ne]**2:1),Ne=ne*nt;H[Fe][ne]+=ue;for(let ge=0;ge<nt;ge++)x[Ne+ge]+=ue*Y[ge],Fe&&(pe[ge]+=ue*P[Ne+ge])}}}me++;let D=1-.9**me,xe=1-.999**me,se=(le,oe,ye,we)=>{for(let Me=0;Me<le.length;Me++){let Fe=oe[Me]/Be;ye[Me]=.9*ye[Me]+.1*Fe,we[Me]=.999*we[Me]+.001*Fe*Fe,le[Me]-=Ge*(ye[Me]/D)/(Math.sqrt(we[Me]/xe)+1e-8),oe[Me]=0}};for(let le=0;le<3;le++)se(U[le],X[le],j[le],ie[le]),se(de[le],H[le],ce[le],I[le]);return Ue/Be},peek:()=>0,count:U.reduce((Ie,Be)=>Ie+Be.length,0)+de.reduce((Ie,Be)=>Ie+Be.length,0)}}let l,c=a,u=!1,f=null,d=0,g=.69,y=()=>{l=o(24,32,4.6,1+Math.floor(Math.random()*2e9)),d=0,g=.69},v=(b,T)=>{let A=Math.floor((b/2.2+.5)*e),L=Math.floor((T/3.16+.5)*t);return A>=0&&L>=0&&A<e&&L<t?f[L*e+A]:0},h=()=>{let b=new Float32Array(e*t),T=0,A=0;for(let L=0;L<t;L++)for(let N=0;N<e;N++){let S=((N+.5)/e-.5)*2.2,R=((L+.5)/t-.5)*3.16,k=l.f(S,R),Q=k>.5,G=c(S,R)>0;b[L*e+N]=k,T+=Q&&G,A+=Q||G}i.post({f:b,n:d,L:g,acc:A?T/A:0,w:l.peek()},[b.buffer])},p=0,E=0,_=b=>{if(!(!u||b!==E)){if(d<1400){let T=d<60?1:d<300?2:5;for(let A=0;A<T;A++)g=g*.94+l.step(c,56,d<500?.006:.003)*.06,d++;(++p%2===0||d>=1400)&&h()}setTimeout(()=>_(b),30)}};i.on=b=>{let T=b.data;if(T.mask&&(f=T.mask,c=v,y(),h()),T.logo&&(c=a,y(),h()),"on"in T){let A=u;u=T.on,u&&!A&&_(++E)}},y(),h()}var ei=st("net"),Xu=i=>{let e=Math.min(devicePixelRatio||1,2),t=i.clientWidth,n=i.clientHeight;(i.width!==Math.round(t*e)||i.height!==Math.round(n*e))&&(i.width=Math.round(t*e),i.height=Math.round(n*e));let s=i.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,n),[s,t,n]},dc=null,Mr=new Float32Array(vn*Gi).fill(.5),qu=null,In="logo",Vi=null,xn=null,Kn="",Yu=i=>{dc=i.data.f,qu=i.data,In!=="draw"&&Hy()},Hu=()=>{let i={post:e=>Yu({data:e})};xn={postMessage:e=>i.on({data:e})},$u(i,vn,Gi),Kn==="net"&&In!=="draw"&&xn.postMessage({on:!0})},Vy=()=>{if(!xn)try{xn=new Worker(URL.createObjectURL(new Blob([`const io={post:(m,t)=>postMessage(m,t)};(${$u})(io,${vn},${Gi});onmessage=e=>io.on(e)`],{type:"text/javascript"}))),xn.onmessage=Yu,xn.onerror=i=>{i.preventDefault(),xn.onerror=null,Hu()}}catch{Hu()}};function Hy(){let i=qu;st("acc").textContent=Math.round(i.acc*100)+"%",st("stp").textContent=i.n.toLocaleString("en-GB"),st("state").textContent=i.acc<.25?"Guessing":i.acc<.86?"Learning the shape":i.n<1400?"Sharpening the edges":In==="own"?"Done. It learned your drawing.":"Done. It learned the logo."}var Gy=[...Array(33)].map((i,e)=>{let t=e/32;return`rgb(${[Mi(16,t>.7?Mi(41,234,(t-.7)/.3):41,t),Mi(52,t>.7?Mi(167,245,(t-.7)/.3):167,t),Mi(96,255,t)].map(Math.round)})`});function Wy(){let[i,e,t]=Xu(ei),n=e/vn,s=t/Gi;if(In==="draw"){for(let a=0;a<Vi.length;a++){let o=(a%vn+.5)*n,l=(Math.floor(a/vn)+.5)*s;i.fillStyle=Vi[a]?ro:"#1b3150",Vi[a]?(i.beginPath(),i.arc(o,l,n*.46,0,7),i.fill()):i.fillRect(o-.7,l-.7,1.4,1.4)}return}if(dc)for(let a=0;a<Mr.length;a++)Mr[a]+=(dc[a]-Mr[a])*(ks?1:.22);let r=Array.from({length:33},()=>[]);for(let a=0;a<Mr.length;a++)r[Math.round(go(Mr[a])*32)].push(a);r.forEach((a,o)=>{if(!a.length)return;i.fillStyle=Gy[o],i.beginPath();let l=n*(.07+.42*Math.pow(o/32,.8));for(let c of a){let u=(c%vn+.5)*n,f=(Math.floor(c/vn)+.5)*s;i.moveTo(u+l,f),i.arc(u,f,l,0,7)}i.fill()})}var to=st("own"),ao=st("again");to.onclick=()=>{In!=="draw"?(In="draw",Vi=new Uint8Array(vn*Gi),ei.classList.add("dr"),xn.postMessage({on:!1}),to.textContent="Learn my drawing",ao.textContent="Back to the logo",st("state").textContent="Draw something simple in the box"):Vi.some(i=>i)?(In="own",ei.classList.remove("dr"),xn.postMessage({mask:Vi.slice(),on:!0}),to.textContent="Draw again",ao.textContent="Back to the logo"):st("state").textContent="Draw a line first, then tap Learn my drawing"};ao.onclick=()=>{ei.classList.remove("dr"),In="logo",to.textContent="Draw your own",ao.textContent="Start again",xn.postMessage({logo:1,on:!0})};var oo=null,Zu=i=>{let e=ei.getBoundingClientRect(),t=(i.clientX-e.left)/e.width*vn,n=(i.clientY-e.top)/e.height*Gi,[s,r]=oo||[t,n],a=Math.max(1,Math.ceil(Math.hypot(t-s,n-r)));for(let o=0;o<=a;o++){let l=Mi(s,t,o/a),c=Mi(r,n,o/a);for(let u=-3;u<=3;u++)for(let f=-3;f<=3;f++){let d=Math.floor(l+f),g=Math.floor(c+u);f*f+u*u<7&&d>=0&&g>=0&&d<vn&&g<Gi&&(Vi[g*vn+d]=1)}}oo=[t,n]};ei.onpointerdown=i=>{In==="draw"&&(ei.setPointerCapture(i.pointerId),oo=null,Zu(i))};ei.onpointermove=i=>{In==="draw"&&i.buttons&&Zu(i)};ei.onpointerup=()=>oo=null;var $y=st("bal"),pc=36,Ju=12,Xy=14,Bt=[],lo=1,co=0,Nn=!1,Cr=0;var _n=null,Sr=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2831853*Math.random()),ho=i=>({g:i,x:Sr()*.3,v:Sr()*.2,a:(Math.random()-.5)*.6,w:Sr()*.25,t:0,up:!0,f:0}),qy=i=>Math.tanh(i.g[0]*i.x+i.g[1]*i.v+i.g[2]*i.a+i.g[3]*i.w),Ku=()=>{lo=1,co=0,Nn=!1,Cr=0,_n=null,Bt=Array.from({length:pc},()=>ho([0,0,0,0].map(()=>Sr()*.12)))},Yy=(i,e)=>{let t=qy(i),n=t*11,s=.12,r=.62,a=1.12,o=Math.sin(i.a),l=Math.cos(i.a),c=(n+s*r*i.w*i.w*o)/a,u=(9.8*o-l*c)/(r*(4/3-s*l*l/a)),f=c-s*r*u*l/a;i.f=t,i.v+=f*e,i.x+=i.v*e,i.w+=u*e,i.a+=i.w*e,i.t+=e,(Math.abs(i.x)>2.6||Math.abs(i.a)>.95)&&(i.up=!1)},Zy=()=>{let i=Bt.slice().sort((t,n)=>n.t-Math.abs(n.x)*.3-(t.t-Math.abs(t.x)*.3)),e=i.slice(0,7);if(co=Math.max(co,i[0].t),Bt.filter(t=>t.up).length>=Xy){Nn=!0,_n=i.find(t=>t.up)||i[0],Bt=[Object.assign(ho(_n.g),{x:_n.up?_n.x:0,v:_n.up?_n.v:0,a:_n.up?_n.a:.02,w:_n.up?_n.w:0,up:!0})],Cr=0;return}lo++,Cr=0,Bt=Array.from({length:pc},(t,n)=>{let s=e[n%7].g;return ho(n<4?s.slice():s.map(r=>r+Sr()*(.35+Math.abs(r)*.3)))})},Jy=i=>{let e=Nn?1:3;for(let t=0;t<e;t++){let n=i/2;for(let s=0;s<2;s++)Bt.forEach(r=>r.up&&Yy(r,n));if(Cr+=i,Nn)Bt[0].up||(Bt[0].gone=(Bt[0].gone||0)+i,Bt[0].gone>1.1&&(Bt=[ho(_n.g)],Bt[0].a=.03,Bt[0].x=0));else if((Cr>=Ju||!Bt.some(s=>s.up))&&(Zy(),Nn))break}};function Ky(){let[i,e,t]=Xu($y),n=Math.min(e/5.8,t/2.9),s=c=>e/2+c*n,r=t*.74;i.strokeStyle="#5cb5ff44",i.lineWidth=2,i.beginPath(),i.moveTo(s(-2.7),r+n*.17),i.lineTo(s(2.7),r+n*.17),i.stroke(),i.lineWidth=1;for(let c=-5;c<=5;c++)i.beginPath(),i.moveTo(s(c*.5),r+n*.17),i.lineTo(s(c*.5),r+n*.25),i.stroke();let a=Bt.filter(c=>c.up),o=Nn?Bt[0]:a.sort((c,u)=>Math.abs(c.a)+Math.abs(c.x)*.2-Math.abs(u.a)-Math.abs(u.x)*.2)[0],l=(c,u,f)=>{let d=s(c.x),g=n*1.3,y=d+Math.sin(c.a)*g,v=r-Math.cos(c.a)*g;if(i.globalAlpha=u,i.fillStyle=f?"#eaf5ff":ro,i.beginPath(),i.roundRect(d-n*.24,r-n*.1,n*.48,n*.2,n*.05),i.fill(),i.strokeStyle=f?ro:"#29a7ff",i.lineWidth=f?n*.055:n*.03,i.lineCap="round",i.beginPath(),i.moveTo(d,r),i.lineTo(y,v),i.stroke(),f){let h=i.createRadialGradient(y,v,0,y,v,n*.34);h.addColorStop(0,"#29a7ffaa"),h.addColorStop(1,"#29a7ff00"),i.fillStyle=h,i.beginPath(),i.arc(y,v,n*.34,0,7),i.fill(),i.fillStyle="#fff"}i.beginPath(),i.arc(y,v,f?n*.095:n*.05,0,7),i.fill(),f&&[-1,1].forEach(h=>{i.fillStyle="#050913",i.beginPath(),i.arc(d+h*n*.14,r+n*.11,n*.055,0,7),i.fill(),i.strokeStyle="#eaf5ff",i.lineWidth=1.5,i.stroke()}),i.globalAlpha=1};Bt.forEach(c=>c.up&&c!==o&&l(c,.22)),o&&l(o,1,1),st("gen").textContent=lo,st("left").textContent=Nn?"1 champion":a.length+" of "+pc,st("long").textContent=(Nn?Ju:Math.max(co,...Bt.map(c=>c.t))).toFixed(1)+" s",st("bst").textContent=Nn?Bt[0].up?"It has learned to balance. Try to knock it over.":"Knocked over. It’s getting back up.":lo<2?"First try: nobody knows how to balance":"Copying the best and trying again"}st("push").onclick=()=>{let i=(Math.random()<.5?-1:1)*(Nn?1.6+Math.random()*1.1:1.1);Bt.forEach(e=>{e.up&&(e.w+=i)})};st("rebal").onclick=Ku;var no="the robot opens the door . the robot walks to the window . the robot looks at the city . the city is bright at night . the city is quiet in the morning . a small light moves across the city . the light shows the robot the way home . the chip sends a small signal . the signal opens the door . the signal moves across the chip . the robot waits for the signal . the door is open in the morning . the window is open at night . the robot asks a question . the question is small . the answer is simple . the robot asks for the answer . the chip finds the answer . the light is bright in the window . the robot walks across the city at night . the robot waits at the door . the way home is quiet .".split(" "),wr={},io={};no.forEach((i,e)=>{let t=no[e+1];if(t&&((wr[i]=wr[i]||{})[t]=(wr[i][t]||0)+1,e)){let n=no[e-1]+" "+i;(io[n]=io[n]||{})[t]=(io[n][t]||0)+1}});var On=["the","robot"],ju=()=>{let i=On[On.length-1],e=io[On[On.length-2]+" "+i]||wr[i]||wr["."],t=Object.values(e).reduce((n,s)=>n+s,0);return Object.entries(e).sort((n,s)=>s[1]-n[1]).slice(0,3).map(([n,s])=>[n,s/t])},mc=()=>{let i=On.join(" ").replace(/ \./g,".");st("sent").textContent=i[0].toUpperCase()+i.slice(1).replace(/\. (\w)/g,(e,t)=>". "+t.toUpperCase()),st("next").innerHTML=ju().map(([e,t])=>`<button class="b" data-w="${e}">${e==="."?"full stop":e}<i>${Math.round(t*100)}%</i></button>`).join("")},Qu=i=>{On.push(i),On.length>46&&(On=On.slice(-46)),mc()};st("next").onclick=i=>{let e=i.target.closest("button");e&&Qu(e.dataset.w)};st("wfresh").onclick=()=>{On=["the","robot"],mc()};var lc=0;st("wauto").onclick=()=>{clearInterval(lc);let i=0;lc=setInterval(()=>{let e=ju(),t=Math.random()*e.reduce((s,r)=>s+r[1],0),n=e[0][0];for(let[s,r]of e)if(t-=r,t<=0){n=s;break}Qu(n),(++i>24||i>5&&n===".")&&clearInterval(lc)},ks?0:260)};st("wcount").textContent=no.length;mc();var xi="and",ed=[1,0],ln=(i,e)=>`<path d="${i}" class="${e?"on":""}"/>`,Fs=(i,e,t,n)=>`<g class="k" data-k="${n}" role="button" tabindex="0" aria-pressed="${!!t}" aria-label="Switch ${n?"B":"A"}"><rect x="${i-12}" y="${e-44}" width="84" height="70" fill="transparent"/><circle cx="${i}" cy="${e}" r="5"/><circle cx="${i+60}" cy="${e}" r="5"/><path d="M${i} ${e}L${t?i+60:i+50} ${t?e:e-30}" class="${t?"on":""}"/><text x="${i+30}" y="${e+27}">${n?"B":"A"}</text></g>`,ja=(i,e,t,n)=>`<circle cx="${i}" cy="${e}" r="24" class="lamp ${t?"lit":""}"/><text x="${i}" y="${e+48}">${n}</text>`,gc=()=>{let[i,e]=ed,t=xi==="and"?i&e:xi==="or"?i|e:0,n="";xi==="and"?n=ln("M20 90H110",1)+Fs(110,90,i,0)+ln("M170 90H230",i)+Fs(230,90,e,1)+ln("M290 90H376",t)+ja(400,90,t,t?"On":"Off"):xi==="or"?n=ln("M20 90H100V50H150",1)+ln("M100 90V140H150",1)+Fs(150,50,i,0)+Fs(150,140,e,1)+ln("M210 50H300V90",i)+ln("M210 140H300V90",e)+ln("M300 90H376",t)+ja(400,90,t,t?"On":"Off"):n=Fs(40,60,i,0)+Fs(40,140,e,1)+ln("M100 60H250",i)+ln("M100 140H250",e)+ln("M150 60V108H250",i)+ln("M190 140V92H250",e)+'<rect x="250" y="38" width="80" height="66" class="box"/><text x="290" y="77">both</text><rect x="250" y="82" width="0" height="0"/><rect x="250" y="116" width="80" height="40" class="box"/><text x="290" y="142">only one</text>'+ln("M330 70H396",i&e)+ln("M330 136H396",i^e)+ja(420,60,i&e,"2")+ja(420,140,i^e,"1"),st("gsvg").innerHTML=n,st("gsay").textContent=xi==="and"?t?"Both switches are closed, so the current gets through.":"One open switch is enough to stop the current.":xi==="or"?t?"Any closed switch gives the current a way through.":"Both ways are open, so nothing gets through.":`${i} + ${e} = ${i+e}. In a chip that is written ${i&e}${i^e}.`,sn("[data-gate]").forEach(s=>s.setAttribute("aria-selected",s.dataset.gate===xi))},td=i=>{let e=i.target.closest(".k");if(!e||i.type==="keydown"&&i.key!==" "&&i.key!=="Enter")return;i.preventDefault();let t=e.dataset.k;ed[t]^=1,gc(),i.type==="keydown"&&st("gsvg").querySelector(`[data-k="${t}"]`).focus()};st("gsvg").onclick=td;st("gsvg").onkeydown=td;sn("[data-gate]").forEach(i=>i.onclick=()=>{xi=i.dataset.gate,gc()});gc();sn(".quiz").forEach(i=>i.onclick=e=>{let t=e.target.closest("button");t&&(sn("button",i).forEach(n=>n.classList.toggle("no",n===t&&!("ok"in t.dataset))),"ok"in t.dataset&&t.classList.add("ok"),i.querySelector("p").textContent=t.dataset.r)});var Os=0,Gu=0,yc=i=>{if(Os=0,!Kn||document.hidden)return;let e=Math.min(.033,(i-Gu)/1e3||.016);Gu=i,Kn==="net"?Wy():(Jy(e),Ky()),Os=requestAnimationFrame(yc)},jy=i=>{Kn=i==="learn-training"?"net":i==="learn-robots"?"bal":"",Kn==="net"&&Vy(),Kn==="bal"&&!Bt.length&&Ku(),Kn&&!Os&&(Os=requestAnimationFrame(yc)),xn&&xn.postMessage({on:Kn==="net"&&In!=="draw"})},Qa=navigator,Qy=Qa.connection&&Qa.connection.saveData||Qa.deviceMemory&&Qa.deviceMemory<=2,jn=null,Mn="home",uo=0,eo=0,bi=0,so=!1,Qn=sn(".bg").map(i=>({cv:i.querySelector("canvas"),el:i,p:+i.dataset.p,block:"block"in i.dataset,bare:"bare"in i.dataset,trip:"trip"in i.dataset,on:!1,last:0})),fo=Qn.find(i=>i.trip),e_=sn("#explore .step"),t_=[0,1,2,3,4,6],Tr=0,Er=0,fc=0,cc=1,nd=()=>t_[go(Math.round((scrollY-st("explore").offsetTop)/innerHeight),0,e_.length-1)],n_=i=>{let e=nd();e!==Er&&(Tr=fo.p,Er=e,fc=i,cc=Math.min(3400,1250+650*(Math.abs(e-Tr)-1))*(ks?0:1));let t=cc?go((i-fc)/cc):1;return fo.p=Mi(Tr,Er,t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2),t<1},hc=()=>{jn=null,document.body.classList.add("lite"),Qn.forEach(i=>i.cv.style.opacity=0)},id=i=>{if(uo=0,!jn||document.hidden)return;let e=Qn.filter(s=>s.on);if(!e.length)return;let t=null,n=-1;for(let s of e){let r=s.trip?n_(i):s.hold||Math.abs(s.vel||0)>.002||s.tap&&s.tap.some(o=>o&&i/1e3-o.t<5),a=i-s.last-(r?0:so?s.ok?1e9:0:31);a>n&&(n=a,t=s)}if(t&&n>=0&&(t.last=i,jn.draw(t,i)),bi){let s=i-bi;s>44&&s<500?++eo>40&&(eo=0,jn.slower()||(so=!0)):eo>0&&(eo-=.34)}if(bi=i,so&&!ks&&Qn.every(s=>!s.on||s.ok)&&!e.some(s=>s.trip||s.hold||Math.abs(s.vel||0)>.002)){bi=0;return}uo=requestAnimationFrame(id)},Hi=()=>{uo||(uo=requestAnimationFrame(id))},i_=()=>{if(Qy){hc();return}try{jn=Ru(Vu),jn.canvas.addEventListener("webglcontextlost",hc),Qn.forEach(e=>jn.touch(e,Hi));let i=new IntersectionObserver(e=>{e.forEach(t=>{let n=Qn.find(s=>s.el===t.target);n.on=t.isIntersecting}),bi=0,Hi()},{rootMargin:"12% 0px"});Qn.forEach(e=>i.observe(e.el)),document.fonts&&document.fonts.ready.then(()=>{jn&&(Vu.redraw(),jn.fonts(),Qn.forEach(e=>e.ok=!1),Hi())})}catch{hc()}};document.addEventListener("visibilitychange",()=>{bi=0,Hi(),Kn&&!Os&&(Os=requestAnimationFrame(yc))});addEventListener("scroll",()=>{so&&Hi()},{passive:!0});addEventListener("resize",()=>{bi=0,Qn.forEach(i=>i.ok=!1),Hi()});var po=(()=>{let i=null,e=!1,t=!1,n=document.documentElement,s=matchMedia("(max-width:899px)"),r=(v,h)=>{st("tt").textContent=v,st("tp").textContent=h},a=[["side","Open the menu",()=>i.point(".lg")],["accent","Change the colour",()=>{i.home(),i.go("set","look"),i.point2('[data-a="sheet:colour"]')}],["q","Ask a question",()=>i.point(".bx")],["email","See it draft an email",()=>{i.home(),i.press("new"),i.press("q:2")}],["model","See Selux Free and Plus",()=>i.point(".md")],["place","Choose another town",()=>{i.home(),i.press("new"),i.point(".pl")}],["addexam","Add an exam date",()=>{i.home(),i.go("acad"),i.point2("#sx-en")}]],o=new Set,l=()=>st("td").innerHTML=a.map(([v,h],p)=>`<li><button data-try="${p}" class="${o.has(v)?"ok":""}"><i></i>${h}</button></li>`).join(""),c=v=>st("tw").classList.toggle("on",v),u=(v,h)=>{let p=v==="set"&&h.startsWith("accent")?"accent":v==="q"&&h==="2"?"email":v==="side"?"side":v;a.some(E=>E[0]===p)&&!o.has(p)&&(o.add(p),p==="email"&&o.add("q"),l())},f=()=>{if(!i||Mn!=="app")return;let v=s.matches,h=v?5:10,p=innerHeight,E=sn(".fr")[0],_=sn(".gl")[0],b=sn(".sb0")[0],T=sn(".nb0")[0],A,L,N,S;if(v){let U=sn(".demo .ph")[0].getBoundingClientRect().height-2*h-6;N=U>640?26:0,S=U>560?34:0,A=Math.min((Math.min(innerWidth,innerHeight<520?300:9e3)-14-2*h-3)/384,1.12),L=(U-N-S)/A,L<520&&(A=Math.max(.72,(U-N-S)/520),L=(U-N-S)/A),L=Math.min(L,790)}else{N=30,S=40;let G=p-96-36-2*h-3-N-S;A=Math.min(1.06,Math.max(.88,G/748)),L=Math.min(748,Math.max(600,G/A))}let R=Math.round(384*A),k=Math.round(L*A);_.style.width=R+"px",_.style.height=k+N+S+"px",E.style.width=R+2*h+3+"px",b.style.display=N?"":"none",T.style.display=S?"":"none",b.style.height=N+"px",T.style.height=S+"px";let Q=st("sxw");Q.style.top=N+"px",Q.style.width="384px",Q.style.height=L+"px",Q.style.transform=`scale(${R/384})`,i.size(L)},d=()=>{let v=i.deep();v&&!e?(Ar("pushState",{r:"app",g:1},"app"),e=!0):!v&&e&&setTimeout(()=>{e&&Mn==="app"&&!i.deep()&&(e=!1,t=!0,history.back())},320)},g=()=>{i=zu(st("sxw"),{tell:(h,p,E)=>r(p,E),did:u,changed:d,look:h=>{let p=sn(".gl")[0];p.style.setProperty("--sx",h.bg),p.style.setProperty("--sxt",h.t)},site:()=>y("home"),guide:()=>y("guide")}),l(),r("Press anything","This is the app as a new user sees it. Press the S at the top to open the menu.");let v=()=>st("sbt").textContent=new Date().toTimeString().slice(0,5);v(),setInterval(v,15e3)},y=v=>{Ar("pushState",{r:v},v),yo(v)};return st("td").onclick=v=>{let h=v.target.closest("button");if(!h)return;c(!1);let p=a[h.dataset.try];p[2](),p[0]!=="email"&&r(p[1],"Press the part that is glowing."),d()},st("mt").onclick=()=>c(!st("tw").classList.contains("on")),st("cl").onclick=()=>c(!1),st("anew").onclick=()=>{c(!1),o.clear(),l(),i.reset(),i.intro(),r("A fresh start","Everything is back to how a new user sees it.")},st("nbb").onclick=()=>{i.back(),d()},st("nbh").onclick=()=>{i.home(),d()},addEventListener("resize",()=>f()),addEventListener("keydown",v=>{v.key==="Escape"&&Mn==="app"&&i&&!Si&&(st("tw").classList.contains("on")?c(!1):(i.back(),d()))}),{open(v){let h=!i;h&&g(),n.classList.add("app"),requestAnimationFrame(f),f(),v!==void 0?(i.home(),v||i.press("new"),v.split(";").filter(Boolean).forEach(p=>{let[E,_,...b]=p.split(":");E==="go"?i.go(_,b[0]||""):(_==="q"&&i.press("new"),i.press([_,...b].join(":")))}),d()):h&&i.intro()},close(){n.classList.remove("app"),e=!1,c(!1)},pop(){return t?(t=!1,!0):e?(e=!1,st("tw").classList.contains("on")?c(!1):i.back(),i.deep()&&(Ar("pushState",{r:"app",g:1},"app"),e=!0),!0):!1},get A(){return i}}})(),Ns={};sn("[data-page]").forEach(i=>Ns[i.dataset.page]=i);var Wu={},s_=st("menu"),_c=st("mb"),Si=!1,mo=i=>{Si=i,s_.hidden=!i,_c.setAttribute("aria-expanded",i),document.documentElement.classList.toggle("lock",i)},yo=(i,e)=>{if(Ns[i]||(i="home"),Si&&mo(!1),i!==Mn){let t=Mn;Wu[Mn]=scrollY,Ns[Mn].hidden=!0,Mn=i,Ns[i].hidden=!1;let n=e==="back"&&Wu[i]||0;i==="explore"&&(Tr=Er=fo.p=0,fc=0),document.documentElement.classList.toggle("snap",i==="explore"),scrollTo({top:n,behavior:"instant"}),i==="explore"&&(Er=Tr=fo.p=nd()),document.title=Ns[i].dataset.title+(i==="home"?"":" | Selux Labs"),sn("nav [data-go],footer [data-go]").forEach(s=>s.dataset.go===i||s.dataset.go==="learn"&&i.startsWith("learn-")?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")),jy(i),i==="app"?po.open():t==="app"&&po.close(),bi=0,Hi()}else e!=="back"&&scrollTo({top:0,behavior:ks?"auto":"smooth"})},Ar=(i,e,t)=>{try{history[i](e,"","#"+t)}catch{}};try{history.scrollRestoration="manual"}catch{}document.addEventListener("click",i=>{let e=i.target.closest("[data-go]");if(!e)return;i.preventDefault();let t=e.dataset.go;t!==Mn?Ar(Si?"replaceState":"pushState",{r:t},t):Si&&history.back(),yo(t),"demo"in e.dataset&&po.open(e.dataset.demo)});_c.onclick=()=>{if(Si){try{history.back()}catch{}mo(!1)}else Ar("pushState",{r:Mn,m:1},Mn),mo(!0)};addEventListener("keydown",i=>{i.key==="Escape"&&Si&&_c.click()});addEventListener("popstate",i=>{if(Si){mo(!1);return}Mn==="app"&&po.pop()||yo(i.state&&i.state.r||location.hash.slice(1)||"home","back")});var br="8dc69fa7-4c83-49a7-b7eb-53a5b3672593",r_=br.length>20;sn("form[data-mail]").forEach(i=>{let e=i.querySelector("button"),t=i.querySelector("output"),n=br?"Send email":"Write the email",s=()=>{let l=new FormData(i),c=u=>String(l.get(u)||"").trim();return{name:c("Name"),email:c("Email"),topic:c("topic")||"Hello",message:c("Message"),bot:l.get("botcheck")}},r=(l,c="")=>{t.className=c,t.textContent=l},a=l=>`mailto:${i.dataset.mail}?subject=${encodeURIComponent("Selux: "+l.topic)}&body=${encodeURIComponent((l.message?l.message+`

`:"")+l.name+`
`+l.email)}`,o=()=>r(br?"Goes straight to Selux, and we only use it to answer you. Web3Forms delivers it and may keep a copy.":`This opens your own email app with the message ready to send to ${i.dataset.mail}.`);e.textContent=n,o(),i.oninput=()=>{t.className&&o()},i.onsubmit=async l=>{if(l.preventDefault(),e.disabled)return;let c=s();if(!br){location.href=a(c),r("Your email app should open with the message ready. It only goes when you press send there.");return}if(!r_){r("This is the preview, so nothing was sent. On the live website this goes straight to Selux.","ok");return}e.disabled=!0,e.textContent="Sending",r("");let u=new AbortController,f=setTimeout(()=>u.abort(),2e4),d=!1;try{let g=await fetch("https://api.web3forms.com/submit",{method:"POST",signal:u.signal,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:br,subject:`Selux: ${c.topic} (${c.name})`,from_name:"Selux website",name:c.name,email:c.email,about:c.topic,message:c.message||"(no message)",botcheck:!!c.bot})});d=g.ok&&(await g.json()).success===!0}catch{}if(clearTimeout(f),e.disabled=!1,e.textContent=n,d)i.reset(),r(`Sent. Thank you, ${c.name}. The answer will come to ${c.email}.`,"ok");else{r(navigator.onLine===!1?"You seem to be offline. Your message is still here, so press Send email again when you’re connected.":"That didn’t go through. Your message is still here, so you can try again.","no");let g=document.createElement("a");g.className="more",g.href=a(c),g.textContent="Send it from my email app instead",t.append(document.createElement("br"),g)}}});document.addEventListener("click",i=>{let e=i.target.closest("[data-sec]");e&&(i.preventDefault(),st("g-"+e.dataset.sec).scrollIntoView({behavior:ks?"auto":"smooth"}))});var uc=location.hash.slice(1);Ns[uc]&&uc!=="home"&&yo(uc);i_();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
