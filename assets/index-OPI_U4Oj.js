(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var li=1e3,po=1001,mo=1002,cu=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,A=1033,te=33776,j=33777,M=33778,ne=33779,N=35840,P=35841,F=35842,re=35843,I=36196,L=37492,ie=37496,ae=37488,oe=37489,se=37490,R=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,ft=2301,pt=2302,mt=2303,z=2400,ht=2401,gt=2402,_t=3200,en=`srgb`,B=`srgb-linear`,tn=`linear`,V=`srgb`,H=7680,nn=35044,rn=2e3;function an(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var on={};function sn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ln(...e){let t=e.join(` `);t in on||(on[t]=!0,U(...e))}var un={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=1234567,mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function er(e,t,n){return(1-n)*e+n*t}function tr(e){return 2**Math.floor(Math.log2(e))}function nr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function rr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ir(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ar={DEG2RAD:mn,RAD2DEG:hn,generateUUID:gn,clamp:G,euclideanModulo:_n,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:er,damp:function(e,t,n,r){return er(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(_n(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pn=e);let t=pn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*mn},radToDeg:function(e){return e*hn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:tr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ir,denormalize:rr},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},or=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sr.copy(this).projectOnVector(e),this.sub(sr)}reflect(e){return this.sub(sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sr=new q,cr=new or,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ln(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(lr.makeScale(e,t)),this}rotate(e){return ln(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(lr.makeRotation(-e)),this}translate(e,t){return ln(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(lr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lr=new J,ur=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dr=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fr=function(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mr(e.r),e.g=mr(e.g),e.b=mr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:r,transfer:V,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),e}();function pr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hr,gr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=an(`canvas`)),hr.width=e.width,hr.height=e.height;let t=hr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=an(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pr(t[e]/255)*255):t[e]=pr(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_r=0,ei=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ti(r[t].image)):e.push(ti(r[t]))}else e=ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var ni=0,ri=new q,ii=class e extends dn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=po,i=po,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=gn(),this.name=``,this.source=new ei(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ri).x}get height(){return this.source.getSize(ri).y}get depth(){return this.source.getSize(ri).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x-=Math.floor(e.x);break;case po:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y-=Math.floor(e.y);break;case po:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null,ii.DEFAULT_MAPPING=300,ii.DEFAULT_ANISOTROPY=1;var ai=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=G(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oi=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ai(0,0,e,t),this.scissorTest=!1,this.viewport=new ai(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ii({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ei(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},si=class extends oi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ci=class extends ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cu,this.minFilter=cu,this.wrapR=po,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cu,this.minFilter=cu,this.wrapR=po,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ui=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/di.setFromMatrixColumn(e,0).length(),i=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pi,e,mi)}lookAt(e,t,n){let r=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),hi.crossVectors(n,_i),hi.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),hi.crossVectors(n,_i)),hi.normalize(),gi.crossVectors(_i,hi),r[0]=hi.x,r[4]=gi.x,r[8]=_i.x,r[1]=hi.y,r[5]=gi.y,r[9]=_i.y,r[2]=hi.z,r[6]=gi.z,r[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*N,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*N,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*N,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=di.set(r[0],r[1],r[2]).length(),o=di.set(r[4],r[5],r[6]).length(),s=di.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fi.copy(this);let c=1/a,l=1/o,u=1/s;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=l,fi.elements[5]*=l,fi.elements[6]*=l,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},di=new q,fi=new ui,pi=new q(0,0,0),mi=new q(1,1,1),hi=new q,gi=new q,_i=new q,ea=new ui,ta=new or,na=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ea.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ea,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ta.setFromEuler(this),this.setFromQuaternion(ta,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};na.DEFAULT_ORDER=`XYZ`;var ra=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ia=0,aa=new q,oa=new or,sa=new ui,ca=new q,la=new q,ua=new q,da=new or,fa=new q(1,0,0),pa=new q(0,1,0),ma=new q(0,0,1),ha={type:`added`},ga={type:`removed`},_a={type:`childadded`,child:null},eo={type:`childremoved`,child:null},to=!0,no=!0,ro=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new na,r=new or,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ui},normalMatrix:{value:new J}}),this.matrix=new ui,this.matrixWorld=new ui,this.matrixAutoUpdate=to,this.matrixWorldAutoUpdate=no,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(fa,e)}rotateY(e){return this.rotateOnAxis(pa,e)}rotateZ(e){return this.rotateOnAxis(ma,e)}translateOnAxis(e,t){return aa.copy(e).applyQuaternion(this.quaternion),this.position.add(aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fa,e)}translateY(e){return this.translateOnAxis(pa,e)}translateZ(e){return this.translateOnAxis(ma,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(la,ca,this.up):sa.lookAt(ca,la,this.up),this.quaternion.setFromRotationMatrix(sa),r&&(sa.extractRotation(r.matrixWorld),oa.setFromRotationMatrix(sa),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ga),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,ua),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,da,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),to}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),to=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),no}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),no=e}};ro.DEFAULT_UP=new q(0,1,0);var io=class extends ro{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ao={type:`move`},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ao)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new io;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},so={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},co={h:0,s:0,l:0},lo={h:0,s:0,l:0};function uo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fr.workingColorSpace){return this.r=e,this.g=t,this.b=n,fr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fr.workingColorSpace){if(e=_n(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=uo(i,r,e+1/3),this.g=uo(i,r,e),this.b=uo(i,r,e-1/3)}return fr.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=so[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return fr.workingToColorSpace(fo.copy(this),e),Math.round(G(fo.r*255,0,255))*65536+Math.round(G(fo.g*255,0,255))*256+Math.round(G(fo.b*255,0,255))}getHexString(e=en){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fr.workingColorSpace){fr.workingToColorSpace(fo.copy(this),t);let n=fo.r,r=fo.g,i=fo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fr.workingColorSpace){return fr.workingToColorSpace(fo.copy(this),t),e.r=fo.r,e.g=fo.g,e.b=fo.b,e}getStyle(e=en){fr.workingToColorSpace(fo.copy(this),e);let t=fo.r,n=fo.g,r=fo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(co),this.setHSL(co.h+e,co.s+t,co.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(co),e.getHSL(lo),co.s===0&&(co.h=lo.h),lo.s===0&&(lo.h=co.h);let n=er(co.h,lo.h,t),r=er(co.s,lo.s,t),i=er(co.l,lo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fo=new Y;Y.NAMES=so;var t=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},n=class extends ro{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ho=new q,go=new q,_o=new q,es=new q,ts=new q,ns=new q,rs=new q,is=new q,as=new q,os=new q,ss=new ai,cs=new ai,ls=new ai,us=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ho.subVectors(e,t),r.cross(ho);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ho.subVectors(r,t),go.subVectors(n,t),_o.subVectors(e,t);let a=ho.dot(ho),o=ho.dot(go),s=ho.dot(_o),c=go.dot(go),l=go.dot(_o),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,es)!==null&&es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,es)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,es.x),s.addScaledVector(a,es.y),s.addScaledVector(o,es.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ss.setScalar(0),cs.setScalar(0),ls.setScalar(0),ss.fromBufferAttribute(e,t),cs.fromBufferAttribute(e,n),ls.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ss,i.x),a.addScaledVector(cs,i.y),a.addScaledVector(ls,i.z),a}static isFrontFacing(e,t,n,r){return ho.subVectors(n,t),go.subVectors(e,t),ho.cross(go).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ho.subVectors(this.c,this.b),go.subVectors(this.a,this.b),ho.cross(go).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ts.subVectors(r,n),ns.subVectors(i,n),is.subVectors(e,n);let s=ts.dot(is),c=ns.dot(is);if(s<=0&&c<=0)return t.copy(n);as.subVectors(e,r);let l=ts.dot(as),u=ns.dot(as);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ts,a);os.subVectors(e,i);let f=ts.dot(os),p=ns.dot(os);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ns,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ps):ps.fromBufferAttribute(r,t),ps.applyMatrix4(e.matrixWorld),this.expandByPoint(ps);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ps),ps.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rc),ic.subVectors(this.max,rc),hs.subVectors(e.a,rc),gs.subVectors(e.b,rc),_s.subVectors(e.c,rc),!cc(sc,hs,gs,_s,ic)))return!1;ec.subVectors(gs,hs),tc.subVectors(_s,gs),nc.subVectors(hs,_s);let t=[0,-ec.z,ec.y,0,-tc.z,tc.y,0,-nc.z,nc.y,ec.z,0,-ec.x,tc.z,0,-tc.x,nc.z,0,-nc.x,-ec.y,ec.x,0,-tc.y,tc.x,0,-nc.y,nc.x,0];return cc(t,hs,gs,_s,ic)?(ac.crossVectors(ec,tc),t=[ac.x,ac.y,ac.z],cc(t,hs,gs,_s,ic)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new q,new q,new q,new q,new q,new q,new q,new q],ps=new q,ms=new ds,hs=new q,gs=new q,_s=new q,ec=new q,tc=new q,nc=new q,rc=new q,ic=new q,ac=new q,oc=new q,sc=[1,0,0,0,1,0,0,0,1];function cc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oc.fromArray(e,a);let o=i.x*Math.abs(oc.x)+i.y*Math.abs(oc.y)+i.z*Math.abs(oc.z),s=t.dot(oc),c=n.dot(oc),l=r.dot(oc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lc=new q,uc=new K,dc=0,fc=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=nn,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:nr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix4(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyNormalMatrix(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.transformDirection(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.array):Math.round(e*t)}},pc=class extends fc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mc=class extends fc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hc=class extends fc{constructor(e,t,n){super(new Float32Array(e),t,n)}},gc=new ds,_c=new q,el=new q,tl=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_c.subVectors(e,this.center);let t=_c.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_c,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_c.copy(e.center).add(el)),this.expandByPoint(_c.copy(e.center).sub(el)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nl=0,rl=new ui,il=new ro,al=new q,ol=new ds,sl=new ds,cl=new q,ll=new q,ul=new q,dl=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nl++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?mc:pc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rl.makeRotationFromQuaternion(e),this.applyMatrix4(rl),this}rotateX(e){return rl.makeRotationX(e),this.applyMatrix4(rl),this}rotateY(e){return rl.makeRotationY(e),this.applyMatrix4(rl),this}rotateZ(e){return rl.makeRotationZ(e),this.applyMatrix4(rl),this}translate(e,t,n){return rl.makeTranslation(e,t,n),this.applyMatrix4(rl),this}scale(e,t,n){return rl.makeScale(e,t,n),this.applyMatrix4(rl),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(al).negate(),this.translate(al.x,al.y,al.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ol.setFromBufferAttribute(n),this.morphTargetsRelative?(ll.addVectors(this.boundingBox.min,ol.min),ul.addVectors(this.boundingBox.max,ol.max),this.boundingBox.expandByPoint(ll),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(ol.min),this.boundingBox.expandByPoint(ol.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(ol.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sl.setFromBufferAttribute(n),this.morphTargetsRelative?(ll.addVectors(ol.min,sl.min),ul.addVectors(ol.max,sl.max),ol.expandByPoint(ll),ol.expandByPoint(ul)):(ol.expandByPoint(sl.min),ol.expandByPoint(sl.max))}ol.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cl.fromBufferAttribute(a,t),o&&(al.fromBufferAttribute(e,t),cl.add(al)),r=Math.max(r,n.distanceToSquared(cl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cl.fromBufferAttribute(e,t),cl.normalize(),e.setXYZ(t,cl.x,cl.y,cl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fc(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=nn,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ml=new q,hl=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:nr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix4(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyNormalMatrix(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.transformDirection(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){sn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.data.array):Math.round(e*t)}},gl=new q,_l=new q,eu=new J,tu=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gl.subVectors(n,t).cross(_l.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||eu.getNormalMatrix(e),r=this.coplanarPoint(gl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nu=0,ru=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=H,this.stencilZFail=H,this.stencilZPass=H,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new tu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},iu=new q,au=new q,ou=new q,su=new q,r=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,iu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=iu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(iu.copy(this.origin).addScaledVector(this.direction,t),iu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){au.copy(e).add(t).multiplyScalar(.5),ou.copy(t).sub(e).normalize(),su.copy(this.origin).sub(au);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ou),o=su.dot(this.direction),s=-su.dot(ou),c=su.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(au).addScaledVector(ou,d),f}intersectSphere(e,t){if(e.radius<0)return null;iu.subVectors(e.center,this.origin);let n=iu.dot(this.direction),r=iu.dot(iu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,iu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,P=T-M*D,F=E-ne*D,re=O-M*k,I=ee-ne*k,L=A-M*j,ie=te-ne*j,ae=L*I-ie*re,oe=P*ie-F*L,se=re*F-I*P;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let R=ae+oe+se;if(R===0)return null;let ce=N*(ae*D+oe*k+se*j);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lu=class extends ru{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=new ui,du=new r,fu=new tl,pu=new q,mu=new q,hu=new q,gu=new q,_u=new q,ed=new q,td=new q,nd=new K,rd=new K,id=new K,ad=new ai,od=new ai,sd=new q,cd=new q,X=class extends ro{constructor(e=new dl,t=new lu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){od.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ad.fromBufferAttribute(a[e],t),o?od.addScaledVector(ad,r):od.addScaledVector(ad.sub(n),r))}n.add(od)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fu.copy(n.boundingSphere),fu.applyMatrix4(i),du.copy(e.ray).recast(e.near),fu.containsPoint(du.origin)===!1&&(du.intersectSphere(fu,pu)===null||du.origin.distanceToSquared(pu)>(e.far-e.near)**2)||(uu.copy(i).invert(),du.copy(e.ray).applyMatrix4(uu),(n.boundingBox===null||du.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,du)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ld(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ld(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ld(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ld(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ld(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,mu),e.getVertexAttribute(`position`,c,hu),e.getVertexAttribute(`position`,l,gu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cd.copy(s),cd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cd);return c<n.near||c>n.far?null:{distance:c,point:cd.clone(),object:e}}(e,t,n,r,mu,hu,gu,sd);if(u){let t=new q;us.getBarycoord(sd,mu,hu,gu,t),i&&(e.getVertexAttribute(`uv`,s,nd),e.getVertexAttribute(`uv`,c,rd),e.getVertexAttribute(`uv`,l,id),u.uv=new K().addScaledVector(nd,t.x).addScaledVector(rd,t.y).addScaledVector(id,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nd),e.getVertexAttribute(`uv1`,c,rd),e.getVertexAttribute(`uv1`,l,id),u.uv1=new K().addScaledVector(nd,t.x).addScaledVector(rd,t.y).addScaledVector(id,t.z)),o&&(e.getVertexAttribute(`normal`,s,_u),e.getVertexAttribute(`normal`,c,ed),e.getVertexAttribute(`normal`,l,td),u.normal=new q().addScaledVector(_u,t.x).addScaledVector(ed,t.y).addScaledVector(td,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};us.getNormal(mu,hu,gu,n.normal),u.face=n,u.barycoord=t}return u}var ud=class extends ii{constructor(e=null,t=1,n=1,r,i,a,o,s,c=cu,l=cu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=class extends fc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fd=new ui,pd=new ui,md=[],hd=new ds,gd=new ui,_d=new X,ef=new tl,tf=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fd),hd.copy(e.boundingBox).applyMatrix4(fd),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fd),ef.copy(e.boundingSphere).applyMatrix4(fd),this.boundingSphere.union(ef)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_d.geometry=this.geometry,_d.material=this.material,_d.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(n),e.ray.intersectsSphere(ef)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fd),pd.multiplyMatrices(n,fd),_d.matrixWorld=pd,_d.raycast(e,md);for(let e=0,n=md.length;e<n;e++){let n=md[e];n.instanceId=i,n.object=this,t.push(n)}md.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ud(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nf=new tl,rf=new K(.5,.5),af=new q,of=class{constructor(e=new tu,t=new tu,n=new tu,r=new tu,i=new tu,a=new tu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nf)}intersectsSprite(e){return nf.center.set(0,0,0),nf.radius=.7071067811865476+rf.distanceTo(e.center),nf.applyMatrix4(e.matrixWorld),this.intersectsSphere(nf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(af.x=r.normal.x>0?e.max.x:e.min.x,af.y=r.normal.y>0?e.max.y:e.min.y,af.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(af)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sf=new ui,cf=class e{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new of),n[e].setFromProjectionMatrix(sf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new of),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lf=class extends ii{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uf=class extends ii{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},df=class extends ii{constructor(e,t,n=m,r,i,a,o=cu,s=cu,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ei(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ff=class extends df{constructor(e,t=m,n=301,r,i,a=cu,o=cu,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pf=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mf=class e extends dl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hc(c,3)),this.setAttribute(`normal`,new hc(l,3)),this.setAttribute(`uv`,new hc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hf=class e extends dl{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new q,g=new q;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new hc(o,3)),this.setAttribute(`normal`,new hc(s,3)),this.setAttribute(`uv`,new hc(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gf=class e extends dl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hc(a,3)),this.setAttribute(`normal`,new hc(o,3)),this.setAttribute(`uv`,new hc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_f=class e extends dl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new hc(u,3)),this.setAttribute(`normal`,new hc(d,3)),this.setAttribute(`uv`,new hc(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ep=class e extends _f{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tp=class e extends dl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new hc(i,3)),this.setAttribute(`normal`,new hc(i.slice(),3)),this.setAttribute(`uv`,new hc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};function np(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mp(o))}i.sort(up);for(let e=0;e<i.length;e++)n=dp(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ap(a,o,n,s,c,l,0),o}function rp(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sm(i/r|0,e[i],e[i+1],a);return a&&tm(a,a.next)&&(cm(a),a=a.next),a}function ip(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(tm(n,n.next)||em(n.prev,n,n.next)===0)){if(cm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ap(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=pp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?sp(e,r,i,a):op(e))t.push(c.i,e.i,l.i),cm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=cp(ip(e),t),ap(e,t,n,r,i,a,2)):o===2&&lp(e,t,n,r,i,a):ap(ip(e),t,n,r,i,a,1);break}}}function op(e){let t=e.prev,n=e.next;if(em(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&gp(r,o,i,s,a,c,p.x,p.y)&&em(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sp(e,t,n,r){let i=e.prev,a=e.next;if(em(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=pp(f,p,t,n,r),_=pp(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gp(o,l,s,u,c,d,v.x,v.y)&&em(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gp(o,l,s,u,c,d,y.x,y.y)&&em(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gp(o,l,s,u,c,d,v.x,v.y)&&em(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gp(o,l,s,u,c,d,y.x,y.y)&&em(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!tm(r,i)&&nm(r,n,n.next,i)&&am(r,i)&&am(i,r)&&(t.push(r.i,n.i,i.i),cm(n),cm(n.next),n=e=i),n=n.next}while(n!==e);return ip(n)}function lp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_p(o,e)){let s=om(o,e);o=ip(o,o.next),s=ip(s,s.next),ap(o,t,n,r,i,a,0),ap(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function up(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function dp(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(tm(e,n))return n;do{if(tm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hp(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);am(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=om(n,e);return ip(r,r.next),ip(n,n.next)}function fp(e,t){return em(e.prev,e,t.prev)<0&&em(t.next,e,e.next)<0}function pp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hp(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hp(e,t,n,r,i,a,o,s)}function _p(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&nm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(am(e,t)&&am(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(em(e.prev,e,t.prev)||em(e,t.prev,t))||tm(e,t)&&em(e.prev,e,e.next)>0&&em(t.prev,t,t.next)>0)}function em(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function tm(e,t){return e.x===t.x&&e.y===t.y}function nm(e,t,n,r){let i=im(em(e,t,n)),a=im(em(e,t,r)),o=im(em(n,r,e)),s=im(em(n,r,t));return!!(i!==a&&o!==s||i===0&&rm(e,n,t)||a===0&&rm(e,r,t)||o===0&&rm(n,e,r)||s===0&&rm(n,t,r))}function rm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function im(e){return e>0?1:e<0?-1:0}function am(e,t){return em(e.prev,e,e.next)<0?em(e,t,e.next)>=0&&em(e,e.prev,t)>=0:em(e,t,e.prev)<0||em(e,e.next,t)<0}function om(e,t){let n=lm(e.i,e.x,e.y),r=lm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sm(e,t,n,r){let i=lm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var um=class{static triangulate(e,t,n=2){return np(e,t,n)}},dm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];fm(e),pm(n,e);let a=e.length;t.forEach(fm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,pm(n,t[e]);let o=um.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function fm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mm=class e extends tp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hm=class e extends dl{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=G(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new hc(a,3)),this.setAttribute(`uv`,new hc(o,2)),this.setAttribute(`normal`,new hc(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gm=class e extends dl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hc(p,3)),this.setAttribute(`normal`,new hc(m,3)),this.setAttribute(`uv`,new hc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_m=class e extends dl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hc(p,3)),this.setAttribute(`normal`,new hc(m,3)),this.setAttribute(`uv`,new hc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},eh=class e extends dl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new hc(c,3)),this.setAttribute(`normal`,new hc(l,3)),this.setAttribute(`uv`,new hc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},th=class extends dl{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new q,i=new q;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=Math.min(o.count,l+u);e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),nh(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),nh(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new hc(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function nh(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}function rh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ah(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ah(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ih(e){let t={};for(let n=0;n<e.length;n++){let r=rh(e[n]);for(let e in r)t[e]=r[e]}return t}function ah(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function oh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fr.workingColorSpace}var sh={clone:rh,merge:ih},ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,uh=class extends ru{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ai().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ui().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dh=class extends uh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fh=class extends ru{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new Y(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ph=class extends ru{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mh=class extends ru{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _h=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},eg=class extends _h{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z,endingEnd:z}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},tg=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ng=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rg=class extends _h{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=og(n,t,g,y,r);i[p]=ig(x,o,_,b,m)}return i}};function ig(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ag(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function og(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ig(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ag(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hh(t,this.TimeBufferType),this.values=hh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hh(e.times,Array),values:hh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gh(e.settings)&&(n.settings={inTangents:hh(e.settings.inTangents,Array),outTangents:hh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gh(this.settings)&&(cg(this.settings.inTangents,e),cg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gh(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sg.prototype.ValueTypeName=``,sg.prototype.TimeBufferType=Float32Array,sg.prototype.ValueBufferType=Float32Array,sg.prototype.DefaultInterpolation=ft;var ug=class extends sg{constructor(e,t,n){super(e,t,n)}};ug.prototype.ValueTypeName=`bool`,ug.prototype.ValueBufferType=Array,ug.prototype.DefaultInterpolation=dt,ug.prototype.InterpolantFactoryMethodLinear=void 0,ug.prototype.InterpolantFactoryMethodSmooth=void 0;var dg=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}};dg.prototype.ValueTypeName=`color`;var fg=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}};fg.prototype.ValueTypeName=`number`;var pg=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)or.slerpFlat(i,0,a,c-o,a,c,s);return i}},mg=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pg(this.times,this.values,this.getValueSize(),e)}};mg.prototype.ValueTypeName=`quaternion`,mg.prototype.InterpolantFactoryMethodSmooth=void 0;var hg=class extends sg{constructor(e,t,n){super(e,t,n)}};hg.prototype.ValueTypeName=`string`,hg.prototype.ValueBufferType=Array,hg.prototype.DefaultInterpolation=dt,hg.prototype.InterpolantFactoryMethodLinear=void 0,hg.prototype.InterpolantFactoryMethodSmooth=void 0;var gg=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}};gg.prototype.ValueTypeName=`vector`;var _g={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(e_(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!e_(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function e_(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var t_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},n_=class{constructor(e){this.manager=e===void 0?t_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};n_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var r_=new WeakMap,i_=class extends n_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_g.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=r_.get(a);e===void 0&&(e=[],r_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=an(`img`);function s(){l(),t&&t(this);let n=r_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}r_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),_g.remove(`image:${e}`);let n=r_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}r_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_g.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},a_=class extends n_{constructor(e){super(e)}load(e,t,n,r){let i=new ii,a=new i_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},o_=class extends ro{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},s_=class extends o_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ro.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},c_=new ui,l_=new q,u_=new q,d_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ui,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new of,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ai(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;l_.setFromMatrixPosition(e.matrixWorld),t.position.copy(l_),u_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){c_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(c_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(c_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},f_=new q,p_=new or,m_=new q,h_=class extends ro{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ui,this.projectionMatrix=new ui,this.projectionMatrixInverse=new ui,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(f_,p_,m_),m_.x===1&&m_.y===1&&m_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f_,p_,m_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(f_,p_,m_),m_.x===1&&m_.y===1&&m_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f_,p_,m_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},g_=new q,__=new K,e1=new K,t1=class extends h_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){g_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(g_.x,g_.y).multiplyScalar(-e/g_.z),g_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(g_.x,g_.y).multiplyScalar(-e/g_.z)}getViewSize(e,t){return this.getViewBounds(e,__,e1),t.subVectors(e1,__)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},n1=class extends h_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},r1=class extends d_{constructor(){super(new n1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},i1=class extends o_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ro.DEFAULT_UP),this.updateMatrix(),this.target=new ro,this.shadow=new r1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},a1=class extends dl{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},o1=class extends fl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},s1=-90,c1=1,l1=class extends ro{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new t1(s1,c1,e,t);r.layers=this.layers,this.add(r);let i=new t1(s1,c1,e,t);i.layers=this.layers,this.add(i);let a=new t1(s1,c1,e,t);a.layers=this.layers,this.add(a);let o=new t1(s1,c1,e,t);o.layers=this.layers,this.add(o);let s=new t1(s1,c1,e,t);s.layers=this.layers,this.add(s);let c=new t1(s1,c1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},u1=class extends t1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},d1=RegExp(`[\\[\\]\\.:\\/]`,`g`),f1=`[^\\[\\]\\.:\\/]`,p1=`((?:WC+[\\/:])*)`.replace(`WC`,f1),m1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,f1),h1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,f1),g1=RegExp(`^`+p1+`([^\\[\\]:\\/]+)?`+m1+h1+`$`),_1=[`material`,`materials`,`bones`,`map`],e0=[`__proto__`,`constructor`,`prototype`],t0=class{constructor(e,t,n){let r=n||n0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},n0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(d1,``)}static parseTrackName(e){let t=g1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(e0.includes(r)||e0.includes(n.objectIndex)||e0.includes(i)||e0.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};n0.Composite=t0,n0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},n0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},n0.prototype.GetterByBindingType=[n0.prototype._getValue_direct,n0.prototype._getValue_array,n0.prototype._getValue_arrayElement,n0.prototype._getValue_toArray],n0.prototype.SetterByBindingTypeAndVersioning=[[n0.prototype._setValue_direct,n0.prototype._setValue_direct_setNeedsUpdate,n0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[n0.prototype._setValue_array,n0.prototype._setValue_array_setNeedsUpdate,n0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[n0.prototype._setValue_arrayElement,n0.prototype._setValue_arrayElement_setNeedsUpdate,n0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[n0.prototype._setValue_fromArray,n0.prototype._setValue_fromArray_setNeedsUpdate,n0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var r0=new q,i0=new q,a0=new q,o0=new q,s0=new q,c0=new q,l0=new q,u0=class{constructor(e=new q,t=new q){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){r0.subVectors(e,this.start),i0.subVectors(this.end,this.start);let n=i0.dot(i0);if(n===0)return 0;let r=i0.dot(r0)/n;return t&&(r=G(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=c0,n=l0){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;a0.subVectors(c,o),o0.subVectors(l,s),s0.subVectors(o,s);let u=a0.dot(a0),d=o0.dot(o0),f=o0.dot(s0);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=G(a,0,1);else{let e=a0.dot(s0);if(d<=r)a=0,i=G(-e/u,0,1);else{let t=a0.dot(o0),n=u*d-t*t;i=n===0?0:G((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=G(-e/u,0,1)):a>1&&(a=1,i=G((t-e)/u,0,1))}}return t.copy(o).addScaledVector(a0,i),n.copy(s).addScaledVector(o0,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function d0(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case A:return e*t*4/i.components*i.byteLength;case te:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case re:return Math.max(e,16)*Math.max(t,8)/4;case N:case F:return Math.max(e,8)*Math.max(t,8)/2;case I:case L:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case R:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function f0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function p0(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},m0=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mf(5,5,5),i=new uh({name:`CubemapFromEquirect`,uniforms:rh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new l1(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},h0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new l1(1,10,null),this._boxMesh=new X(new mf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ev(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ev(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function g0(e,t,n){return new m0(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:B,depthBuffer:n})}function _0(e,t,n){return new uh({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ev(e){return _0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function tv(e){return _0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nv=256,rv=256,iv=512,av=class{constructor(e){this._cubeMapGenerator=new h0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tr(6/i),16),nv),s=Math.min(2*a,rv),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=g0(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tr(n),rv),iv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=g0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},ov={basic:{uniforms:ih([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:ih([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:ih([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:ih([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:ih([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:ih([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:ih([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:ih([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:ih([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:ih([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:ih([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:ih([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:ih([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};ov.physical={uniforms:ih([ov.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var sv={r:0,b:0,g:0},cv=new ui,lv=new J;lv.set(-1,0,0,0,1,0,0,0,1);function uv(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new av(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(sv,oh(e)),n.buffers.color.setClear(sv.r,sv.g,sv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new mf(1,1,1),new uh({name:`BackgroundCubeMaterial`,uniforms:rh(ov.backgroundCube.uniforms),vertexShader:ov.backgroundCube.vertexShader,fragmentShader:ov.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lv),l.material.toneMapped=fr.getTransfer(i.colorSpace)!==V,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new gm(2,2),new uh({name:`BackgroundMaterial`,uniforms:rh(ov.background.uniforms),vertexShader:ov.background.vertexShader,fragmentShader:ov.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fr.getTransfer(i.colorSpace)!==V,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function fv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new tu,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hv=256,gv=3,_v=20,ey=256,ty=16,ny=3,ry=new q,iy=new Y,ay=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new h0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ry}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(iy));let h=new l1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hv,tr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=g0(e,!1,!1),n=Math.log2(e)-gv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=g0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ey}u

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
	`),this._integrationMaterial=_0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ty}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ty);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ny)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ey*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_v}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function oy(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ay(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ay(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new m0(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sy(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ln(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cy(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mc:pc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ly(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function uy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function dy(e,t,n){let r=new WeakMap,i=new ai;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ci(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new K(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fy(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var py={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function my(e,t,n,r,i,a){let o=new si(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dl;u.setAttribute(`position`,new hc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new hc([0,2,0,0,2,0],2));let d=new dh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new n1(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new si(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new si(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new df(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=py[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hy=new ii,gy=new df(1,1),_y=new ff(1),e2=new ci,t2=new e,n2=new lf,r2=[],i2=[],a2=new Float32Array(16),o2=new Float32Array(9),s2=new Float32Array(4);function c2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=r2[i];if(a===void 0&&(a=new Float32Array(i),r2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function l2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function u2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function d2(e,t){let n=i2[t];n===void 0&&(n=new Int32Array(t),i2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function f2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function p2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l2(n,t))return;e.uniform2fv(this.addr,t),u2(n,t)}}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(l2(n,t))return;e.uniform3fv(this.addr,t),u2(n,t)}}function h2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l2(n,t))return;e.uniform4fv(this.addr,t),u2(n,t)}}function g2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),u2(n,t)}else{if(l2(n,r))return;s2.set(r),e.uniformMatrix2fv(this.addr,!1,s2),u2(n,r)}}function _2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),u2(n,t)}else{if(l2(n,r))return;o2.set(r),e.uniformMatrix3fv(this.addr,!1,o2),u2(n,r)}}function e4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),u2(n,t)}else{if(l2(n,r))return;a2.set(r),e.uniformMatrix4fv(this.addr,!1,a2),u2(n,r)}}function t4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function n4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l2(n,t))return;e.uniform2iv(this.addr,t),u2(n,t)}}function r4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(l2(n,t))return;e.uniform3iv(this.addr,t),u2(n,t)}}function i4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l2(n,t))return;e.uniform4iv(this.addr,t),u2(n,t)}}function a4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function o4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l2(n,t))return;e.uniform2uiv(this.addr,t),u2(n,t)}}function s4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(l2(n,t))return;e.uniform3uiv(this.addr,t),u2(n,t)}}function c4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l2(n,t))return;e.uniform4uiv(this.addr,t),u2(n,t)}}function l4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function u4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?l4(gy):hy,n.setTexture2D(t||a,i)}function d4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||t2,i)}function f4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?l4(_y):n2,n.setTextureCube(t||a,i)}function p4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||e2,i)}function m4(e,t){e.uniform1fv(this.addr,t)}function h4(e,t){let n=c2(t,this.size,2);e.uniform2fv(this.addr,n)}function g4(e,t){let n=c2(t,this.size,3);e.uniform3fv(this.addr,n)}function _4(e,t){let n=c2(t,this.size,4);e.uniform4fv(this.addr,n)}function e3(e,t){let n=c2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t3(e,t){let n=c2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n3(e,t){let n=c2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r3(e,t){e.uniform1iv(this.addr,t)}function i3(e,t){e.uniform2iv(this.addr,t)}function a3(e,t){e.uniform3iv(this.addr,t)}function o3(e,t){e.uniform4iv(this.addr,t)}function s3(e,t){e.uniform1uiv(this.addr,t)}function c3(e,t){e.uniform2uiv(this.addr,t)}function l3(e,t){e.uniform3uiv(this.addr,t)}function u3(e,t){e.uniform4uiv(this.addr,t)}function d3(e,t,n){let r=this.cache,i=t.length,a=d2(n,i),o;l2(r,a)||(e.uniform1iv(this.addr,a),u2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?l4(gy):hy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f3(e,t,n){let r=this.cache,i=t.length,a=d2(n,i);l2(r,a)||(e.uniform1iv(this.addr,a),u2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||t2,a[e])}function p3(e,t,n){let r=this.cache,i=t.length,a=d2(n,i),o;l2(r,a)||(e.uniform1iv(this.addr,a),u2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?l4(_y):n2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m3(e,t,n){let r=this.cache,i=t.length,a=d2(n,i);l2(r,a)||(e.uniform1iv(this.addr,a),u2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||e2,a[e])}var h3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return f2;case 35664:return p2;case 35665:return m2;case 35666:return h2;case 35674:return g2;case 35675:return _2;case 35676:return e4;case 5124:case 35670:return t4;case 35667:case 35671:return n4;case 35668:case 35672:return r4;case 35669:case 35673:return i4;case 5125:return a4;case 36294:return o4;case 36295:return s4;case 36296:return c4;case 35678:case 36198:case 36298:case 36306:case 35682:return u4;case 35679:case 36299:case 36307:return d4;case 35680:case 36300:case 36308:case 36293:return f4;case 36289:case 36303:case 36311:case 36292:return p4}}(t.type)}},g3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return m4;case 35664:return h4;case 35665:return g4;case 35666:return _4;case 35674:return e3;case 35675:return t3;case 35676:return n3;case 5124:case 35670:return r3;case 35667:case 35671:return i3;case 35668:case 35672:return a3;case 35669:case 35673:return o3;case 5125:return s3;case 36294:return c3;case 36295:return l3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}(t.type)}},_3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},e6=/(\w+)(\])?(\[|\.)?/g;function t6(e,t){e.seq.push(t),e.map[t.id]=t}function n6(e,t,n){let r=e.name,i=r.length;for(e6.lastIndex=0;;){let a=e6.exec(r),o=e6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){t6(n,l===void 0?new h3(s,e,t):new g3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _3(s),t6(n,e)),n=e}}}var r6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);n6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function i6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var a6=37297,o6=0,s6=new J;function c6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var l6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u6=new q;function d6(e){return e!==``}function f6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m6=/^[ \t]*#include +<([\w\d./]+)>/gm;function h6(e){return e.replace(m6,g6)}function g6(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return h6(n)}var _6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eb(e){return e.replace(_6,tb)}function tb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nb(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ib={302:`ENVMAP_MODE_REFRACTION`},ab={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ob(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ib[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ab[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d6).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d6).join(`
`)).length>0&&(g+=`
`)):(h=[nb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d6).join(`
`),g=[nb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l6[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){fr._getMatrix(s6,fr.workingColorSpace,e);let t=`mat3( ${s6.elements.map(e=>e.toFixed(4))} )`;switch(fr.getTransfer(e)){case tn:return[t,`LinearTransferOETF`];case V:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fr.getLuminanceCoefficients(u6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u6.x.toFixed(4)}, ${u6.y.toFixed(4)}, ${u6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d6).join(`
`)),o=h6(o),o=f6(o,n),o=p6(o,n),s=h6(s),s=f6(s,n),s=p6(s,n),o=eb(o),s=eb(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=i6(i,i.VERTEX_SHADER,v),x=i6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c6(i,b,`vertex`),n=c6(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new r6(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,a6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sb=0,cb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lb(e),t.set(e,n)),n}},lb=class{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}};function ub(e,t,n,r,i,a){let o=new ra,s=new cb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ov[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,R=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,et=le&&!!i.clearcoatNormalMap,tt=le&&!!i.clearcoatRoughnessMap,nt=ue&&!!i.diffuseRoughnessMap,rt=pe&&!!i.iridescenceMap,it=pe&&!!i.iridescenceThicknessMap,at=me&&!!i.sheenColorMap,ot=me&&!!i.sheenRoughnessMap,st=!!i.specularMap,ct=!!i.specularColorMap,lt=!!i.specularIntensityMap,ut=he&&!!i.transmissionMap,dt=he&&!!i.thicknessMap,ft=!!i.gradientMap,pt=!!i.alphaMap,mt=i.alphaTest>0,z=!!i.alphaHash,ht=!!i.extensions,gt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(gt=e.toneMapping);let _t=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,en={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?_t.length-1:null,envMapSize:F?_t[0].width:null,aoMap:re,lightMap:I,bumpMap:L,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:R,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:et,clearcoatRoughnessMap:tt,diffuseRoughness:ue,diffuseRoughnessMap:nt,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:me,sheenColorMap:at,sheenRoughnessMap:ot,specularMap:st,specularColorMap:ct,specularIntensityMap:lt,transmission:he,transmissionMap:ut,thicknessMap:dt,gradientMap:ft,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:z,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:et&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(i.sheenRoughnessMap.channel),specularMapUv:st&&p(i.specularMap.channel),specularColorMapUv:ct&&p(i.specularColorMap.channel),specularIntensityMapUv:lt&&p(i.specularIntensityMap.channel),transmissionMapUv:ut&&p(i.transmissionMap.channel),thicknessMapUv:dt&&p(i.thicknessMap.channel),alphaMapUv:pt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||pt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:gt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&fr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&fr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ht&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ht&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return en.vertexUv1s=c.has(1),en.vertexUv2s=c.has(2),en.vertexUv3s=c.has(3),c.clear(),en},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ov[t];n=sh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ob(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function db(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fb),r.length>1&&r.sort(t||pb),i.length>1&&i.sort(t||pb)}}}function hb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mb,e.set(t,[i])):n>=r.length?(i=new mb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var _b=0;function e8(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t8(e){let t=new gb,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new ui,o=new ui;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e8);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_b++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n8(e){let t=new t8(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r8(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n8(e),t.set(n,[a])):r>=i.length?(a=new n8(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a8=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o8=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],s8=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],c8=new ui,l8=new q,u8=new q;function d8(e,t,n){let r=new of,i=new K,a=new K,s=new ai,c=new ph,l=new mh,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new uh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:i8,fragmentShader:a8}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new dl;v.setAttribute(`position`,new fc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new X(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){U(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new si(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new df(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=cu,f.map.depthTexture.magFilter=cu}else u.isPointLight?(f.map=new m0(i.x),f.map.depthTexture=new ff(i.x,m)):(f.map=new si(i.x,i.y),f.map.depthTexture=new df(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=cu,f.map.depthTexture.magFilter=cu);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l8.setFromMatrixPosition(u.matrixWorld),e.position.copy(l8),u8.copy(e.position),u8.add(o8[t]),e.up.copy(s8[t]),e.lookAt(u8),e.updateMatrixWorld(),n.makeTranslation(-l8.x,-l8.y,-l8.z),c8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(c8,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new si(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f8(e,t){let n=new function(){let t=!1,n=new ai,r=null,i=new ai(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=un[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),P=new ai().fromArray(ne),F=new ai().fromArray(N);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),R(!1),ce(1),L(e.CULL_FACE),se(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?ie(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ce,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?L(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p8(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new K,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):an(`canvas`)}function C(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tn:fr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){N(e.target)}function ne(e){e.removeEventListener(`dispose`,j),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function N(t){t.removeEventListener(`dispose`,M),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let F=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=fr.getPrimaries(fr.workingColorSpace),r=i.colorSpace===``?null:fr.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ge(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[li]:e.REPEAT,[po]:e.CLAMP_TO_EDGE,[mo]:e.MIRRORED_REPEAT},ie={[cu]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ln(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=cu,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:cu),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),A(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=fr.getPrimaries(fr.workingColorSpace),r=i.colorSpace===``?null:fr.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=ge(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=d0(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=d0(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function le(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,me(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);he(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=me(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)he(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(l.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=l.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),A(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&he(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),le(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):ne(t))}y.clear(),g.clear()}}function m8(e,t){return{convert:function(n,r=``){let i,a=fr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g8=`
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

}`,_8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new uh({vertexShader:h8,fragmentShader:g8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new gm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ex=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new _8,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new K,ee=null,k=null,A=new t1;A.viewport=new ai;let te=new t1;te.viewport=new ai;let j=[A,te],M=new u1,ne=null,N=null;function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new oo,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new oo,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new oo,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new si(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new df(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new si(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;I(M,i);for(let e=0;e<a.length;e++)I(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let L=null,ie=new f0;ie.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new t1,o.layers.enable(n),o.viewport=new ai,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pf,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},tx=new ui,nx=new J;nx.set(-1,0,0,0,1,0,0,0,1);function rx(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nx),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,oh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ix(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ox=null,sx=class{constructor(e={}){let{canvas:t=function(){let e=an(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([A,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,I=null,L=null,ie=null,ae=null;this._outputColorSpace=en;let oe=0,se=0,R=null,ce=-1,le=null,ue=new ai,de=new ai,fe=null,pe=new Y(0),me=0,he=t.width,ge=t.height,_e=1,et=null,tt=null,nt=new ai(0,0,he,ge),rt=new ai(0,0,he,ge),it=!1,at=new of,ot=new cf,st=!1,ct=!1,lt=new ui,ut=new q,dt=new ai,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function mt(){return R===null?_e:1}let z=n;function ht(e,n){return t.getContext(e,n)}let gt,_t,B,tn,V,H,nn,on,cn,ln,un,dn,fn,pn,mn,hn,gn,G,_n,er,tr,nr,rr;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,K,!1),t.addEventListener(`webglcontextrestored`,or,!1),t.addEventListener(`webglcontextcreationerror`,sr,!1),z===null){let t=`webgl2`;if((z=ht(t,e))===null)throw ht(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ir()}catch(e){throw t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),W(`WebGLRenderer: `+e.message),e}function ir(){gt=new sy(z),gt.init(),tr=new m8(z,gt),_t=new pv(z,gt,e,tr),B=new f8(z,gt),_t.reversedDepthBuffer&&b&&B.buffers.depth.setReversed(!0),L=z.createFramebuffer(),ie=z.createFramebuffer(),ae=z.createFramebuffer(),tn=new uy(z),V=new db,H=new p8(z,gt,B,V,_t,tr,tn),nn=new oy(F),on=new p0(z),nr=new dv(z,on),cn=new cy(z,on,tn,nr),ln=new fy(z,cn,on,nr,tn),G=new dy(z,_t,H),mn=new mv(V),un=new ub(F,nn,gt,_t,nr,mn),dn=new rx(F,V),fn=new hb,pn=new r8(gt),gn=new uv(F,nn,B,ln,S,u),hn=new d8(F,ln,_t),rr=new ix(z,tn,_t,B),_n=new fv(z,gt,tn),er=new ly(z,gt,tn),tn.programs=un.programs,F.capabilities=_t,F.extensions=gt,F.properties=V,F.renderLists=fn,F.shadowMap=hn,F.state=B,F.info=tn}C!==1009&&(P=new my(C,t.width,t.height,s,r,i));let ar=new ex(F,z);function K(e){e.preventDefault(),sn(`WebGLRenderer: Context Lost.`),re=!0}function or(){sn(`WebGLRenderer: Context Restored.`),re=!1;let e=tn.autoReset,t=hn.enabled,n=hn.autoUpdate,r=hn.needsUpdate,i=hn.type;ir(),tn.autoReset=e,hn.enabled=t,hn.autoUpdate=n,hn.needsUpdate=r,hn.type=i}function sr(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cr(e){let t=e.target;t.removeEventListener(`dispose`,cr),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){un.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&un.releaseShaderCache(e)})(e),V.remove(e)}(t)}function J(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),st===!0&&mn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ni(e,t,r),e.side=0,e.needsUpdate=!0,ni(e,t,r),e.side=2):ni(e,t,r)}this.xr=ar,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=gt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=gt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ar.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),B.viewport(ue.copy(nt).multiplyScalar(mt()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),B.scissor(de.copy(rt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){B.setScissorTest(it=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){tt=e},this.getClearColor=function(e){return e.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor(...arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=w.has(t)}if(e){let e=R.texture.type,t=T.has(e),n=gn.getClearColor(),r=gn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferuiv(z.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,z.clearBufferiv(z.COLOR,0,D))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),P!==null&&P.dispose(),gn.dispose(),fn.dispose(),pn.dispose(),H.dispose(),V.dispose(),nn.dispose(),ln.dispose(),cn.dispose(),nr.dispose(),rr.dispose(),un.dispose(),ar.dispose(),ar.removeEventListener(`sessionstart`,ur),ar.removeEventListener(`sessionend`,dr),pr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ft);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ft),H.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=R===null?F.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fr.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=nn.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=V.get(r),x=M.state.lights;if(st===!0&&(ct===!0||e!==le)){let t=e===le&&r.id===ce;mn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==mn.numPlanes||b.numIntersection!==mn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ti(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ni(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ni(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(B.useProgram(w.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(z,`projectionMatrix`,e.projectionMatrix),O.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(z,ut.setFromMatrixPosition(e.matrixWorld)),_t.logarithmicDepthBuffer&&O.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(z,`sunShadowMap`,x.state.sunShadowMap,H),x.state.directionalShadowMap.length>0&&O.setValue(z,`directionalShadowMap`,x.state.directionalShadowMap,H),x.state.spotShadowMap.length>0&&O.setValue(z,`spotShadowMap`,x.state.spotShadowMap,H),x.state.pointShadowMap.length>0&&O.setValue(z,`pointShadowMap`,x.state.pointShadowMap,H)),i.isSkinnedMesh){O.setOptional(z,i,`bindMatrix`),O.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(O.setOptional(z,i,`batchingTexture`),O.setValue(z,`batchingTexture`,i._matricesTexture,H),O.setOptional(z,i,`batchingIdTexture`),O.setValue(z,`batchingIdTexture`,i._indirectTexture,H),O.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&G.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(ox===null&&(ox=new ud(ax,16,16,ee,g),ox.name=`DFG_LUT`,ox.minFilter=o,ox.magFilter=o,ox.wrapS=po,ox.wrapT=po,ox.generateMipmaps=!1,ox.needsUpdate=!0),ox)),E){if(O.setValue(z,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&dn.refreshFogUniforms(k,a),dn.refreshMaterialUniforms(k,r,_e,ge,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}r6.upload(z,ri(b),k,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(r6.upload(z,ri(b),k,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(z,`center`,i.center),O.setValue(z,`modelViewMatrix`,i.modelViewMatrix),O.setValue(z,`normalMatrix`,i.normalMatrix),O.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rr.update(n,w),rr.bind(n,w)}}return w}(e,t,n,r,i);B.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=cn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;nr.setup(i,r,c,n,l);let _,v=_n;if(l!==null&&(_=on.get(l),(v=er).setIndex(_)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*mt()),v.setMode(z.LINES)):v.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*mt()),i.isLineSegments?v.setMode(z.LINES):i.isLineLoop?v.setMode(z.LINE_LOOP):v.setMode(z.LINE_STRIP)}else i.isPoints?v.setMode(z.POINTS):i.isSprite&&v.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(gt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?on.get(l).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),M=pn.get(n),M.init(t),N.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),ct=this.localClippingEnabled,(st=mn.init(this.clippingPlanes,ct))===!0&&mn.setGlobalState(this.clippingPlanes,t),I!==null&&hn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];J(o,n,t,e),r.add(o)}else J(i,n,t,e),r.add(i)}}),M=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}gt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lr=null;function ur(){pr.stop()}function dr(){pr.start()}let pr=new f0;function mr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&dt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(lt);let i=ln.update(e),a=e.material;a.visible&&j.push(e,i,a,n,dt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ln.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),dt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),dt.copy(e.boundingSphere.center)),dt.applyMatrix4(e.matrixWorld).applyMatrix4(lt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,dt.z,s,t)}}else a.visible&&j.push(e,i,a,n,dt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mr(i[e],t,n,r)}function hr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),st===!0&&mn.setGlobalState(F.clippingPlanes,n),r&&B.viewport(ue.copy(r)),i.length>0&&_r(i,t,n),a.length>0&&_r(a,t,n),o.length>0&&_r(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function gr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=gt.has(`EXT_color_buffer_half_float`)||gt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new si(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,_t.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fr.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),(me=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),pt&&gn.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),st===!0&&mn.setGlobalState(F.clippingPlanes,r),_r(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),gt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ei(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function _r(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ei(o,t,n,s,l,c)}}function ei(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function ti(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ni(e,t,n){t.isScene!==!0&&(t=ft);let r=V.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=un.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=un.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ii(e,s),d}else s.uniforms=un.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=un.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mn.uniform),ii(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ti(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ri(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=r6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ii(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function oi(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=_t.textureFormatReadable(e.format),t.__typeReadable=_t.textureTypeReadable(e.type)),t}pr.setAnimationLoop(function(e){lr&&lr(e)}),typeof self<`u`&&pr.setContext(self),this.setAnimationLoop=function(e){lr=e,ar.setAnimationLoop(e),e===null?pr.stop():pr.start()},ar.addEventListener(`sessionstart`,ur),ar.addEventListener(`sessionend`,dr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=ar.enabled===!0&&ar.isPresenting===!0,r=P!==null&&(R===null||n)&&P.begin(F,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ar.enabled===!0&&ar.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ar.cameraAutoUpdate===!0&&ar.updateCamera(t),t=ar.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,R),M=pn.get(e,N.length),M.init(t),M.state.textureUnits=H.getTextureUnits(),N.push(M),lt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(lt,rn,t.reversedDepth),ct=this.localClippingEnabled,st=mn.init(this.clippingPlanes,ct),j=fn.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,ar.enabled===!0&&ar.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&mr(e,t,-1/0,F.sortObjects)}mr(e,t,0,F.sortObjects),j.finish(),I!==null&&I.updateLights(M.state.lightsArray),F.sortObjects===!0&&j.sort(et,tt),(pt=ar.enabled===!1||ar.isPresenting===!1||ar.hasDepthSensing()===!1)&&gn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&mn.beginShadows();let i=M.state.shadowsArray;if(hn.render(i,e,t),st===!0&&mn.endShadows(),(r&&P.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gr(n,r,e,i[t]);pt&&gn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hr(j,e,n,n.viewport)}}else r.length>0&&gr(n,r,e,t),pt&&gn.render(e),hr(j,e,t)}R!==null&&se===0&&(H.updateMultisampleRenderTarget(R),H.updateRenderTargetMipmap(R)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),nr.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(M=N[N.length-1],H.setTextureUnits(M.state.textureUnits),st===!0&&mn.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,B.viewport(ue),B.scissor(de),B.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(nt).multiplyScalar(_e).round(),de.copy(rt).multiplyScalar(_e).round(),fe=it;if(n!==0&&(r=L),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ue),B.scissor(de),B.setScissorTest(fe),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=oi(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,tr.convert(c),tr.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=oi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,tr.convert(u),tr.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tr.convert(t.format),_=tr.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,ie),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){oe=0,se=0,R=null,B.reset(),nr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fr._getDrawingBufferColorSpace(e),t.unpackColorSpace=fr._getUnpackColorSpace()}},cx={id:`claude-le-lorrain`,source:`© OpenStreetMap contributors, ODbL 1.0 ; IGN BD TOPO, BD ORTHO, Licence Ouverte 2.0`,pas:2.000174088870907,demi:5,piste:[[1162.76,-726.75],[1160.76,-726.77],[1158.76,-726.79],[1156.76,-726.8],[1154.76,-726.8],[1152.76,-726.78],[1150.76,-726.75],[1148.76,-726.7],[1146.76,-726.65],[1144.76,-726.59],[1142.76,-726.52],[1140.76,-726.44],[1138.77,-726.36],[1136.77,-726.28],[1134.77,-726.19],[1132.77,-726.09],[1130.77,-725.98],[1128.78,-725.85],[1126.78,-725.71],[1124.79,-725.55],[1122.8,-725.37],[1120.81,-725.16],[1118.82,-724.94],[1116.83,-724.69],[1114.85,-724.43],[1112.87,-724.14],[1110.9,-723.83],[1108.92,-723.51],[1106.95,-723.17],[1104.98,-722.82],[1103.02,-722.45],[1101.05,-722.07],[1099.09,-721.67],[1097.14,-721.26],[1095.18,-720.82],[1093.23,-720.37],[1091.29,-719.91],[1089.34,-719.44],[1087.4,-718.97],[1085.46,-718.48],[1083.52,-717.99],[1081.58,-717.5],[1079.64,-717.01],[1077.71,-716.51],[1075.77,-716],[1073.84,-715.49],[1071.91,-714.96],[1069.98,-714.42],[1068.06,-713.86],[1066.15,-713.29],[1064.23,-712.71],[1062.32,-712.11],[1060.42,-711.51],[1058.51,-710.89],[1056.61,-710.27],[1054.71,-709.65],[1052.81,-709.02],[1050.92,-708.38],[1049.02,-707.75],[1047.13,-707.1],[1045.24,-706.45],[1043.35,-705.78],[1041.47,-705.1],[1039.6,-704.39],[1037.74,-703.65],[1035.9,-702.88],[1034.06,-702.08],[1032.24,-701.27],[1030.42,-700.43],[1028.61,-699.57],[1026.8,-698.71],[1025,-697.84],[1023.2,-696.97],[1021.4,-696.1],[1019.61,-695.22],[1017.81,-694.34],[1016.01,-693.47],[1014.21,-692.59],[1012.42,-691.71],[1010.62,-690.84],[1008.82,-689.95],[1007.03,-689.08],[1005.23,-688.2],[1003.43,-687.32],[1001.63,-686.45],[999.83,-685.58],[998.03,-684.71],[996.23,-683.84],[994.42,-682.98],[992.61,-682.13],[990.8,-681.29],[988.98,-680.45],[987.16,-679.63],[985.34,-678.8],[983.51,-677.99],[981.68,-677.18],[979.85,-676.38],[978,-675.6],[976.15,-674.86],[974.28,-674.14],[972.42,-673.41],[970.61,-672.56],[968.92,-671.49],[967.44,-670.14],[966.25,-668.53],[965.32,-666.76],[964.59,-664.9],[963.94,-663.01],[963.29,-661.12],[962.58,-659.25],[961.77,-657.42],[960.81,-655.66],[959.6,-654.07],[958.09,-652.76],[956.27,-651.93],[954.29,-651.62],[952.3,-651.7],[950.32,-652],[948.36,-652.39],[946.39,-652.78],[944.42,-653.09],[942.43,-653.31],[940.44,-653.48],[938.45,-653.69],[936.47,-653.95],[934.49,-654.29],[932.52,-654.64],[930.55,-654.97],[928.58,-655.29],[926.6,-655.61],[924.63,-655.92],[922.64,-656.17],[920.65,-656.35],[918.66,-656.54],[916.69,-656.87],[914.76,-657.42],[912.87,-658.07],[910.95,-658.64],[909,-659.06],[907.02,-659.35],[905.03,-659.56],[903.04,-659.76],[901.05,-659.98],[899.07,-660.24],[897.1,-660.56],[895.13,-660.93],[893.17,-661.34],[891.21,-661.75],[889.25,-662.14],[887.28,-662.48],[885.3,-662.78],[883.32,-663.04],[881.34,-663.29],[879.35,-663.55],[877.38,-663.85],[875.41,-664.2],[873.44,-664.59],[871.48,-664.99],[869.52,-665.38],[867.56,-665.75],[865.58,-666.07],[863.6,-666.35],[861.62,-666.62],[859.64,-666.89],[857.66,-667.2],[855.69,-667.55],[853.73,-667.92],[851.76,-668.3],[849.8,-668.66],[847.82,-669],[845.85,-669.34],[843.89,-669.71],[841.94,-670.16],[840.02,-670.71],[838.11,-671.33],[836.2,-671.93],[834.27,-672.42],[832.3,-672.77],[830.32,-673.05],[828.34,-673.35],[826.36,-673.67],[824.38,-673.92],[822.38,-674],[820.38,-673.91],[818.38,-673.89],[816.39,-674.06],[814.41,-674.33],[812.43,-674.61],[810.45,-674.89],[808.47,-675.19],[806.49,-675.5],[804.51,-675.77],[802.52,-675.95],[800.52,-676.08],[798.53,-676.26],[796.56,-676.59],[794.61,-677.05],[792.67,-677.52],[790.71,-677.93],[788.74,-678.26],[786.76,-678.56],[784.78,-678.87],[782.81,-679.18],[780.83,-679.5],[778.86,-679.83],[776.89,-680.15],[774.91,-680.48],[772.94,-680.81],[770.97,-681.14],[768.99,-681.47],[767.02,-681.8],[765.05,-682.13],[763.08,-682.45],[761.1,-682.78],[759.13,-683.11],[757.16,-683.44],[755.18,-683.77],[753.21,-684.09],[751.24,-684.42],[749.26,-684.75],[747.29,-685.08],[745.32,-685.41],[743.35,-685.74],[741.37,-686.06],[739.4,-686.39],[737.43,-686.73],[735.46,-687.07],[733.49,-687.42],[731.52,-687.79],[729.56,-688.19],[727.61,-688.62],[725.67,-689.12],[723.75,-689.68],[721.86,-690.33],[720.01,-691.08],[718.2,-691.95],[716.46,-692.93],[714.79,-694.03],[713.21,-695.26],[711.74,-696.62],[710.42,-698.12],[709.34,-699.8],[708.73,-701.71],[708.83,-703.7],[709.67,-705.52],[710.93,-707.07],[712.4,-708.43],[713.96,-709.68],[715.58,-710.85],[717.22,-712],[718.88,-713.12],[720.54,-714.23],[722.21,-715.34],[723.87,-716.45],[725.53,-717.56],[727.2,-718.66],[728.87,-719.77],[730.54,-720.87],[732.2,-721.98],[733.87,-723.09],[735.53,-724.2],[737.2,-725.31],[738.86,-726.41],[740.53,-727.52],[742.19,-728.63],[743.86,-729.73],[745.52,-730.84],[747.19,-731.95],[748.85,-733.06],[750.51,-734.19],[752.16,-735.32],[753.8,-736.46],[755.43,-737.62],[757.03,-738.81],[758.63,-740.02],[760.2,-741.26],[761.75,-742.52],[763.28,-743.81],[764.79,-745.12],[766.3,-746.44],[767.79,-747.77],[769.28,-749.11],[770.76,-750.45],[772.25,-751.78],[773.75,-753.11],[775.26,-754.42],[776.8,-755.69],[778.39,-756.91],[780.04,-758.03],[781.78,-759.02],[783.62,-759.82],[785.53,-760.39],[787.51,-760.71],[789.51,-760.81],[791.5,-760.73],[793.49,-760.52],[795.47,-760.23],[797.44,-759.87],[799.4,-759.49],[801.36,-759.09],[803.32,-758.67],[805.28,-758.26],[807.23,-757.84],[809.19,-757.42],[811.14,-757.01],[813.1,-756.59],[815.06,-756.17],[817.01,-755.75],[818.97,-755.34],[820.92,-754.92],[822.88,-754.5],[824.84,-754.09],[826.79,-753.67],[828.75,-753.25],[830.71,-752.83],[832.66,-752.41],[834.62,-751.99],[836.57,-751.58],[838.53,-751.16],[840.49,-750.74],[842.44,-750.33],[844.4,-749.91],[846.35,-749.49],[848.31,-749.07],[850.27,-748.65],[852.22,-748.24],[854.18,-747.82],[856.13,-747.4],[858.09,-746.99],[860.05,-746.57],[862,-746.15],[863.96,-745.73],[865.92,-745.32],[867.87,-744.9],[869.83,-744.48],[871.78,-744.07],[873.74,-743.65],[875.7,-743.23],[877.65,-742.81],[879.61,-742.4],[881.57,-742],[883.53,-741.6],[885.49,-741.22],[887.46,-740.86],[889.43,-740.53],[891.41,-740.24],[893.4,-740],[895.39,-739.79],[897.38,-739.65],[899.38,-739.55],[901.38,-739.51],[903.38,-739.51],[905.38,-739.57],[907.38,-739.69],[909.37,-739.87],[911.35,-740.15],[913.31,-740.52],[915.26,-740.98],[917.18,-741.53],[919.08,-742.17],[920.96,-742.86],[922.82,-743.6],[924.66,-744.36],[926.5,-745.15],[928.34,-745.95],[930.17,-746.75],[932,-747.56],[933.83,-748.37],[935.65,-749.18],[937.48,-749.99],[939.31,-750.8],[941.14,-751.61],[942.97,-752.42],[944.8,-753.23],[946.63,-754.05],[948.45,-754.85],[950.28,-755.66],[952.11,-756.47],[953.94,-757.28],[955.77,-758.09],[957.6,-758.9],[959.43,-759.71],[961.26,-760.52],[963.09,-761.33],[964.91,-762.14],[966.74,-762.95],[968.57,-763.76],[970.4,-764.57],[972.23,-765.39],[974.06,-766.2],[975.89,-767.01],[977.71,-767.82],[979.54,-768.63],[981.38,-769.43],[983.2,-770.24],[985.03,-771.05],[986.86,-771.86],[988.69,-772.67],[990.52,-773.49],[992.34,-774.3],[994.17,-775.12],[995.99,-775.94],[997.81,-776.77],[999.63,-777.6],[1001.44,-778.45],[1003.25,-779.32],[1005.04,-780.19],[1006.84,-781.07],[1008.63,-781.97],[1010.42,-782.86],[1012.2,-783.76],[1014,-784.65],[1015.79,-785.53],[1017.59,-786.4],[1019.4,-787.25],[1021.22,-788.1],[1023.03,-788.94],[1024.85,-789.77],[1026.67,-790.59],[1028.5,-791.41],[1030.32,-792.23],[1032.15,-793.05],[1033.97,-793.87],[1035.79,-794.69],[1037.62,-795.51],[1039.44,-796.33],[1041.27,-797.15],[1043.09,-797.98],[1044.91,-798.8],[1046.74,-799.62],[1048.56,-800.43],[1050.39,-801.25],[1052.22,-802.07],[1054.04,-802.89],[1055.86,-803.71],[1057.69,-804.53],[1059.51,-805.35],[1061.34,-806.17],[1063.16,-806.99],[1064.99,-807.81],[1066.81,-808.63],[1068.64,-809.44],[1070.47,-810.25],[1072.29,-811.07],[1074.12,-811.87],[1075.96,-812.66],[1077.81,-813.44],[1079.66,-814.19],[1081.52,-814.93],[1083.39,-815.64],[1085.27,-816.32],[1087.16,-816.97],[1089.06,-817.59],[1090.98,-818.17],[1092.9,-818.71],[1094.84,-819.2],[1096.79,-819.64],[1098.75,-820.02],[1100.73,-820.35],[1102.71,-820.62],[1104.7,-820.84],[1106.69,-821],[1108.69,-821.1],[1110.69,-821.13],[1112.69,-821.08],[1114.68,-820.94],[1116.67,-820.71],[1118.64,-820.37],[1120.6,-819.95],[1122.54,-819.48],[1124.48,-818.99],[1126.42,-818.49],[1128.36,-818.02],[1130.31,-817.57],[1132.26,-817.12],[1134.2,-816.64],[1136.13,-816.11],[1138.05,-815.55],[1139.97,-815],[1141.91,-814.51],[1143.88,-814.16],[1145.88,-814.04],[1147.87,-814.2],[1149.84,-814.58],[1151.78,-815.03],[1153.76,-815.36],[1155.76,-815.4],[1157.73,-815.07],[1159.61,-814.38],[1161.4,-813.49],[1163.14,-812.51],[1164.91,-811.57],[1166.72,-810.72],[1168.58,-810],[1170.48,-809.38],[1172.41,-808.83],[1174.34,-808.32],[1176.28,-807.83],[1178.22,-807.35],[1180.17,-806.87],[1182.11,-806.39],[1184.05,-805.91],[1185.99,-805.43],[1187.93,-804.95],[1189.87,-804.47],[1191.81,-803.99],[1193.75,-803.5],[1195.7,-803.02],[1197.64,-802.53],[1199.57,-802.01],[1201.49,-801.47],[1203.4,-800.87],[1205.27,-800.17],[1207.08,-799.31],[1208.76,-798.22],[1210.16,-796.79],[1211.17,-795.07],[1211.8,-793.17],[1212.11,-791.19],[1212.21,-789.2],[1212.17,-787.2],[1212.07,-785.2],[1211.92,-783.2],[1211.75,-781.21],[1211.58,-779.22],[1211.42,-777.22],[1211.31,-775.23],[1211.26,-773.23],[1211.37,-771.23],[1211.61,-769.24],[1211.95,-767.27],[1212.31,-765.31],[1212.57,-763.32],[1212.63,-761.32],[1212.46,-759.33],[1212.05,-757.37],[1211.44,-755.47],[1210.67,-753.62],[1209.88,-751.79],[1209.2,-749.91],[1208.72,-747.96],[1208.42,-745.99],[1208.22,-743.99],[1208.04,-742],[1207.85,-740.01],[1207.65,-738.02],[1207.42,-736.04],[1207.13,-734.06],[1206.74,-732.09],[1206.19,-730.17],[1205.39,-728.34],[1204.19,-726.74],[1202.55,-725.6],[1200.66,-724.93],[1198.68,-724.65],[1196.68,-724.6],[1194.68,-724.69],[1192.69,-724.84],[1190.7,-725.02],[1188.71,-725.22],[1186.72,-725.43],[1184.73,-725.63],[1182.74,-725.82],[1180.74,-725.99],[1178.75,-726.14],[1176.75,-726.27],[1174.75,-726.38],[1172.76,-726.47],[1170.76,-726.54],[1168.76,-726.61],[1166.76,-726.66],[1164.76,-726.71]],noms:[[0,`Rue Claude le Lorrain`],[243,`Rue Claude Kogan`],[291,`Rue Charles Péguy`],[516,`Rue du Stillemberg`],[552,`Rue Claude le Lorrain`]],batiments:[{h:5.2,p:[[1224.6,-779.7],[1222,-765.9],[1230,-764.4],[1232.6,-778]],e:2,t:`orange`,f:0,a:0,b:0},{h:6.3,p:[[1232.5,-830.9],[1230.9,-824.6],[1231.9,-824.4],[1231.4,-822.7],[1228.8,-823.3],[1227.7,-819.1],[1236.2,-817.1],[1237.1,-820.6],[1238.8,-820.2],[1240.9,-828.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:4.3,p:[[1209.5,-813.2],[1211.3,-820.3],[1199.3,-823.1],[1197.3,-815.4],[1205.3,-813.4],[1205.6,-814.1]],e:1,t:`ardoise`,f:0,a:0,b:0},{h:3,p:[[1196,-787.8],[1197.2,-793],[1190,-794.7],[1189,-789.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6.5,p:[[1173.5,-799],[1171,-788.7],[1177.9,-787.1],[1179.1,-788.3],[1187.4,-786.2],[1187.1,-785.2],[1187.9,-785.1],[1187.7,-784.4],[1194.8,-782.8],[1196,-787.8],[1189,-789.8],[1189.9,-794.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:6.1,p:[[1194.6,-744.9],[1172.8,-747.3],[1172,-739.3],[1193.7,-736.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.7,p:[[1230.7,-739.5],[1256.6,-736.4],[1257.5,-745.6],[1261.9,-745.4],[1262.4,-750.9],[1232.4,-753.9]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1230.7,-800.2],[1231.4,-804.1],[1224.2,-805.3],[1223.6,-801.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1232.3,-803.9],[1231.5,-799.9],[1236.2,-799],[1237,-803]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[1229,-791.1],[1221.7,-792.9],[1220.9,-789],[1228.2,-787.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.3,p:[[1222,-696.8],[1223.1,-708],[1217.8,-708.6],[1217.7,-706.6],[1208.1,-707.5],[1207.3,-698.5]],e:1,t:`gris`,f:0,a:0,b:0},{h:6.8,p:[[1182.8,-715.9],[1182.1,-707.3],[1197.7,-706.4],[1198,-714.9]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[1237.9,-709.3],[1282,-704.3],[1281.8,-703.1],[1286.8,-702.6],[1287.5,-709.3],[1238.5,-714.7]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.9,p:[[1288,-710],[1287.5,-704.6],[1289.9,-704.5],[1290.4,-709.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.8,p:[[1291.5,-709.7],[1290.9,-704.5],[1293.1,-704.2],[1293.6,-709.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1298.4,-708.8],[1297.6,-703.7],[1300.5,-703.5],[1301,-708.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1230.7,-732.2],[1229.9,-726.6],[1307.5,-715.6],[1308.2,-720.7]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1172.4,-694.4],[1173.1,-701.4],[1169.6,-701.9],[1168.9,-694.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1195.1,-680.5],[1194.8,-677.1],[1198.9,-676.6],[1199.2,-679.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1185.8,-681.3],[1185.5,-677.8],[1189.4,-677.3],[1189.4,-680.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1234.9,-758.5],[1244.2,-756.6],[1244.7,-759.8],[1235.4,-761.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.6,p:[[1193,-760.3],[1203.3,-758.5],[1203.8,-762.5],[1193.9,-763.9]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[1211.1,-839.7],[1210.4,-836.6],[1217,-834.8],[1217.7,-837.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.8,p:[[1220.5,-733.6],[1219.9,-727.9],[1229.9,-726.6],[1230.7,-732.2]],e:1,t:`clair`,f:0,a:0,b:0},{h:5.3,p:[[1024.2,-582],[1022.2,-573.5],[1029.1,-571.9],[1031.1,-580.2]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1021.1,-582.8],[1019.5,-575.4],[1022.5,-574.7],[1024.2,-582]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.8,p:[[1015.5,-589.6],[1013.6,-581.1],[1020.4,-579.4],[1022.3,-587.9]],e:2,t:`orange`,f:0,a:0,b:0},{h:4.2,p:[[1010.5,-583.2],[1013.8,-582.4],[1015.5,-589.6],[1012.1,-590.5]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[996.6,-583.5],[999.9,-582.9],[1001.7,-590.1],[998.4,-590.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:4.9,p:[[998.4,-590.9],[991.4,-592.4],[989.5,-584.2],[996.4,-582.5]],e:1,t:`orange`,f:0,a:0,b:0},{h:3.6,p:[[1036.3,-548.6],[1031.5,-539],[1031.7,-538.1],[1034.5,-536.7],[1035.8,-537.3],[1043.6,-533.7],[1047.4,-541.3],[1038.4,-545.8],[1039.1,-547.2]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1001.1,-546.5],[1007.2,-545],[1009,-552.1],[1002.9,-553.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[993.6,-561.5],[991.8,-554.5],[995.2,-553.6],[996.9,-560.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.7,p:[[991.8,-554.5],[993.8,-562.7],[986.8,-564.5],[984.7,-556.2]],e:1,t:`orange`,f:0,a:0,b:0},{h:4.2,p:[[1067,-561.1],[1064.9,-552.8],[1078.9,-548.9],[1080.9,-557.5]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.7,p:[[1059.6,-530.9],[1065.7,-529.6],[1065.8,-530.8],[1060,-532.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1106.3,-590.8],[1104.3,-579.5],[1107.5,-578.9],[1109.5,-590.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.6,p:[[961.4,-543.2],[959.4,-534],[1016.7,-520.3],[1015.5,-515.3],[1051.1,-506.7],[1053.2,-515.9],[1018,-524.4],[1019.2,-529.5]],e:2,t:`gris`,f:1,a:0,b:0},{h:2.7,p:[[1026.5,-681.3],[1024.7,-685.8],[1015.8,-682.4],[1018.3,-675.7],[1023.3,-677.6],[1022.5,-679.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6,p:[[978.4,-748.5],[974.1,-758.3],[967.2,-755.3],[968.5,-752.2],[959.9,-748.5],[962.8,-741.6]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.8,p:[[967.7,-754.1],[959,-750.6],[959.9,-748.5],[968.5,-752.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[1092.3,-701.7],[1092.9,-697.6],[1097.9,-698.4],[1097.4,-702.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:6.4,p:[[1101.6,-711.3],[1080.3,-707.5],[1081.6,-699.8],[1102.8,-703.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1087,-700.8],[1081.6,-699.8],[1082.2,-696.5],[1087.6,-697.4]],e:1,t:`orange`,f:0,a:1,b:0},{h:6.1,p:[[942.9,-660.7],[951.9,-659.2],[953.8,-668.3],[944.5,-669.7]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[953.5,-678.2],[950.7,-678.7],[949.8,-674.3],[946.9,-674.8],[946,-669.6],[951.8,-668.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[1117.6,-662.2],[1117,-658.6],[1122.5,-657.8],[1123.1,-661.4]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[1110.9,-803.6],[1105.7,-803.2],[1106.3,-799.9],[1111.1,-800.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.8,p:[[1115.8,-811.9],[1094.2,-809.9],[1094.9,-802.2],[1110.9,-803.6],[1111.1,-800.5],[1114.1,-800.7],[1114.1,-803.9],[1116.4,-804.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[1122,-812.2],[1118,-812.3],[1117.4,-806.3],[1121.6,-806.6]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:7.7,p:[[1036.5,-733.7],[1043.4,-718.6],[1050.6,-721.7],[1043.6,-736.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[1043.6,-736.8],[1047.8,-738.8],[1045.3,-744.1],[1041.3,-742.2]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:3,p:[[1050.9,-728.4],[1048.2,-727.3],[1050.6,-721.7],[1053.2,-723]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6.8,p:[[1070.6,-704.5],[1050.2,-696.1],[1053.1,-688.8],[1066.4,-694.2],[1067.9,-690.2],[1069.8,-691],[1068.4,-695],[1073.4,-697.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[1067.9,-690.2],[1066.4,-694.2],[1063.4,-693],[1065,-689.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:10.9,p:[[972.5,-665.9],[971.2,-658.9],[974.2,-658.4],[970.8,-638.8],[968,-639.3],[966.8,-632.3],[979.9,-629.9],[981.2,-636.9],[978.4,-637.4],[981.7,-657.1],[984.6,-656.8],[985.8,-663.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.7,p:[[1025.4,-601],[1031.2,-599.8],[1031,-599.2],[1045.5,-597.6],[1045.3,-596.7],[1049.7,-596],[1051.3,-606.3],[1046.8,-607],[1046.3,-603.4],[1040.4,-604.4],[1041.1,-608.2],[1032.6,-609.6],[1032.1,-605.8],[1026.1,-606.8],[1026.8,-610.4],[1022.6,-611.1],[1020.9,-601.1],[1025.3,-600.3]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1040.4,-604.4],[1046.3,-603.4],[1046.4,-604.8],[1040.7,-605.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:7,p:[[1049.6,-635.1],[1048.1,-626.6],[1052.1,-625.9],[1051.1,-620.1],[1047.1,-620.7],[1046.4,-616.5],[1056.6,-614.7],[1057.3,-619],[1056.6,-619.1],[1057.6,-624.9],[1058.3,-624.8],[1059.9,-639.1],[1060.6,-639.2],[1062.1,-647.8],[1061.4,-647.9],[1062.4,-653.6],[1063.2,-653.6],[1063.8,-657.9],[1053.7,-659.6],[1053,-655.4],[1057.1,-654.6],[1056,-648.7],[1051.9,-649.5],[1050.6,-640.9],[1054.6,-640.4],[1053.6,-634.4]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1051.7,-634.8],[1053.6,-634.4],[1054.6,-640.4],[1052.7,-640.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.4,p:[[1065.3,-789.6],[1085.5,-798.6],[1082.4,-805.8],[1062.2,-796.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1070.6,-791.9],[1065.3,-789.6],[1066.4,-787],[1072,-789.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1088.4,-800.9],[1085.6,-799.7],[1087.8,-794.7],[1090.6,-795.8]],e:1,t:`gris`,f:1,a:1,b:1},{h:4.3,p:[[1157.4,-832.8],[1155.3,-824.6],[1166.2,-821.9],[1168.2,-830.1]],e:1,t:`gris`,f:0,a:0,b:0},{h:3,p:[[1126.8,-833.8],[1118,-835.9],[1116.6,-830.2],[1149,-821.9],[1150.5,-827.9],[1145.3,-829.2],[1145.5,-830.1],[1142.2,-831],[1141.9,-830],[1130.3,-832.9],[1130.4,-833.9],[1127,-834.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:6.2,p:[[938.5,-740.1],[938.4,-739.3],[929.7,-735.4],[934.1,-724.6],[938.7,-726.7],[937.8,-728.7],[948.1,-733.4],[943.9,-742.7]],e:2,t:`tuile`,f:0,a:0,b:0},{h:2.4,p:[[1086.4,-612.3],[1086.8,-615.6],[1081,-616.7],[1080.4,-613.3]],e:1,t:`tuile`,f:0,a:1,b:0},{h:3,p:[[1162.7,-718.7],[1162.7,-712.7],[1166.5,-712.6],[1166.5,-718.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.5,p:[[1162.7,-718.7],[1140.4,-718.3],[1140.5,-710.4],[1157.3,-710.5],[1157.5,-708.3],[1161.6,-708.1],[1161.5,-710.5],[1162.8,-710.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[991.3,-736.5],[994.2,-730.2],[1000.1,-732.7],[997.3,-739.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1014,-822],[1011.6,-820.9],[1016.3,-811],[1016.7,-810.5],[1017.8,-811],[1018.3,-810.1],[1019.4,-810.6]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:8.5,p:[[1025.6,-813.6],[1018.3,-810.1],[1017.8,-811],[1016.7,-810.5],[1016.3,-811],[1009.9,-808],[1012.1,-803.3],[1018.6,-806.4],[1020.6,-802.3],[1029.8,-806.8],[1030.3,-805.7],[1036.6,-809],[1034.4,-813.7],[1028.1,-810.6],[1026.2,-814.9],[1025.1,-814.4]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[1034.2,-819.4],[1025.9,-815.7],[1028.1,-810.6],[1034.4,-813.7],[1036.6,-809],[1038.4,-809.9]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[1035.6,-820.9],[1038,-815.4],[1041.7,-817],[1039.1,-822.6]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.5,p:[[1030.1,-770.3],[1033.5,-761.5],[1035.4,-761.6],[1037.7,-756.2],[1041.3,-757.7],[1039.3,-762.8],[1037.8,-762.4],[1033.9,-771.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:8.3,p:[[1022.9,-767.3],[1026.8,-758],[1025.8,-757.5],[1028.5,-751],[1038.1,-755.1],[1035.4,-761.6],[1033.5,-761.5],[1030.1,-770.3],[1031.6,-770.9],[1028.7,-777.8],[1019,-773.6],[1021.9,-766.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:7.8,p:[[1148.7,-746.8],[1137.8,-746.2],[1138.4,-738],[1149.2,-738.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[1148.7,-746.8],[1148.4,-750.3],[1142.8,-750],[1143.3,-746.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.2,p:[[1149.2,-738.6],[1159.8,-739],[1159,-747.4],[1148.7,-746.8]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:7.1,p:[[1007.1,-726.5],[1015.5,-706],[1022.6,-709],[1014.3,-729.4]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[1004,-728.9],[999.1,-726.8],[1000.5,-723.8],[1005.5,-725.8]],e:1,t:`tuile`,f:0,a:1,b:0},{h:6.9,p:[[942.3,-646.7],[940.7,-637.5],[939.3,-637.7],[938.8,-633.9],[939.9,-633.7],[939.5,-632.5],[940.2,-631.8],[947.2,-630.8],[948,-636.2],[949.8,-636.2],[951.3,-645.1]],e:2,t:`gris`,f:0,a:0,b:0},{h:5.3,p:[[1024.4,-639.5],[1020.9,-619.7],[1030.5,-618.1],[1031.1,-622],[1029.1,-622.2],[1029.6,-624.9],[1031.5,-624.6],[1032.7,-631.5],[1030.7,-631.7],[1031.2,-634.5],[1033.2,-634.2],[1033.8,-638.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.6,p:[[1064.2,-833.2],[1071.6,-836.6],[1070.8,-838.1],[1067.7,-836.6],[1067.3,-837.5],[1065.6,-836.4],[1065.1,-837.3],[1062.8,-836.1],[1062.1,-837.6],[1058,-835.1],[1060.6,-829.8],[1064.8,-831.8]],e:1,t:`orange`,f:0,a:1,b:0},{h:8.4,p:[[1064.2,-833.2],[1064.8,-831.8],[1060.6,-829.8],[1056.6,-828],[1056.3,-828.8],[1055.3,-828.2],[1055,-828.9],[1048.7,-825.9],[1053.2,-816.2],[1059.7,-819.2],[1059.3,-820],[1068.3,-824.5],[1066.5,-828.4],[1073.2,-831.4],[1070.9,-836.3]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[1079,-834.3],[1073.2,-831.4],[1075.4,-826.8],[1081.1,-829.7]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:2.8,p:[[1078.2,-836],[1076.8,-839.1],[1070.9,-836.3],[1073.2,-831.4],[1076.7,-833],[1075.9,-834.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[951,-855.6],[947.5,-853.9],[949.7,-849.2],[944.4,-846.9],[946.6,-842.1],[955.2,-845.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.2,p:[[942.7,-850.8],[927.7,-844.9],[929.8,-840.1],[935.3,-842.6],[936.8,-839.4],[945.9,-843.5],[944.4,-846.9],[949.7,-849.2],[947.5,-853.9],[942.3,-851.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.5,p:[[1133.2,-797.1],[1133,-796.3],[1136.7,-795.4],[1136.4,-794.2],[1137.9,-793.8],[1137.5,-792.5],[1143.5,-791.1],[1144.4,-797.8],[1128.7,-801.7],[1128,-798.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.9,p:[[1151.4,-804.2],[1130.6,-809.1],[1128.7,-801.7],[1149.6,-796.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[1118.7,-630],[1119.2,-633.2],[1113.9,-634.1],[1113.3,-630.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6,p:[[1118.7,-630],[1112,-631.1],[1109.6,-615.8],[1116.2,-614.6]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:2.4,p:[[1106.9,-841.8],[1106.9,-835],[1110.8,-835],[1110.6,-841.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:7.3,p:[[1106.9,-833.9],[1106.9,-841.8],[1095.4,-841.9],[1095.3,-834]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:3,p:[[963.6,-786.4],[958.1,-783.8],[962.4,-774.3],[968.1,-777.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:8.4,p:[[1113,-746.9],[1112.7,-747.9],[1108.4,-747],[1108.7,-745.6],[1105.1,-745.1],[1105.4,-743.4],[1098.6,-742.3],[1098.3,-744.2],[1091.2,-743],[1092.4,-732.5],[1099.9,-733.7],[1099.9,-734.6],[1110,-736],[1110.2,-735],[1116.9,-735.9],[1115.6,-746.4]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[1093.8,-743.4],[1098.3,-744.2],[1098,-745.9],[1093.6,-745.1]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[1098.3,-744.2],[1098.6,-742.3],[1105.4,-743.4],[1105.1,-745.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[983.7,-688.7],[987.6,-690.5],[984.4,-697.3],[980.7,-695.6]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:7.8,p:[[973.4,-684],[983.7,-688.7],[980.7,-695.6],[970.4,-691]],e:2,t:`orange`,f:0,a:0,b:0},{h:6.8,p:[[1086.3,-653.7],[1083.8,-638.1],[1090.8,-636.9],[1093.3,-652.4]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[1086.3,-653.7],[1092,-652.6],[1092.5,-656],[1086.9,-657]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[1093.3,-652.4],[1092.6,-647.7],[1094.3,-647.4],[1095.2,-652.1]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:7,p:[[931.8,-770.9],[923.1,-767],[922.3,-768.3],[916.6,-765.8],[920.9,-756.4],[926.6,-759],[926.2,-759.9],[935.1,-764],[935.6,-763.1],[941.1,-765.8],[936.7,-775],[931.2,-772.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[941.1,-765.8],[938.2,-764.4],[938.7,-763.3],[944.1,-765.9],[942.6,-768.9],[940.2,-767.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1118.8,-712.6],[1114.6,-687.8],[1120.3,-686.6],[1119.7,-684.1],[1123.4,-683.4],[1124.5,-689.1],[1120.9,-689.8],[1124.6,-711.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[937.1,-676.4],[936,-670.1],[939.6,-669.5],[940.7,-675.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[931.6,-623],[935.7,-622.4],[937.2,-631.4],[928.9,-632.5],[927,-621],[931,-620.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1137.6,-692.8],[1130.8,-685.7],[1138.8,-684],[1142.6,-687.9]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1068.3,-643],[1067.2,-637.3],[1072.9,-636.4],[1073.9,-642]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1093,-670.2],[1092.6,-664.1],[1101.3,-663],[1102.1,-668.9]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[950.9,-766.3],[948.7,-770.8],[945.4,-769.2],[947.8,-764.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1125,-776.9],[1124.7,-774.5],[1129,-773.7],[1129.3,-776.1]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1152.8,-765.6],[1144.2,-767.2],[1143.5,-764.2],[1152.1,-762.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1100.2,-768.6],[1093.9,-765.6],[1096.5,-759.9],[1097.5,-760.2],[1097.5,-759.6],[1101.4,-761.4],[1101.5,-760.8],[1106.6,-762.2],[1105.9,-766.1],[1114.2,-768.7],[1112.9,-772.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[997.2,-847.9],[1000.4,-840.9],[1003.9,-842.5],[1001,-849.5]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1033.9,-784.9],[1027.6,-782.5],[1029,-778.8],[1035.1,-781]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1054.5,-769.1],[1056.7,-763.1],[1058.6,-763.7],[1059.5,-760.7],[1064.7,-762.5],[1061.4,-771.3]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[1063.6,-754],[1059,-752.3],[1060.6,-748.6],[1065,-750.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1069.6,-739.8],[1063.8,-737.6],[1065.2,-734.3],[1067.2,-735.1],[1070.9,-726.8],[1074.7,-728.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1081,-760.4],[1077.3,-758.7],[1079.6,-753.3],[1087.4,-756.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1112.4,-778.3],[1113.1,-775.1],[1116.2,-775.1],[1116.4,-777.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.8,p:[[973.3,-810.3],[976.9,-803.1],[981.4,-805.2],[978,-812.6]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[967.4,-822.8],[968.6,-820.2],[970.9,-821.3],[969.6,-823.9]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[1158.7,-800.4],[1156.3,-792.6],[1160,-791.5],[1162.5,-799.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.8,p:[[1109.5,-763.6],[1113.6,-757.5],[1114.5,-757.7],[1115.6,-754.3],[1118.2,-754.4],[1118.7,-749.2],[1125.3,-750.3],[1121.9,-772.7],[1113.1,-772.4],[1114.2,-768.7],[1105.9,-766.1],[1106.5,-763.3]],e:1,t:`gris`,f:0,a:0,b:0},{h:3,p:[[647.6,-872.4],[644.9,-865.6],[649.9,-864],[651.8,-867.7],[656.9,-865.5],[659.6,-871.9],[654.7,-873.9],[652.8,-870]],e:1,t:`orange`,f:0,a:1,b:0},{h:4,p:[[1167.2,-666.3],[1179.7,-664.3],[1181.4,-674.8],[1169.3,-676.7]],e:1,t:`gris`,f:0,a:0,b:0},{h:7.5,p:[[806.4,-521.7],[778.7,-527.6],[778.4,-526.3],[770.2,-528.1],[768.2,-517.4],[781.4,-514.8],[780.6,-511.9],[785.9,-510.8],[786.6,-513.6],[787.2,-513.5],[786.6,-510.7],[803.3,-507]],e:2,t:`orange`,f:0,a:0,b:0},{h:8.5,p:[[738.9,-573.2],[734.7,-559.6],[784.6,-551.4],[786.7,-563.4],[774.7,-565.4],[775.4,-569.5],[757.9,-572.9],[757.5,-570.7],[746.9,-572.6],[746.7,-571.4]],e:2,t:`gris`,f:1,a:0,b:0},{h:3,p:[[713.3,-590.9],[715.5,-602.9],[704.6,-606.9],[701.5,-592.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:3.3,p:[[961.7,-604.9],[956.5,-580],[962.9,-578.7],[967.9,-603.5]],e:1,t:`gris`,f:0,a:0,b:0},{h:4.1,p:[[955.5,-575.2],[950.4,-550.7],[956.7,-549.3],[961.8,-573.8]],e:1,t:`gris`,f:0,a:0,b:0},{h:6.4,p:[[1106.3,-590.8],[1109.5,-590.2],[1107.5,-578.9],[1112.1,-578],[1112.5,-580.4],[1116.1,-579.8],[1118.5,-593.3],[1107.2,-595.4]],e:1,t:`gris`,f:0,a:0,b:0},{h:8.5,p:[[713.3,-548.8],[710.5,-535.1],[722.6,-533],[725.5,-546.6]],e:3,t:`tuile`,f:0,a:0,b:0},{h:2.4,p:[[876.1,-552],[874.5,-545.6],[879.3,-544.5],[880.6,-551]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.8,p:[[808.2,-668.7],[803.4,-669.5],[801.9,-660.6],[799.3,-660.9],[797.8,-652.6],[808.2,-650.8],[809.7,-658.9],[806.6,-659.4]],e:1,t:`orange`,f:0,a:1,b:0},{h:7.5,p:[[1015.8,-682.4],[1010.8,-680.6],[1013.3,-673.7],[1018.3,-675.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[911,-869.7],[915.8,-872],[919.4,-863.7],[924.9,-866.2],[924.3,-867.7],[930,-870.3],[929.2,-871.9],[923.5,-869.4],[920.8,-875.7],[914.9,-873.3],[914.3,-874.9],[909.8,-872.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.7,p:[[867.3,-682.9],[873.2,-681.6],[874.4,-690.4],[871.7,-691],[870.9,-687.5],[868.1,-688]],e:1,t:`orange`,f:0,a:1,b:0},{h:6.1,p:[[880.3,-647.2],[889.4,-645.9],[891,-655.1],[881.8,-656.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1125.5,-676.7],[1126.1,-680],[1120.6,-680.9],[1120,-677.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[849,-729.1],[855.4,-728.1],[855.6,-729],[858.9,-728.4],[859.1,-731],[849.9,-732.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.8,p:[[854.5,-769.3],[838.2,-772.4],[836.6,-764.5],[853.3,-761.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:2,p:[[730,-905.7],[766.6,-904.5],[766.8,-910.1],[730.3,-911.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[641.3,-746.4],[644.9,-742.7],[649.5,-747.3],[646,-751]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:7.5,p:[[631,-743],[637.6,-736.2],[638.4,-736.8],[640.5,-734.5],[646.9,-740.6],[636,-752],[629.4,-746.1],[631.7,-743.7]],e:3,t:`tuile`,f:0,a:0,b:0},{h:3,p:[[862,-650.2],[861.1,-644.7],[867.4,-643.7],[868.4,-649.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[546.5,-750.8],[543.6,-748.1],[549.7,-741.8],[552.4,-744.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:6.7,p:[[879.3,-725.4],[901.1,-721.3],[902.7,-729.4],[880.9,-733.3]],e:2,t:`orange`,f:0,a:0,b:0},{h:6.9,p:[[967.9,-777.6],[982.7,-783.9],[980.6,-788.3],[982.5,-789.3],[981.1,-792.8],[978.8,-791.9],[978.3,-793.2],[963.8,-786]],e:2,t:`tuile`,f:0,a:0,b:0},{h:2.4,p:[[630,-711.3],[647.2,-693.2],[651.5,-697.5],[634.3,-715.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.6,p:[[924.6,-671.2],[923.1,-662.1],[932.2,-660.5],[933.9,-669.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[841.6,-648.1],[850.1,-646.8],[850.7,-650.6],[848.5,-650.8],[848.7,-652.6],[842.6,-653.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.6,p:[[842.5,-663.1],[839.9,-648.4],[841.6,-648.1],[842.6,-653.7],[850.3,-652.4],[851.8,-661.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[947.8,-605.8],[948.6,-610.2],[941.5,-611.4],[940.8,-607]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[942.4,-809.6],[946.4,-802.2],[950.4,-804.1],[948,-809.3],[945.9,-808.2],[944.7,-810.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[636,-810.9],[639.9,-807],[643.8,-810.5],[640,-814.7]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[619.1,-759.2],[622.4,-755.9],[629.1,-762.4],[625.6,-765.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:7.1,p:[[611.5,-608],[618.2,-607.7],[619.6,-617],[631.2,-615.7],[632.3,-624.9],[618.2,-627.1],[617,-618],[613.2,-618.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:3.9,p:[[950.2,-705.6],[953.8,-696.5],[967,-702.5],[966.7,-703.1],[971.2,-705.1],[968,-713.1]],e:1,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[1332.8,-867.3],[1354.6,-856.4],[1356.5,-860],[1345.4,-866.8],[1347.9,-872.5],[1337.3,-877.9]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:5.8,p:[[694.3,-888.9],[694.5,-877],[703.9,-877.4],[703.8,-879.1],[706.6,-879],[706.7,-881.1],[708.9,-880.9],[709.2,-875.6],[714.3,-875.4],[714.3,-876.6],[722.2,-876.8],[722.3,-881.6],[724.6,-881.8],[724.7,-883.8],[702.5,-883.4],[702.5,-889.1]],e:2,t:`tuile`,f:0,a:0,b:0},{h:6.7,p:[[665,-877.4],[679.4,-876.4],[680.1,-886.3],[672.7,-887],[672.7,-888.4],[666,-889]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[896.1,-824.3],[890.3,-821.7],[892.4,-816.8],[898.3,-819.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1107.4,-845.4],[1100.7,-845.6],[1100.7,-841.9],[1107.3,-841.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1009.2,-591.3],[1007.5,-584],[1010.5,-583.2],[1012.1,-590.5]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[954.7,-481.3],[950.2,-482.3],[949.4,-478.3],[953.9,-477.3]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[1016.3,-553.1],[1014.5,-545.7],[1017.8,-545],[1019.6,-552.4]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.3,p:[[1013.9,-543.4],[1015.9,-551.6],[1009.3,-553.2],[1007.2,-545]],e:1,t:`orange`,f:0,a:0,b:0},{h:5.5,p:[[1065.8,-530.8],[1065.7,-529.6],[1059.6,-530.9],[1058,-523.1],[1071.1,-520.3],[1072.9,-529.3]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[654.1,-557.5],[652.9,-551.2],[661.5,-549.5],[662.6,-555.4]],e:1,t:`clair`,f:1,a:1,b:0},{h:7.7,p:[[672.8,-561.3],[657.2,-563.9],[656.6,-560.5],[661,-559.7],[660.2,-555.8],[671.4,-553.8]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[857.9,-594.2],[856.5,-588.6],[859.2,-588.1],[860.4,-593.7]],e:1,t:`ardoise`,f:1,a:1,b:1},{h:3,p:[[762.7,-660.5],[768.6,-659.3],[769.7,-665],[771.2,-664.7],[772.8,-673.9],[768.1,-674.7],[766.5,-665.5],[763.6,-665.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[775.8,-659.4],[774.5,-652.4],[780.3,-651.4],[781.6,-658.3]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.8,p:[[825.7,-680.3],[834.8,-678.9],[836.6,-688],[827.6,-689.6]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[826,-689.7],[835,-688.4],[835.9,-693.7],[827.1,-695.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:6.2,p:[[855.3,-684.9],[846,-686.4],[844.4,-677.1],[853.8,-675.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[917.5,-635.8],[909.7,-637.1],[908.2,-628.7],[916,-627.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1046.1,-731.8],[1049.3,-733.2],[1047,-738.4],[1043.6,-736.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1053.1,-688.8],[1054.4,-685.5],[1059.8,-687.7],[1058.5,-691]],e:1,t:`tuile`,f:0,a:1,b:0},{h:7.8,p:[[779,-788.3],[772.2,-786.5],[774.4,-777.9],[780.7,-779.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.5,p:[[768,-787.5],[767.1,-780],[770.4,-779.6],[771,-786.8]],e:1,t:`tuile`,f:0,a:1,b:0},{h:6,p:[[878.9,-764.5],[877,-756.8],[903.9,-751.7],[905.5,-759.3]],e:2,t:`tuile`,f:0,a:0,b:0},{h:3,p:[[1150.1,-826.6],[1155.4,-825.2],[1158.3,-836.5],[1152.8,-838]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.6,p:[[806.3,-809.3],[811.2,-803],[813.6,-805],[814.7,-803.4],[822.3,-809.4],[821.3,-810.9],[817.5,-808],[812.7,-814.4]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.9,p:[[549.7,-741.8],[543.4,-748.3],[538.7,-743.7],[539.4,-742.9],[534.3,-738],[540,-732.2]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[740.5,-675.3],[739.4,-668.3],[747.4,-667],[748.7,-674.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.6,p:[[715.8,-665.7],[714.1,-664.6],[716,-661.6],[717.7,-662.7]],e:2,t:`clair`,f:0,a:0,b:0},{h:7.9,p:[[1001.6,-757],[1002.8,-757.5],[1e3,-764.2],[990.1,-759.9],[992.7,-754],[994,-754.4],[997.7,-745.3],[996.7,-744.8],[998.9,-739.3],[1008.5,-743.5],[1006.3,-748.9],[1005.2,-748.4]],e:2,t:`clair`,f:0,a:0,b:0},{h:3,p:[[1066.5,-828.4],[1068.8,-823.6],[1075.4,-826.8],[1073.2,-831.4]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.7,p:[[572.5,-767.9],[571.4,-766.9],[576.5,-761.3],[577.7,-762.4]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6.3,p:[[752.1,-700.2],[749.5,-713.7],[741.1,-712],[743.6,-698.5]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[889.4,-688.9],[887.6,-679.4],[893.6,-678.4],[894.6,-683.7],[891.3,-684.3],[892.2,-688.4]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[829.1,-639.7],[836.6,-638.4],[838,-647.2],[830.5,-648.5]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[905,-790.2],[903.6,-792.8],[897.4,-789.7],[898.6,-787.1]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[787.6,-931.8],[786.3,-927.5],[788.9,-926.7],[790.1,-931.1]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[919.7,-796],[922,-790.8],[928.3,-793.7],[927.3,-797],[925.2,-796],[924.1,-798.3]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[1011.9,-848.4],[1010.7,-851.5],[1007.6,-850],[1008.8,-847.1]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1056.6,-780.4],[1051.5,-778.1],[1052.7,-775.5],[1057.7,-777.8]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[1106,-778],[1099.9,-775.8],[1102.1,-771.3],[1106.8,-772.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:8.9,p:[[803.5,-508.3],[810.4,-506.5],[813.2,-517.4],[805.9,-519.3]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:4.3,p:[[1038.2,-577.3],[1036.8,-569],[1049,-566.9],[1050.4,-575.2]],e:1,t:`gris`,f:0,a:0,b:1},{h:2.4,p:[[787,-580.3],[786.2,-575.9],[792.1,-574.8],[792.8,-579.2]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[711.9,-642.1],[710,-633],[713.2,-632.4],[715,-641.6]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.2,p:[[923.5,-869.4],[931,-872.8],[927.8,-878.9],[920.8,-875.7]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.7,p:[[847.6,-686.2],[855.3,-684.9],[855.1,-683.1],[857.2,-682.9],[858.1,-689.7],[855.7,-690.1],[856.4,-693.2],[852,-694],[851.4,-691.1],[848.6,-691.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.2,p:[[904.1,-667],[912.9,-665.5],[916.5,-683.7],[911.8,-684.6],[910.1,-675.5],[905.7,-676.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:8.1,p:[[1116.3,-662.4],[1123.1,-661.4],[1124.3,-669],[1117.7,-670.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:8.9,p:[[666.6,-651.5],[675.8,-651.6],[675.1,-662.9],[666.1,-662.6]],e:3,t:`gris`,f:0,a:0,b:0},{h:2.6,p:[[787.8,-910.9],[786.2,-905.1],[789.2,-904.5],[791.7,-913.6],[781.8,-916.2],[780.8,-912.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.7,p:[[669.1,-735.6],[674.7,-741.2],[671.2,-745],[665.4,-739.3]],e:1,t:`orange`,f:0,a:0,b:0},{h:7.4,p:[[752.7,-781],[755,-789.5],[748.1,-791.2],[745.9,-782.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:6,p:[[860.5,-650.5],[869.9,-649],[871.4,-658.3],[862.2,-659.9]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1020.9,-801.5],[1018.6,-806.4],[1012.1,-803.3],[1014.3,-798.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.9,p:[[871.6,-817.8],[858.1,-809.5],[860,-805.7],[854.6,-802.6],[857.2,-797.9],[862.3,-800.7],[861.9,-802.2],[870.3,-807.1],[868.5,-810.3],[874,-813.4]],e:2,t:`tuile`,f:0,a:0,b:0},{h:3,p:[[937.5,-837.7],[935.3,-842.6],[929.8,-840.1],[932,-835.2]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1222,-696.8],[1214.4,-697.6],[1214.1,-695.2],[1221.7,-694.4]],e:1,t:`clair`,f:1,a:1,b:0},{h:5.8,p:[[546.7,-707.9],[547.5,-708.7],[549.9,-706.1],[548,-704],[550.7,-701.2],[553.8,-703.7],[554.8,-702.8],[559,-707],[555.5,-710.8],[556.7,-712],[550.7,-718.1],[543.6,-711.3]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[725.5,-927.5],[725.5,-919.2],[728.7,-919],[729,-927.5]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[1294.9,-709.3],[1294.4,-704],[1296.8,-703.8],[1297.4,-709]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[733.5,-656.2],[737.5,-653.8],[739.3,-657.3],[738.8,-659.2],[738,-659.2],[733.6,-665.9],[728.9,-662.8],[731,-660.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[708.6,-727.2],[705.6,-724.6],[709.7,-720.2],[712.4,-722.7]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[865.5,-707.7],[866.1,-710.8],[861.6,-711.4],[860.4,-706.1],[869.2,-704.6],[869.6,-706.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[849.1,-710.9],[848.5,-708],[853.3,-707.2],[853.8,-710.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1040.3,-665.6],[1039.9,-663.5],[1043.4,-662.9],[1043.7,-664.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[810,-822.4],[805.5,-819.2],[808.6,-815.1],[813.2,-818.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.5,p:[[642.3,-619.2],[648.8,-618],[649.8,-623.7],[643.3,-624.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.3,p:[[574.5,-643.4],[579,-638.8],[583.3,-642.9],[578.8,-647.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.5,p:[[997.6,-646.1],[1003.2,-645.2],[1003.5,-646.7],[1002,-647],[1002.5,-649.6],[998.3,-650.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.8,p:[[650.8,-719.8],[660,-710],[666.7,-716.6],[657.6,-726.1]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.8,p:[[767.3,-698.8],[772.5,-697.9],[774.2,-709.6],[769.5,-710.4]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[710.5,-535.1],[709.3,-528.8],[721.2,-526.4],[722.6,-533]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[592.6,-584.2],[605.2,-580.8],[606.1,-583.8],[609.7,-582.7],[611.8,-590],[607.9,-591],[611.6,-604.6],[599.3,-608]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[595.7,-564.4],[601.2,-562.7],[603.3,-571],[597.7,-572.7]],e:1,t:`clair`,f:0,a:0,b:0},{h:5.9,p:[[1002.2,-592.9],[1000.3,-584.3],[1007.2,-582.7],[1009.2,-591.3]],e:1,t:`orange`,f:0,a:0,b:0},{h:5,p:[[940.6,-484.3],[954.7,-481.3],[956.3,-489.6],[955.6,-491.5],[952.9,-492.5],[951.2,-491.8],[949.9,-490.3],[942.3,-491.8]],e:1,t:`orange`,f:0,a:0,b:0},{h:7.8,p:[[1103.8,-556.3],[1102.5,-550],[1107.7,-548.7],[1107.4,-547.1],[1108.6,-546.7],[1107.6,-542.4],[1116.3,-540.4],[1118.2,-548.6],[1116.9,-548.9],[1117.8,-553]],e:3,t:`gris`,f:0,a:0,b:0},{h:5.4,p:[[995.9,-556.6],[993.9,-548.3],[1001.1,-546.5],[1003,-554.8]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[735.1,-574.4],[731,-563.2],[735.3,-561.6],[738.9,-573.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[735.1,-574.4],[738.8,-583.7],[736,-584.5],[732.2,-575.4]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:8,p:[[701.3,-581.7],[717.1,-574.7],[715.9,-571.6],[728.7,-566.2],[733.7,-579.2],[728.2,-581.6],[728.7,-582.8],[716.9,-587.6],[717.5,-588.9],[713.3,-590.9],[703.3,-592.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.6,p:[[692.5,-544.5],[700.2,-539.5],[700.4,-539.3],[700.9,-543.9],[694.8,-547.9]],e:1,t:`tuile`,f:0,a:1,b:0},{h:3,p:[[1112.1,-578],[1115.6,-577.3],[1116.1,-579.8],[1112.5,-580.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:7.8,p:[[826.4,-551.3],[812.2,-554.8],[809.8,-545.7],[824.2,-542.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:4.5,p:[[1070.4,-579.1],[1066.7,-567.4],[1075.3,-564.8],[1077.4,-571.7],[1076.4,-572.1],[1077.9,-576.8]],e:1,t:`gris`,f:0,a:0,b:0},{h:8.1,p:[[845.7,-509.5],[843.8,-501.7],[860.1,-497.8],[862,-505.3]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[896.5,-551.8],[894.7,-544],[900,-542.8],[901.8,-550.5]],e:1,t:`tuile`,f:0,a:1,b:0},{h:3.6,p:[[705.3,-620.5],[703.3,-607.3],[709.3,-605.1],[711.4,-619]],e:1,t:`ardoise`,f:0,a:0,b:0},{h:3,p:[[711.4,-619],[716.2,-616.9],[717.1,-619.2],[712.3,-621.4]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:9.1,p:[[700.4,-634.7],[707.1,-633],[706.2,-628.3],[701.3,-629.1],[700.1,-621.2],[709.4,-619.9],[710.2,-626],[716.7,-624.7],[717.9,-630.1],[713,-631],[713.2,-632.4],[710,-633],[711.9,-642.1],[701.6,-644]],e:3,t:`tuile`,f:0,a:0,b:0},{h:3,p:[[707.1,-633],[702,-633.9],[701.3,-629.1],[706.2,-628.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:7.8,p:[[700.5,-644.3],[717.3,-641.2],[717.8,-642.9],[721.8,-641.9],[724.3,-651.7],[703.2,-656.9]],e:3,t:`orange`,f:0,a:0,b:0},{h:4.3,p:[[735.5,-648.5],[736.1,-650.5],[721.3,-654.1],[720.9,-652.5],[724.3,-651.7],[721.8,-641.9],[717.8,-642.9],[717.3,-641.2],[731.9,-637.3],[733.6,-642.1],[727.3,-643.6],[728.6,-648.2],[729.7,-647.9],[730.3,-649.7]],e:1,t:`orange`,f:0,a:0,b:0},{h:5.8,p:[[821.5,-658.3],[830.8,-656.7],[832.4,-666.1],[823,-667.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[814.7,-653.4],[811.4,-654.1],[810.3,-648.3],[813.6,-647.7]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[758.1,-661.5],[756.6,-653],[760.1,-652.5],[761.7,-661]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[782.4,-657.1],[788.7,-656],[789.7,-661.6],[791.3,-661.4],[792.9,-670.7],[788,-671.5],[786.4,-662.2],[783.3,-662.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.5,p:[[789.7,-661.6],[788.7,-656],[785.4,-656.5],[785,-654.5],[792.1,-653.3],[793.9,-662.9],[791.7,-663.2],[791.3,-661.4]],e:2,t:`orange`,f:0,a:0,b:0},{h:6.4,p:[[874.9,-681.5],[865.7,-683],[864.1,-673.9],[873.3,-672.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[927.6,-639.2],[920,-640.5],[920.2,-642],[918,-642.4],[917.1,-636.6],[918.6,-636.5],[918.6,-635.7],[926.8,-634.2]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.8,p:[[901.7,-643.9],[900.8,-638.5],[904.2,-637.9],[903.6,-634],[907.9,-633.4],[909.4,-642.5]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[915.7,-679.5],[914.5,-673.4],[915.9,-673.1],[916.8,-673.9],[917.7,-679]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[880.6,-641.4],[887,-640.4],[887.9,-646.1],[881.7,-647.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.7,p:[[1117.7,-670.1],[1124.3,-669],[1125.5,-676.7],[1118.9,-677.7]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1026.1,-606.8],[1032.1,-605.8],[1032.3,-607.3],[1026.4,-608.2]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1049.1,-620.4],[1051.1,-620.1],[1052.1,-625.9],[1050.1,-626.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[1054.2,-649.1],[1056,-648.7],[1057.1,-654.6],[1055.2,-655]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.7,p:[[593.9,-671.9],[592.8,-673.6],[594.8,-675.4],[591.3,-678.9],[590,-677.7],[587.8,-680],[578.7,-671.3],[582.8,-667],[584.1,-668.3],[586.8,-665.5],[583.9,-662.6],[588,-658.2],[591.1,-658.1],[596.6,-663.4],[592.7,-667.9],[593.7,-669.1]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[614.7,-711.3],[612.6,-713.6],[606.4,-707.8],[609.2,-705.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:6.5,p:[[1085.1,-596.8],[1087.7,-612.1],[1080.4,-613.3],[1077.9,-597.9]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[1077.9,-597.9],[1077.4,-594.6],[1082.9,-593.7],[1083.4,-597.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[1151.8,-710.5],[1152.1,-706.8],[1157,-706.7],[1157.3,-710.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.7,p:[[795.4,-693.9],[797.3,-705.3],[793.9,-705.8],[792.2,-694.4]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.8,p:[[797.2,-693.6],[787.6,-695.2],[786,-686.1],[795.6,-684.4]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[1110.7,-615.5],[1110.2,-612.6],[1115.8,-611.6],[1116.2,-614.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[566.5,-649.3],[562.9,-645.9],[564.7,-643.9],[568.2,-647.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[754.6,-707.9],[753.3,-713.4],[749.7,-712.7],[751.8,-701.5],[755.3,-702.2],[754.1,-707.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[986.8,-704.1],[983.5,-702.6],[986.1,-696.8],[989.4,-698.2]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1083.8,-638.1],[1083.1,-634.4],[1088.9,-633.4],[1089.5,-637]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.7,p:[[634.3,-715.6],[629.6,-720.6],[624.2,-715.5],[628.9,-710.5]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.5,p:[[629.6,-720.6],[622.8,-727.6],[617.6,-722.6],[624.2,-715.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:4.5,p:[[544,-631.3],[553.6,-640.8],[547.7,-646.9],[541.1,-640.3],[539.9,-641.4],[536.9,-638.5]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[761.8,-693.2],[762.8,-699.2],[758.6,-699.8],[757.5,-693.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[808.3,-690.6],[814.2,-689.6],[815.1,-694.9],[809.2,-695.9]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[882.6,-691.1],[878.9,-691.7],[877.1,-681.9],[880.9,-681.4],[880.7,-680.3],[884.4,-679.6],[885.5,-685.6],[881.8,-686.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[921.9,-682.4],[920.2,-673.6],[924,-673],[925.6,-681.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[850.4,-646],[848.1,-633.9],[852,-633.3],[854,-645.3]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[803.5,-700.9],[800.6,-701.3],[800.4,-699.6],[799.5,-699.8],[798.6,-694.5],[802.4,-694],[802.1,-693],[806.1,-692.3],[807.2,-698.5],[803.3,-699.1]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[1018.5,-646.7],[1017.8,-643.1],[1023.8,-642],[1024.4,-645.7]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1000.2,-675.9],[999.2,-670.3],[1002.9,-669.8],[1003.8,-675.3]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[1200.4,-718.2],[1199.8,-712.3],[1203.2,-711.9],[1203.9,-717.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[947.6,-884.7],[946.3,-887.9],[943.8,-886.8],[947.3,-878.6],[940.5,-875.7],[940.7,-874.9],[950,-878.8],[950.5,-877.5],[956.3,-879.7],[953.3,-887.2]],e:1,t:`clair`,f:1,a:1,b:0},{h:6.5,p:[[838.9,-742.7],[836,-726.6],[838.4,-722.9],[842.1,-725.3],[842.6,-728],[852.8,-726.4],[853,-728.5],[849,-729.1],[849.9,-732.7],[859.1,-731],[860.5,-738.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1241.2,-787.5],[1239.6,-779.2],[1251.4,-777.9],[1252.9,-785.1]],e:1,t:`clair`,f:1,a:1,b:0},{h:5.6,p:[[774.6,-738.4],[765.4,-730.7],[770.1,-724.4],[780.5,-731.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1212.1,-824],[1209.4,-812.4],[1213.8,-811.3],[1216.6,-822.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1094.9,-802.2],[1095,-798.8],[1100.7,-799.2],[1100.2,-802.8]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.2,p:[[787.7,-781.4],[793.6,-783.1],[791.6,-791.4],[785.5,-789.9]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:3,p:[[721.4,-800.2],[716.9,-796.3],[719.1,-793.8],[723.5,-797.8]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.2,p:[[780.8,-912.7],[778.5,-904.1],[785.5,-902.4],[787.8,-910.9]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[923.6,-733.3],[927.7,-724.1],[933.3,-726.5],[929.5,-735.8]],e:1,t:`orange`,f:0,a:1,b:0},{h:1.5,p:[[665.4,-739.3],[661.5,-735.6],[665.2,-731.7],[669.1,-735.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[765.5,-797.7],[760.8,-797.6],[760.8,-789.6],[765.8,-789.7]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[745.9,-782.8],[748.1,-791.2],[742.7,-792.6],[740.5,-784.2]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[578.4,-737.3],[577.4,-735.9],[581.2,-733.4],[582,-735]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.5,p:[[578.4,-737.3],[582,-735],[581.2,-733.4],[589.3,-728.2],[595,-736.7],[587.3,-741.9],[588.1,-743.5],[584.1,-746],[582.2,-743.2],[579.2,-742.8],[578.6,-741.5],[579.5,-739.1]],e:2,t:`gris`,f:0,a:0,b:0},{h:5.2,p:[[822.5,-784.6],[826.9,-778.4],[831.3,-781.6],[827,-787.8]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:7.3,p:[[814.3,-778.7],[818.7,-772.3],[826.9,-778.4],[822.5,-784.6]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.6,p:[[824.4,-776.6],[825.7,-774.7],[828.3,-776.7],[826.9,-778.4]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[814.3,-778.7],[812.8,-777.8],[817.2,-771.2],[818.7,-772.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[837.8,-831.3],[833.5,-828.4],[837.8,-822],[842.2,-824.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:7.6,p:[[876.1,-864.8],[862.5,-872.3],[858.6,-865.2],[872.4,-857.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[1232.4,-753.9],[1220,-755.4],[1218.3,-741.1],[1230.7,-739.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:3.3,p:[[1230.7,-800.2],[1222.6,-801.8],[1221.2,-795.3],[1222.2,-795.1],[1221.7,-792.9],[1229,-791.1]],e:1,t:`gris`,f:0,a:0,b:0},{h:5.5,p:[[1137.8,-746.2],[1126.1,-745.6],[1127.5,-737.2],[1138.4,-738]],e:2,t:`orange`,f:0,a:0,b:0},{h:6.1,p:[[812.2,-740.1],[823.1,-737.5],[825,-745],[814.2,-747.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[817.5,-738.8],[817.1,-735.7],[822.5,-734.8],[823.1,-737.5]],e:1,t:`clair`,f:1,a:1,b:0},{h:5.5,p:[[821.3,-899.2],[813.1,-903.2],[809.2,-895.2],[817.3,-891.1]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[860,-805.7],[857.6,-810.3],[852.1,-807],[854.6,-802.6]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.3,p:[[1177.3,-828.1],[1175.3,-820.3],[1179.7,-819.2],[1179.5,-818.4],[1188.5,-816.1],[1190.7,-824.6]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[1154.5,-808.8],[1153.2,-803.5],[1156.2,-802.8],[1157.4,-808.1]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1110,-736],[1099.9,-734.6],[1099.9,-733.7],[1110.2,-735]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[970.6,-795.6],[966,-793.5],[968.4,-788.1],[973,-790.2]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.7,p:[[725.5,-921.4],[713.6,-921.3],[713.5,-913.3],[725.6,-913.2]],e:1,t:`gris`,f:0,a:0,b:0},{h:5.9,p:[[567,-773.6],[559.8,-766.8],[565.3,-761.1],[564.7,-760.6],[570,-755.1],[576.5,-761.3],[571.4,-766.9],[572.5,-767.9]],e:1,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[564.7,-760.6],[562.3,-758.3],[567.6,-752.7],[570,-755.1]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[626.1,-854.7],[621.7,-850.6],[624,-848.2],[628.4,-852.2]],e:1,t:`tuile`,f:0,a:1,b:0},{h:6.1,p:[[691.5,-789],[684.7,-795.9],[684,-795.2],[681.8,-797.5],[675.3,-791.6],[677.9,-788.8],[678.8,-789.4],[684.5,-783.2],[684,-782.7],[686.5,-780.1],[692.7,-785.9],[690.7,-788.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:8.1,p:[[602.1,-786.1],[595.9,-780.1],[597.9,-777.8],[597.2,-777],[604,-769.9],[605,-770.9],[606.9,-768.9],[612.9,-775]],e:2,t:`orange`,f:0,a:0,b:0},{h:6,p:[[645.3,-822.9],[651.4,-816.4],[650.8,-815.9],[653.2,-813.3],[659.4,-819.1],[657.4,-821.3],[658.2,-822.2],[654.6,-826],[651.4,-829.3],[650.5,-828.5],[648.4,-830.7],[642,-824.7],[644.5,-822.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[936.7,-775],[935.5,-777.8],[921,-770.5],[923.1,-767],[931.8,-770.9],[931.2,-772.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[615.2,-735.7],[606.3,-744.9],[602.1,-740.8],[604.5,-738.3],[601.4,-735.2],[605.3,-731.2],[611.3,-737.1],[613.8,-734.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[613.4,-789.1],[617.2,-785.1],[621.1,-788.9],[617.5,-792.9]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[719.1,-747],[716.5,-745.4],[719.4,-741],[722.1,-742.5]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[909.8,-899.5],[913.5,-902],[911.9,-904.5],[908.3,-902]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.8,p:[[888.7,-798.9],[885.2,-807.1],[880.9,-805.3],[884.2,-796.9]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[873.9,-773.3],[869.1,-771],[870.3,-768.6],[872.8,-769.8],[873.8,-768],[875.7,-769.3]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[850.6,-776.9],[855.9,-769],[859,-770.9],[853.6,-778.8]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[960.2,-734],[961.4,-731.2],[963.8,-732.3],[962.7,-735.1]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[973.3,-810.3],[969.7,-808.6],[973.1,-801.4],[976.9,-803.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.7,p:[[698.7,-540.5],[691.6,-545.2],[684.7,-535.2],[691.8,-530.3]],e:1,t:`tuile`,f:0,a:0,b:0},{h:5.2,p:[[682.2,-525.6],[680.3,-515.2],[690,-513.5],[691.8,-523.9]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[672.8,-561.3],[674.3,-569.6],[663.4,-571.5],[661.6,-563.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.3,p:[[686.6,-598.1],[671.6,-600],[669.9,-587.3],[675.7,-586.5],[673.7,-574.8],[683.4,-573.3],[683.9,-577.1],[682.5,-577.3],[683.8,-585.4],[684.9,-585.3]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[670.5,-591.9],[671.2,-597.9],[668.7,-598.3],[668,-592.2]],e:1,t:`orange`,f:0,a:1,b:0},{h:5.2,p:[[643.9,-548.2],[640.9,-535.6],[649.8,-533.3],[650.8,-537.4],[649.8,-537.8],[650.1,-539.6],[653.3,-538.9],[654.7,-545.6]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[635.4,-593.4],[634.8,-588.8],[638.6,-588.4],[638.4,-593]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.3,p:[[565.2,-687.7],[569.7,-683],[568.7,-681.9],[573.8,-676.6],[581.1,-683.6],[571.3,-693.7]],e:2,t:`gris`,f:0,a:0,b:0},{h:3.9,p:[[668.6,-618.6],[667,-607.4],[675.6,-606.4],[675.9,-608.6],[682.1,-607.8],[683.1,-616.7]],e:1,t:`orange`,f:0,a:0,b:0},{h:10.8,p:[[666.6,-651.5],[666.9,-645.9],[647.1,-644.6],[648,-631],[671.2,-632.2],[671.7,-626.2],[686.7,-627.3],[679.3,-651.7]],e:2,t:`gris`,f:1,a:0,b:0},{h:7.7,p:[[656.1,-877],[649.7,-879.9],[646.4,-872.9],[652.8,-870]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.8,p:[[601.5,-721.4],[590.4,-709.8],[608.4,-692.2],[615.1,-699.3],[602.9,-711.5],[607.2,-715.8]],e:2,t:`tuile`,f:0,a:0,b:0},{h:7,p:[[574.7,-813.8],[567.7,-807.2],[571.1,-803.7],[571.8,-804.4],[574,-802.2],[580.2,-808]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[645.4,-750.4],[649.1,-754],[647.4,-755.7],[643.7,-752.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[535.5,-682.1],[526.7,-673.6],[533.5,-666.6],[542.1,-674.8]],e:1,t:`gris`,f:0,a:0,b:0},{h:3,p:[[556.7,-712],[555.5,-710.8],[559,-707],[557.7,-705.8],[560.2,-703.3],[562.7,-705.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6.8,p:[[693,-719.6],[676.8,-708.9],[679.2,-705.2],[678.4,-704.8],[680,-702.1],[685.2,-705.5],[686.2,-704],[693.7,-708.8],[692.8,-710.5],[697.6,-713.6]],e:2,t:`gris`,f:0,a:0,b:0},{h:6.2,p:[[683.3,-827.9],[690.2,-834.6],[685.2,-840],[678.1,-833.4]],e:2,t:`gris`,f:0,a:0,b:0},{h:9.4,p:[[690.2,-834.6],[683.3,-827.9],[688.4,-822.4],[695.3,-829]],e:2,t:`gris`,f:0,a:0,b:0},{h:5.2,p:[[616.5,-856.1],[621.7,-850.6],[626.8,-855.4],[621.4,-860.9]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.9,p:[[703.5,-773.3],[694.4,-764.4],[697.9,-760.8],[702.3,-765.1],[701.3,-766.3],[706.1,-770.5]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[586.3,-825],[582.5,-821.3],[584.2,-819.4],[588.3,-823.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[866.9,-502.6],[864.7,-488.2],[868.7,-487.6],[870.7,-501.9]],e:1,t:`gris`,f:1,a:1,b:0},{h:6.1,p:[[870.7,-501.9],[869.2,-493.5],[877.3,-492],[878.6,-500.5]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[775.5,-570.9],[774.7,-565.4],[777.9,-564.9],[778.8,-570.3]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6.2,p:[[876.5,-539.6],[875.6,-536],[877.2,-535.5],[875.7,-529.5],[886.1,-526.8],[888.6,-536.7]],e:2,t:`gris`,f:0,a:0,b:0},{h:8.1,p:[[738.4,-536.7],[735.8,-526.7],[745.3,-524.2],[747.9,-534.3]],e:2,t:`tuile`,f:0,a:0,b:0},{h:2.8,p:[[736.2,-527.9],[738.4,-536.7],[727.6,-539.4],[725.2,-530.5]],e:1,t:`orange`,f:0,a:0,b:1},{h:6.8,p:[[797.1,-567.6],[794.8,-557.4],[805.4,-555],[807.7,-565.3]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:2.6,p:[[829.5,-557.2],[828.3,-551.2],[833.6,-549.7],[835.3,-557],[833.5,-557.5],[833.3,-556.5]],e:1,t:`clair`,f:1,a:1,b:0},{h:6.1,p:[[835.3,-557],[833.2,-548.5],[844.1,-545.8],[846.1,-554.1]],e:1,t:`orange`,f:0,a:0,b:0},{h:8,p:[[913.6,-496.3],[900.7,-496.7],[900.3,-487.3],[913.1,-486.4],[913.2,-487.4],[920,-486.9],[920.1,-488.1],[923.1,-488.1],[923.2,-493.4],[920.5,-493.5],[920.5,-494.9],[913.7,-495.2]],e:3,t:`gris`,f:0,a:0,b:0},{h:8.8,p:[[817.3,-503.6],[831.9,-500.3],[834.5,-511],[819.8,-514.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:7.5,p:[[850,-536],[864.7,-532.4],[866.9,-541.5],[852.3,-545.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.8,p:[[896.1,-538.4],[894,-529.8],[903.8,-527.4],[905.7,-536.1]],e:2,t:`orange`,f:0,a:0,b:1},{h:5.2,p:[[782.1,-581.3],[769.6,-583.6],[768.4,-574.6],[780.8,-572.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[811.4,-576.8],[809.3,-566.9],[812.2,-566.2],[814.2,-576.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:3,p:[[829.2,-657],[823.1,-658],[821.7,-649.1],[827.7,-648.1]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.8,p:[[814.7,-654.2],[813.5,-646.8],[819.1,-645.9],[820.4,-653.2]],e:1,t:`tuile`,f:0,a:0,b:0},{h:5.6,p:[[806.6,-659.4],[811.3,-658.8],[813,-668],[808.2,-668.7]],e:2,t:`orange`,f:0,a:0,b:0},{h:7.3,p:[[762.2,-666.1],[766.5,-665.5],[768.1,-674.7],[763.8,-675.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[772,-658.7],[765.5,-659.9],[764.5,-654],[771.1,-653.1]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:2.8,p:[[764.5,-654],[764,-651.2],[770.6,-650.1],[771.1,-653.1]],e:1,t:`clair`,f:1,a:1,b:0},{h:5.5,p:[[788,-671.5],[783.4,-672.1],[781.8,-663],[786.4,-662.2]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:6.7,p:[[915.8,-872],[906.3,-867.7],[905.8,-869],[900.3,-866.8],[904.7,-857.1],[910.1,-859.4],[909.7,-860.3],[919.3,-864.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[825.2,-705.8],[823.8,-697.6],[827.2,-697],[828.8,-705.3]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[767.1,-879.1],[768.8,-884.7],[765.5,-885.7],[763.7,-880.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:7.4,p:[[767.1,-879.1],[781.7,-874.5],[783.9,-881.1],[769.2,-885.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.3,p:[[783.4,-880],[781.7,-874.5],[784.9,-873.4],[786.5,-878.9]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.9,p:[[920,-640.5],[929.3,-639.1],[930.7,-648.3],[921.5,-649.8]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.5,p:[[900.2,-644.1],[909.4,-642.5],[910.8,-651.8],[901.8,-653.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[911.6,-683.6],[902.2,-685.2],[900.6,-676.3],[905.6,-675.3],[905.7,-676.2],[910.1,-675.5]],e:1,t:`gris`,f:0,a:0,b:0},{h:3,p:[[774.3,-708.9],[772.5,-697.9],[775.6,-697.5],[777.3,-708.4]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:6.3,p:[[777.4,-697.1],[768.2,-698.6],[766.6,-689.5],[775.8,-687.8]],e:2,t:`tuile`,f:0,a:0,b:0},{h:2.8,p:[[834.6,-763.9],[836.6,-771.7],[833,-772.4],[832.4,-769.8],[828,-770.1],[826.9,-765.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[779,-788.3],[780.7,-779.6],[787.7,-781.4],[785.5,-789.9]],e:1,t:`tuile`,f:0,a:1,b:0},{h:3,p:[[702.5,-883.4],[724.7,-883.8],[724.8,-889.7],[721.3,-889.7],[721.2,-890.8],[713.7,-890.8],[706.2,-890.7],[706.1,-889.5],[702.5,-889.4]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[711,-811.6],[708.8,-814.1],[704.1,-810.1],[706.4,-807.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:8.3,p:[[705.5,-806.6],[715.7,-795.4],[721.4,-800.2],[711,-811.6]],e:2,t:`gris`,f:0,a:0,b:0},{h:5.2,p:[[767.4,-922.5],[766.7,-907.2],[777,-907.2],[777.4,-922.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[877.5,-756.7],[877,-756.8],[879.2,-766.3],[875.5,-767],[873.6,-755.9],[877.2,-755.2]],e:1,t:`orange`,f:0,a:1,b:0},{h:8.5,p:[[812.7,-814.4],[817.5,-808],[823.5,-812.6],[818.9,-819.1]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:8.9,p:[[752.7,-781],[759.3,-779.2],[761.4,-787.7],[755,-789.5]],e:2,t:`gris`,f:0,a:0,b:0},{h:8.9,p:[[733.4,-733.2],[732.5,-734.8],[737.5,-738.1],[733.2,-743.9],[716.8,-733.3],[719.2,-729.6],[718.5,-729.2],[720.1,-726.5],[725.2,-729.9],[726.2,-728.5]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[734.8,-873],[733.1,-863.6],[740.4,-862.3],[742.1,-872.1]],e:2,t:`gris`,f:0,a:0,b:0},{h:7.6,p:[[717.7,-662.7],[731,-671.2],[726.7,-678.4],[724.1,-676.8],[723.6,-677.6],[715.3,-672.5],[715.9,-671.5],[713.3,-669.9]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[842.8,-834.6],[846.3,-836.9],[844,-840.4],[840.5,-838.2]],e:1,t:`orange`,f:0,a:1,b:0},{h:8.4,p:[[851.1,-839.9],[837.8,-831.3],[842.2,-824.8],[844.7,-826.3],[845.7,-825],[853.8,-830.2],[852.9,-831.6],[855.4,-833.3]],e:2,t:`gris`,f:0,a:0,b:0},{h:5.2,p:[[794.1,-739.5],[791.5,-746.7],[786.2,-744.9],[788.7,-737.6]],e:2,t:`clair`,f:0,a:0,b:0},{h:3,p:[[796.9,-748.6],[791.5,-746.7],[794.1,-739.5],[799.4,-741.3]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:5.2,p:[[796.9,-748.6],[799.6,-739.6],[803.6,-741],[800.7,-749.9]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:2.4,p:[[816.2,-901.7],[821.3,-899.2],[823.4,-903],[818.2,-905.5]],e:1,t:`clair`,f:1,a:1,b:0},{h:5.2,p:[[902.8,-833.3],[907,-823.8],[912.7,-826.3],[908.3,-836]],e:2,t:`ardoise`,f:0,a:0,b:0},{h:7.5,p:[[903.2,-832.4],[894.1,-828.3],[897.5,-821],[906.5,-825.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:3,p:[[890.3,-821.7],[896.1,-824.3],[893.9,-829],[888.1,-826.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[751,-719.6],[749.8,-715.7],[758.8,-712.5],[760.2,-716.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:3.8,p:[[802.5,-871.1],[798.4,-863.2],[809.3,-857.3],[814.2,-866.1],[810.5,-868.3],[809.7,-867]],e:1,t:`gris`,f:0,a:0,b:0},{h:5.2,p:[[716.3,-770.6],[710,-765],[717.5,-756.6],[724.6,-763.2],[722.2,-766.1],[721.1,-765.3]],e:1,t:`orange`,f:0,a:0,b:0},{h:6.9,p:[[824,-884],[837.7,-876.4],[841.7,-883.7],[827.9,-891.1]],e:2,t:`orange`,f:0,a:0,b:0},{h:5.2,p:[[711.5,-919.9],[698.8,-919.9],[699,-911.9],[711.5,-911.9]],e:2,t:`gris`,f:0,a:0,b:0},{h:3,p:[[750.5,-885.5],[747.8,-877.1],[759,-873.7],[761.6,-882]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[800.5,-907.8],[806.5,-904.8],[808,-907.7],[802.1,-910.8]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[797.4,-721.3],[794.4,-721.9],[794.1,-719.3],[796.9,-718.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[861.8,-722.4],[860.6,-716],[864.4,-715.3],[865.7,-721.8]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[790.4,-649.8],[788.6,-640.1],[792.3,-639.5],[794.2,-649.1]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.8,p:[[809.6,-681.1],[811.1,-690.1],[806.6,-690.9],[805,-681.8]],e:1,t:`orange`,f:0,a:0,b:0},{h:5.6,p:[[815.9,-689.3],[811.1,-690.1],[809.6,-681.1],[814.3,-680.2]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[813.9,-716.6],[813.4,-714.2],[816.3,-713.6],[816.7,-716.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.6,p:[[895.2,-678.2],[885.9,-679.7],[884.4,-670.5],[893.6,-669]],e:2,t:`orange`,f:0,a:0,b:0},{h:2.4,p:[[926.2,-671],[932.1,-669.9],[933,-675.3],[927.1,-676.3]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[897.4,-634.9],[889.6,-636.1],[888.6,-630.2],[896.3,-629]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[869.8,-640.5],[868.2,-631.4],[871.9,-630.8],[873.5,-640]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[844.9,-644.1],[844.3,-640.8],[847,-640.3],[847.5,-643.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[762.7,-642.2],[762.4,-640.8],[768,-639.5],[768.3,-641],[767.4,-641.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[803.7,-717.7],[797.4,-718.7],[796.6,-715.2],[803,-714.1]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[808.6,-843.6],[806.9,-840.5],[812.1,-837.1],[814,-840]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[704.3,-851],[701.6,-848.4],[704.9,-844.9],[707.6,-847.6]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[885.2,-807.1],[888.7,-798.9],[891.9,-800.3],[888.5,-808.5]],e:1,t:`tuile`,f:0,a:1,b:0},{h:2.4,p:[[849.2,-791.3],[846.2,-789.6],[849.4,-784.8],[852.2,-786.7]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:2.4,p:[[864.5,-771.4],[863.2,-773.9],[860.9,-772.6],[862.2,-770.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[824.1,-732.6],[822.9,-726.3],[829.5,-725.1],[830.8,-731.4]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[601.2,-562.7],[608.1,-560.9],[609.1,-564.1],[602.2,-566.1]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:4.8,p:[[1017.8,-545],[1024.6,-543.4],[1026.7,-551.9],[1019.8,-553.6]],e:1,t:`orange`,f:0,a:0,b:0},{h:3,p:[[1036.5,-733.7],[1043.6,-736.8],[1041.3,-742.2],[1034.2,-738.9]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[871.1,-805.5],[876.6,-808.5],[874,-813.4],[868.5,-810.3]],e:1,t:`gris`,f:1,a:1,b:0},{h:5.2,p:[[800.5,-907.8],[796.8,-900.5],[805,-896.1],[808.8,-903.6]],e:2,t:`gris`,f:0,a:0,b:0},{h:2.4,p:[[630.6,-615.7],[619.6,-617],[618.6,-610.7],[630,-608.9]],e:1,t:`clair`,f:1,a:1,b:0},{h:2.4,p:[[1091.9,-669.4],[1092,-670.8],[1096.3,-670.6],[1096.1,-675.4],[1092.1,-675.2],[1092.1,-677.3],[1087.3,-678.1],[1086.6,-669.9]],e:1,t:`orange`,f:0,a:1,b:0},{h:2.4,p:[[1099.1,-685.4],[1099.8,-677.2],[1103.6,-676.9],[1104.5,-684.5]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.8,p:[[1286.1,-744.4],[1285,-734.1],[1285.8,-734],[1284.7,-727.3],[1296,-725.9],[1296.7,-732.7],[1294.8,-733],[1295.4,-738.2],[1297.6,-738.1],[1298.1,-743.1]],e:1,t:`ardoise`,f:0,a:0,b:0},{h:2.8,p:[[931.8,-883],[935.9,-873.9],[947.3,-878.6],[943.3,-888]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[953.3,-887.2],[956.3,-879.7],[964,-882.9],[960.9,-890.2]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.2,p:[[1282.1,-792.8],[1292.2,-791.9],[1293.1,-797.3],[1283.4,-799.2]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.8,p:[[1086.6,-669.9],[1087.1,-677.4],[1079.2,-677.9],[1080.3,-670.2]],e:1,t:`ardoise`,f:0,a:0,b:0},{h:2.4,p:[[1121.9,-772.7],[1122.8,-766.7],[1130.7,-767.3],[1128.7,-771.2]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:1.7,p:[[963.4,-687.1],[965.9,-681],[969.3,-682.4],[966.7,-688.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:3,p:[[774.5,-922.7],[777.3,-922.7],[777.3,-924.6],[778.9,-924.5],[779.1,-928.1],[774.7,-928.3]],e:1,t:`ardoise`,f:1,a:1,b:0},{h:3,p:[[1111.5,-627.8],[1112,-631.1],[1109,-631.7],[1108.3,-628.5]],e:1,t:`orange`,f:0,a:1,b:0},{h:3.1,p:[[558.4,-659.5],[552.3,-653.5],[561.1,-644.3],[567.3,-650.1]],e:1,t:`clair`,f:0,a:0,b:0},{h:2.4,p:[[921.7,-681.4],[923.2,-689.7],[920,-690.1],[918.2,-682]],e:1,t:`gris`,f:1,a:1,b:0},{h:2.4,p:[[1113.6,-757.5],[1109.8,-763.6],[1109.5,-763.6],[1110.3,-757]],e:1,t:`clair`,f:1,a:1,b:0},{h:4.2,p:[[705.5,-545.3],[703.7,-536.6],[710.5,-535.1],[712.3,-544]],e:1,t:`orange`,f:0,a:0,b:0},{h:2.8,p:[[787.1,-692.6],[787.6,-695.2],[792.2,-694.4],[793.7,-704.1],[783.7,-705.6],[781.9,-693.4]],e:1,t:`orange`,f:0,a:0,b:0}],rues:[{l:3,c:`track`,p:[[1127.8,-466.9],[1221.1,-445.1],[1311.3,-427.1],[1324.4,-491],[1325,-493.9]]},{l:5,c:`residential`,p:[[886.1,-505.2],[869.4,-514.4],[847.5,-521.2],[759.7,-546.6],[710.1,-559.4],[706,-561.4],[696.8,-565.7]]},{l:5,c:`residential`,p:[[886.1,-505.2],[891.6,-508.8],[900.3,-509.9],[911.4,-508.6],[933.1,-504.7]]},{l:7,c:`secondary`,p:[[1046.8,-904.9],[998.6,-885.4],[964,-871.4]]},{l:7,c:`secondary`,p:[[1184.2,-942.4],[1139.9,-934.4],[1089.7,-920.6],[1046.8,-904.9]]},{l:5,c:`residential`,p:[[616.2,-896.4],[617.5,-881.3],[712.8,-780.5],[720.6,-775.4],[784.3,-762.7]]},{l:5,c:`residential`,p:[[462.1,-679],[458.8,-661.2],[437.8,-641.3],[432.7,-636.4]]},{l:5,c:`residential`,p:[[994.5,-573.2],[1022.1,-565.8],[1087,-533.3],[1099.4,-530.9]]},{l:5,c:`residential`,p:[[508.1,-726.6],[558.2,-674],[579.6,-651.4]]},{l:5,c:`residential`,p:[[570.6,-789.4],[513.2,-733.9],[508.1,-726.6],[498.8,-720.7],[477.7,-699.7]]},{l:5,c:`residential`,p:[[960.1,-649.6],[723.2,-689.1],[715.1,-692.2],[704.2,-703.4]]},{l:5,c:`residential`,p:[[558.2,-674],[527,-644],[523.8,-628.5],[485.2,-591.5],[480,-587.4]]},{l:5,c:`residential`,p:[[908.8,-459.8],[916.2,-454],[918.1,-452.6],[936.3,-437.6],[1022.3,-325.9],[1059.3,-287.2],[1094.9,-280.7],[1175.8,-266]]},{l:5,c:`residential`,p:[[1116.8,-724.9],[1090.8,-563.9],[1090.5,-557],[1092.5,-550],[1097,-541.7],[1099.4,-530.9],[1099.4,-520.7],[1091.6,-472.2]]},{l:5,c:`residential`,p:[[1004.2,-779.6],[1008.4,-770],[1037.5,-703.9]]},{l:5,c:`residential`,p:[[933.1,-504.7],[939.1,-534.2],[942.6,-551.6],[942.9,-553.2],[946.8,-575.4],[950.4,-595.5],[954.5,-618.6],[960.1,-649.6],[964.7,-666.2],[971,-672.5],[990.9,-681.2],[1029.4,-700],[1037.5,-703.9]]},{l:5,c:`residential`,p:[[696.8,-565.7],[690.9,-558.3],[678.6,-542.8],[671,-535.8],[661.7,-528.9],[631.7,-507.9],[624.8,-505.9],[617.4,-505.2]]},{l:5,c:`residential`,p:[[1029.4,-700],[1031.2,-676.4],[1032.8,-660.2],[1038.6,-642],[1034.6,-615.3]]},{l:1.5,c:`footway`,p:[[1004.2,-779.6],[964,-871.4]]},{l:5,c:`residential`,p:[[1004.2,-779.6],[1010.6,-783],[1014.8,-785.2],[1082,-815.4],[1097.2,-820.4],[1113.4,-821.8],[1127,-820],[1213.4,-798.6]]},{l:7,c:`secondary`,p:[[673.2,-683.8],[665.5,-678.8],[658.6,-674.4],[616.9,-646.5],[594.1,-630.6],[582.2,-621.3],[573.3,-614.2],[564.9,-606.8],[538.8,-582],[519,-563.3],[501.4,-546.4],[462.4,-510]]},{l:3,c:`track`,p:[[1184.2,-942.4],[1200.5,-936.1],[1222.6,-933.7],[1255.1,-931.2],[1286.7,-924.8],[1319.4,-914.7],[1349.5,-903],[1382.2,-888.7],[1407.1,-871.2],[1418.3,-863.1],[1473.8,-828.1],[1523.7,-809.1],[1541.2,-803.7],[1593.5,-787.3],[1657.8,-761.9]]},{l:5,c:`residential`,p:[[673.2,-683.8],[665.8,-690.2],[570.6,-789.4],[520.2,-840.8],[492.1,-870],[465.3,-895.7]]},{l:5,c:`residential`,p:[[519,-563.3],[494.9,-570.7]]},{l:7,c:`secondary`,p:[[1912.3,-1364.5],[1754.8,-1242.7],[1649,-1161.9],[1544,-1081],[1489.8,-1042.3],[1445.2,-1015.6],[1428.6,-1007.8],[1412.9,-1000.5],[1376.3,-985],[1326.2,-968.7],[1271.5,-956.3],[1184.2,-942.4]]},{l:5,c:`residential`,p:[[1213.4,-798.6],[1206.3,-723.2]]},{l:5,c:`residential`,p:[[784.3,-762.7],[894,-739.3],[913.6,-739.4],[994.9,-775.4],[1004.2,-779.6]]},{l:5,c:`residential`,p:[[492.1,-870],[496.2,-873.6],[524.7,-898.4],[534.3,-902.1],[551.5,-901.5],[591.4,-899],[616.2,-896.4],[743.4,-898],[766.3,-895.9],[787.5,-890.1],[806.8,-882.5],[871.6,-846.8],[882.4,-836.5]]},{l:5,c:`residential`,p:[[1037.5,-703.9],[1068.3,-714.1],[1097.8,-721.6],[1116.8,-724.9],[1128.2,-726],[1154.1,-727],[1178.4,-726.4],[1206.3,-723.2],[1307.9,-711]]},{l:5,c:`residential`,p:[[933.1,-504.7],[983.5,-494.4],[1042.3,-481.8],[1079.7,-472.8],[1089.6,-472.3],[1091.6,-472.2],[1127.8,-466.9]]},{l:5,c:`residential`,p:[[696.8,-565.7],[696.6,-576],[695.1,-654.7],[694.8,-661],[692.4,-668.6],[689,-674.5],[679.7,-687.8]]},{l:5,c:`residential`,p:[[1042.3,-481.8],[1026.5,-450.1],[1027.1,-439.4]]},{l:3,c:`track`,p:[[1462.7,-868.3],[1443.7,-873],[1407.1,-871.2]]},{l:3,c:`track`,p:[[1541.2,-803.7],[1514.4,-797.6],[1471.3,-804.4],[1405.4,-822],[1398.5,-831.6]]},{l:2,c:`path`,p:[[1286.7,-924.8],[1268.8,-907.5],[1263.8,-890.9],[1257.2,-879.6]]},{l:2,c:`path`,p:[[1257.2,-879.6],[1248.6,-862.5]]},{l:2,c:`path`,p:[[1248.6,-862.5],[1224.9,-846.9],[1220.4,-827.1]]},{l:3,c:`track`,p:[[1307.9,-711],[1333.7,-705.9],[1350,-695],[1342.3,-629],[1335.5,-548.4],[1324.4,-491]]},{l:3,c:`track`,p:[[1398.5,-831.6],[1397.3,-848.3],[1337.6,-881.7],[1325.2,-877.6],[1298.2,-819.8],[1293.4,-787.4]]},{l:5,c:`residential`,p:[[844.2,-368.9],[892.3,-431.3],[900.6,-449],[902,-450.7],[908.8,-459.8],[904.2,-468.5],[895.6,-484.9],[886.1,-505.2]]},{l:4,c:`service`,p:[[540,-438],[550.7,-449.8],[565.8,-464.1],[573.8,-470.2],[609.2,-495.5],[613.5,-500.4],[617.4,-505.2]]},{l:5,c:`residential`,p:[[617.4,-505.2],[610,-506.5],[586.5,-512.9],[550.7,-523.7],[533.7,-530]]},{l:4,c:`service`,p:[[462.4,-510],[465.5,-506.8],[468.8,-503.4],[473.6,-498.3],[506.3,-527.2],[509.2,-530.1],[514.7,-535.8]]},{l:5,c:`residential`,p:[[1076.5,-388.7],[1076.9,-404.9],[1077.4,-415.9],[1083,-429.4],[1087.9,-438.8],[1088.2,-454.7],[1089.6,-472.3]]},{l:5,c:`residential`,p:[[207.5,-465.7],[258.1,-513.2],[307.9,-558.2],[356.4,-606.6],[383.7,-633.2],[405.9,-650.5],[415.1,-651.8],[432.7,-636.4],[480,-587.4],[494.9,-570.7]]},{l:4,c:`service`,p:[[1220.4,-827.1],[1213.4,-798.6]]},{l:2,c:`path`,p:[[1027.1,-439.4],[1029.8,-432.1],[1038.1,-423],[1042.6,-420],[1061.1,-420.4],[1077.4,-415.9]]},{l:2,c:`path`,p:[[462.1,-679],[477.7,-699.7]]},{l:3,c:`track`,p:[[1127.8,-466.9],[1094.9,-280.7]]},{l:1.5,c:`footway`,p:[[565.8,-464.1],[533.7,-497.1],[533.3,-499.2],[546,-511],[548.4,-517.5],[549.2,-519.6],[550.7,-523.7]]},{l:1.5,c:`footway`,p:[[911.4,-508.6],[914.6,-525.1],[918.7,-524.4],[925.4,-555.3],[922,-556],[925.8,-571.6],[928.7,-571.1],[930.2,-578.8],[933.7,-597]]},{l:1.5,c:`footway`,p:[[930.2,-578.8],[946.8,-575.4]]},{l:1.5,c:`footway`,p:[[925.4,-555.3],[942.6,-551.6]]},{l:5,c:`residential`,p:[[759.7,-546.6],[755.4,-522.8],[757.3,-514.8],[765.5,-507.8],[785.7,-502.7]]},{l:1.5,c:`footway`,p:[[115,-377],[109,-382.9],[145.6,-417],[202,-471.1],[252.2,-518.7],[263.9,-529.4],[299.2,-563.1],[301.4,-565.2],[349,-610.3],[350.8,-612.3],[396.9,-654.8],[403.7,-658.7],[408.8,-659.6],[417.8,-659.8],[433.5,-645.5],[437.8,-641.3],[485.2,-591.5],[497.6,-576.8],[500.9,-574.3],[509.6,-572.2],[519.5,-574.6],[530.6,-584.1],[561,-611.1],[564.9,-606.8]]},{l:2,c:`path`,p:[[524.7,-538.1],[521.4,-533]]},{l:5,c:`residential`,p:[[514.7,-535.8],[517.6,-540.1],[519.7,-545.9]]},{l:2,c:`path`,p:[[500.9,-574.3],[494.9,-570.7]]},{l:1.5,c:`footway`,p:[[494.9,-570.7],[491.4,-565.8],[492.2,-557.9],[491.3,-549.5],[486.3,-541.8],[451,-508.4],[426.9,-535.2]]},{l:5,c:`residential`,p:[[501.4,-546.4],[514.7,-535.8]]},{l:5,c:`residential`,p:[[533.7,-530],[524.7,-538.1],[519.7,-545.9],[518.4,-552.6],[519,-563.3]]},{l:5,c:`residential`,p:[[514.7,-535.8],[521.4,-533],[533.7,-530]]},{l:7,c:`secondary`,p:[[679.7,-687.8],[673.2,-683.8]]},{l:7,c:`secondary`,p:[[964,-871.4],[955.5,-867.8],[923.3,-854.8],[882.4,-836.5],[843.2,-812.1],[818,-794.8],[784.3,-762.7],[759.3,-740],[704.2,-703.4],[679.7,-687.8]]},{l:4,c:`service`,p:[[658.6,-674.4],[650.2,-676.5],[591.2,-637.5],[571.5,-623.5],[573.3,-614.2]]},{l:2,c:`path`,p:[[998.6,-885.4],[1003.9,-894.8],[1079.2,-924.7],[1116.6,-935.3],[1187.8,-949.1],[1285.2,-964.4],[1326.1,-974.3],[1367.8,-991.1],[1398.3,-1008.8],[1427.4,-1031]]},{l:4,c:`construction`,p:[[954.5,-618.6],[999.6,-611.6]]},{l:5,c:`residential`,p:[[494.9,-570.7],[501.4,-546.4]]},{l:4,c:`service`,p:[[538.8,-582],[559,-584],[571.5,-587.1],[575.8,-589.8],[585.1,-604],[585.3,-608.4],[582.2,-621.3]]},{l:4,c:`construction`,p:[[1367.1,-1040.1],[1311,-1019.2],[1294.5,-1018.2],[1195,-1035.5],[1191.9,-1040],[1191.3,-1045.3],[1194.9,-1063.3],[1197,-1066.4],[1199.8,-1067.6],[1202.4,-1068.2],[1266.9,-1055.5],[1272.8,-1056.1],[1276.6,-1057.7],[1345.4,-1102.8]]}],zones:[{c:`residential`,p:[[310.1,-373.2],[286.4,-364.6],[283.5,-363.5],[274.2,-373.6],[235.3,-348.6],[217.6,-353.4],[191.2,-341.6],[180.5,-331.1],[186.9,-328.4],[153.7,-316.2],[135.8,-333.1],[126.3,-330],[128.1,-318.5],[121.7,-313.5],[85.1,-300.1],[69.6,-316.8],[-7.5,-252.5],[-135.3,-141.6],[-144.2,-132.4],[-168.8,-188.2],[-194.4,-225.9],[-224.9,-270.2],[-244.7,-319.3],[-239.5,-321.4],[-92.8,-425.6],[-73.8,-445.4],[-55.1,-477.6],[-43.1,-551.8],[141.8,-536.4],[149.3,-550.2],[149.8,-579.9],[95.5,-640.1],[127.5,-669.7],[342.9,-744.7],[368.3,-719.5],[381.3,-707.3],[383.6,-709.5],[405,-687.7],[444.1,-723.8],[447.6,-721.1],[450.7,-724.5],[410.8,-768],[457.4,-784.1],[514.1,-841.5],[517.5,-838.1],[520.2,-840.8],[492.1,-870],[496.2,-873.6],[456.1,-914.5],[440.8,-935.8],[522.5,-933.2],[522.5,-941.7],[532.8,-940.7],[716,-943.1],[763.2,-940],[849.2,-919.8],[983.8,-912.4],[992.8,-886.9],[1046.8,-904.9],[1061.5,-873.9],[1130,-862.1],[1131.9,-871.7],[1222.3,-846.3],[1295.7,-822],[1305.5,-728],[1313,-691.7],[1449.1,-735.5],[1510,-704.7],[1438.1,-681.3],[1342.7,-662],[1332,-596.6],[1146.9,-615.9],[1118.7,-465.7],[1094.3,-286.1],[1187.6,-263.6],[1184,-232.7],[1089.4,-249.9],[882.8,-232.8],[800.4,-226.6],[800.5,-217.8],[784.7,-216.7],[750.9,-219.7],[769.3,-328.2],[786.8,-365.8],[801.7,-366.1],[802.1,-374.3],[790.4,-373.9],[792.2,-399.1],[772.6,-400.9],[777.8,-485.3],[774.5,-498.7],[758.8,-486.6],[752.4,-438.6],[729.8,-442.9],[739.1,-450.8],[742.3,-486.7],[737.6,-486.2],[724.6,-446.2],[713.6,-447.4],[722.1,-501.9],[713.7,-502.6],[703.6,-418.6],[705.5,-412.5],[700.9,-377.7],[689.7,-377.2],[680.4,-374.2],[680.5,-400.5],[689.6,-411.6],[700.5,-504.5],[693.7,-505.4],[679.9,-456.5],[663.3,-451.7],[637.7,-479.6],[624,-473.8],[634.4,-456.3],[631.2,-448],[637.3,-441.1],[634.1,-416.6],[583.1,-422.8],[579.5,-437],[563.7,-444.6],[588.6,-471.7],[637.7,-500.2],[683.8,-498.4],[653.2,-517],[625.6,-500.2],[613.5,-500.4],[549.2,-519.6],[501.3,-537.3],[498.3,-536.9],[465.5,-506.8],[468.8,-503.4],[474.2,-502.7],[470.3,-507.2],[500.5,-533.4],[504.4,-528.9],[506.3,-527.2],[509.2,-530.1],[512.4,-529.1],[548.4,-517.5],[546,-511],[533.3,-499.2],[533.7,-497.1],[565.8,-464.1],[550.7,-449.8],[540,-438],[537.5,-440.9],[398.7,-309.5],[338.1,-372.6],[378,-411.5],[374.7,-414.9],[459.7,-496.2],[454.2,-502],[455.6,-503.5],[451,-508.4],[380.9,-439.6],[348.6,-409.1],[310.1,-373.2]]},{c:`wood`,p:[[700.5,-504.5],[689.6,-411.6],[680.5,-400.5],[680.4,-374.2],[689.7,-377.2],[700.9,-377.7],[705.5,-412.5],[703.6,-418.6],[713.7,-502.6],[722.1,-501.9],[713.6,-447.4],[724.6,-446.2],[737.6,-486.2],[742.3,-486.7],[739.1,-450.8],[729.8,-442.9],[752.4,-438.6],[758.8,-486.6],[774.5,-498.7],[777.8,-485.3],[772.6,-400.9],[771.6,-385],[777,-366.6],[717.9,-369.6],[708.3,-367.6],[690.9,-368.2],[690.9,-374.3],[678.1,-368.9],[675.8,-391.2],[625.8,-395.5],[619.3,-377.6],[611.7,-379],[611.2,-367.7],[569.7,-370],[560.9,-372],[572.7,-389.4],[604.1,-398.2],[608,-413.1],[572.7,-415.6],[549.3,-427.4],[554.4,-446.3],[584.3,-475.1],[625.6,-500.2],[653.2,-517],[683.8,-498.4],[637.7,-500.2],[588.6,-471.7],[563.7,-444.6],[579.5,-437],[583.1,-422.8],[634.1,-416.6],[637.3,-441.1],[631.2,-448],[634.4,-456.3],[624,-473.8],[637.7,-479.6],[663.3,-451.7],[679.9,-456.5],[693.7,-505.4],[700.5,-504.5]]},{c:`wood`,p:[[738.2,-639],[738.5,-593.9],[759.9,-597.3],[756.8,-616.5],[847.4,-591.3],[852.8,-600.2],[883.1,-599.9],[893.4,-584.7],[905.7,-589.3],[891.4,-606.5],[891.6,-609.8],[884.5,-615.2],[827.4,-620.5],[804.5,-636.5],[785.7,-631.6],[793.1,-613],[738.2,-639]]},{c:`residential`,p:[[1276.8,-1311.7],[1317.4,-1183],[1178.5,-1087.6],[1152.7,-1012.4],[1325.4,-978.6],[1471.5,-1036.7],[1572.7,-1108.9],[1629.5,-1160.2],[1717.7,-1225.4],[1663.2,-1238.2],[1589.2,-1255.4],[1447.8,-1296.6],[1312.6,-1334.7],[1276.8,-1311.7]]},{c:`grass`,p:[[-122.6,223.1],[-96.1,181.1],[-92.2,166.9],[-95.9,152.3],[-82.1,147],[-76.8,143.3],[-73.6,138.2],[-71.5,132],[-71.6,126.3],[-74.1,119.2],[-71.9,118.4],[-73.7,113.6],[-71,112.5],[-80,85.7],[-72.2,83],[-69.2,83],[-67.4,84.5],[-66.4,86.7],[-65.9,99.8],[-61.4,98.5],[-59.2,97.8],[-56.9,97.2],[-60,66],[-58.7,65.9],[-59.6,63],[9.7,39.6],[13.6,36.8],[15.7,39.5],[.5,53.1],[-5.4,56.4],[.2,64.3],[71.1,-1.1],[65.9,-6.2],[59.7,3.3],[59.5,-1],[58.3,-6.7],[62.3,-9.1],[60.3,-14.1],[55.1,-15.5],[53,-21.6],[73.7,-25.8],[90.1,-39.2],[88.7,-41],[81.8,-38.8],[71.8,-53.5],[79,-62],[103.6,-48.4],[133.9,-78.6],[171.4,-121.8],[212.9,-189.3],[243.1,-244.4],[266.6,-289.5],[294.8,-344.4],[286.4,-364.6],[310.1,-373.2],[348.6,-409.1],[380.9,-439.6],[451,-508.4],[455.6,-503.5],[454.2,-502],[459.7,-496.2],[374.7,-414.9],[378,-411.5],[338.1,-372.6],[398.7,-309.5],[537.5,-440.9],[540,-438],[550.7,-449.8],[565.8,-464.1],[533.7,-497.1],[533.3,-499.2],[546,-511],[548.4,-517.5],[512.4,-529.1],[509.2,-530.1],[506.3,-527.2],[504.4,-528.9],[500.5,-533.4],[470.3,-507.2],[474.2,-502.7],[468.8,-503.4],[465.5,-506.8],[498.3,-536.9],[501.3,-537.3],[549.2,-519.6],[613.5,-500.4],[625.6,-500.2],[584.3,-475.1],[554.4,-446.3],[547.2,-440.3],[543.7,-429],[533.6,-420.8],[534.9,-413.9],[516.9,-403.4],[513.3,-398.7],[518.1,-381.8],[488.7,-388.6],[448.3,-340],[434.2,-326.4],[413.9,-318.6],[400.9,-306.6],[367.6,-273.1],[355.7,-262.9],[322.2,-236.9],[212.7,-135.3],[189,-97],[149.6,-56.7],[125.8,-36.1],[87,-2.9],[17,60.7],[-7.9,85.7],[-17.4,98.7],[-21,112],[-24,144],[-26.6,144.2],[-29.5,139.7],[-33.3,141.2],[-37.6,142.6],[-45.5,144.9],[-49.4,145.2],[-53.2,144.8],[-56.2,143.4],[-105.5,232.2],[-110.8,241.9],[-138.9,294.9],[-147.9,296.3],[-152.3,305.3],[-157.2,302.5],[-157.3,299.9],[-127.9,245.9],[-130.3,227.9],[-122.6,223.1]]},{c:`parking`,p:[[672.7,-529],[678.6,-528.2],[676.9,-514.9],[671,-515.6],[672.7,-529]]},{c:`parking`,p:[[909.4,-539.8],[934,-534.8],[929.2,-511.1],[904.6,-516.2],[909.4,-539.8]]},{c:`park`,p:[[909.4,-539.8],[922.6,-600.6],[950.4,-595.5],[939.1,-534.2],[934,-534.8],[909.4,-539.8]]},{c:`swimming_pool`,p:[[601,-680.7],[604.8,-676.6],[607.9,-679.2],[603.8,-683.7],[601,-680.7]]},{c:`pitch`,p:[[612,-671.5],[615.8,-666.8],[619.6,-669.7],[615.8,-674.5],[612,-671.5]]},{c:`scrub`,p:[[1142,-1007.6],[1142.8,-1010.2],[1150,-1028.8],[1153,-1027.9],[1148.6,-1009.2],[1309.6,-980.1],[1308.6,-977.2],[1273.3,-968.1],[1149.8,-948.3],[1110.1,-937.8],[1103.3,-942.1],[1118,-954.7],[1141.4,-961.9],[1231.2,-969.7],[1257,-980.4],[1254.1,-985.8],[1142,-1007.6]]},{c:`heath`,p:[[1118,-954.7],[1132.9,-976.5],[1142,-1007.6],[1254.1,-985.8],[1257,-980.4],[1231.2,-969.7],[1141.4,-961.9],[1118,-954.7]]},{c:`farmland`,p:[[1684.4,-1170.5],[1697.9,-1164.8],[1657.5,-1052.6],[1660,-933.5],[1622.6,-935],[1612.9,-901.8],[1537.3,-903.4],[1521.5,-880.8],[1424.5,-889.3],[1310.7,-945.5],[1314.1,-952.6],[1378.8,-977.8],[1440.8,-1004.6],[1493.2,-1036.7],[1671,-1165.5],[1684.4,-1170.5]]},{c:`grass`,p:[[1309.6,-980.1],[1320.4,-977.8],[1325.4,-978.6],[1471.5,-1036.7],[1572.7,-1108.9],[1629.5,-1160.2],[1717.7,-1225.4],[1663.2,-1238.2],[1704,-1243.9],[1721.9,-1253.8],[1758.8,-1258.9],[1778.5,-1272.8],[1789.3,-1284.3],[1799.9,-1273.5],[1681.1,-1177.1],[1684.4,-1170.5],[1671,-1165.5],[1493.2,-1036.7],[1440.8,-1004.6],[1378.8,-977.8],[1314.1,-952.6],[1310.7,-945.5],[1287.8,-956.8],[1227.1,-943.6],[1222.6,-933.7],[1166.8,-932.9],[1173.7,-908.8],[1123.7,-907.7],[1098.7,-899.9],[1099.8,-892.9],[1131.9,-871.7],[1130,-862.1],[1061.5,-873.9],[1046.8,-904.9],[992.8,-886.9],[983.8,-912.4],[1028.9,-913.3],[1039.8,-928.5],[1047.6,-931.4],[1073.3,-931.4],[1089.2,-935.4],[1103.3,-942.1],[1110.1,-937.8],[1149.8,-948.3],[1273.3,-968.1],[1308.6,-977.2],[1309.6,-980.1]]},{c:`wood`,p:[[410.8,-768],[450.7,-724.5],[447.6,-721.1],[444.1,-723.8],[406.9,-763.6],[368.3,-719.5],[342.9,-744.7],[370.9,-756.6],[410.8,-768]]},{c:`grass`,p:[[382.4,-1134.5],[387.9,-1136.9],[400.8,-1130.9],[409.2,-1135.1],[421.2,-1006],[425.5,-980.8],[430,-958.1],[440.8,-935.8],[456.1,-914.5],[496.2,-873.6],[492.1,-870],[520.2,-840.8],[517.5,-838.1],[514.1,-841.5],[455.7,-902.3],[441.6,-906.2],[449.5,-910.4],[436.7,-932],[430.9,-944.5],[425.5,-957.5],[422.7,-967.8],[412.1,-984.5],[414.4,-990.4],[418,-991],[406.9,-1082.1],[398.9,-1108],[382.4,-1134.5]]},{c:`farmland`,p:[[1142.8,-1010.2],[1142,-1007.6],[1132.9,-976.5],[1118,-954.7],[1103.3,-942.1],[1089.2,-935.4],[1073.3,-931.4],[1047.6,-931.4],[1039.8,-928.5],[1028.9,-913.3],[983.8,-912.4],[849.2,-919.8],[763.2,-940],[716,-943.1],[532.8,-940.7],[522.5,-941.7],[522.5,-933.2],[440.8,-935.8],[430,-958.1],[425.5,-980.8],[421.2,-1006],[409.2,-1135.1],[400.4,-1176.7],[395.1,-1175.2],[377.6,-1168.3],[373.1,-1187.5],[367.3,-1204],[328.5,-1290.2],[663.3,-1340.7],[713.5,-1348.4],[789.9,-1357],[785.2,-1536.9],[777.8,-1605],[819.8,-1615.3],[994.1,-1646.4],[969,-1698.6],[1102.8,-1720.7],[1274.5,-1714.7],[1466.6,-1699],[1724,-1695.1],[1743.7,-1665.2],[1874.5,-1658.3],[1902,-1593.6],[1898,-1465.4],[1849.2,-1357.7],[1789.3,-1284.3],[1778.5,-1272.8],[1758.8,-1258.9],[1721.9,-1253.8],[1704,-1243.9],[1663.2,-1238.2],[1589.2,-1255.4],[1447.8,-1296.6],[1312.6,-1334.7],[1276.8,-1311.7],[1317.4,-1183],[1178.5,-1087.6],[1152.7,-1012.4],[1325.4,-978.6],[1320.4,-977.8],[1309.6,-980.1],[1148.6,-1009.2],[1153,-1027.9],[1150,-1028.8],[1142.8,-1010.2]]},{c:`farmland`,p:[[-44,427.8],[-3.5,411.6],[8,409],[6.3,398.9],[2.1,375.2],[-5.6,340.1],[-6.7,337.1],[0,329.3],[3.8,320.9],[6.4,309.8],[7.3,297.5],[7,281.6],[5.7,267.2],[1.4,248.5],[-4.8,227.9],[-5.6,199.2],[45,194.7],[39.9,138.2],[-24,144],[-21,112],[-17.4,98.7],[-7.9,85.7],[17,60.7],[87,-2.9],[125.8,-36.1],[149.6,-56.7],[189,-97],[212.7,-135.3],[322.2,-236.9],[355.7,-262.9],[367.6,-273.1],[400.9,-306.6],[413.9,-318.6],[434.2,-326.4],[448.3,-340],[488.7,-388.6],[518.1,-381.8],[560.9,-372],[569.7,-370],[611.2,-367.7],[626.3,-366.9],[690.1,-365.9],[714.9,-365.6],[753.5,-362.4],[766,-363.4],[777,-366.6],[780.2,-361.2],[769.3,-328.2],[750.9,-219.7],[784.7,-216.7],[800.5,-217.8],[800.4,-226.6],[882.8,-232.8],[1089.4,-249.9],[1184,-232.7],[1187.6,-263.6],[1094.3,-286.1],[1118.7,-465.7],[1146.9,-615.9],[1332,-596.6],[1342.7,-662],[1438.1,-681.3],[1510,-704.7],[1504.4,-633.4],[1479.2,-592.9],[1416.5,-554.9],[1366,-531.9],[1368,-519.4],[1331.4,-490.8],[1330.6,-486.9],[1430.9,-533.6],[1532.4,-608.2],[1530.3,-574.9],[1420.8,-496.5],[1415.1,-488.3],[1563.2,-558],[1659.2,-610.3],[1725.9,-564.4],[1712.2,-483.6],[1611.5,-325.7],[1571,-8.2],[1644.7,108.7],[1624.1,126.6],[1666.2,199.7],[1622.8,216.3],[1686.1,222.2],[1621.1,552],[1611.4,606.8],[1601.7,645.5],[1588.7,671.9],[1573,672.2],[1426.5,591.1],[1210.4,486.2],[1180.5,461.1],[1201.1,403.6],[1095.4,342.2],[1042.1,327.4],[979.6,316.6],[957,306.4],[935.2,287.9],[841.8,208.7],[806.7,167.3],[812.7,162.8],[796.7,154.6],[787.6,146.3],[784.1,130.2],[781.5,92.2],[774.6,126],[772.7,147.2],[783.2,160.8],[789.8,180],[791.5,222.9],[797.8,191.8],[814.8,221],[846.3,254],[885.8,284.1],[906.9,300.2],[950.8,337.5],[964,357.7],[1061.2,428.1],[1107.2,467.3],[1121.8,481.5],[1186.5,512.8],[1419.4,631.3],[1483.6,655],[1549.9,718.9],[1500.9,784.4],[1480.2,807.2],[1429.1,865],[1410.8,883.1],[1358.7,929.5],[1306.1,981.2],[1281.7,1009.6],[1293.2,972.6],[1327.1,936.8],[1428.2,803.5],[1459.1,762.1],[1491.1,721.6],[1448.8,682.4],[1340,638.8],[1274.6,612.5],[1227.5,590.9],[1092.1,519.8],[1099.3,530.9],[1123,550.7],[1272.5,619.6],[1333.2,647.7],[1470.9,711.2],[1479.1,721.8],[1449.6,759],[1417,796.5],[1264.9,991.9],[1265.4,1003.3],[1254,1021],[1211,1052.9],[1213.3,1058.8],[1225.5,1056],[1216.6,1065.4],[1123.2,1134.4],[1027.7,1186.2],[953.8,1213.2],[886.4,1239.6],[820.7,1263.7],[817,1248.6],[813.4,1238.2],[804,1255.2],[795.1,1263.8],[782.5,1270.3],[756.1,1277.7],[705.1,1295.8],[702.7,1290.4],[655.9,1306.1],[648.4,1309.8],[636.4,1317.9],[592.7,1353.3],[570.8,1364.9],[543.8,1376.4],[514.7,1389],[474.2,1407.8],[459.5,1412.3],[451.9,1412.3],[448.1,1407.2],[428.4,1338],[416.4,1305.5],[389.4,1237.5],[375.3,1210.6],[301.2,1081.1],[239.4,972.3],[111.5,1057.2],[-15.7,1143.7],[-11.8,1148.1],[-25.6,1157.5],[-30.9,1159.4],[-26.6,1178.8],[-27.9,1194.4],[-16.1,1193.7],[-11,1190.3],[-11.5,1180.8],[-2.5,1175.8],[35.3,1154.9],[59,1141.6],[88.1,1148.7],[96.8,1147.8],[100.8,1144.9],[141.7,1115.1],[164.4,1098.6],[136.5,1049.5],[224.6,992.3],[232.3,990.6],[280.2,1070.8],[367.5,1217.6],[377.7,1236.9],[407,1313.6],[414.9,1335.5],[434.7,1402],[437.4,1414.3],[435.7,1434.4],[389,1446.8],[277.1,1508.8],[142.8,1536.8],[114.7,1535.4],[96.6,1528.2],[72.1,1472.4],[14.8,1321.5],[-61.1,1366.6],[-75.1,1367.3],[-88,1361.3],[-127.8,1329.5],[-200.7,1305.7],[-151.3,1270.6],[-51.2,1206.8],[-108.3,1209.8],[-131.1,1200.4],[-150.3,1182.2],[-162.4,1184.2],[-312.9,1076.6],[-466.3,1095.2],[-471.7,1097.3],[-491.7,1090.8],[-408.6,1047.2],[-18.9,803.9],[-10.9,713],[-40.5,735.5],[-74.5,615],[-117.2,464.7],[-81.1,450.6],[-44,427.8]]},{c:`farmland`,p:[[370.3,-1186.9],[371.4,-1165.2],[376.2,-1150.3],[375.1,-1144.6],[382.4,-1134.5],[398.9,-1108],[406.9,-1082.1],[418,-991],[414.4,-990.4],[412.1,-984.5],[422.7,-967.8],[425.5,-957.5],[430.9,-944.5],[436.7,-932],[449.5,-910.4],[441.6,-906.2],[455.7,-902.3],[514.1,-841.5],[457.4,-784.1],[410.8,-768],[370.9,-756.6],[342.9,-744.7],[127.5,-669.7],[95.5,-640.1],[149.8,-579.9],[149.3,-550.2],[141.8,-536.4],[-43.1,-551.8],[-55.1,-477.6],[-73.8,-445.4],[-92.8,-425.6],[-239.5,-321.4],[-244.7,-319.3],[-224.9,-270.2],[-194.4,-225.9],[-168.8,-188.2],[-144.2,-132.4],[-284.9,9.4],[-330.4,61.1],[-373.5,132.9],[-406.9,203.1],[-444.8,270.9],[-464.6,263.8],[-469.9,237.7],[-515.6,243],[-553.7,225.3],[-556,229.2],[-546.6,240.3],[-529.1,249.4],[-485.6,261.1],[-458.1,268.9],[-461.1,273.5],[-460.1,285.8],[-461.7,304.9],[-483.9,368.6],[-545.7,497],[-577.3,543.3],[-622.6,581.8],[-652.2,599.4],[-734.5,648.4],[-918.7,755.2],[-943.1,767.5],[-947.7,765.2],[-961.3,771.4],[-970.6,783.7],[-975.2,746.1],[-966.9,690.1],[-963.9,636.5],[-940.2,625.1],[-941.9,596.8],[-949.5,559.8],[-987.1,562.9],[-975.4,559.3],[-970.4,554.6],[-968.2,548.2],[-968.8,541.4],[-972.1,533],[-1005.9,469.2],[-1025.7,434],[-1042,410.2],[-1056.6,393.8],[-1083.5,369],[-1129.8,327.6],[-1171.6,298.5],[-1207.8,278.5],[-1252.6,261],[-1286.4,251.3],[-1366.3,231.8],[-1722.4,147.4],[-1772.7,133.8],[-1805,121.4],[-1818,114.3],[-1834.5,109.6],[-1840.7,109.8],[-1846.4,113.7],[-1944.4,94.7],[-2002.1,79.9],[-2079.3,52.9],[-2124.9,31.5],[-2206.1,-23.8],[-2271,-77.8],[-2312.1,-118],[-2368.3,-197.9],[-2398.5,-257.4],[-2416.3,-300.7],[-2410.9,-330.6],[-2399.8,-351.4],[-2417,-398],[-2378.3,-408.4],[-2388.8,-408.6],[-2397.7,-412.6],[-2403.9,-420.4],[-2413.4,-450.2],[-2419,-464.4],[-2422.4,-469.2],[-2427.5,-473.3],[-2437.4,-485.5],[-2440.9,-492.4],[-2469.3,-596.6],[-2510.2,-730.6],[-2533.5,-799.1],[-2543.9,-830.6],[-2550.7,-853.4],[-2580.2,-948.2],[-2598.9,-996.2],[-2613.4,-1027.5],[-2627.8,-1064.9],[-2636.9,-1080.9],[-2600.3,-1088.5],[-2578.7,-1093.6],[-2569.3,-1099.2],[-2563.3,-1106.9],[-2532.3,-1170],[-2470.7,-1231.2],[-2452.8,-1251.8],[-2444.6,-1265],[-2409.7,-1315],[-2381.9,-1353.7],[-2358.2,-1381.7],[-2338.1,-1400.9],[-2371.2,-1428],[-2404.9,-1454.8],[-2453.1,-1493.7],[-2443.5,-1507.2],[-2419.1,-1532.9],[-2394.6,-1575.3],[-2350.7,-1615.9],[-2330.5,-1619.2],[-2323.5,-1629.3],[-2393.1,-1667],[-2590.1,-1760.8],[-2587.5,-1765.4],[-2534.3,-1842.1],[-2478.1,-1936.9],[-2457.6,-1973.2],[-2471.1,-1965.1],[-2494.4,-1934.2],[-2526.1,-1874.8],[-2596,-1773.4],[-2626.2,-1731],[-2658.8,-1689.7],[-2702.9,-1646.4],[-2725.3,-1621.3],[-2741.4,-1597.7],[-2758.8,-1561.7],[-2764.3,-1564.1],[-2749.2,-1617.1],[-2719.8,-1702.6],[-2685.8,-1749.7],[-2681.9,-1759.5],[-2650.8,-1811.4],[-2622.5,-1869.1],[-2561.1,-1970.9],[-2448.7,-2160.5],[-2399.7,-2247.7],[-2328.5,-2382.2],[-2283.9,-2481.3],[-2269.7,-2514.5],[-2257.7,-2545.7],[-2242.2,-2616.5],[-2235.9,-2629.8],[-2233.5,-2678.3],[-2231.6,-2736.2],[-2233.6,-2795.7],[-2245.1,-2862],[-2289.4,-3013.6],[-2286.2,-3021.9],[-2285.7,-3037.3],[-2291.2,-3055.1],[-2304.3,-3051.1],[-2313.6,-3080.8],[-2489.8,-3568.1],[-2478.4,-3580.9],[-2461.6,-3582.1],[-2448.4,-3589],[-2470.9,-3653.8],[-2481.6,-3694],[-2486.7,-3735.3],[-2489.6,-3783.7],[-2485.3,-3927.9],[-2476.9,-4237.4],[-2466.8,-4410.7],[-2459.7,-4453.6],[-2447.1,-4496.7],[-2439.3,-4538.1],[-2422.8,-4578.8],[-2273.3,-4896.6],[-2264.6,-4904.8],[-2237.8,-4882.2],[-2172.7,-5022.3],[-2166.8,-5019.1],[-2143.2,-5004.4],[-2118.7,-5054.6],[-2089.9,-5121],[-2122.8,-5143.8],[-2128.5,-5148.3],[-2143.8,-5160.1],[-2151.7,-5166.3],[-2142,-5180.3],[-2130.7,-5194.3],[-2120.8,-5204.2],[-2101,-5221.3],[-2078.6,-5235.5],[-2021.6,-5268.3],[-1968.1,-5195.2],[-1882.6,-5275.8],[-1874.3,-5283.4],[-1833.1,-5311],[-1819.5,-5290.1],[-1800.9,-5300.5],[-1767.1,-5321.5],[-1712.3,-5349.4],[-1695.8,-5355],[-1674.9,-5355.2],[-1678.5,-5362.6],[-1656.4,-5360.3],[-1660.2,-5317.8],[-1634.5,-5317.1],[-1629.6,-5221.9],[-1634.6,-5165.3],[-1631.7,-5072.4],[-1634.3,-5060.6],[-1654.6,-5030.1],[-1749,-4877.4],[-1763.6,-4849.8],[-1774.1,-4822.2],[-1796.9,-4823.8],[-1901.5,-4734.8],[-1928.3,-4656.1],[-1918.1,-4535.9],[-1927.3,-4499.9],[-1855.4,-4374.2],[-1834.6,-4370.5],[-1800.1,-4381.1],[-1798.6,-4352.3],[-1801.8,-4332.2],[-1813.3,-4309.9],[-1837.1,-4272.2],[-1875.7,-4194.5],[-1881.7,-4164.8],[-1884.2,-4140.3],[-1883.6,-4109.2],[-1851.3,-4080],[-1829.7,-4062.8],[-1822.8,-4060.4],[-1870.6,-3929.7],[-1885.8,-3920.9],[-1900.2,-3832.5],[-1906.2,-3773.8],[-1925.8,-3653.4],[-1927.3,-3598.8],[-1919.6,-3529.6],[-1903.5,-3429],[-1902.1,-3370],[-1899.8,-3354.3],[-1888.8,-3309.7],[-1883.2,-3295.9],[-1871,-3280.1],[-1869.3,-3274.5],[-1869.2,-3266.9],[-1869.3,-3260.6],[-1866.8,-3251.9],[-1849.2,-3219.8],[-1838.6,-3195.2],[-1821,-3171.8],[-1816.4,-3165.7],[-1871.8,-3149.4],[-1973.4,-3107.6],[-1987.4,-3100.3],[-2005.8,-3090.8],[-1961.5,-3059.9],[-1916.9,-3066.7],[-1827.3,-3092.7],[-1803.6,-3106.5],[-1793.1,-3121.1],[-1773,-3083.6],[-1766.5,-3159.1],[-1762.2,-3175.2],[-1691.6,-3173.2],[-1719.3,-3004.5],[-1708.8,-3002.8],[-1677.9,-3172.5],[-1674.4,-3189.8],[-1665.7,-3234.4],[-1654.7,-3233.5],[-1650.8,-3217.2],[-1618.2,-3187.9],[-1575.3,-3156.8],[-1584.8,-3069],[-1569.9,-2954.1],[-1521.4,-2824.7],[-1532.6,-2822.8],[-1610.7,-2792.4],[-1653.7,-2771.5],[-1610.5,-2692.5],[-1589.5,-2653],[-1573.5,-2623.4],[-1584.3,-2604.7],[-1614.6,-2537.3],[-1612.2,-2529.1],[-1606.8,-2523.5],[-1544.4,-2497.7],[-1516.5,-2510.2],[-1513.2,-2511.7],[-1479.7,-2449.4],[-1467.3,-2421.4],[-1460.1,-2401.2],[-1445.5,-2340.6],[-1440.1,-2329.5],[-1433.4,-2319.8],[-1424.8,-2309.6],[-1395.6,-2286.8],[-1320.2,-2173.2],[-1312.3,-2133.2],[-1267.9,-2072.6],[-1261.7,-2064.2],[-1230.1,-2014.7],[-1227.9,-2000.9],[-1200.5,-1939.8],[-1193.5,-1928.3],[-1184.2,-1920.2],[-1173.2,-1917.8],[-1144.6,-1921.3],[-1107.7,-1857.1],[-1065.9,-1775.7],[-1058.5,-1761.4],[-1045.8,-1730.3],[-1029.4,-1678.7],[-991,-1588.8],[-961,-1567.1],[-934.6,-1536.8],[-911.8,-1515.8],[-842.9,-1481],[-776.8,-1436.4],[-672.8,-1479.4],[-555.8,-1531],[-512.6,-1550.6],[-473.1,-1509.4],[-430.2,-1417.5],[-373.3,-1367.4],[-346.6,-1340.4],[-325.7,-1332.6],[-261.9,-1346.5],[-227.4,-1353.3],[-217,-1362],[-229.7,-1292.2],[-231.7,-1247.8],[-232.8,-1238.1],[-276.4,-869.8],[-212.7,-875.6],[-226.4,-675],[-42.3,-649.4],[-16.1,-803],[-19.4,-899],[18.5,-903.6],[14.4,-947.9],[110.8,-971.6],[126.4,-960],[249.5,-956.7],[245.2,-1193],[370.3,-1186.9]]},{c:`parking`,p:[[567.9,-621],[559.9,-623],[566.9,-629.6],[577.4,-637.7],[648.3,-685.3],[659.5,-682.7],[650.2,-676.5],[591.2,-637.5],[571.5,-623.5],[567.9,-621]]},{c:`parking`,p:[[591.4,-620],[598.4,-619],[582.4,-580.6],[550.5,-574.1],[547.2,-578.1],[591.4,-620]]}],arbres:[[1145.6,-926.9],[1065.5,-924],[1139.1,-922.5],[1143.7,-922.3],[1148.3,-922.1],[1166.7,-921.3],[1175.9,-921.1],[1180.5,-921],[1122.7,-918.9],[1127.3,-918.7],[1145.7,-917.7],[1150.3,-917.5],[1154.9,-917.2],[1182.5,-916.4],[1191.7,-916.4],[1196.3,-916.5],[1036.7,-913.3],[1119.5,-914.5],[1137.9,-913.6],[1174.7,-912],[1202.3,-912],[1206.9,-912.1],[1089.6,-910.6],[1103.4,-910.4],[1112.6,-910.1],[1117.2,-909.9],[1121.8,-909.7],[1140.2,-908.7],[1144.8,-908.5],[1149.4,-908.3],[1172.4,-907.4],[1209.2,-907.6],[1218.4,-908],[1019.7,-903.4],[1074.9,-905.9],[1084.1,-906],[1088.7,-906],[1111.7,-905.5],[1120.9,-905.1],[1125.5,-904.9],[1139.3,-904.1],[1143.9,-903.9],[1148.5,-903.7],[1153.1,-903.4],[1171.5,-902.8],[1180.7,-902.6],[1199.1,-902.8],[1231.3,-904.1],[1235.9,-904.4],[1054.4,-900.5],[1059,-900.7],[1063.6,-900.9],[1077.4,-901.3],[1082,-901.4],[1091.2,-901.4],[1095.8,-901.4],[1100.4,-901.3],[1114.2,-900.9],[1118.8,-900.7],[1123.4,-900.5],[1137.2,-899.8],[1141.8,-899.5],[1155.6,-898.8],[1160.2,-898.6],[1169.4,-898.3],[1210.8,-898.4],[1238.4,-899.8],[1243,-900],[1054.7,-895.9],[1073.1,-896.6],[1077.7,-896.7],[1086.9,-896.8],[1091.5,-896.8],[1096.1,-896.8],[1119.1,-896.1],[1123.7,-895.9],[1128.3,-895.7],[1142.1,-894.9],[1155.9,-894.2],[1165.1,-893.9],[1183.5,-893.4],[1201.9,-893.6],[1211.1,-893.8],[1234.1,-894.9],[1252.5,-895.9],[1029.1,-890.1],[1033.7,-890.3],[1052.1,-891.3],[1056.7,-891.5],[1065.9,-891.8],[1084.3,-892.2],[1088.9,-892.2],[1093.5,-892.2],[1098.1,-892.1],[1102.7,-892],[1139.5,-890.3],[1144.1,-890.1],[1162.5,-889.3],[1167.1,-889.1],[1176.3,-888.9],[1180.9,-888.8],[1185.5,-888.8],[1199.3,-889],[1203.9,-889.1],[1213.1,-889.4],[1236.1,-890.6],[1249.9,-891.3],[1263.7,-891.9],[969.7,-884.5],[1015.7,-884.8],[1047.9,-886.4],[1052.5,-886.7],[1093.9,-887.6],[1098.5,-887.5],[1103.1,-887.4],[1107.7,-887.3],[1112.3,-887.1],[1116.9,-886.9],[1126.1,-886.5],[1139.9,-885.7],[1144.5,-885.5],[1158.3,-884.8],[1167.5,-884.5],[1176.7,-884.3],[1185.9,-884.2],[1208.9,-884.6],[1213.5,-884.8],[1218.1,-885],[1236.5,-886],[1250.3,-886.7],[1264.1,-887.3],[963,-880.2],[1045.8,-881.6],[1055,-882.1],[1087.2,-883],[1091.8,-883],[1101,-882.9],[1105.6,-882.8],[1110.2,-882.7],[1119.4,-882.3],[1124,-882.1],[1128.6,-881.9],[1137.8,-881.4],[1142.4,-881.1],[1156.2,-880.4],[1165.4,-880.1],[1179.2,-879.7],[1183.8,-879.6],[1193,-879.6],[1211.4,-880],[1275.8,-882.9],[998.8,-875.1],[1003.4,-875.2],[1054,-877.5],[1058.6,-877.7],[1063.2,-877.9],[1086.2,-878.4],[1090.8,-878.4],[1095.4,-878.4],[1104.6,-878.2],[1109.2,-878.1],[1113.8,-877.9],[1118.4,-877.7],[1127.6,-877.3],[1132.2,-877],[1150.6,-876.1],[1159.8,-875.6],[1164.4,-875.5],[1169,-875.3],[1178.2,-875.1],[1182.8,-875],[1187.4,-875],[1196.6,-875.1],[1201.2,-875.2],[1205.8,-875.3],[1210.4,-875.4],[1261,-877.9],[798.8,-870.5],[1015,-871],[1019.6,-871.2],[1051.8,-872.9],[1056.4,-873.1],[1088.6,-873.8],[1093.2,-873.8],[1097.8,-873.7],[1107,-873.5],[1120.8,-872.9],[1130,-872.4],[1134.6,-872.2],[1153,-871.2],[1171.4,-870.6],[1176,-870.5],[1208.2,-870.8],[1217.4,-871.2],[1222,-871.4],[1235.8,-872.2],[1258.8,-873.3],[772.7,-866.1],[795.7,-865.8],[961.3,-866.4],[965.9,-866.3],[1021.1,-866.6],[1025.7,-866.8],[1071.7,-869],[1076.3,-869.1],[1085.5,-869.2],[1094.7,-869.2],[1103.9,-869],[1113.1,-868.7],[1117.7,-868.5],[1126.9,-868.1],[1163.7,-866.3],[1191.3,-865.8],[1205.1,-866.1],[1214.3,-866.4],[1223.5,-866.8],[1228.1,-867.1],[1232.7,-867.3],[1264.9,-868.9],[774.5,-861.5],[792.9,-861.2],[963.1,-861.8],[967.7,-861.7],[972.3,-861.5],[1022.9,-862],[1027.5,-862.2],[1041.3,-863],[1064.3,-864.1],[1105.7,-864.4],[1110.3,-864.3],[1114.9,-864.1],[1119.5,-863.9],[1128.7,-863.5],[1142.5,-862.7],[1151.7,-862.3],[1156.3,-862],[1188.5,-861.2],[1193.1,-861.2],[1197.7,-861.3],[1206.9,-861.5],[1211.5,-861.6],[1220.7,-862],[1225.3,-862.2],[1234.5,-862.7],[1257.5,-863.9],[1262.1,-864.1],[1266.7,-864.3],[740.4,-858.4],[763.4,-857.3],[777.2,-856.8],[965.8,-857.1],[970.4,-856.9],[975,-856.8],[1071.6,-859.8],[1122.2,-859.1],[1140.6,-858.1],[1145.2,-857.9],[1154.4,-857.4],[1159,-857.2],[1172.8,-856.8],[1177.4,-856.7],[1182,-856.6],[1191.2,-856.6],[1200.4,-856.8],[1205,-856.9],[1209.6,-857],[1232.6,-858.1],[1269.4,-859.8],[1274,-859.9],[734.4,-854.1],[739,-853.8],[748.2,-853.3],[762,-852.7],[766.6,-852.5],[771.2,-852.3],[812.6,-852.4],[844.8,-854],[964.4,-852.5],[969,-852.3],[973.6,-852.2],[1024.2,-853],[1028.8,-853.3],[1033.4,-853.5],[1070.2,-855.2],[1120.8,-854.5],[1125.4,-854.3],[1130,-854],[1139.2,-853.5],[1143.8,-853.3],[1185.2,-852],[1189.8,-852],[1194.4,-852.1],[1199,-852.2],[1203.6,-852.3],[1208.2,-852.4],[1212.8,-852.6],[1217.4,-852.8],[1222,-853],[1235.8,-853.8],[1245,-854.3],[1286.4,-855.4],[1291,-855.4],[722.9,-850.1],[727.5,-849.9],[732.1,-849.7],[736.7,-849.5],[741.3,-849.2],[745.9,-849],[755.1,-848.5],[759.7,-848.3],[764.3,-848.1],[773.5,-847.7],[778.1,-847.6],[782.7,-847.5],[801.1,-847.5],[810.3,-847.7],[966.7,-847.9],[971.3,-847.7],[975.9,-847.6],[980.5,-847.5],[1026.5,-848.4],[1054.1,-849.9],[1063.3,-850.3],[1077.1,-850.7],[1090.9,-850.8],[1095.5,-850.8],[1127.7,-849.7],[1150.7,-848.5],[1155.3,-848.2],[1182.9,-847.4],[1187.5,-847.4],[1192.1,-847.4],[1196.7,-847.5],[1201.3,-847.6],[1205.9,-847.7],[1210.5,-847.8],[1215.1,-848],[1228.9,-848.7],[1233.5,-848.9],[1238.1,-849.2],[1242.7,-849.4],[1247.3,-849.7],[1256.5,-850.1],[1261.1,-850.3],[1265.7,-850.5],[1270.3,-850.6],[1284.1,-850.8],[1302.5,-850.6],[714.5,-845.9],[769.7,-843.3],[783.5,-842.9],[815.7,-843.2],[861.7,-845.5],[972.1,-843.1],[976.7,-843],[981.3,-842.9],[1031.9,-844.1],[1050.3,-845],[1054.9,-845.3],[1068.7,-845.8],[1073.3,-846],[1077.9,-846.1],[1082.5,-846.2],[1091.7,-846.2],[1096.3,-846.2],[1123.9,-845.3],[1133.1,-844.8],[1165.3,-843.3],[1183.7,-842.8],[1188.3,-842.8],[1202.1,-843],[1206.7,-843.1],[1211.3,-843.2],[1215.9,-843.4],[1229.7,-844.1],[1234.3,-844.3],[1238.9,-844.6],[1266.5,-845.9],[1294.1,-846.2],[712,-841.3],[735,-840.3],[739.6,-840],[753.4,-839.3],[767.2,-838.7],[771.8,-838.5],[781,-838.3],[863.8,-841.1],[914.4,-841.1],[919,-840.9],[955.8,-839.1],[974.2,-838.4],[978.8,-838.3],[1029.4,-839.5],[1038.6,-840],[1052.4,-840.7],[1057,-840.9],[1075.4,-841.5],[1080,-841.6],[1093.8,-841.6],[1121.4,-840.7],[1139.8,-839.7],[1149,-839.3],[1158.2,-838.8],[1181.2,-838.2],[1204.2,-838.5],[1245.6,-840.5],[1310,-841.1],[707.2,-836.8],[757.8,-834.5],[771.6,-833.9],[780.8,-833.7],[813,-834],[817.6,-834.2],[822.2,-834.4],[951,-834.7],[955.6,-834.5],[960.2,-834.2],[1020,-834.4],[1024.6,-834.6],[1033.8,-835.1],[1047.6,-835.8],[1089,-837],[1116.6,-836.3],[1139.6,-835.1],[1171.8,-833.8],[1181,-833.6],[1222.4,-834.6],[1227,-834.9],[1231.6,-835.1],[1254.6,-836.3],[1259.2,-836.5],[1263.8,-836.7],[1268.4,-836.8],[1291.4,-837],[709.8,-832.2],[742,-830.8],[751.2,-830.3],[755.8,-830.1],[765,-829.7],[769.6,-829.5],[774.2,-829.3],[792.6,-829],[801.8,-829.1],[806.4,-829.2],[824.8,-829.8],[926,-831.5],[953.6,-830.1],[962.8,-829.6],[981.2,-829.1],[985.8,-829],[1027.2,-830],[1036.4,-830.5],[1045.6,-831],[1087,-832.4],[1091.6,-832.4],[1174.4,-829.2],[1183.6,-829],[1188.2,-829],[1248,-831.3],[1252.6,-831.5],[1257.2,-831.7],[1266.4,-832.1],[1271,-832.2],[1275.6,-832.3],[1289.4,-832.4],[1294,-832.4],[1298.6,-832.3],[727.7,-826.9],[750.7,-825.7],[759.9,-825.3],[764.5,-825.1],[769.1,-824.9],[824.3,-825.2],[828.9,-825.4],[920.9,-827.1],[925.5,-826.9],[943.9,-826],[980.7,-824.5],[1022.1,-825.2],[1035.9,-825.9],[1045.1,-826.4],[1091.1,-827.8],[1210.7,-824.8],[1215.3,-825],[1242.9,-826.4],[1247.5,-826.7],[1252.1,-826.9],[1256.7,-827.1],[1265.9,-827.5],[1275.1,-827.7],[1279.7,-827.8],[1284.3,-827.8],[1293.5,-827.8],[697.7,-823.2],[725.3,-822.3],[734.5,-821.9],[748.3,-821.1],[766.7,-820.3],[775.9,-820],[780.5,-819.9],[794.3,-819.8],[826.5,-820.8],[913.9,-822.7],[923.1,-822.3],[927.7,-822.1],[932.3,-821.8],[936.9,-821.6],[946.1,-821.1],[955.3,-820.7],[959.9,-820.4],[973.7,-820],[978.3,-819.9],[992.1,-819.8],[1194.5,-819.9],[1258.9,-822.7],[1286.5,-823.2],[1304.9,-822.9],[703.3,-818.5],[707.9,-818.4],[712.5,-818.3],[744.7,-816.8],[790.7,-815.2],[910.3,-818.3],[924.1,-817.7],[928.7,-817.5],[937.9,-817],[942.5,-816.8],[947.1,-816.5],[965.5,-815.7],[979.3,-815.3],[983.9,-815.2],[988.5,-815.2],[993.1,-815.2],[1223.1,-816.2],[1255.3,-817.9],[1282.9,-818.6],[1292.1,-818.6],[1296.7,-818.5],[1305.9,-818.3],[742.3,-812.4],[783.7,-810.7],[917.1,-813.5],[926.3,-813.1],[935.5,-812.6],[958.5,-811.5],[963.1,-811.2],[986.1,-810.6],[990.7,-810.6],[995.3,-810.6],[1262.1,-813.5],[1266.7,-813.7],[1280.5,-814],[1285.1,-814],[1289.7,-814],[1312.7,-813.5],[1317.3,-813.3],[740.7,-807.8],[777.5,-806.2],[791.3,-806],[920.1,-808.7],[924.7,-808.5],[993.7,-806],[1265.1,-809.1],[1274.3,-809.3],[1278.9,-809.4],[1283.5,-809.4],[1292.7,-809.4],[1297.3,-809.3],[1301.9,-809.2],[1320.3,-808.5],[669.9,-804.4],[734.3,-803.5],[738.9,-803.2],[789.5,-801.4],[794.1,-801.4],[798.7,-801.5],[941.3,-803],[987.3,-801.4],[996.5,-801.5],[1157.5,-802],[1166.7,-801.7],[1258.7,-804.3],[1267.9,-804.6],[1272.5,-804.7],[1277.1,-804.8],[1286.3,-804.8],[1309.3,-804.3],[731.7,-799.1],[736.3,-798.9],[759.3,-797.7],[842.1,-798.5],[906.5,-800],[920.3,-799.5],[934.1,-798.8],[961.7,-797.4],[970.9,-797.1],[1251.5,-799.3],[1256.1,-799.5],[1260.7,-799.7],[1265.3,-799.9],[1269.9,-800],[1274.5,-800.1],[1279.1,-800.2],[1292.9,-800.2],[1302.1,-800],[1311.3,-799.7],[659.4,-794.6],[728.4,-794.7],[733,-794.5],[746.8,-793.8],[792.8,-792.2],[871,-795.2],[894,-795.6],[912.4,-795.3],[917,-795.1],[940,-794],[949.2,-793.5],[953.8,-793.3],[1055,-794.7],[1114.8,-795.1],[1124,-794.7],[1133.2,-794.2],[1239,-794],[1262,-795.1],[1271.2,-795.4],[1275.8,-795.5],[1280.4,-795.6],[1312.6,-795.1],[1317.2,-794.9],[1321.8,-794.7],[643.3,-789.3],[647.9,-789.6],[652.5,-789.8],[657.1,-790],[666.3,-790.5],[716.9,-790.5],[726.1,-790.1],[739.9,-789.4],[831.9,-788.8],[914.7,-790.5],[937.7,-789.4],[946.9,-788.9],[951.5,-788.7],[956.1,-788.5],[1084.9,-791],[1112.5,-790.5],[1121.7,-790.1],[1140.1,-789.1],[1149.3,-788.7],[1163.1,-788.1],[1250.5,-790.1],[1259.7,-790.5],[1264.3,-790.7],[1268.9,-790.8],[1273.5,-790.9],[1278.1,-791],[1282.7,-791],[1296.5,-790.9],[1314.9,-790.3],[1319.5,-790.1],[633.4,-784.2],[647.2,-785],[725.4,-785.5],[734.6,-785.1],[872.6,-786.2],[877.2,-786.3],[895.6,-786.4],[909.4,-786.1],[918.6,-785.7],[937,-784.8],[946.2,-784.3],[1047.4,-785.2],[1102.6,-786.2],[1111.8,-785.9],[1139.4,-784.5],[1153.2,-783.8],[1157.8,-783.6],[1203.8,-783.3],[1259,-785.9],[1272.8,-786.3],[1277.4,-786.4],[1286.6,-786.4],[1300.4,-786.2],[1309.6,-785.9],[1318.8,-785.5],[695.7,-781.8],[842.9,-780.1],[861.3,-781.1],[865.9,-781.3],[875.1,-781.6],[879.7,-781.7],[888.9,-781.8],[902.7,-781.7],[907.3,-781.6],[916.5,-781.3],[921.1,-781.1],[939.5,-780.2],[948.7,-779.7],[1068.3,-781.4],[1114.3,-781.3],[1118.9,-781.1],[1123.5,-780.9],[1128.1,-780.7],[1137.3,-780.2],[1146.5,-779.7],[1151.1,-779.5],[1155.7,-779.2],[1201.7,-778.6],[1270.7,-781.6],[1293.7,-781.8],[1302.9,-781.6],[1307.5,-781.5],[1316.7,-781.1],[649.8,-775.8],[843,-775.5],[861.4,-776.5],[884.4,-777.2],[902.8,-777.1],[953.4,-774.9],[1040.8,-775.6],[1045.4,-775.8],[1068.4,-776.8],[1073,-777],[1077.6,-777.1],[1086.8,-777.2],[1109.8,-776.9],[1132.8,-775.8],[1137.4,-775.6],[1146.6,-775.1],[1151.2,-774.9],[1183.4,-773.8],[1289.2,-777.2],[1298.4,-777.1],[1303,-777],[1307.6,-776.9],[1312.2,-776.7],[638.1,-770.7],[647.3,-771.2],[656.5,-771.6],[674.9,-772.4],[679.5,-772.5],[693.3,-772.6],[881.9,-772.6],[891.1,-772.6],[904.9,-772.4],[909.5,-772.3],[1042.9,-771.2],[1047.5,-771.4],[1070.5,-772.4],[1075.1,-772.5],[1079.7,-772.6],[1088.9,-772.6],[1139.5,-770.7],[1144.1,-770.5],[1254.5,-771.9],[1268.3,-772.4],[1272.9,-772.5],[1277.5,-772.6],[1282.1,-772.6],[1318.9,-771.7],[634,-765.8],[638.6,-766.1],[643.2,-766.3],[661.6,-767.3],[693.8,-768],[735.2,-766.7],[813.4,-765],[818,-765.2],[864,-767.5],[891.6,-768],[910,-767.7],[1071,-767.8],[1135.4,-766.4],[1163,-765.1],[1172.2,-764.8],[1176.8,-764.7],[1181.4,-764.6],[1186,-764.6],[1273.4,-767.9],[1278,-768],[1287.2,-768],[1291.8,-768],[1305.6,-767.7],[1314.8,-767.3],[1319.4,-767.1],[631.8,-761],[636.4,-761.2],[641,-761.5],[650.2,-762],[664,-762.7],[733,-762.3],[742.2,-761.8],[746.8,-761.6],[760.6,-760.9],[861.8,-762.7],[866.4,-762.9],[903.2,-763.3],[981.4,-760.1],[1050.4,-762.2],[1073.4,-763.2],[1137.8,-761.8],[1147,-761.3],[1179.2,-760.1],[1229.8,-761.3],[1252.8,-762.5],[1266.6,-763.1],[1271.2,-763.2],[1275.8,-763.3],[1280.4,-763.4],[1285,-763.4],[1312.6,-762.9],[1321.8,-762.5],[672.1,-758.4],[681.3,-758.7],[727.3,-757.9],[736.5,-757.5],[745.7,-757],[750.3,-756.7],[860.7,-758.1],[980.3,-755.5],[984.9,-755.4],[1072.3,-758.6],[1159.7,-756],[1168.9,-755.7],[1173.5,-755.6],[1182.7,-755.4],[1251.7,-757.9],[1256.3,-758.1],[1265.5,-758.5],[1270.1,-758.6],[1274.7,-758.7],[1283.9,-758.8],[1297.7,-758.7],[1311.5,-758.3],[1316.1,-758.1],[669.9,-753.8],[702.1,-754.1],[715.9,-753.7],[720.5,-753.5],[725.1,-753.3],[729.7,-753.1],[752.7,-751.9],[757.3,-751.7],[982.7,-750.8],[1056.3,-753.5],[1272.5,-754.1],[1277.1,-754.2],[1281.7,-754.2],[1290.9,-754.2],[621,-746.8],[657.8,-748.6],[703.8,-749.5],[708.4,-749.4],[713,-749.3],[745.2,-747.8],[749.8,-747.5],[782,-746.3],[910.8,-749.3],[979.8,-746.3],[1025.8,-747.2],[1071.8,-749.4],[1265,-749.3],[1292.6,-749.6],[1311,-749.1],[1315.6,-748.9],[1320.2,-748.7],[654.9,-743.8],[691.7,-745],[705.5,-744.9],[710.1,-744.8],[714.7,-744.7],[746.9,-743.2],[779.1,-741.8],[783.7,-741.7],[806.7,-741.8],[953.9,-742.7],[976.9,-741.8],[990.7,-741.6],[1059.7,-744.3],[1073.5,-744.8],[1303.5,-744.8],[1317.3,-744.3],[629.9,-738],[652.9,-739.2],[703.5,-740.3],[781.7,-737.1],[970.3,-737.3],[1076.1,-740.3],[1080.7,-740.4],[1085.3,-740.4],[1195.7,-737.1],[1269.3,-740.2],[1310.7,-739.9],[1319.9,-739.5],[610.2,-732.7],[702.2,-735.7],[789.6,-732.4],[794.2,-732.4],[872.4,-735.6],[1056.4,-735.1],[1079.4,-735.8],[1084,-735.8],[1309.4,-735.3],[603.4,-727.9],[709.2,-731],[782.8,-727.9],[792,-727.8],[819.6,-728.4],[865.6,-730.7],[874.8,-731],[966.8,-728.3],[971.4,-728.1],[989.8,-727.8],[1058.8,-730.5],[1311.8,-730.7],[714.4,-726.3],[751.2,-724.5],[797.2,-723.2],[820.2,-723.8],[834,-724.4],[866.2,-726.1],[870.8,-726.2],[912.2,-726.3],[916.8,-726.1],[958.2,-724.1],[981.2,-723.3],[990.4,-723.2],[1082.4,-726.6],[1280.2,-726.6],[702.7,-721.9],[767.1,-719.1],[776.3,-718.8],[813.1,-719],[817.7,-719.2],[909.7,-721.7],[946.5,-719.9],[964.9,-719.1],[983.3,-718.6],[1038.5,-720.4],[1066.1,-721.6],[1171.9,-718.8],[619.9,-714.6],[670.5,-717],[762.5,-714.7],[767.1,-714.5],[822.3,-714.8],[845.3,-716],[868.3,-717],[923.5,-716.5],[955.7,-714.9],[960.3,-714.6],[969.5,-714.3],[983.3,-714],[987.9,-714],[1171.9,-714.2],[1176.5,-714.1],[1208.7,-714.4],[705.2,-712.7],[760.4,-710.3],[820.2,-710],[834,-710.6],[838.6,-710.9],[843.2,-711.1],[907.6,-712.6],[926,-711.9],[972,-709.7],[1169.8,-709.7],[1206.6,-709.7],[1220.4,-710.2],[1225,-710.4],[801.2,-704.9],[815,-705.2],[819.6,-705.4],[856.4,-707.3],[897.8,-708.2],[902.4,-708.1],[911.6,-707.9],[920.8,-707.5],[930,-707.1],[976,-705],[980.6,-704.9],[989.8,-704.8],[994.4,-704.8],[999,-704.9],[1178.4,-704.9],[1206,-705.1],[1242.8,-706.8],[1311.8,-707.7],[624,-701],[780.4,-700.3],[877,-703.5],[932.2,-702.2],[936.8,-702],[996.6,-700.3],[1001.2,-700.4],[1010.4,-700.6],[1148.4,-701.3],[1199,-700.4],[1240.4,-702.2],[1249.6,-702.7],[1304.8,-703.3],[1309.4,-703.1],[602.2,-695.7],[731,-697.9],[754,-696.7],[846,-697.6],[905.8,-698.8],[933.4,-697.6],[942.6,-697.2],[1145,-696.9],[1149.6,-696.7],[1163.4,-696.1],[1191,-695.6],[1195.6,-695.7],[1204.8,-695.9],[1232.4,-697.1],[1241.6,-697.6],[1283,-699],[894.1,-694.4],[1045.9,-693],[1078.1,-694.3],[1147.1,-692.3],[1151.7,-692.1],[1174.7,-691.2],[1179.3,-691.1],[1193.1,-691],[1197.7,-691.1],[607.2,-686.5],[611.8,-686.7],[910.8,-689.5],[915.4,-689.3],[1039.6,-688.2],[1048.8,-688.6],[1154.6,-687.2],[1159.2,-687],[1182.2,-686.4],[1191.4,-686.4],[1196,-686.5],[1200.6,-686.6],[1223.6,-687.4],[1237.4,-688.2],[1060.9,-684.7],[1079.3,-685.2],[1129.9,-683.8],[1143.7,-683.1],[1152.9,-682.6],[1157.5,-682.4],[1194.3,-681.9],[1198.9,-682],[1226.5,-683.1],[1240.3,-683.8],[938.8,-679],[943.4,-678.8],[1081.4,-680.6],[1086,-680.6],[1132,-679.2],[1136.6,-679],[1164.2,-677.7],[1178,-677.3],[1201,-677.4],[1205.6,-677.5],[622.6,-673.2],[958.4,-673.5],[1041.2,-674.4],[1068.8,-675.6],[1137.8,-674.4],[1142.4,-674.1],[1280.4,-676],[992.8,-668],[1011.2,-668.4],[1048,-670.2],[1052.6,-670.5],[1066.4,-671],[1075.6,-671.3],[1186,-668],[1199.8,-668.2],[1209,-668.4],[1250.4,-670.5],[1255,-670.7],[1259.6,-670.9],[1291.8,-671.4],[615,-663.8],[730,-665.7],[1006,-663.7],[1010.6,-663.8],[1070.4,-666.6],[1203.8,-663.7],[1213,-664],[1222.2,-664.4],[1226.8,-664.7],[1249.8,-665.9],[1254.4,-666.1],[1259,-666.3],[1263.6,-666.5],[1277.4,-666.8],[608.4,-658.9],[714.2,-661.9],[741.8,-660.6],[1008.6,-659.1],[1013.2,-659.2],[1017.8,-659.4],[1063.8,-661.7],[1068.4,-661.8],[1086.8,-662.2],[1091.4,-662.2],[1096,-662.2],[1211,-659.2],[1220.2,-659.6],[1224.8,-659.8],[1252.4,-661.3],[741.7,-656],[1008.5,-654.5],[1252.3,-656.7],[1116.4,-652.3],[1263.6,-652.7],[1272.8,-652.9],[1277.4,-653],[1282,-653],[753.7,-646.1],[785.9,-645],[1048.1,-647.2],[1112.5,-647.9],[1121.7,-647.5],[1130.9,-647],[820.4,-641],[1078,-643.7],[1128.6,-642.7],[754.8,-636.9],[773.2,-636.1],[777.8,-636],[782.4,-635.9],[810,-636.1],[814.6,-636.2],[819.2,-636.4],[1076.8,-639.1],[1109,-638.9],[1145.8,-637.1],[729.7,-633.5],[743.5,-632.8],[748.1,-632.5],[752.7,-632.3],[757.3,-632.1],[761.9,-631.9],[766.5,-631.7],[775.7,-631.4],[780.3,-631.3],[784.9,-631.2],[798.7,-631.3],[803.3,-631.4],[863.1,-634.1],[1070.1,-634.4],[1074.7,-634.5],[1079.3,-634.6],[1143.7,-632.5],[1189.7,-631.2],[1194.3,-631.3],[1203.5,-631.5],[722.3,-629.3],[736.1,-628.7],[754.5,-627.7],[759.1,-627.5],[777.5,-626.8],[782.1,-626.7],[791.3,-626.6],[800.5,-626.7],[809.7,-626.9],[814.3,-627],[832.7,-627.8],[851.1,-628.8],[860.3,-629.3],[864.9,-629.5],[883.3,-630],[1067.3,-629.6],[1076.5,-629.9],[1081.1,-630],[1085.7,-630],[1127.1,-628.9],[1131.7,-628.6],[1186.9,-626.6],[1191.5,-626.6],[1209.9,-627],[664.1,-624.7],[737.7,-624.1],[742.3,-623.8],[746.9,-623.6],[751.5,-623.3],[756.1,-623.1],[769.9,-622.5],[774.5,-622.3],[779.1,-622.2],[783.7,-622.1],[788.3,-622],[792.9,-622],[797.5,-622],[802.1,-622.1],[811.3,-622.3],[820.5,-622.6],[834.3,-623.2],[843.5,-623.7],[848.1,-624],[880.3,-625.3],[898.7,-625.4],[1064.3,-624.9],[1068.9,-625],[1078.1,-625.3],[1142.5,-623.5],[1179.3,-622.1],[1183.9,-622],[1188.5,-622],[1193.1,-622],[639,-618.9],[666.6,-620.3],[671.2,-620.4],[675.8,-620.6],[726.4,-619.9],[744.8,-619],[754,-618.5],[777,-617.6],[786.2,-617.4],[790.8,-617.4],[795.4,-617.4],[800,-617.5],[832.2,-618.6],[836.8,-618.9],[841.4,-619.1],[846,-619.4],[873.6,-620.6],[887.4,-620.8],[1080.6,-620.8],[1126.6,-619.7],[1135.8,-619.2],[1186.4,-617.4],[1200.2,-617.6],[647.1,-614.8],[720.7,-615.5],[729.9,-615.1],[743.7,-614.4],[752.9,-613.9],[780.5,-612.9],[785.1,-612.8],[798.9,-612.9],[821.9,-613.6],[840.3,-614.5],[844.9,-614.8],[858.7,-615.5],[863.3,-615.7],[913.9,-615.7],[923.1,-615.3],[936.9,-614.6],[1065.7,-615.8],[1120.9,-615.3],[644.9,-609.9],[649.5,-610.2],[654.1,-610.4],[746.1,-609.8],[750.7,-609.5],[764.5,-608.9],[769.1,-608.7],[773.7,-608.5],[778.3,-608.4],[833.5,-609.4],[838.1,-609.7],[842.7,-609.9],[847.3,-610.2],[856.5,-610.7],[861.1,-610.9],[870.3,-611.2],[874.9,-611.4],[879.5,-611.5],[884.1,-611.6],[902.5,-611.5],[907.1,-611.4],[916.3,-611.1],[920.9,-610.9],[1012.9,-608.6],[1063.5,-611.1],[1072.7,-611.4],[723.6,-606.3],[742,-605.4],[746.6,-605.2],[751.2,-604.9],[755.8,-604.7],[760.4,-604.5],[765,-604.3],[769.6,-604.1],[806.4,-603.8],[820.2,-604.2],[824.8,-604.4],[829.4,-604.6],[834,-604.8],[838.6,-605.1],[847.8,-605.6],[852.4,-605.8],[880,-606.9],[907.6,-606.8],[912.2,-606.7],[976.6,-603.8],[1059.4,-606.3],[675.1,-602.2],[679.7,-602.3],[688.9,-602.4],[730.3,-601.3],[734.9,-601.1],[744.1,-600.6],[748.7,-600.3],[757.9,-599.9],[762.5,-599.7],[767.1,-599.5],[771.7,-599.3],[817.7,-599.6],[822.3,-599.8],[836.1,-600.5],[854.5,-601.5],[882.1,-602.4],[905.1,-602.2],[909.7,-602.1],[914.3,-601.9],[1006.3,-599.3],[1010.9,-599.4],[1070.7,-602.2],[730.3,-596.7],[757.9,-595.3],[762.5,-595.1],[813.1,-594.8],[822.3,-595.2],[836.1,-595.9],[840.7,-596.1],[849.9,-596.6],[854.5,-596.9],[859.1,-597.1],[863.7,-597.3],[877.5,-597.7],[882.1,-597.8],[905.1,-597.6],[923.5,-596.9],[932.7,-596.4],[974.1,-594.6],[1001.7,-594.6],[1010.9,-594.8],[1015.5,-595],[1020.1,-595.2],[723.7,-592.5],[732.9,-592.1],[755.9,-590.9],[760.5,-590.7],[774.3,-590.1],[792.7,-589.8],[806.5,-590],[811.1,-590.1],[824.9,-590.6],[838.7,-591.3],[843.3,-591.5],[861.7,-592.5],[866.3,-592.7],[870.9,-592.8],[875.5,-593],[921.5,-592.5],[944.5,-591.4],[967.5,-590.3],[1022.7,-590.6],[1027.3,-590.8],[1059.5,-592.5],[741.4,-587],[746,-586.8],[755.2,-586.3],[759.8,-586.1],[769,-585.7],[773.6,-585.5],[782.8,-585.3],[792,-585.2],[805.8,-585.4],[810.4,-585.5],[824.2,-586],[828.8,-586.2],[842.6,-586.9],[847.2,-587.2],[851.8,-587.4],[870.2,-588.2],[888.6,-588.6],[893.2,-588.6],[943.8,-586.8],[971.4,-585.5],[1031.2,-586.5],[1035.8,-586.7],[1040.4,-587],[1045,-587.2],[743.6,-582.2],[826.4,-581.6],[840.2,-582.3],[844.8,-582.6],[872.4,-583.8],[881.6,-584],[890.8,-584],[900,-583.9],[918.4,-583.3],[923,-583.1],[932.2,-582.6],[936.8,-582.4],[941.4,-582.2],[978.2,-580.7],[795.5,-576],[818.5,-576.6],[855.3,-578.5],[864.5,-578.9],[869.1,-579],[873.7,-579.2],[878.3,-579.3],[892.1,-579.4],[896.7,-579.4],[901.3,-579.3],[910.5,-579.1],[919.7,-578.7],[924.3,-578.5],[956.5,-576.9],[961.1,-576.6],[1034.7,-577.5],[815.9,-571.8],[825.1,-572.2],[838.9,-572.9],[871.1,-574.4],[880.3,-574.7],[917.1,-574.3],[940.1,-573.2],[967.7,-571.9],[986.1,-571.4],[791.1,-566.8],[837.1,-568.3],[841.7,-568.5],[846.3,-568.8],[878.5,-570.1],[910.7,-569.9],[933.7,-568.8],[938.3,-568.6],[952.1,-567.9],[965.9,-567.3],[970.5,-567.1],[975.1,-567],[988.9,-566.8],[826.3,-563.2],[835.5,-563.7],[840.1,-563.9],[849.3,-564.4],[853.9,-564.7],[867.7,-565.2],[890.7,-565.6],[904.5,-565.4],[909.1,-565.3],[913.7,-565.1],[918.3,-564.9],[932.1,-564.2],[950.5,-563.3],[973.5,-562.4],[978.1,-562.3],[846.9,-559.6],[851.5,-559.8],[892.9,-561],[897.5,-561],[906.7,-560.8],[911.3,-560.7],[920.5,-560.3],[934.3,-559.6],[980.3,-557.7],[871,-556],[898.6,-556.4],[903.2,-556.3],[910,-551.5],[919.2,-551.1],[923.3,-546.3]]};Q.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new K},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},ov.line={uniforms:sh.merge([Q.common,Q.fog,Q.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var lx=class extends uh{constructor(e){super({type:`LineMaterial`,uniforms:sh.clone(ov.line.uniforms),vertexShader:ov.line.vertexShader,fragmentShader:ov.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},ux=new ds,dx=new q,fx=class extends a1{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new hc([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new hc([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new o1(t,6,1);this.setAttribute(`instanceStart`,new hl(e,3,0)),this.setAttribute(`instanceEnd`,new hl(e,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new o1(t,6,1);this.setAttribute(`instanceColorStart`,new hl(e,3,0)),this.setAttribute(`instanceColorEnd`,new hl(e,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new th(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ux.setFromBufferAttribute(t),this.boundingBox.union(ux))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)dx.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(dx)),dx.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(dx));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},px=new ai,mx=new q,hx=new q,gx=new ai,_x=new ai,e5=new ai,t5=new q,n5=new ui,r5=new u0,i5=new q,a5=new ds,o5=new tl,s5=new ai,c5,l5;function u5(e,t,n){return s5.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),s5.multiplyScalar(1/s5.w),s5.x=l5/n.width,s5.y=l5/n.height,s5.applyMatrix4(e.projectionMatrixInverse),s5.multiplyScalar(1/s5.w),Math.abs(Math.max(s5.x,s5.y))}var d5=class extends X{constructor(e=new fx,t=new lx({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)mx.fromBufferAttribute(t,e),hx.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+mx.distanceTo(hx);let i=e.attributes.instanceDistanceStart;if(i!==void 0&&i.count===t.count)i.data.array=r,i.data.needsUpdate=!0;else{let t=new o1(r,2,1);e.setAttribute(`instanceDistanceStart`,new hl(t,1,0)),e.setAttribute(`instanceDistanceEnd`,new hl(t,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;c5=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;l5=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),o5.copy(o.boundingSphere).applyMatrix4(a),c=n?l5*.5:u5(r,Math.max(r.near,o5.distanceToPoint(c5.origin)),s.resolution),o5.radius+=c,c5.intersectsSphere(o5)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),a5.copy(o.boundingBox).applyMatrix4(a),l=n?l5*.5:u5(r,Math.max(r.near,a5.distanceToPoint(c5.origin)),s.resolution),a5.expandByScalar(l),c5.intersectsBox(a5)!==!1&&(n?function(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){r5.start.fromBufferAttribute(i,r),r5.end.fromBufferAttribute(a,r),r5.applyMatrix4(n);let o=new q,s=new q;c5.distanceSqToSegment(r5.start,r5.end,s,o),s.distanceTo(o)<l5*.5&&t.push({point:s,pointOnLine:o,distance:c5.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}(this,t):function(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;c5.at(1,e5),e5.w=1,e5.applyMatrix4(t.matrixWorldInverse),e5.applyMatrix4(r),e5.multiplyScalar(1/e5.w),e5.x*=i.x/2,e5.y*=i.y/2,e5.z=0,t5.copy(e5),n5.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(gx.fromBufferAttribute(s,t),_x.fromBufferAttribute(c,t),gx.w=1,_x.w=1,gx.applyMatrix4(n5),_x.applyMatrix4(n5),gx.z>u&&_x.z>u)continue;if(gx.z>u){let e=gx.z-_x.z,t=(gx.z-u)/e;gx.lerp(_x,t)}else if(_x.z>u){let e=_x.z-gx.z,t=(_x.z-u)/e;_x.lerp(gx,t)}gx.applyMatrix4(r),_x.applyMatrix4(r),gx.multiplyScalar(1/gx.w),_x.multiplyScalar(1/_x.w),gx.x*=i.x/2,gx.y*=i.y/2,_x.x*=i.x/2,_x.y*=i.y/2,r5.start.copy(gx),r5.start.z=0,r5.end.copy(_x),r5.end.z=0;let o=r5.closestPointToPointParameter(t5,!0);r5.at(o,i5);let l=ar.lerp(gx.z,_x.z,o),d=l>=-1&&l<=1,f=t5.distanceTo(i5)<l5*.5;if(d&&f){r5.start.fromBufferAttribute(s,t),r5.end.fromBufferAttribute(c,t),r5.start.applyMatrix4(a),r5.end.applyMatrix4(a);let r=new q,i=new q;c5.distanceSqToSegment(r5.start,r5.end,i,r),n.push({point:i,pointOnLine:r,distance:c5.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(px),this.material.uniforms.resolution.value.set(px.z,px.w))}},$={prune:2759976,creme:0xfff3e2,corail:0xe4572e,turquoise:3112838,jaune:0xf6b93b,ciel:8380646},f5=new ud(new Uint8Array([110,205,255,255]),4,1,D);f5.minFilter=f5.magFilter=cu,f5.needsUpdate=!0;var p5=e=>new fh(e===null?{vertexColors:!0,gradientMap:f5}:{color:e,gradientMap:f5});function m5(e,t,n=!0){if(!e.getAttribute(`lisse`)){let t=e.getAttribute(`position`),n=e.index,r=n?n.count:t.count,i=new Map,a=e=>`${t.getX(e).toFixed(3)},${t.getY(e).toFixed(3)},${t.getZ(e).toFixed(3)}`,o=new q,s=new q,c=new q;for(let e=0;e<r;e+=3){let r=[0,1,2].map(t=>n?n.getX(e+t):e+t);o.fromBufferAttribute(t,r[0]),s.fromBufferAttribute(t,r[1]),c.fromBufferAttribute(t,r[2]);let l=s.sub(o).cross(c.sub(o)).clone();if(!(l.lengthSq()<1e-14)){l.normalize();for(let e of r){let t=i.get(a(e))??[];t.some(e=>e.dot(l)>.985)||t.push(l),i.set(a(e),t)}}}let l=new Float32Array(t.count*3),u=new q;for(let e=0;e<t.count;e++){u.set(0,0,0);for(let t of i.get(a(e))??[])u.add(t);u.lengthSq()>1e-9&&u.normalize(),u.toArray(l,e*3)}e.setAttribute(`lisse`,new fc(l,3))}let r=new lu({color:$.prune,side:1,fog:n});return r.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 lisse;
`+e.vertexShader.replace(`#include <begin_vertex>`,`vec4 q0 = vec4(position, 1.0);
      float taille = 1.0;
      #ifdef USE_INSTANCING
        q0 = instanceMatrix * q0; ${n?`taille = max(1.0, length(instanceMatrix[0].xyz));`:``}
      #endif
      float loin = max(0.0, -(modelViewMatrix * q0).z);
      ${n?`loin = min(loin, 90.0);`:``}
      vec3 transformed = position + lisse * ${t.toFixed(4)} * (1.0 + loin * 0.03) / taille;`)},r.customProgramCacheKey=()=>`encre`+t+n,r}function h5(e,t,n=.032){let r=new X(e,p5(t));return r.add(new X(e,m5(e,n))),r}function g5(e,t,n=!1){let r=new fx;r.setPositions(e);let i=new d5(r,new lx({color:$.prune,worldUnits:!0,linewidth:t,fog:!0}));return i.frustumCulled=n,i}function _5(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new uf(r);return i.colorSpace=en,i.anisotropy=4,i}var e7=class{p=[];n=[];c=[];col=new Y;tri(e,t,n,r,i=[0,1,0]){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(...s)||1;(s=s.map(e=>e/c))[0]*i[0]+s[1]*i[1]+s[2]*i[2]<0&&(s=s.map(e=>-e),[t,n]=[n,t]),this.p.push(...e,...t,...n),this.col.set(r);for(let e=0;e<3;e++)this.n.push(...s),this.c.push(this.col.r,this.col.g,this.col.b)}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}poly(e,t,n){for(let[r,i,a]of dm.triangulateShape(e.map(e=>new K(...e)),[]))this.tri([e[r][0],t,e[r][1]],[e[i][0],t,e[i][1]],[e[a][0],t,e[a][1]],n)}ruban(e,t,n,r=!1){for(let i=0;i<e.length-+!r;i++){let r=(i+1)%e.length,a=typeof n==`number`?n:n(i);a!==null&&this.quad([e[i][0],0,e[i][1]],[e[r][0],0,e[r][1]],[t[r][0],0,t[r][1]],[t[i][0],0,t[i][1]],a)}}geo(){let e=new dl;return e.setAttribute(`position`,new hc(this.p,3)),e.setAttribute(`normal`,new hc(this.n,3)),e.setAttribute(`color`,new hc(this.c,3)),e}},t7=[.5,-.34],n7=[0xfbe8c9,0xf6d5a6,0xfff4e4,0xf3c99a,0xf8dcd0,0xe7ebd6,0xd7e6e4],r7=[0xc9553a,0xb2452f,0xd9694a,6968934,9847862],i7={orange:0xe07a48,tuile:0xc9553a,brun:9847862,ardoise:6247528,gris:0x9c96a6,clair:0xd9d2cc},a7=[3112838,0xe4572e,6131541,8014394,5074844,0xf6b93b];function o7(e,t,n,r,i,a,o){let s=r.p,c=e=>e[Math.floor(i()*e.length)],l=(e,t,n)=>{e.push(...t,...n)},u=0;s.forEach((e,t)=>{let n=s[(t+1)%s.length];u+=e[0]*n[1]-n[0]*e[1]}),u/=2;let d=Math.sign(u),f=r.a===void 0?Math.abs(u)<34:!!r.a,p=r.a===void 0&&f?2.7:r.h,m=c(n7),h=c(r7),g=r.b?0xc9775a:m,_=r.t?i7[r.t]:h,v=c(a7),y=new Y(g).multiplyScalar(.74).getHex(),b={a:1/0,c:0,x0:0,x1:0,z0:0,z1:0};s.forEach((e,t)=>{let n=s[(t+1)%s.length],r=Math.atan2(n[1]-e[1],n[0]-e[0]),i=s.map(e=>e[0]*Math.cos(r)+e[1]*Math.sin(r)),a=s.map(e=>-e[0]*Math.sin(r)+e[1]*Math.cos(r)),o={c:r,x0:Math.min(...i),x1:Math.max(...i),z0:Math.min(...a),z1:Math.max(...a)},c=(o.x1-o.x0)*(o.z1-o.z0);c<b.a&&(b={a:c,...o})});let x=p+1.2;s.forEach((e,t)=>{let r=s[(t+1)%s.length],i=t7[0]*x,a=t7[1]*x;n.push(e[0],0,e[1],r[0],0,r[1],r[0]+i,0,r[1]+a,e[0],0,e[1],r[0]+i,0,r[1]+a,e[0]+i,0,e[1]+a)});let S=s.reduce((e,t,n)=>{let r=s[(n+1)%s.length],i=Math.hypot((t[0]+r[0])/2-o[0],(t[1]+r[1])/2-o[1])-Math.min(4,Math.hypot(r[0]-t[0],r[1]-t[1]))*1.5;return i<e.d?{d:i,i:n}:e},{d:1/0,i:0}).i;s.forEach((n,o)=>{let u=s[(o+1)%s.length],m=Math.hypot(u[0]-n[0],u[1]-n[1]);if(m<.05)return;let h=(u[0]-n[0])/m,_=(u[1]-n[1])/m,b=[_*d,0,-h*d],x=(e,t,r=0)=>[n[0]+h*e+b[0]*r,t,n[1]+_*e+b[2]*r];if(e.quad(x(0,0),x(m,0),x(m,p),x(0,p),g,b),e.quad(x(0,0,.03),x(m,0,.03),x(m,.45,.03),x(0,.45,.03),y,b),l(t.gros,x(0,0,.03),x(0,p,.03)),l(t.gros,x(0,p,.03),x(m,p,.03)),l(t.gros,x(0,.02,.03),x(m,.02,.03)),!a)return;let C=(t,n,r,i,a,o)=>e.quad(x(t-n,r,a),x(t+n,r,a),x(t+n,i,a),x(t-n,i,a),o,b);if(f){if(o===S&&m>2.2){let e=Math.max(1,Math.floor(m/3)),n=Math.min(1.25,m/e/2-.2),r=Math.min(2.1,p-.3),i=c([$.creme,0xd9e2e4,0xb98a63]);for(let a=0;a<e;a++){let o=(a+.5)*m/e;C(o,n+.1,0,r+.1,.05,$.prune),C(o,n,0,r,.08,i);for(let e of[.55,1.05,1.55])e<r&&l(t.fin,x(o-n,e,.1),x(o+n,e,.1))}}return}if(m<3)return;let w=Math.max(1,Math.floor(m/3.4)),T=o===S?Math.floor(i()*w):-1,E=m/w>2.9,D=(n,r,i)=>{if(C(n,.66,r-.12,i+.12,.05,$.prune),C(n,.56,r,i,.08,0xffffff),C(n,.46,r+.1,i-.1,.1,6263725),e.tri(x(n-.46,i-.1,.12),x(n+.1,i-.1,.12),x(n-.46,r+.45,.12),0xa9dbe6,b),C(n,.04,r+.1,i-.1,.13,0xffffff),C(n,.76,r-.2,r-.06,.16,$.creme),l(t.fin,x(n-.76,r-.2,.17),x(n+.76,r-.2,.17)),E)for(let e of[-1,1]){C(n+e*.95,.31,r-.12,i+.12,.05,$.prune),C(n+e*.95,.23,r-.04,i+.04,.09,v);for(let a of[.3,.6])l(t.fin,x(n+e*.95-.17,r+(i-r)*a,.11),x(n+e*.95+.17,r+(i-r)*a,.11))}};for(let e=0;e<w;e++){let n=(e+.5)*m/w;e===T?(C(n,.72,0,2.42,.05,$.prune),C(n,.6,.12,2.3,.09,v),C(n,.3,1.45,2.05,.12,0xa9dbe6),C(n+.42,.06,1.05,1.17,.13,$.jaune),C(n,.95,0,.16,.5,0xd9cbbd),l(t.fin,x(n-.95,.16,.5),x(n+.95,.16,.5))):D(n,1.05,2.35);for(let e=3.75;e+1.2<p&&(r.e===void 0?e<4:e<r.e*2.7);e+=2.7)D(n,e,e+1.2)}for(let e=0;e<m/3;e++){let e=.4+i()*Math.max(.1,m-1.1),n=2.75+i()*.6;l(t.fin,x(e,n,.03),x(e+.34,n,.03)),i()<.5&&l(t.fin,x(e+.17,n+.17,.03),x(e+.5,n+.17,.03))}});let C=new Y(_).multiplyScalar(.72).getHex(),w=Math.abs(u)/b.a<.72;if(r.f||w){let n=s.reduce((e,t)=>e+t[0],0)/s.length,i=s.reduce((e,t)=>e+t[1],0)/s.length,a=s.map(e=>{let t=Math.hypot(e[0]-n,e[1]-i)||1;return[e[0]+(e[0]-n)/t*.35,e[1]+(e[1]-i)/t*.35]});if(w&&r.t&&!r.f){let r=p+Math.min(2.6,Math.sqrt(Math.abs(u))*.2),o=a.map(e=>[n+(e[0]-n)*.5,i+(e[1]-i)*.5]);a.forEach((n,i)=>{let s=(i+1)%a.length,c=a[s];e.quad([n[0],p,n[1]],[c[0],p,c[1]],[o[s][0],r,o[s][1]],[o[i][0],r,o[i][1]],_),e.quad([n[0],p-.25,n[1]],[c[0],p-.25,c[1]],[c[0],p,c[1]],[n[0],p,n[1]],C,[(c[1]-n[1])*d,0,-(c[0]-n[0])*d]),l(t.gros,[n[0],p,n[1]],[c[0],p,c[1]]),l(t.gros,[n[0],p-.25,n[1]],[c[0],p-.25,c[1]]),l(t.gros,[n[0],p,n[1]],[o[i][0],r,o[i][1]]),l(t.gros,[o[i][0],r,o[i][1]],[o[s][0],r,o[s][1]])}),e.poly(o,r,_);return}e.poly(a,p+.4,_),a.forEach((n,r)=>{let i=a[(r+1)%a.length];e.quad([n[0],p-.05,n[1]],[i[0],p-.05,i[1]],[i[0],p+.4,i[1]],[n[0],p+.4,n[1]],C,[(i[1]-n[1])*d,0,-(i[0]-n[0])*d]),l(t.gros,[n[0],p+.4,n[1]],[i[0],p+.4,i[1]]),l(t.gros,[n[0],p-.05,n[1]],[i[0],p-.05,i[1]])});return}let T=Math.cos(b.c),E=Math.sin(b.c),D=(e,t,n)=>[e*T-n*E,t,e*E+n*T],{x0:O,x1:ee,z0:k,z1:A}=b,te=ee-O,j=A-k,M=te>=j,ne=Math.min(3.8,(M?j:te)*.44),N=(e,t,n)=>M?D(e,t,n):D(n,t,e),[P,F,re,I]=M?[O,ee,k,A]:[k,A,O,ee],L=(re+I)/2,ie=(I-re)/2,ae=N(P-.5,p+ne,L),oe=N(F+.5,p+ne,L),se=e=>{let t=N(0,0,e),n=N(0,0,0);return[t[0]-n[0],0,t[2]-n[2]]},R=e=>{let t=N(e,0,0),n=N(0,0,0);return[t[0]-n[0],0,t[2]-n[2]]},ce=(e,t,n,r=0)=>N(t,p+ne-(ne+.5*ne/ie)*e+r,L+n*(ie+.5)*e);for(let n of[-1,1]){let r=ce(1,P-.5,n),o=ce(1,F+.5,n),s=[r[0],r[1]-.26,r[2]],c=[o[0],o[1]-.26,o[2]];e.quad(r,o,oe,ae,_),e.quad(r,o,c,s,C,se(n)),l(t.gros,r,o),l(t.gros,s,c),l(t.gros,r,ae),l(t.gros,o,oe);for(let[n,i,a]of[[r,ae,-1],[o,oe,1]]){let r=[n[0],n[1]-.26,n[2]],o=[i[0],i[1]-.26,i[2]];e.quad(n,i,o,r,C,R(a)),l(t.gros,r,o)}if(e.quad(s,c,N(F+.5,p,L+n*ie),N(P-.5,p,L+n*ie),C,[0,-1,0]),a)for(let e=0;e<(F-P)*1.3;e++){let e=.12+Math.floor(i()*6)*.14,r=P+i()*(F-P-.7);l(t.fin,ce(e,r,n,.03),ce(e,r+.35+i()*.35,n,.03))}}l(t.gros,ae,oe);for(let[t,n]of[[P,-1],[F,1]])if(e.tri(N(t,p,re),N(t,p,I),N(t,p+ne,L),g,R(n)),a&&ne>2.4){let r=(e,r,i)=>N(t+n*i,e,r);e.quad(r(p+.5,L-.5,.04),r(p+.5,L+.5,.04),r(p+1.5,L+.5,.04),r(p+1.5,L-.5,.04),$.prune,R(n)),e.quad(r(p+.6,L-.4,.07),r(p+.6,L+.4,.07),r(p+1.4,L+.4,.07),r(p+1.4,L-.4,.07),6263725,R(n))}if(!f){let n=P+(F-P)*(.2+i()*.6),r=L+(i()<.5?-1:1)*ie*.35,a=p+ne*.4,o=p+ne+.75,s=(i,a,o,s)=>{let c=[[-i,-i],[i,-i],[i,i],[-i,i]].map(e=>[n+e[0],r+e[1]]);c.forEach((u,d)=>{let f=c[(d+1)%4],p=N((u[0]+f[0])/2-n,0,(u[1]+f[1])/2-r);e.quad(N(u[0],a,u[1]),N(f[0],a,f[1]),N(f[0],o,f[1]),N(u[0],o,u[1]),s,[p[0],0,p[2]]),l(t.gros,N(u[0],a,u[1]),N(u[0],o,u[1])),l(t.gros,N(u[0],o,u[1]),N(f[0],o,f[1])),i>.4&&l(t.gros,N(u[0],a,u[1]),N(f[0],a,f[1]))}),e.quad(N(c[0][0],o,c[0][1]),N(c[1][0],o,c[1][1]),N(c[2][0],o,c[2][1]),N(c[3][0],o,c[3][1]),s)};s(.36,a,o,0xd98a68),s(.46,o,o+.2,$.creme)}}var s7=new q;function c7(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;s7.copy(t),s7[r]=0,s7.normalize();let l=.5*o/(o+s),u=1-s7.angleTo(e)/c;return Math.sign(s7[n])===1?u*l:s/(o+s)+l+l*(1-u)}var l7=class e extends mf{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new q,c=new q,l=new q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=c7(m,c,`z`,`y`,i,n),f[a+1]=1-c7(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-c7(m,c,`z`,`y`,i,n),f[a+1]=1-c7(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-c7(m,c,`x`,`z`,i,e),f[a+1]=c7(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-c7(m,c,`x`,`z`,i,e),f[a+1]=1-c7(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-c7(m,c,`x`,`y`,i,e),f[a+1]=1-c7(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=c7(m,c,`x`,`y`,i,e),f[a+1]=1-c7(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},u7=(e,t,n,r)=>new l7(e,t,n,3,r),d7=(e,t)=>new hf(t,e,4,12).rotateX(Math.PI/2),f7=1/60,p7={vmax:22,accel:11,frein:26,recul:5,herbe:9,turbo:30,virage:1.75,deriveBase:1.5,deriveJeu:1.05,deriveMini:9,palier1:.55,palier2:1.25,turbo1:.8,turbo2:1.5,depart:1.3,aide:.7,aideHerbe:1.4,decompte:3,fenetre:.5,rayon:1.1,tours:3,portes:12},m7=[`bombe`,`espresso`,`bulle`],h7={ramasse:1.7,retour:4,bombeVite:20,bombeDuree:.85,souffle:14,bulle:7,espresso:1.6,poubelle:1.5,prime:.45},g7=class{piste;phase=`decompte`;t=-p7.decompte;x=0;z=0;cap=0;v=0;biais=0;braque=0;derive=0;charge=0;turbo=0;i=0;d=0;porte=0;tour=1;tours=[];debutTour=0;horsRoute=!1;envers=!1;chocs=0;secours=0;bloque=0;repit=0;perdu=0;contre=0;avant=!1;essaiDepart=!1;canon=!1;evts=[];caisses=[];poubelles=[];objet=null;bulle=0;bombe=null;boum={x:0,z:0,touches:0};eclatees=0;avantObjet=!1;graine;dernierObjet=null;constructor(e,t=1){this.piste=e,this.graine=t;let n=(t,n)=>{let r=Math.round(t*e.n)%e.n,i=e.pt(r),a=e.cap[r];return{i:r,d:n,x:i[0]-Math.sin(a)*n,z:i[1]+Math.cos(a)*n,absent:0}};for(let e of[.14,.4,.55,.76])for(let t of[-3,0,3])this.caisses.push(n(e,t));let r=5/e.n;for(let[e,t]of[[.2,3.2],[.2+r,3.5],[.25,-3.2],[.475,-3.3],[.475+r,-3.5],[.61,-3.2],[.61+r,-3.5],[.81,3.2],[.81+r,3.5],[.86,-3.2]])this.poubelles.push(n(e,t));this.place(e.n-3)}hasard(){return this.graine=(this.graine*16807+11)%0x7fffffff,this.graine/0x7fffffff}place(e){let t=this.piste.pt(e);this.x=t[0],this.z=t[1],this.i=(e%this.piste.n+this.piste.n)%this.piste.n,this.cap=this.piste.cap[this.i],this.v=0,this.derive=0,this.charge=0,this.turbo=0,this.biais=0,this.d=0}replace(){this.place(Math.ceil(this.porte*this.piste.n/p7.portes)),this.bloque=0,this.perdu=0,this.v=8}get palier(){return this.charge>=p7.palier2?2:+(this.charge>=p7.palier1)}get total(){return this.phase===`fini`?this.tours.reduce((e,t)=>e+t,0):Math.max(0,this.t)}pas(e){this.evts=[];let t=(e.gaz||e.derape)&&!this.avant;this.avant=e.gaz||e.derape;let n=this.t;return this.t+=f7,this.phase===`decompte`?(Math.ceil(-n-1e-6)!==Math.ceil(-this.t-1e-6)&&this.t<-1e-6&&this.evts.push(`bip`),t&&!this.essaiDepart&&(this.essaiDepart=!0,this.canon=this.t>-p7.fenetre),this.t>=-1e-6&&(this.phase=`course`,this.t=0,this.evts.push(`go`),this.canon&&(this.turbo=p7.depart,this.v=14,this.evts.push(`canon`)))):(this.conduit(e),this.avance(e),this.choses(e)),this.evts}conduit(e){let t=this.phase===`fini`,n=t?0:Math.max(-1,Math.min(1,e.dir));if(this.braque+=(n-this.braque)*.22,this.turbo>0&&(this.turbo=Math.max(0,this.turbo-f7)),!this.derive&&e.derape&&!t&&this.v>p7.deriveMini&&Math.abs(n)>.3&&!this.horsRoute&&(this.derive=Math.sign(n),this.charge=0,this.evts.push(`derape`)),this.derive&&(!e.derape||this.v<p7.deriveMini*.75||t||this.horsRoute)){let t=this.palier;t&&!e.derape&&!this.horsRoute&&(this.turbo=Math.max(this.turbo,t===2?p7.turbo2:p7.turbo1),this.evts.push(`turbo`)),this.derive=0,this.charge=0}if(this.derive){let e=this.palier;this.charge+=f7*(1+.45*this.derive*n),this.palier>e&&this.evts.push(this.palier===2?`palier2`:`palier1`)}let r=this.turbo>0?p7.turbo:this.derive?p7.vmax*.93:p7.vmax-Math.abs(this.braque)*1.5;this.horsRoute&&this.bulle<=0&&(r=this.turbo>0?p7.vmax*.8:p7.herbe),t&&(r=7),this.v=e.frein&&!t?Math.max(-p7.recul,this.v-(this.v>0?p7.frein:9)*f7):!e.gaz&&!t&&this.turbo<=0?this.v>0?Math.max(0,this.v-(this.horsRoute?14:6)*f7):Math.min(0,this.v+9*f7):this.v<r?Math.min(r,this.v+(this.turbo>0?34:p7.accel*(1.25-.6*Math.max(0,this.v)/p7.vmax))*f7):Math.max(r,this.v-(this.horsRoute?22:9)*f7);let i=Math.min(1,Math.abs(this.v)/7)*Math.sign(this.v||1),a=this.derive?this.derive*(p7.deriveBase+p7.deriveJeu*n*this.derive):this.braque*p7.virage;if(this.derive){let e=this.piste.cap[(this.i+Math.round(10/this.piste.data.pas))%this.piste.n],t=this.derive*Math.atan2(Math.sin(this.cap-e),Math.cos(this.cap-e));a*=1-Math.max(0,Math.min(1,(t-.25)/.45))}if(t){let e=this.piste.projette(this.x,this.z,this.i),t=this.piste.pt(e.i+6);a=3*Math.atan2(Math.sin(Math.atan2(t[1]-this.z,t[0]-this.x)-this.cap),Math.cos(Math.atan2(t[1]-this.z,t[0]-this.x)-this.cap))}if(!t&&!this.derive&&this.v>3){let e=this.piste.pt(this.i+Math.round((this.horsRoute?9:4+this.v*.25)/this.piste.data.pas)),t=Math.atan2(e[1]-this.z,e[0]-this.x)-this.cap,r=Math.atan2(Math.sin(t),Math.cos(t)),i=this.horsRoute?p7.aideHerbe:p7.aide*(1-Math.min(1,Math.abs(n)*2));Math.abs(r)<2&&(a+=Math.max(-1,Math.min(1,r*2))*i)}this.cap+=a*i*f7,this.biais+=((this.derive?this.derive*(.42+.14*n*this.derive):this.braque*.1)-this.biais)*.14}avance(e){this.x+=Math.cos(this.cap)*this.v*f7,this.z+=Math.sin(this.cap)*this.v*f7,this.repit-=f7;let t=this.piste.repousse(this,p7.rayon);if(t){let e=-(Math.cos(this.cap)*t[0]+Math.sin(this.cap)*t[1])*Math.sign(this.v||1);if(e>.1){this.v>5&&this.repit<=0&&(this.evts.push(`choc`),this.chocs++,this.repit=.5);let n=Math.atan2(t[0],-t[1]),r=Math.cos(n-this.cap)>=0?n:n+Math.PI;this.cap+=Math.atan2(Math.sin(r-this.cap),Math.cos(r-this.cap))*.5,this.v*=1-.55*e,this.derive=0,this.charge=0}}let n=this.piste.projette(this.x,this.z,this.i);if(Math.abs(n.d)>25&&(n=this.piste.projette(this.x,this.z)),this.i=n.i,this.d=n.d,this.horsRoute=Math.abs(n.d)>this.piste.data.demi+.4,this.phase===`fini`)return;let r=Math.cos(this.cap-this.piste.cap[n.i]);this.contre=r<-.3&&this.v>3?this.contre+f7:0,this.envers=this.contre>.7,this.bloque=e.gaz&&Math.abs(this.v)<2.5&&this.t>2?this.bloque+f7:0,this.perdu=Math.abs(n.d)>this.piste.data.demi+6?this.perdu+f7:0,this.bloque>2.5||this.perdu>4||Math.hypot(this.x-this.piste.pt(n.i)[0],this.z-this.piste.pt(n.i)[1])>28?(this.replace(),this.secours++,this.evts.push(`secours`)):this.portes(n.i)}portes(e){if(Math.abs(this.d)>this.piste.data.demi+3)return;let t=Math.floor(e*p7.portes/this.piste.n),n=(t-this.porte+p7.portes)%p7.portes;n>=2&&n<=8?(this.replace(),this.evts.push(`coupe`)):n===1&&(this.porte=t,t===0&&(this.tours.push(this.t-this.debutTour),this.debutTour=this.t,this.tours.length===p7.tours?(this.phase=`fini`,this.evts.push(`fini`)):(this.tour++,this.evts.push(`tour`))))}choses(e){let t=e.objet&&!this.avantObjet;this.avantObjet=e.objet,this.bulle>0&&(this.bulle=Math.max(0,this.bulle-f7));for(let e of this.caisses)if(e.absent>0)e.absent-=f7;else if(!(Math.hypot(e.x-this.x,e.z-this.z)>h7.ramasse||this.phase!==`course`)&&(e.absent=h7.retour,this.evts.push(`caisse`),!this.objet)){let e=m7.filter(e=>e!==this.dernierObjet);this.objet=this.dernierObjet=e[Math.floor(this.hasard()*e.length)]}for(let e of this.poubelles)e.absent>0?e.absent-=f7:Math.hypot(e.x-this.x,e.z-this.z)>h7.poubelle||this.phase!==`course`||(e.absent=15,this.bulle>0?(this.evts.push(`poc`),this.eclatees++):(this.v*=.45,this.turbo=0,this.derive=0,this.charge=0,this.evts.push(`poubelle`)));t&&this.objet&&this.phase===`course`&&(this.objet===`espresso`&&(this.turbo=Math.max(this.turbo,h7.espresso),this.evts.push(`espresso`)),this.objet===`bulle`&&(this.bulle=h7.bulle,this.evts.push(`bulle`)),this.objet===`bombe`&&(this.bombe={x:this.x,z:this.z,s:this.i*this.piste.data.pas+2,d:Math.max(-3.5,Math.min(3.5,this.d)),v:Math.max(8,this.v)+h7.bombeVite,t:h7.bombeDuree},this.evts.push(`lance`)),this.objet=null);let n=this.bombe;if(!n)return;n.s+=n.v*f7,n.t-=f7;let r=n.s/this.piste.data.pas,i=Math.floor(r),a=this.piste.pt(i),o=this.piste.pt(i+1),s=this.piste.cap[(i%this.piste.n+this.piste.n)%this.piste.n];if(n.x=a[0]+(o[0]-a[0])*(r-i)-Math.sin(s)*n.d,n.z=a[1]+(o[1]-a[1])*(r-i)+Math.cos(s)*n.d,n.t>0&&!this.poubelles.some(e=>e.absent<=0&&Math.hypot(e.x-n.x,e.z-n.z)<4))return;let c=this.poubelles.filter(e=>e.absent<=0&&Math.hypot(e.x-n.x,e.z-n.z)<h7.souffle);for(let e of c)e.absent=15;this.eclatees+=c.length,this.boum={x:n.x,z:n.z,touches:c.length},this.bombe=null,this.evts.push(`boum`),c.length&&(this.turbo=Math.max(this.turbo,h7.prime*c.length+.3))}},_7=class{data;n;longueur;cap;grille=new Map;constructor(e){this.data=e;let t=e.piste;this.n=t.length,this.longueur=this.n*e.pas,this.cap=t.map((e,t)=>{let n=this.pt(t-1),r=this.pt(t+1);return Math.atan2(r[1]-n[1],r[0]-n[0])}),e.batiments.forEach((e,t)=>{let n=e.p.map(e=>e[0]),r=e.p.map(e=>e[1]);for(let e=Math.floor((Math.min(...n)-3)/20);e<=Math.floor((Math.max(...n)+3)/20);e++)for(let n=Math.floor((Math.min(...r)-3)/20);n<=Math.floor((Math.max(...r)+3)/20);n++){let r=`${e},${n}`,i=this.grille.get(r);i?i.push(t):this.grille.set(r,[t])}})}pt(e){return this.data.piste[(e%this.n+this.n)%this.n]}projette(e,t,n){let r=0,i=1/0,a=n===void 0?0:n-12,o=n===void 0?this.n:n+13;for(let n=a;n<o;n++){let a=this.pt(n),o=(a[0]-e)**2+(a[1]-t)**2;o<i&&(i=o,r=n)}r=(r%this.n+this.n)%this.n;let s=this.pt(r),c=this.cap[r],l=e-s[0],u=t-s[1];return{i:r,s:r*this.data.pas+l*Math.cos(c)+u*Math.sin(c),d:-l*Math.sin(c)+u*Math.cos(c)}}repousse(e,t){let n=null;for(let r of this.grille.get(`${Math.floor(e.x/20)},${Math.floor(e.z/20)}`)??[]){let i=this.data.batiments[r].p,a=1/0,o=0,s=0,c=!1;for(let t=0,n=i.length-1;t<i.length;n=t++){let[r,l]=i[n],[u,d]=i[t],f=u-r,p=d-l,m=f*f+p*p||1,h=Math.max(0,Math.min(1,((e.x-r)*f+(e.z-l)*p)/m)),g=r+h*f,_=l+h*p,v=Math.hypot(e.x-g,e.z-_);v<a&&(a=v,o=g,s=_),l>e.z!=d>e.z&&e.x<f*(e.z-l)/p+r&&(c=!c)}if(!c&&a>=t)continue;let l=c?-1:1,u=a||1e-6,d=l*(e.x-o)/u,f=l*(e.z-s)/u;e.x=o+d*t,e.z=s+f*t,n=[d,f]}return n}},e9=class{actif=!0;c=null;sortie;moteur;gm;filtre;bruit;crisse;reveille(){try{let e=navigator.audioSession;if(e&&(e.type=`playback`),!this.c){let e=this.c=new AudioContext;this.sortie=e.createGain(),this.sortie.connect(e.destination),this.bruit=e.createBuffer(1,e.sampleRate,e.sampleRate);let t=this.bruit.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;this.moteur=e.createOscillator(),this.moteur.type=`sawtooth`,this.filtre=e.createBiquadFilter(),this.filtre.type=`lowpass`,this.gm=e.createGain(),this.gm.gain.value=0,this.moteur.connect(this.filtre).connect(this.gm).connect(this.sortie),this.moteur.start();let n=e.createBufferSource();n.buffer=this.bruit,n.loop=!0;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.value=1900,r.Q.value=3,this.crisse=e.createGain(),this.crisse.gain.value=0,n.connect(r).connect(this.crisse).connect(this.sortie),n.start()}this.regle(),this.c.resume()}catch{this.c=null}}regle(){this.c&&(this.sortie.gain.value=this.actif?.5:0)}tourne(e,t,n,r){if(!this.c)return;let i=this.c.currentTime;this.moteur.frequency.setTargetAtTime(48+Math.abs(e)*5.5,i,.05),this.filtre.frequency.setTargetAtTime(t?900:420,i,.08),this.gm.gain.setTargetAtTime(r?t?.13:.07:0,i,.06),this.crisse.gain.setTargetAtTime(r&&n?.16:0,i,.04)}note(e,t=.12,n=`square`,r=e,i=.18,a=0){if(!this.c)return;let o=this.c.currentTime+a,s=this.c.createOscillator(),c=this.c.createGain();s.type=n,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(r,o+t),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(.001,o+t),s.connect(c).connect(this.sortie),s.start(o),s.stop(o+t)}souffle(e,t,n){if(!this.c)return;let r=this.c.currentTime,i=this.c.createBufferSource(),a=this.c.createBiquadFilter(),o=this.c.createGain();i.buffer=this.bruit,a.type=`lowpass`,a.frequency.setValueAtTime(t,r),a.frequency.exponentialRampToValueAtTime(120,r+e),o.gain.setValueAtTime(n,r),o.gain.exponentialRampToValueAtTime(.001,r+e),i.connect(a).connect(o).connect(this.sortie),i.start(r),i.stop(r+e)}},t9=class{angle=0;recu=0;refuse=!1;ecoute=!1;lit=e=>{if(e.beta===null||e.gamma===null)return;let t=screen.orientation?.angle??((window.orientation??0)+360)%360;this.angle+=(function(e,t,n){let r=Math.PI/180,i=e*r,a=t*r,o=n*r,s=-Math.cos(i)*Math.sin(a),c=Math.sin(i),l=s*Math.cos(o)-c*Math.sin(o),u=s*Math.sin(o)+c*Math.cos(o);return Math.atan2(-l,Math.max(u,.35))/r}(e.beta,e.gamma,t)-this.angle)*.45,this.recu++};async demande(){this.refuse=!1;let e=window.DeviceOrientationEvent;if(!e)return!1;if(e.requestPermission)try{if(await e.requestPermission()!==`granted`)return this.refuse=!0,!1}catch{return this.refuse=!0,!1}this.ecoute||=(window.addEventListener(`deviceorientation`,this.lit),!0);let t=this.recu;for(let e=0;e<30&&this.recu===t;e++)await new Promise(e=>setTimeout(e,50));return this.recu>t}},n9=e=>document.getElementById(e),r9=new _7(cx),i9=new e9,a9=new t9,o9={lit:e=>{try{return localStorage.getItem(`silva-kart:`+e)}catch{return null}},met:(e,t)=>{try{t===null?localStorage.removeItem(`silva-kart:`+e):localStorage.setItem(`silva-kart:`+e,t)}catch{}}},s9=`record:`+cx.id,c9=e=>{let t=Math.floor(e*100+1e-6),n=Math.floor(t/100);return`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)},${String(t%100).padStart(2,`0`)}`},l9=new sx({canvas:n9(`vue`),antialias:!0,stencil:!0,powerPreference:`high-performance`}),u9=new n,d9=new t1(66,1,.3,2400);u9.fog=new t(0xf3f0d8,170,620),u9.add(new s_(0xfffaf0,0xd9c9d6,2));var f9=new i1(0xffeccc,1.35);f9.position.set(-60,80,41),u9.add(f9),u9.add(function(e){let t=new io,n=e.data,r=(e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff)(57710),i=e.n,a=n.demi,o=n.piste.reduce((e,t)=>e+t[0],0)/i,s=n.piste.reduce((e,t)=>e+t[1],0)/i,c=Math.max(0,Math.max(...n.piste.map(e=>Math.hypot(e[0]-o,e[1]-s)))-190),l=(t,n)=>{let r=(t%i+i)%i,a=e.pt(r),o=e.cap[r];return[a[0]-Math.sin(o)*n,a[1]+Math.cos(o)*n]},u=e=>n.piste.map((t,n)=>l(n,e)),d=t=>{let r=e.cap[(t+4)%i]-e.cap[(t-4+i)%i];return Math.atan2(Math.sin(r),Math.cos(r))/(8*n.pas)},f=[new e7,new e7,new e7,new e7,new e7],p=620+c;f[0].quad([o-p,0,s-p],[o+p,0,s-p],[o+p,0,s+p],[o-p,0,s+p],0x9fcf63);let m={farmland:0xf0cf6e,wood:7318354,scrub:8961880,parking:0xa79fb0,pitch:8176218,residential:0xa9d96c};for(let e of[...n.zones].sort((e,t)=>+(t.c===`residential`)-(e.c===`residential`)))e.p.length>3&&f[0].poly(e.p.slice(0,-1),0,m[e.c]??0x98c95e);for(let e=0;e<260;e++){let[e,t]=l(Math.floor(r()*i),(r()<.5?-1:1)*(8+r()*50)),n=1.5+r()*4,a=[];for(let r=0;r<12;r++)a.push([e+Math.cos(r/1.91)*n*1.5,t+Math.sin(r/1.91)*n*.8]);f[0].poly(a,0,r()<.5?9422421:0xb6e27a)}for(let e of[0,1])for(let t of n.rues){let n=[`path`,`footway`,`track`,`cycleway`].includes(t.c),r=t.l/2+(e?0:n?.12:.9),i=[],a=[],o=[],s=[];t.p.forEach((e,n)=>{let c=t.p[Math.max(0,n-1)],l=t.p[Math.min(t.p.length-1,n+1)],u=Math.atan2(l[1]-c[1],l[0]-c[0]),d=t=>[e[0]-Math.sin(u)*t,e[1]+Math.cos(u)*t];i.push(d(-r)),a.push(d(r)),o.push(d(-r-.13)),s.push(d(r+.13))}),e||f[1].ruban(o,s,$.prune),f[1+e].ruban(i,a,n?0xecd5a2:e?8748176:0xeadfd2)}let h=(e,t,n,r)=>r.ruban(u(e-n),u(e+n),t,!0);h(0,$.prune,a+1.98,f[3]),h(0,0xf0e4d6,a+1.82,f[3]);for(let t of[-1,1])for(let n=0;n<i;n+=2){let r=l(n,t*(a+.3)),i=l(n,t*(a+1.82)),o=e.cap[n];f[3].quad([r[0]-Math.cos(o)*.04,0,r[1]-Math.sin(o)*.04],[i[0]-Math.cos(o)*.04,0,i[1]-Math.sin(o)*.04],[i[0]+Math.cos(o)*.04,0,i[1]+Math.sin(o)*.04],[r[0]+Math.cos(o)*.04,0,r[1]+Math.sin(o)*.04],0xc9b8ab)}h(0,$.prune,a+.32,f[3]),h(0,7695490,a+.1,f[3]);for(let e of[-1,1])h(e*2.1,8287627,.7,f[3]);for(let t=0;t<34;t++){let t=Math.floor(r()*i),n=(r()-.5)*7,a=1+r()*1.6;f[3].quad(...[[0,-.6],[a,-.75],[a*.9,.7],[.15,.6]].map(([r,i])=>{let a=l(t,n+i),o=e.cap[t];return[a[0]+Math.cos(o)*r,0,a[1]+Math.sin(o)*r]}),6905974)}for(let e=0;e<40;e++){let e=Math.floor(r()*i),t=(r()-.5)*8,n=[],a=[];for(let i=0;i<4;i++)n.push(l(e,t)),a.push(l(e,t+.09)),e++,t+=(r()-.5)*1.2;f[3].ruban(n,a,5063257)}for(let e=0;e<i/40;e++){let t=l(20+e*39,e%2?1.3:-1.6);for(let[e,n]of[[.62,$.prune],[.52,9932195],[.36,$.prune],[.29,9932195]]){let r=[];for(let n=0;n<18;n++)r.push([t[0]+Math.cos(n/2.865)*e,t[1]+Math.sin(n/2.865)*e]);f[4].poly(r,0,n)}}for(let e of[-1,1])h(e*(a-.3),$.creme,.13,f[4]),h(e*(a+.3),e=>Math.abs(d(e))>.028?$.prune:null,.56,f[4]),h(e*(a+.3),e=>Math.abs(d(e))>.028?e%2?$.corail:0xffffff:null,.42,f[4]);h(0,e=>e%4<2&&Math.abs(d(e))<.05?$.creme:null,.13,f[4]);for(let[t]of n.noms.slice(1,4))for(let n=-4;n<=4;n++){let r=t+12,a=l(r,n-.27),o=l(r,n+.27),s=e.cap[r%i];f[4].quad([a[0],0,a[1]],[o[0],0,o[1]],[o[0]+Math.cos(s)*3,0,o[1]+Math.sin(s)*3],[a[0]+Math.cos(s)*3,0,a[1]+Math.sin(s)*3],$.creme)}let g=e.pt(0),_=e.cap[0],v=(e,t)=>[g[0]+Math.cos(_)*e-Math.sin(_)*t,0,g[1]+Math.sin(_)*e+Math.cos(_)*t];for(let e=0;e<3;e++)for(let t=0;t<10;t++)f[4].quad(v(e,t-a),v(e+1,t-a),v(e+1,t+1-a),v(e,t+1-a),(e+t)%2?$.prune:$.creme);for(let e of n.zones.filter(e=>e.c===`pitch`)){let t=e.p,n=t.reduce((e,t)=>e+t[0],0)/t.length,r=t.reduce((e,t)=>e+t[1],0)/t.length,i=e=>t.map(t=>[n+(t[0]-n)*e,r+(t[1]-r)*e]);f[1].ruban(i(.94),i(.91),0xffffff)}f.forEach((e,n)=>{let r=new X(e.geo(),new lu({vertexColors:!0,depthWrite:!1}));r.renderOrder=-12+n,r.frustumCulled=!1,t.add(r)});let y=[],b=new Map;for(let t of n.batiments){let n=e.projette(t.p[0][0],t.p[0][1]),i=e.pt(n.i),a=`${Math.floor(t.p[0][0]/110)},${Math.floor(t.p[0][1]/110)}`;b.has(a)||b.set(a,{m:new e7,o:{gros:[],fin:[]}});let o=b.get(a);o7(o.m,o.o,y,t,r,Math.hypot(i[0]-t.p[0][0],i[1]-t.p[0][1])<62,i)}let x=p5(null);for(let{m:e,o:n}of b.values())t.add(new X(e.geo(),x),g5(n.gros,.13,!0)),n.fin.length&&t.add(g5(n.fin,.065,!0));let S=(t,r,i)=>{let o=e.projette(t,r),s=e.pt(o.i);return Math.hypot(t-s[0],r-s[1])>a+2+i*.6&&((e,t)=>Math.min(...n.rues.map(n=>n.p.slice(1).reduce((r,i,a)=>{let o=n.p[a],s=i[0]-o[0],c=i[1]-o[1],l=Math.max(0,Math.min(1,((e-o[0])*s+(t-o[1])*c)/(s*s+c*c||1)));return Math.min(r,Math.hypot(e-o[0]-l*s,t-o[1]-l*c))},1e9))))(t,r)>3+i*.5&&!e.repousse({x:t,z:r},i)},C=(e,t,n=2)=>{let r=new e7,i=(e,t,n,i,a,o,s)=>{let c=(e.index?e.toNonIndexed():e).getAttribute(`position`);for(let e=0;e<c.count;e+=3){let l=[0,1,2].map(t=>[c.getX(e+t)*n+a,c.getY(e+t)*i+o,c.getZ(e+t)*n+s]);r.tri(l[0],l[1],l[2],t,[l[0][0]+l[1][0]+l[2][0]-3*a,l[0][1]+l[1][1]+l[2][1]-3*o,l[0][2]+l[1][2]+l[2][2]-3*s])}};t&&i(new _f(t[0],t[1],t[2],8),0x9a6244,1,1,0,t[2]/2,0);let a=r.p.length;for(let[t,r,a,o,s,c]of e)i(new mm(1,n),c,o,s,t,r,a);let o=a;for(let[t,i,a,s,c]of e)for(let e=0;e<60*(n+1)**2;e++,o+=3){let e=new q((r.p[o]-t)/s,(r.p[o+1]-i)/c,(r.p[o+2]-a)/s).normalize();r.n[o]=e.x,r.n[o+1]=e.y,r.n[o+2]=e.z}return r.geo()},w=[{g:C([[0,2.9,0,1.55,1.35,6532427],[.85,2.5,.35,.95,.85,6532427],[-.8,2.55,-.3,1,.85,5807941],[.15,3.85,.1,1.05,.9,7914071]],[.2,.3,2]),l:[],k:1.5},{g:C([[0,2.1,0,.95,1.2,5018720],[0,3.5,0,.78,1.2,5743464],[0,4.7,0,.5,.9,6730613]],[.16,.24,1.2]),l:[],k:1.1},{g:C([[0,2.7,0,1.4,1.2,0xf0a33a],[.6,3.4,.2,.9,.8,0xf6b93b],[-.7,3.1,-.2,.85,.8,0xe88f35]],[.19,.28,2]),l:[],k:1.4},{g:C([[0,.45,0,.72,.6,6532427],[.6,.35,.1,.52,.45,7914071],[-.55,.35,0,.5,.42,5807941]],null,1),l:[],k:.6},{g:C([[0,2.9,0,1.55,1.35,6532427],[.5,3.7,.1,1.05,.95,7914071]],[.2,.3,2],1),l:[],k:1.5}],T=[];for(let[t,i]of n.arbres){let n=e.pt(e.projette(t,i).i),a=Math.hypot(n[0]-t,n[1]-i),o=r();!S(t,i,1.6)||a>45&&o<.5||(T.push([t,i]),w[a>24?4:o<.7?0:o<.88?1:2].l.push([t,i,.75+r()*.55]))}for(let e=0;!n.arbres.length&&e<4.4*i&&T.length<.83*i;e++){let[e,t]=l(Math.floor(r()*i),(r()<.5?-1:1)*(9+r()*r()*75)),n=r(),a=w[n<.55?0:n<.8?1:2];S(e,t,2.3)&&T.every(n=>Math.hypot(n[0]-e,n[1]-t)>4.5)&&(T.push([e,t]),a.l.push([e,t,.8+r()*.6]))}for(let t of n.batiments)t.p.forEach((n,i)=>{let a=t.p[(i+1)%t.p.length],o=Math.hypot(a[0]-n[0],a[1]-n[1]);if(!(o<5||r()<.45))for(let t of[-1,1]){let i=r()<.5?.08:.92,s=n[0]+(a[0]-n[0])*i+t*(a[1]-n[1])*.95/o,c=n[1]+(a[1]-n[1])*i-t*(a[0]-n[0])*.95/o,l=e.pt(e.projette(s,c).i);Math.hypot(l[0]-s,l[1]-c)<48&&S(s,c,.6)&&w[3].l.push([s,c,.8+r()*.5])}});for(let e=0;e<130;e++){let t=e/130*Math.PI*2,n=320+c+r()*60;w[4].l.push([o+Math.cos(t)*n,s+Math.sin(t)*n,3.4+r()*2])}let E=new ui,D=new or,O=new q(0,1,0),ee=new q,k=new q,A=new tf(new gf(1,14).rotateX(-Math.PI/2),new lu,w.reduce((e,t)=>e+t.l.length,0)),te=0;for(let e of w){let n=new Map;for(let t of e.l){let e=`${Math.floor(t[0]/130)},${Math.floor(t[1]/130)}`;n.set(e,[...n.get(e)??[],t])}for(let i of n.values()){let n=new tf(e.g,p5(null),i.length),a=new tf(e.g,m5(e.g,.065),i.length);i.forEach((t,i)=>{E.compose(ee.set(t[0],0,t[1]),D.setFromAxisAngle(O,r()*6.3),k.set(t[2],t[2]*(.92+r()*.25),t[2])),n.setMatrixAt(i,E),a.setMatrixAt(i,E),A.setMatrixAt(te++,E.compose(ee.set(t[0]+t7[0]*t[2]*e.k,0,t[1]+t7[1]*t[2]*e.k),D.identity(),k.set(t[2]*e.k*1.25,1,t[2]*e.k)))}),n.computeBoundingSphere(),a.computeBoundingSphere(),t.add(n,a)}}let j=new lu({color:3350602,transparent:!0,opacity:.26,depthWrite:!1,side:2,stencilWrite:!0,stencilRef:0,stencilFunc:514,stencilZPass:7682}),M=new X(new dl().setAttribute(`position`,new hc(y,3)),j);A.material=j;for(let e of[M,A])e.frustumCulled=!1,e.renderOrder=-6,t.add(e);let ne=new e7,N=(e,t,n,r)=>{ne.tri([e-.07,0,t],[e+.07,0,t],[e*1.9,r,t],n,[0,1,0]),ne.tri([e,0,t-.07],[e,0,t+.07],[e*1.9,r,t],n,[0,1,0])};N(-.13,0,5214013,.34),N(.02,0,6136647,.5),N(.16,0,5214013,.36);let P=new tf(ne.geo(),new lu({vertexColors:!0,side:2}),900),F=new tf(new mm(.11,1),new lu,260),re=new Y,I=0,L=0;for(let e=0;e<4e3&&I<900;e++){let[e,t]=l(Math.floor(r()*i),(r()<.5?-1:1)*(7.3+r()*r()*26));if(!S(e,t,.3))continue;let n=.8+r()*.8;P.setMatrixAt(I++,E.compose(ee.set(e,0,t),D.setFromAxisAngle(O,r()*6),k.set(n,n,n))),L<260&&r()<.33&&(F.setMatrixAt(L,E.compose(ee.set(e+.2,.32,t),D.identity(),k.set(1,.8,1))),F.setColorAt(L++,re.set([0xffffff,$.corail,$.jaune,0xf7a8b8][Math.floor(r()*4)])))}P.count=I,F.count=L,P.frustumCulled=F.frustumCulled=!1,t.add(P,F);let ie=new lu({color:$.prune}),ae=(e,t,n)=>new lu({map:_5(t,n,e),side:2,transparent:!0}),oe=(e,t,n,r,i=12)=>{e.fillStyle=`#2a1d28`,e.beginPath(),e.roundRect(0,0,t,n,26),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(i,i,t-2*i,n-2*i,16),e.fill()},se=ae(e=>{oe(e,128,128,`#e4572e`),e.strokeStyle=`#fff3e2`,e.lineWidth=23,e.lineCap=e.lineJoin=`round`,e.beginPath(),e.moveTo(48,34),e.lineTo(80,64),e.lineTo(48,94),e.stroke()},128,128),R=new eh(.42,.2,10,18).rotateX(Math.PI/2),ce=[],le=-99;for(let n=0;n<i;n++){let i=d(n);if(Math.abs(i)<.055||n-le<3)continue;let[o,s]=l(n,-Math.sign(i)*(a+2.6));if(e.repousse({x:o,z:s},.9))continue;le=n;let c=new X(new gm(1.7,1.7),se),u=e.pt(n-11);c.position.set(o,1.85,s),c.lookAt(u[0],1.85,u[1]),i<0&&(c.scale.x=-1),t.add(c);for(let e=0;e<3;e++)ce.push(new ui().makeTranslation(o+(r()-.5)*.12,.2+e*.36,s+(r()-.5)*.12))}let ue=new tf(R,p5(0xffffff),ce.length),de=new tf(R,m5(R,.045),ce.length);ce.forEach((e,t)=>{ue.setMatrixAt(t,e),de.setMatrixAt(t,e),ue.setColorAt(t,re.set(t%3==1?$.creme:5523034))}),ue.frustumCulled=de.frustumCulled=!1,t.add(ue,de);let fe=new Set;for(let[r,i]of n.noms){if(fe.has(i))continue;fe.add(i);let n=r+9,o=[1,-1].find(t=>{let[r,i]=l(n,t*(a+2.7));return!e.repousse({x:r,z:i},1.6)});if(!o)continue;let s=new X(new gm(3.8,.95),ae(e=>{oe(e,512,128,`#2d62a8`),e.strokeStyle=`#fff`,e.lineWidth=5,e.beginPath(),e.roundRect(21,21,470,86,10),e.stroke(),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`800 52px "Avenir Next", Arial`,e.fillText(i,256,68,440)},512,128)),c=new io;s.position.y=2.3,c.add(s);for(let e of[-1.4,1.4]){let t=h5(new _f(.07,.07,2.7,8),$.creme,.035);t.position.set(e,1.35,-.12),c.add(t)}let[u,d]=l(n,o*(a+2.7)),f=e.pt(n-14);c.position.set(u,0,d),c.lookAt(f[0],0,f[1]),t.add(c)}let pe=new io,me=new lu({map:_5(1024,176,e=>{e.fillStyle=`#2a1d28`,e.fillRect(0,0,1024,176),e.fillStyle=`#f6b93b`,e.fillRect(10,10,1004,156),e.fillStyle=`#ffd26e`,e.fillRect(10,10,1004,34);for(let t=0;t<4;t++)for(let n=0;n<5;n++)for(let r of[10,890])e.fillStyle=(t+n)%2?`#2a1d28`:`#fff3e2`,e.fillRect(r+t*31,10+n*31.2,31,31.2);e.font=`italic 900 128px "Avenir Next Condensed", "Arial Narrow", Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=20,e.strokeStyle=`#2a1d28`,e.strokeText(`SILVA KART`,512,95),e.fillStyle=`#fff3e2`,e.fillText(`SILVA KART`,512,95)})}),he=new mf(.5,2.2,12.8),ge=new X(he,[0,1,2,3,4,5].map(e=>e<2?me:ie));ge.add(new X(he,m5(he,.06))),ge.position.y=5.7,pe.add(ge);for(let e of[-6.3,6.3])for(let t=0;t<6;t++){let n=h5(new _f(.34,.34,1.15,14),t%2?$.creme:$.turquoise,.05);n.position.set(0,.57+t*1.15,e),pe.add(n)}pe.position.set(g[0],0,g[1]),pe.rotation.y=-_,t.add(pe);let _e=new _f(.08,.12,5.4,8),et=new _m(.34,14,10),tt=[],nt=new e7,rt=[];for(let t=8;t<i;t+=17){let n=l(t,(t%2*2-1)*(a+1.6));e.repousse({x:n[0],z:n[1]},.5)||tt.push(n)}for(let t of[.07,.17,.27,.37,.55,.65,.75,.85]){let n=Math.round(t*i),r=l(n,-a-1.6),o=l(n,a+1.6);if(e.repousse({x:r[0],z:r[1]},.4)||e.repousse({x:o[0],z:o[1]},.4))continue;tt.push(r,o);let s=e=>[r[0]+(o[0]-r[0])*e,5.35-4*e*(1-e)*.75,r[1]+(o[1]-r[1])*e],c=e.cap[n];for(let e=0;e<13;e++){let t=s(e/13),n=s((e+1)/13),r=s((e+.5)/13);r[1]-=.72,rt.push(...t,...n),nt.tri(t,n,r,[$.corail,$.jaune,$.turquoise,0xffffff][e%4],[-Math.cos(c),0,-Math.sin(c)]),rt.push(...t,...r,...n,...r)}}t.add(new X(nt.geo(),new lu({vertexColors:!0,side:2})),g5(rt,.055));for(let[e,n,r]of[[_e,5917272,2.7],[et,0xffedb8,5.55]]){let i=new tf(e,p5(n),tt.length),a=new tf(e,m5(e,.035),tt.length);tt.forEach((e,t)=>{E.makeTranslation(e[0],r,e[1]),i.setMatrixAt(t,E),a.setMatrixAt(t,E)}),i.frustumCulled=a.frustumCulled=!1,t.add(i,a)}let it=new X(new _m(800+c,24,12),new lu({side:1,fog:!1,depthWrite:!1,map:_5(4,256,e=>{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`#2f9bd8`),t.addColorStop(.34,`#7fd0f0`),t.addColorStop(.49,`#fff0cf`),e.fillStyle=t,e.fillRect(0,0,4,256)})}));it.renderOrder=-20,it.position.set(o,0,s),t.add(it);let at=new _m(1,22,12),ot=(e,n,r,i)=>{let a=new tf(at,n,e.length),o=new tf(at,m5(at,r,!1),e.length);e.forEach((e,t)=>{E.compose(ee.set(...e.p),D.identity(),k.set(...e.s)),a.setMatrixAt(t,E),o.setMatrixAt(t,E),a.setColorAt(t,re.set(e.k))}),a.renderOrder=o.renderOrder=i,a.frustumCulled=o.frustumCulled=!1,t.add(o,a)},st=[],ct=[];for(let e=0;e<22;e++){let t=e/22*Math.PI*2+r()*.12,n=520+c+e%2*70;st.push({p:[o+Math.cos(t)*n,-12,s+Math.sin(t)*n],s:[110+r()*50,46+r()*34,110],k:e%2?9225888:0x9fd486})}for(let e=0;e<11;e++){let t=e*.571+r()*.2,n=125+r()*75,i=15+r()*9;for(let[e,r,a]of[[-1.5,0,.75],[-.4,.45,1.15],[.75,.2,.95],[1.7,-.05,.65]])ct.push({p:[o+Math.cos(t)*(540+c)-Math.sin(t)*e*i,n+r*i,s+Math.sin(t)*(540+c)+Math.cos(t)*e*i],s:[a*i,a*i*.78,a*i],k:0xffffff})}return ot(st,new lu({fog:!1}),.0012,-18),ot(ct,new lu({fog:!1}),.0045,-19),t}(r9));var p9=new a_().load(`./assets/joao_dos.webp`);p9.colorSpace=en;var m9=function(e){let t=new io,n=new io;t.add(n);let r=(e,t,r,i,a=n)=>(e.position.set(t,r,i),a.add(e),e);r(h5(u7(2.05,.16,.86,.07),5917272),0,.3,0);let i=u7(1.15,.42,.84,.17),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=Math.max(0,(a.getX(e)+.3)/.88);a.setZ(e,a.getZ(e)*(1-.42*t)),a.getY(e)>0&&a.setY(e,a.getY(e)*(1-.6*t))}i.computeVertexNormals(),r(h5(i,$.turquoise),.72,.52,0),r(h5(d7(1.05,.105),$.jaune),1.38,.33,0);for(let e of[-1,1])r(h5(u7(.98,.36,.3,.14),$.turquoise),-.02,.48,e*.56),r(new X(u7(.62,.1,.06,.03),p5($.creme)),-.02,.52,e*.715);r(new X(new eh(.19,.04,8,18).rotateY(Math.PI/2).rotateZ(-.5),p5($.prune)),.24,.9,0),r(h5(u7(.18,.5,.78,.085),$.corail),-.62,.66,0),r(h5(u7(.42,.44,1.02,.14),$.turquoise),-.94,.58,0),r(new X(u7(.44,.09,.98,.04),p5($.creme)),-.945,.745,0),r(h5(d7(1.12,.1),$.jaune),-1.2,.34,0),r(new X(new gm(.36,.36).rotateY(-Math.PI/2),new lu({transparent:!0,map:_5(128,128,e=>{e.fillStyle=`#2a1d28`,e.beginPath(),e.arc(64,64,63,0,7),e.fill(),e.fillStyle=`#fff3e2`,e.beginPath(),e.arc(64,64,51,0,7),e.fill(),e.fillStyle=`#2a1d28`,e.font=`italic 900 84px "Avenir Next Condensed", "Arial Narrow", Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`S`,60,69)})})),-1.165,.6,0);let o=new _m(.085,12,8),s=[];for(let e of[-1,1]){let t=h5(o,$.corail,.028);t.scale.x=.5,r(t,-1.15,.62,e*.37),r(h5(new _f(.095,.075,.5,14).rotateZ(Math.PI/2-.45),0xe6dccf,.028),-1.1,.88,e*.3);let n=r(new X(new gf(.07,14).rotateY(-Math.PI/2),new lu({color:$.prune})),-1.33,.985,e*.3);n.rotation.z=-.45;let i=new X(new ep(.17,1,12).rotateZ(Math.PI/2).translate(-.5,0,0),new lu({color:0xff8a2b})),a=new X(new ep(.09,.62,12).rotateZ(Math.PI/2).translate(-.3,0,0),new lu({color:0xffe9a0}));a.scale.set(1,1.1,1.1),i.add(a,new X(i.geometry,m5(i.geometry,.03))),a.renderOrder=1,a.material.depthTest=!1,i.visible=!1,r(i,-1.34,1,e*.3),s.push(i)}let c=[];for(let[e,n,r,i]of[[.92,.66,.31,.3],[.92,-.66,.31,.3],[-.84,.72,.38,.38],[-.84,-.72,.38,.38]]){let a=new io,o=i/2,s=h5(new hm([new K(0,-o),...Array.from({length:11},(e,t)=>{let n=(t/10-.5)*Math.PI;return new K(r*(.68+.32*Math.cos(n)**.7),o*Math.sin(n))}),new K(0,o)],26).rotateX(Math.PI/2),4865352,.03),l=new io;for(let e of[-1,1]){let t=new X(new _f(r*.56,r*.56,.03,16).rotateX(Math.PI/2),p5($.creme));t.position.z=e*(o+.01),l.add(t);for(let t=0;t<3;t++){let n=new X(new mf(r*.95,.055,.02),new lu({color:$.prune}));n.position.z=e*(o+.03),n.rotation.z=t*Math.PI/3,l.add(n)}}a.position.set(e,r,n),a.add(s,l),t.add(a),c.push(a)}let l=new X(new gm(.98,1.96).translate(0,.98,0),new lu({map:e,alphaTest:.5,side:2}));l.position.set(-.36,.52,0),t.add(l);let u=new X(new gf(1,28).rotateX(-Math.PI/2).scale(1.5,1,1.02),new lu({color:$.prune,transparent:!0,opacity:.34,depthWrite:!1}));return u.position.set(.05,.01,.12),u.renderOrder=-5,t.add(u),{g:t,corps:n,roues:c,pilote:l,flammes:s}}(p9);u9.add(m9.g);var h9={bombe:e=>{e.fillStyle=`#2a1d28`,e.beginPath(),e.arc(58,74,42,0,7),e.fill(),e.fillStyle=`#e4572e`,e.beginPath(),e.arc(44,62,9,0,7),e.arc(74,88,9,0,7),e.fill(),e.fillStyle=`#7fe0e6`,e.beginPath(),e.arc(70,58,8,0,7),e.arc(48,92,7,0,7),e.fill(),e.strokeStyle=`#2a1d28`,e.lineWidth=8,e.beginPath(),e.moveTo(84,40),e.quadraticCurveTo(96,18,110,26),e.stroke(),e.fillStyle=`#f6b93b`,e.beginPath(),e.arc(112,24,12,0,7),e.fill()},espresso:e=>{e.lineWidth=8,e.strokeStyle=`#2a1d28`,e.fillStyle=`#e4572e`,e.beginPath(),e.moveTo(24,50),e.lineTo(92,50),e.lineTo(82,104),e.lineTo(34,104),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.arc(96,72,15,-1.4,1.7),e.stroke(),e.beginPath(),e.moveTo(14,114),e.lineTo(106,114),e.stroke(),e.lineWidth=6;for(let t of[42,60,78])e.beginPath(),e.moveTo(t,38),e.quadraticCurveTo(t-10,26,t,14),e.stroke()},bulle:e=>{e.fillStyle=`rgba(127,224,230,.75)`,e.strokeStyle=`#2f7f86`,e.lineWidth=8,e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.stroke(),e.strokeStyle=`#fff`,e.lineWidth=9,e.lineCap=`round`,e.beginPath(),e.arc(64,64,32,3.4,4.6),e.stroke()}},g9=Object.fromEntries(m7.map(e=>{let t=document.createElement(`canvas`);return t.width=t.height=128,h9[e](t.getContext(`2d`)),[e,`url(${t.toDataURL()})`]})),_9=new g7(r9),eS=_9.caisses.map(e=>{let t=function(){let e=_5(128,128,e=>{e.fillStyle=`#f6b93b`,e.fillRect(0,0,128,128),e.fillStyle=`#ffd26e`,e.beginPath(),e.moveTo(0,0),e.lineTo(74,0),e.lineTo(0,74),e.fill(),e.lineJoin=`round`,e.font=`italic 900 104px "Avenir Next Condensed", "Arial Narrow", Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=16,e.strokeStyle=`#2a1d28`,e.strokeText(`S`,60,71),e.fillStyle=`#fff3e2`,e.fillText(`S`,60,71)}),t=u7(1.15,1.15,1.15,.16),n=new X(t,new lu({map:e}));return n.add(new X(t,m5(t,.05))),n}();return t.position.set(e.x,1,e.z),u9.add(t),t}),tS=_9.poubelles.map((e,t)=>{let n=function(e){let t=new io,n=h5(new _f(.54,.43,1.15,16),e,.045);n.position.y=.68,t.add(n);let r=h5(new _m(.6,18,6,0,Math.PI*2,0,Math.PI/2).scale(1,.42,1),e,.045);r.position.y=1.27,r.rotation.z=.1,t.add(r);let i=h5(new eh(.12,.035,6,12,Math.PI),$.creme,.03);i.position.y=1.5,t.add(i);for(let e of[-1,1]){let n=h5(new _m(.15,14,10),0xffffff,.035);n.scale.x=.55,n.position.set(-.47,.92,e*.18);let r=new X(new _m(.06,8,6),new lu({color:$.prune}));r.position.set(-.55,.92,e*.14),t.add(n,r)}return t}([6270554,6129336,$.jaune][t%3]);return n.position.set(e.x,0,e.z),n.rotation.y=-r9.cap[e.i],u9.add(n),n}),nS=new X(new _m(.55,18,12),new fh({color:5978723}));nS.add(new X(nS.geometry,m5(nS.geometry,.05))),nS.visible=!1,u9.add(nS);var rS=new X(new mm(1.75,3),new lu({color:8380646,transparent:!0,opacity:.3,depthWrite:!1}));rS.position.y=.95,rS.visible=!1,m9.g.add(rS);var iS=260,aS=new tf(new mf(1,1,1),new lu,iS);aS.frustumCulled=!1,u9.add(aS);var oS=Array.from({length:iS},()=>({x:0,y:-9,z:0,vx:0,vy:0,vz:0,t:0,T:1,s:.1})),sS=0,cS=new ui,lS=new or,uS=new q,dS=new q,fS=new Y;for(let e=0;e<iS;e++)aS.setColorAt(e,fS.set(0xffffff));function pS(e,t,n,r,i,a,o,s,c){let l=oS[sS];Object.assign(l,{x:e,y:t,z:n,vx:r,vy:i,vz:a,t:o,T:o,s}),aS.setColorAt(sS,fS.set(c)),aS.instanceColor.needsUpdate=!0,sS=(sS+1)%iS}var mS=e=>(Math.random()-.5)*e,hS=[$.corail,$.jaune,$.turquoise,0xffffff,8380646],gS=!1,_S=`accueil`,eC=_9,tC=0,nC=eC.cap,rC=0,iC=0,aC=0,oC=o9.lit(`dir`)??(navigator.maxTouchPoints>0?`volant`:`fleches`),sC=Number(o9.lit(`vif`)??25);i9.actif=o9.lit(`son`)!==`non`;var cC={gaz:!1,frein:!1,derape:!1,objet:!1},lC={gaz:!1,frein:!1,derape:!1,objet:!1},uC=0,dC=[],fC=new Set,pC=null,mC=0,hC=0;function gC(e,t=1.1,n=!1){let r=n9(`message`);r.textContent=e,r.classList.toggle(`gros`,n),aC=performance.now()+t*1e3}function _C(e){if(_S=e,n9(`accueil`).hidden=e!==`accueil`,n9(`menu`).hidden=e!==`pause`,n9(`fin`).hidden=e!==`fin`,n9(`hud`).hidden=e!==`course`,e===`accueil`){let e=o9.lit(s9);n9(`record`).textContent=e?`Ton record : ${c9(Number(e))}`:`Pas encore de record.`,n9(`efface`).hidden=!e}}function ew(){for(let e of[`gaz`,`frein`,`derape`,`objet`])cC[e]=lC[e]=!1;uC=0,fC.clear(),dC.forEach(e=>e.clear()),document.querySelectorAll(`.t.on, #fleches .on`).forEach(e=>e.classList.remove(`on`))}function tw(){eC=new g7(r9,1+Math.floor(Math.random()*1e6)),nC=eC.cap,mC=hC=iC=tC=0,ew(),document.body.classList.toggle(`modefleches`,oC===`fleches`),_C(`course`),gC(`3`,.9,!0),i9.note(440,.15)}async function nw(){i9.reveille(),gS&&(gS=!1,oC=`volant`),n9(`aidevolant`).hidden=!0,oC===`volant`&&!await a9.demande()?(oC=`fleches`,gS=!0,n9(`aidevolant`).hidden=!a9.refuse,aw(),tw(),tC=2.4,gC(`Volant indisponible : flèches`,2.4)):tw()}function rw(){_S===`course`&&eC.phase!==`fini`&&(ew(),_C(`pause`))}n9(`jouer`).onclick=n9(`encore`).onclick=n9(`recommencer`).onclick=()=>void nw(),n9(`pause`).onclick=rw,n9(`reprendre`).onclick=()=>{i9.reveille(),_C(`course`),tC=1,gC(`Prêt ?`,1)},n9(`quitter`).onclick=n9(`sortir`).onclick=()=>{eC=new g7(r9),_C(`accueil`)};var iw=0;function aw(){document.querySelectorAll(`input[name=dir]`).forEach(e=>e.checked=e.value===oC),document.querySelectorAll(`input[name=vif]`).forEach(e=>e.checked=Number(e.value)===sC),n9(`vif`).hidden=oC!==`volant`,n9(`son`).textContent=`Son : ${i9.actif?`oui`:`non`}`}n9(`efface`).onclick=()=>{performance.now()-iw>4e3?(iw=performance.now(),n9(`efface`).textContent=`Toucher encore pour effacer`):(o9.met(s9,null),n9(`efface`).textContent=`Effacer mon record`,_C(`accueil`))},n9(`son`).onclick=()=>{i9.actif=!i9.actif,o9.met(`son`,i9.actif?`oui`:`non`),i9.regle(),aw()},document.querySelectorAll(`input[name=dir]`).forEach(e=>e.onchange=()=>{oC=e.value,gS=!1,o9.met(`dir`,oC),aw()}),document.querySelectorAll(`input[name=vif]`).forEach(e=>e.onchange=()=>{sC=Number(e.value),o9.met(`vif`,e.value)}),document.querySelectorAll(`[data-k]`).forEach(e=>{let t=e.dataset.k,n=new Set;dC.push(n),e.addEventListener(`pointerdown`,r=>{r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}n.add(r.pointerId),cC[t]=lC[t]=!0,e.classList.add(`on`)});for(let r of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(r,r=>{n.delete(r.pointerId),n.size||(cC[t]=!1,e.classList.remove(`on`))})});{let e=n9(`fleches`),[t,n]=e.querySelectorAll(`span`),r=r=>{let i=e.getBoundingClientRect();uC=r.clientX<i.left+i.width/2?-1:1,t.classList.toggle(`on`,uC<0),n.classList.toggle(`on`,uC>0)};e.addEventListener(`pointerdown`,t=>{t.preventDefault();try{e.setPointerCapture(t.pointerId)}catch{}r(t)}),e.addEventListener(`pointermove`,e=>{uC&&r(e)});for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,()=>{uC=0,t.classList.remove(`on`),n.classList.remove(`on`)})}var ow=[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`,`KeyX`,`ShiftLeft`];addEventListener(`keydown`,e=>{_S===`course`&&ow.includes(e.code)&&(e.preventDefault(),fC.add(e.code)),e.code===`Escape`&&(_S===`course`?rw():_S===`pause`&&n9(`reprendre`).click())}),addEventListener(`keyup`,e=>fC.delete(e.code)),addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault()),addEventListener(`blur`,rw),document.addEventListener(`visibilitychange`,()=>{document.hidden&&rw()});var sw=0;function cw(){if(pC)return pC(eC);let e=+!!fC.has(`ArrowRight`)-!!fC.has(`ArrowLeft`)||uC||(oC===`volant`?function(e,t){let n=Math.abs(e)-2.5;return n<=0?0:Math.sign(e)*Math.min(1,n/(t-2.5))**1.2}(a9.angle,sC):0);sw=e;let t=oC===`fleches`&&eC.phase!==`decompte`&&!fC.size,n={dir:e,gaz:cC.gaz||lC.gaz||fC.has(`ArrowUp`)||t,frein:cC.frein||lC.frein||fC.has(`ArrowDown`),derape:cC.derape||lC.derape||fC.has(`Space`),objet:cC.objet||lC.objet||fC.has(`KeyX`)||fC.has(`ShiftLeft`)};return lC.gaz=lC.frein=lC.derape=lC.objet=!1,n}function lw(e){let t=eC;for(let n of e)switch(n){case`bip`:gC(String(Math.ceil(-t.t)),.9,!0),i9.note(440,.15);break;case`go`:gC(`Partez !`,.9,!0),i9.note(880,.4);break;case`canon`:gC(`Départ canon !`,1.3),i9.souffle(.8,3e3,.4);break;case`palier1`:i9.note(620,.08);break;case`palier2`:i9.note(930,.1);break;case`turbo`:i9.souffle(.6,2600,.35);break;case`espresso`:gC(`Espresso !`),i9.souffle(1,3400,.4),i9.note(300,.5,`sawtooth`,1200,.1);break;case`bulle`:gC(`Bulle !`),i9.note(500,.35,`sine`,1100);break;case`caisse`:i9.note(700,.07),i9.note(1050,.12,`square`,1050,.18,.07);for(let e=0;e<10;e++)pS(t.x,1,t.z,mS(9),3+Math.random()*4,mS(9),.6,.16,$.jaune);break;case`lance`:i9.note(240,.3,`triangle`,700);break;case`boum`:rC=.5,i9.souffle(.9,1400,.8),i9.note(150,.5,`sine`,40,.5);for(let e=0;e<110;e++)pS(t.boum.x,.8,t.boum.z,mS(24),4+Math.random()*12,mS(24),1+Math.random()*.6,.26,hS[e%5]);gC(t.boum.touches>1?`${t.boum.touches} poubelles !`:t.boum.touches?`Boum !`:`Raté !`);break;case`poubelle`:rC=.35,gC(`Poubelle !`,.8),i9.souffle(.35,900,.6);for(let e=0;e<26;e++)pS(t.x,.8,t.z,mS(12),3+Math.random()*6,mS(12),.9,.2,hS[e%5]);break;case`poc`:i9.note(520,.15,`sine`,180,.3);for(let e=0;e<20;e++)pS(t.x,.8,t.z,mS(14),4+Math.random()*6,mS(14),.9,.2,hS[e%5]);break;case`choc`:rC=.3,i9.souffle(.25,700,.6);break;case`secours`:gC(`Remis en piste`),nC=t.cap;break;case`coupe`:gC(`Virage coupé : on recule !`,1.8),i9.note(300,.3,`square`,150),nC=t.cap;break;case`tour`:gC(t.tour===p7.tours?`Dernier tour !`:`Tour en ${c9(t.tours.at(-1))}`,1.6),i9.note(660,.1),i9.note(990,.2,`square`,990,.18,.1);break;case`fini`:uw()}}function uw(){let e=eC.total,t=Number(o9.lit(s9))||0,n=!t||e<t;n&&o9.met(s9,String(e)),[523,659,784,1047].forEach((e,t)=>i9.note(e,.22,`square`,e,.16,t*.13)),gC(`Arrivée !`,1.8,!0),iC=2,n9(`fintitre`).textContent=n&&t?`Record battu !`:n?`Premier record !`:`Arrivée !`,n9(`fintemps`).textContent=c9(e),n9(`findetail`).textContent=`Tours : ${eC.tours.map(c9).join(` · `)}`,n9(`finenvie`).textContent=n?t?`${(t-e).toFixed(2).replace(`.`,`,`)} s de mieux qu’avant.`:`À battre dès la prochaine course.`:`Il te manque ${(e-t).toFixed(2).replace(`.`,`,`)} s pour battre ton record.`}var dw=n9(`mini`).getContext(`2d`),fw=cx.piste.map(e=>e[0]),pw=cx.piste.map(e=>e[1]),mw=(Math.min(...fw)+Math.max(...fw))/2,hw=(Math.min(...pw)+Math.max(...pw))/2,gw=205/Math.max(Math.max(...fw)-Math.min(...fw),Math.max(...pw)-Math.min(...pw)),_w=new Path2D;cx.piste.forEach((e,t)=>_w[t?`lineTo`:`moveTo`](120+(e[0]-mw)*gw,120+(e[1]-hw)*gw)),_w.closePath();var eT=(e,t)=>{let n=n9(e);n.textContent!==t&&(n.textContent=t)},tT=performance.now(),nT=0,rT=Math.min(devicePixelRatio,2),iT=0;function aT(e){requestAnimationFrame(aT);let t=Math.min(.1,(e-tT)/1e3);if(tT=e,_S===`course`){if(tC>0)tC-=t,nT=0,tC<=0&&eC.t<=-p7.decompte&&gC(`3`,.9,!0);else{for(mC++,hC+=t,nT+=t;nT>=f7;)nT-=f7,lw(eC.pas(cw()));iC>0&&(iC-=t)<=0&&(n9(`fluide`).textContent=`Fluidité : ${Math.round(mC/Math.max(.01,hC))} images/s.`,ew(),_C(`fin`))}gS&&!a9.refuse&&a9.recu>0&&(gS=!1,oC=`volant`,aw(),document.body.classList.remove(`modefleches`),gC(`Volant prêt`,1.4)),(iT=t>1/26?iT+t:Math.max(0,iT-t*2))>1.5&&rT>1&&(rT=Math.max(1,rT-.5),iT=0,oT())}{let n=_S===`pause`||tC>0?0:t,r=e,i=eC,a=_S===`course`;m9.g.position.set(i.x,0,i.z),m9.g.rotation.y=-i.cap,m9.corps.rotation.y=-i.biais,m9.corps.rotation.x=i.biais*.16,m9.corps.position.y=a?Math.sin(r/38)*.008*(1+Math.abs(i.v)/14):0,m9.roues.forEach((e,t)=>{e.rotation.y=-i.biais-(t<2?i.braque*.42:0),e.children[1].rotation.z-=i.v*n*3});let o=i.turbo>0;for(let e of m9.flammes)e.visible=o,e.scale.set(.8+Math.random()*.8,1,1);if(rS.visible=i.bulle>0&&(i.bulle>1.5||Math.floor(r/110)%2==0),i.caisses.forEach((e,t)=>{eS[t].visible=e.absent<=0,eS[t].rotation.y=r/700+t,eS[t].position.y=1.05+Math.sin(r/420+t)*.12}),i.poubelles.forEach((e,t)=>{tS[t].visible=e.absent<=0}),nS.visible=!!i.bombe,i.bombe&&(nS.position.set(i.bombe.x,.7+Math.abs(Math.sin(r/90))*.9,i.bombe.z),nS.rotation.x=r/100),a&&n>0){let e=e=>{let t=i.cap+i.biais;return[i.x-Math.cos(t)*.9-Math.sin(t)*e,i.z-Math.sin(t)*.9+Math.cos(t)*e]};if(i.derive)for(let t of[-.7,.7]){let[n,r]=e(t);pS(n,.15,r,mS(4),1.5+Math.random()*2.5,mS(4),.35,i.palier?.15:.24,i.palier===2?$.corail:i.palier===1?5628138:0xe8e0d6)}else if(i.horsRoute&&Math.abs(i.v)>3){let[t,n]=e(mS(1.4));pS(t,.1,n,mS(3),2+Math.random()*2,mS(3),.4,.15,7315288)}}oS.forEach((e,t)=>{e.t>0&&(e.t-=n,e.vy-=14*n,e.x+=e.vx*n,e.y=Math.max(.05,e.y+e.vy*n),e.z+=e.vz*n);let r=e.t>0?e.s*Math.min(1,e.t/e.T*2):0;aS.setMatrixAt(t,cS.compose(uS.set(e.x,e.y,e.z),lS.setFromAxisAngle(dS.set(.6,.8,0),e.t*9),dS.set(r,r,r)))}),aS.instanceMatrix.needsUpdate=!0;let s=Math.atan2(Math.sin(i.cap-nC),Math.cos(i.cap-nC));nC+=s*Math.min(1,n*5.5),rC=Math.max(0,rC-n);let c=_S===`accueil`?i.cap+.62+Math.sin(r/4e3)*.14:nC,l=_S===`accueil`?4.6:5.4,u=_S===`accueil`?1.7:2.7;d9.position.set(i.x-Math.cos(c)*l+mS(rC*.5),u+mS(rC*.5),i.z-Math.sin(c)*l);let d=_S===`accueil`||_S===`fin`||_S===`pause`?-1.9:0;d9.lookAt(i.x+Math.cos(c)*5-Math.sin(c)*d,1.15,i.z+Math.sin(c)*5+Math.cos(c)*d);let f=66+(o?12:0)+Math.max(0,i.v)*.25;if(d9.fov+=(f-d9.fov)*Math.min(1,n*6),d9.updateProjectionMatrix(),m9.pilote.rotation.set(0,Math.atan2(d9.position.x-i.x,d9.position.z-i.z)+i.cap,0),m9.pilote.rotateZ(-i.biais*.45-i.braque*.06),a){eT(`tour`,`Tour ${i.tour}/${p7.tours}`),eT(`chrono`,c9(i.total)),n9(`vitesse`).firstElementChild.textContent=String(Math.round(Math.abs(i.v)*3.6)),n9(`volant`).firstElementChild.style.transform=`translateX(${sw*53}px)`;let e=n9(`objet`),t=i.objet?g9[i.objet]:`none`;e.dataset.o!==String(i.objet)&&(e.dataset.o=String(i.objet),e.style.backgroundImage=t,e.parentElement.classList.toggle(`plein`,!!i.objet),e.parentElement.setAttribute(`aria-label`,i.objet?`Utiliser : ${i.objet}`:`Pas d’objet`));let n=document.querySelector(`.derape`);n.classList.toggle(`p1`,i.palier===1),n.classList.toggle(`p2`,i.palier===2),dw.clearRect(0,0,240,240),dw.lineJoin=`round`,dw.strokeStyle=`#2A1D28`,dw.lineWidth=24,dw.stroke(_w),dw.strokeStyle=`#FFF3E2`,dw.lineWidth=11,dw.stroke(_w),dw.fillStyle=`#E4572E`,dw.strokeStyle=`#2A1D28`,dw.lineWidth=6,dw.beginPath(),dw.arc(120+(eC.x-mw)*gw,120+(eC.z-hw)*gw,14,0,7),dw.fill(),dw.stroke(),i.envers&&gC(`Demi-tour !`,.2),r>aC&&eT(`message`,``)}i9.tourne(i.v,cC.gaz||oC===`fleches`,!!i.derive,a&&tC<=0),l9.render(u9,d9)}}function oT(){let e=innerWidth,t=innerHeight,n=t>e;n9(`debout`).hidden=!n,n&&rw(),l9.setPixelRatio(rT),l9.setSize(e,t,!1),d9.aspect=e/t,d9.updateProjectionMatrix()}addEventListener(`resize`,oT),addEventListener(`orientationchange`,()=>setTimeout(oT,300)),aw(),_C(`accueil`),oT(),requestAnimationFrame(aT),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`),Object.assign(window,{__kart:{get etat(){return _S},get course(){return eC},get mode(){return oC},volant:a9,touches:cw,rendu:l9,scene:u9,pilote:e=>{pC=e},avance:e=>{for(let t=0;t<e;t++)lw(eC.pas(cw()))}}});