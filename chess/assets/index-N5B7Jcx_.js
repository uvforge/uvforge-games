(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{d:`Kuttimaa`,s:`குட்டிமா`},{d:`Chellakutty`,s:`செல்லக்குட்டி`},{d:`Thangam`,s:`தங்கம்`},{d:`Chellam`,s:`செல்லம்`},{d:`Kannamma`,s:`கண்ணம்மா`,for:`girl`},{d:`Ammu`,s:`அம்மு`,for:`girl`},{d:`Pattu`,s:`பட்டு`,for:`girl`},{d:`Kanna`,s:`கண்ணா`,for:`boy`},{d:`Raja`,s:`ராஜா`,for:`boy`},{d:`Singakutty`,s:`சிங்கக்குட்டி`,for:`boy`}],t=(e,t)=>t===`girl`?e.replace(/ da(?=[!.,])/g,` ma`).replace(/ டா(?=[!.,])/g,` மா`).replace(/ bro(?=[!.,])/g,` champ`):e,n=e=>e.replace(/^\{[np]\}, /,``).replace(/,? \{[np]\}/g,``),r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,ee=1029,te=1030,ne=1031,j=1033,re=33776,M=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,N=36286,ut=2300,dt=2301,ft=2302,P=2303,pt=2400,F=2401,mt=2402,ht=3200,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,I=35048,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function L(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tt(){let e=L(`canvas`);return e.style.display=`block`,e}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function B(...e){let t=e.join(` `);t in Et||(Et[t]=!0,R(...e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=1234567,cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function dn(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log2(e))}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:cn,RAD2DEG:ln,generateUUID:un,clamp:dn,euclideanModulo:fn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pn,damp:function(e,t,n,r){return pn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sn=e);let t=sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cn},radToDeg:function(e){return e*ln},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:mn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_n,denormalize:gn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new H,xn=new yn,Sn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return B(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cn.makeScale(e,t)),this}rotate(e){return B(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cn.makeRotation(-e)),this}translate(e,t){return B(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new Sn,wn=new Sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tn=new Sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),En=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nr,rr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=L(`canvas`)),nr.width=e.width,nr.height=e.height;let t=nr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=L(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(er(t[e]/255)*255):t[e]=er(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ir=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(or(r[t].image)):e.push(or(r[t]))}else e=or(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function or(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var sr=0,cr=new H,lr=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=un(),this.name=``,this.source=new ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cr).x}get height(){return this.source.getSize(cr).y}get depth(){return this.source.getSize(cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null,lr.DEFAULT_MAPPING=300,lr.DEFAULT_ANISOTROPY=1;var ur=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this.w=dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this.w=dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ur(0,0,e,t),this.scissorTest=!1,this.viewport=new ur(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},hr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(r[0],r[1],r[2]).length(),o=gr.set(r[4],r[5],r[6]).length(),s=gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_r.copy(this);let c=1/a,l=1/o,u=1/s;return _r.elements[0]*=c,_r.elements[1]*=c,_r.elements[2]*=c,_r.elements[4]*=l,_r.elements[5]*=l,_r.elements[6]*=l,_r.elements[8]*=u,_r.elements[9]*=u,_r.elements[10]*=u,t.setFromRotationMatrix(_r),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new H,_r=new hr,vr=new H(0,0,0),yr=new H(1,1,1),br=new H,xr=new H,Sr=new H,Cr=new hr,wr=new yn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new H,ni=new yn,ri=new hr,ii=new H,ai=new H,oi=new H,si=new yn,ci=new H(1,0,0),li=new H(0,1,0),ui=new H(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=!0,gi=!0,_i=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Tr,r=new yn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hr},normalMatrix:{value:new Sn}}),this.matrix=new hr,this.matrixWorld=new hr,this.matrixAutoUpdate=hi,this.matrixWorldAutoUpdate=gi,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return B(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){B(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return B(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){B(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi=e}};_i.DEFAULT_UP=new H(0,1,0);var vi=class extends _i{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yi={type:`move`},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Si={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function wi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=fn(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wi(i,r,e+1/3),this.g=wi(i,r,e),this.b=wi(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=xi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return En.workingToColorSpace(Ti.copy(this),e),Math.round(dn(Ti.r*255,0,255))*65536+Math.round(dn(Ti.g*255,0,255))*256+Math.round(dn(Ti.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,i=Ti.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=gt){En.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ci),Si.s===0&&(Si.h=Ci.h),Ci.s===0&&(Ci.h=Si.h);let n=pn(Si.h,Ci.h,t),r=pn(Si.s,Ci.s,t),i=pn(Si.l,Ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new U;U.NAMES=xi;var Ei=class extends _i{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new H,ca=new H,la=new H,ua=new ur,da=new ur,fa=new ur,pa=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ea.subVectors(e,t),r.cross(ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ea.subVectors(r,t),ta.subVectors(n,t),na.subVectors(e,t);let a=ea.dot(ea),o=ea.dot(ta),s=ea.dot(na),c=ta.dot(ta),l=ta.dot(na),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ra)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ra.x),s.addScaledVector(a,ra.y),s.addScaledVector(o,ra.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,i.x),a.addScaledVector(da,i.y),a.addScaledVector(fa,i.z),a}static isFrontFacing(e,t,n,r){return ea.subVectors(n,t),ta.subVectors(e,t),ea.cross(ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ea.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),ea.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ia.subVectors(r,n),aa.subVectors(i,n),sa.subVectors(e,n);let s=ia.dot(sa),c=aa.dot(sa);if(s<=0&&c<=0)return t.copy(n);ca.subVectors(e,r);let l=ia.dot(ca),u=aa.dot(ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ia,a);la.subVectors(e,i);let f=ia.dot(la),p=aa.dot(la);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(aa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ia,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ga.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ga.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ga.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ga):ga.fromBufferAttribute(r,t),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wa),Ta.subVectors(this.max,wa),va.subVectors(e.a,wa),ya.subVectors(e.b,wa),ba.subVectors(e.c,wa),!no(to,va,ya,ba,Ta)))return!1;xa.subVectors(ya,va),Sa.subVectors(ba,ya),Ca.subVectors(va,ba);let t=[0,-xa.z,xa.y,0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,xa.z,0,-xa.x,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,-xa.y,xa.x,0,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0];return no(t,va,ya,ba,Ta)?(Ea.crossVectors(xa,Sa),t=[Ea.x,Ea.y,Ea.z],no(t,va,ya,ba,Ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ha=[new H,new H,new H,new H,new H,new H,new H,new H],ga=new H,_a=new ma,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=new H,eo=new H,to=[1,0,0,0,1,0,0,0,1];function no(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eo.fromArray(e,a);let o=i.x*Math.abs(eo.x)+i.y*Math.abs(eo.y)+i.z*Math.abs(eo.z),s=t.dot(eo),c=n.dot(eo),l=r.dot(eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ro=new H,io=new V,ao=0,oo=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ao++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix4(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyNormalMatrix(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.transformDirection(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},so=class extends oo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},co=class extends oo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lo=class extends oo{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=new ma,fo=new H,po=new H,mo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(po)),this.expandByPoint(fo.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ho=0,go=new hr,_o=new _i,vo=new H,yo=new ma,bo=new ma,xo=new H,So=new H,Co=new H,wo=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?co:so)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Sn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return go.makeRotationFromQuaternion(e),this.applyMatrix4(go),this}rotateX(e){return go.makeRotationX(e),this.applyMatrix4(go),this}rotateY(e){return go.makeRotationY(e),this.applyMatrix4(go),this}rotateZ(e){return go.makeRotationZ(e),this.applyMatrix4(go),this}translate(e,t,n){return go.makeTranslation(e,t,n),this.applyMatrix4(go),this}scale(e,t,n){return go.makeScale(e,t,n),this.applyMatrix4(go),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,yo.min),Co.addVectors(this.boundingBox.max,yo.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(yo.min),this.boundingBox.expandByPoint(yo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(yo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(yo.min,bo.min),Co.addVectors(yo.max,bo.max),yo.expandByPoint(So),yo.expandByPoint(Co)):(yo.expandByPoint(bo.min),yo.expandByPoint(bo.max))}yo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xo.fromBufferAttribute(a,t),o&&(vo.fromBufferAttribute(e,t),xo.add(vo)),r=Math.max(r,n.distanceToSquared(xo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xo.fromBufferAttribute(e,t),xo.normalize(),e.setXYZ(t,xo.x,xo.y,xo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oo(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=un()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var es=new H,ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){en(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new oo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){en(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},ns=new H,rs=new H,is=new Sn,as=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,us=new H,ds=new H,fs=new H,ps=new V,ms=new V,hs=new hr,gs=new H,_s=new H,vs=new H,ys=new V,bs=new V,xs=new V,Ss=class extends _i{constructor(e=new cs){if(super(),this.isSprite=!0,this.type=`Sprite`,ls===void 0){ls=new wo;let e=new To(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute(`position`,new ts(e,3,0,!1)),ls.setAttribute(`uv`,new ts(e,2,3,!1))}this.geometry=ls,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ds.setFromMatrixScale(this.matrixWorld),hs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Cs(gs.set(-.5,-.5,0),fs,a,ds,r,i),Cs(_s.set(.5,-.5,0),fs,a,ds,r,i),Cs(vs.set(.5,.5,0),fs,a,ds,r,i),ys.set(0,0),bs.set(1,0),xs.set(1,1);let o=e.ray.intersectTriangle(gs,_s,vs,!1,us);if(o===null&&(Cs(_s.set(-.5,.5,0),fs,a,ds,r,i),bs.set(0,1),(o=e.ray.intersectTriangle(gs,vs,_s,!1,us))===null))return;let s=e.ray.origin.distanceTo(us);s<e.near||s>e.far||t.push({distance:s,point:us.clone(),uv:pa.getInterpolation(us,gs,_s,vs,ys,bs,xs,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cs(e,t,n,r,i,a){ps.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ms.copy(ps):(ms.x=a*ps.x-i*ps.y,ms.y=i*ps.x+a*ps.y),e.copy(t),e.x+=ms.x,e.y+=ms.y,e.applyMatrix4(hs)}var ws=new H,Ts=new H,Es=new H,ec=new H,tc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ts.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=ec.dot(this.direction),s=-ec.dot(Es),c=ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ts).addScaledVector(Es,d),f}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let n=ws.dot(this.direction),r=ws.dot(ws)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=M*(ue*D+de*A+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nc=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new hr,ic=new tc,ac=new mo,oc=new H,sc=new H,cc=new H,lc=new H,uc=new H,dc=new H,fc=new H,pc=new V,mc=new V,hc=new V,gc=new ur,_c=new ur,vc=new H,yc=new H,bc=class extends _i{constructor(e=new wo,t=new nc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_c.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gc.fromBufferAttribute(a[e],t),o?_c.addScaledVector(gc,r):_c.addScaledVector(gc.sub(n),r))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ic.copy(e.ray).recast(e.near),ac.containsPoint(ic.origin)===!1&&(ic.intersectSphere(ac,oc)===null||ic.origin.distanceToSquared(oc)>(e.far-e.near)**2)||(rc.copy(i).invert(),ic.copy(e.ray).applyMatrix4(rc),(n.boundingBox===null||ic.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ic)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;yc.copy(s),yc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(yc);return c<n.near||c>n.far?null:{distance:c,point:yc.clone(),object:e}}function Sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,sc),e.getVertexAttribute(`position`,c,cc),e.getVertexAttribute(`position`,l,lc);let u=xc(e,t,n,r,sc,cc,lc,vc);if(u){let t=new H;pa.getBarycoord(vc,sc,cc,lc,t),i&&(e.getVertexAttribute(`uv`,s,pc),e.getVertexAttribute(`uv`,c,mc),e.getVertexAttribute(`uv`,l,hc),u.uv=new V().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,pc),e.getVertexAttribute(`uv1`,c,mc),e.getVertexAttribute(`uv1`,l,hc),u.uv1=new V().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),o&&(e.getVertexAttribute(`normal`,s,uc),e.getVertexAttribute(`normal`,c,dc),e.getVertexAttribute(`normal`,l,fc),u.normal=new H().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};pa.getNormal(sc,cc,lc,n.normal),u.face=n,u.barycoord=t}return u}var Cc=class extends lr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wc=class extends oo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tc=new hr,Ec=new hr,el=[],tl=new ma,nl=new hr,rl=new bc,il=new mo,al=class extends bc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ma),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),tl.copy(e.boundingBox).applyMatrix4(Tc),this.boundingBox.union(tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),il.copy(e.boundingSphere).applyMatrix4(Tc),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tc),Ec.multiplyMatrices(n,Tc),rl.matrixWorld=Ec,rl.raycast(e,el);for(let e=0,n=el.length;e<n;e++){let n=el[e];n.instanceId=i,n.object=this,t.push(n)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ol=new mo,sl=new V(.5,.5),cl=new H,ll=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ol.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ol.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ol)}intersectsSprite(e){return ol.center.set(0,0,0),ol.radius=.7071067811865476+sl.distanceTo(e.center),ol.applyMatrix4(e.matrixWorld),this.intersectsSphere(ol)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cl.x=r.normal.x>0?e.max.x:e.min.x,cl.y=r.normal.y>0?e.max.y:e.min.y,cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ul=new hr,dl=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ll),n[e].setFromProjectionMatrix(ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fl=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pl=new hr,ml=new tc,hl=new mo,gl=new H,_l=class extends _i{constructor(e=new wo,t=new fl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=i,e.ray.intersectsSphere(hl)===!1)return;pl.copy(r).invert(),ml.copy(e.ray).applyMatrix4(pl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gl.fromBufferAttribute(l,n),vl(gl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gl.fromBufferAttribute(l,a),vl(gl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=ml.distanceSqToPoint(e);if(s<n){let n=new H;ml.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yl=class extends lr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends lr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends lr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends xl{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends lr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wl=class e extends wo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lo(c,3)),this.setAttribute(`normal`,new lo(l,3)),this.setAttribute(`uv`,new lo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tl=class e extends wo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lo(a,3)),this.setAttribute(`normal`,new lo(o,3)),this.setAttribute(`uv`,new lo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},El=class e extends wo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lo(u,3)),this.setAttribute(`normal`,new lo(d,3)),this.setAttribute(`uv`,new lo(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eu=class e extends El{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tu=class e extends wo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new lo(i,3)),this.setAttribute(`normal`,new lo(i.slice(),3)),this.setAttribute(`uv`,new lo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},nu=class e extends tu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ru=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new hr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},iu=class extends ru{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},au=class extends iu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ou(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var su=new H,cu=new H,lu=new ou,uu=new ou,du=new ou,fu=class extends ru{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(cu.subVectors(r[0],r[1]).add(r[0]),c=cu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(su.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=su),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),lu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),uu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),du.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(lu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),uu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),du.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(lu.calc(s),uu.calc(s),du.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function mu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function hu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var gu=class extends ru{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(hu(e,r.x,i.x,a.x,o.x),hu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_u=class extends ru{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(hu(e,r.x,i.x,a.x,o.x),hu(e,r.y,i.y,a.y,o.y),hu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends ru{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends ru{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends ru{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(mu(e,r.x,i.x,a.x),mu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends ru{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(mu(e,r.x,i.x,a.x),mu(e,r.y,i.y,a.y),mu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends ru{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(pu(o,s.x,c.x,l.x,u.x),pu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Cu=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:fu,CubicBezierCurve:gu,CubicBezierCurve3:_u,EllipseCurve:iu,LineCurve:vu,LineCurve3:yu,QuadraticBezierCurve:bu,QuadraticBezierCurve3:xu,SplineCurve:Su}),wu=class extends ru{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Cu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Tu=class extends wu{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vu(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new bu(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new gu(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Su([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new iu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Eu=class extends Tu{constructor(e){super(e),this.uuid=un(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Tu().fromJSON(n))}return this}};function ed(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=td(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=cd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return rd(a,o,n,s,c,l,0),o}function td(e,t,n,r,i){let a;if(i===of(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=nf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=nf(i/r|0,e[i],e[i+1],a);return a&&xd(a,a.next)&&(rf(a),a=a.next),a}function nd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(xd(n,n.next)||bd(n.prev,n,n.next)===0)){if(rf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function rd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&pd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ad(e,r,i,a):id(e))t.push(c.i,e.i,l.i),rf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=od(nd(e),t),rd(e,t,n,r,i,a,2)):o===2&&sd(e,t,n,r,i,a):rd(nd(e),t,n,r,i,a,1);break}}}function id(e){let t=e.prev,n=e,r=e.next;if(bd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&vd(i,s,a,c,o,l,m.x,m.y)&&bd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ad(e,t,n,r){let i=e.prev,a=e,o=e.next;if(bd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=hd(p,m,t,n,r),v=hd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vd(s,u,c,d,l,f,y.x,y.y)&&bd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vd(s,u,c,d,l,f,b.x,b.y)&&bd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vd(s,u,c,d,l,f,y.x,y.y)&&bd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vd(s,u,c,d,l,f,b.x,b.y)&&bd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function od(e,t){let n=e;do{let r=n.prev,i=n.next.next;!xd(r,i)&&Sd(r,n,n.next,i)&&Ed(r,i)&&Ed(i,r)&&(t.push(r.i,n.i,i.i),rf(n),rf(n.next),n=e=i),n=n.next}while(n!==e);return nd(n)}function sd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&yd(o,e)){let s=tf(o,e);o=nd(o,o.next),s=nd(s,s.next),rd(o,t,n,r,i,a,0),rd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=td(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(gd(o))}i.sort(ld);for(let e=0;e<i.length;e++)n=ud(i[e],n);return n}function ld(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ud(e,t){let n=dd(e,t);if(!n)return t;let r=tf(n,e);return nd(r,r.next),nd(n,n.next)}function dd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(xd(e,n))return n;do{if(xd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&_d(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ed(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function fd(e,t){return bd(e.prev,e,t.prev)<0&&bd(t.next,e,e.next)<0}function pd(e,t,n,r){let i=e;do i.z===0&&(i.z=hd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,md(i)}function md(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function hd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function gd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _d(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function vd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&_d(e,t,n,r,i,a,o,s)}function yd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Td(e,t)&&(Ed(e,t)&&Ed(t,e)&&ef(e,t)&&(bd(e.prev,e,t.prev)||bd(e,t.prev,t))||xd(e,t)&&bd(e.prev,e,e.next)>0&&bd(t.prev,t,t.next)>0)}function bd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xd(e,t){return e.x===t.x&&e.y===t.y}function Sd(e,t,n,r){let i=wd(bd(e,t,n)),a=wd(bd(e,t,r)),o=wd(bd(n,r,e)),s=wd(bd(n,r,t));return!!(i!==a&&o!==s||i===0&&Cd(e,n,t)||a===0&&Cd(e,r,t)||o===0&&Cd(n,e,r)||s===0&&Cd(n,t,r))}function Cd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function wd(e){return e>0?1:e<0?-1:0}function Td(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Sd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ed(e,t){return bd(e.prev,e,e.next)<0?bd(e,t,e.next)>=0&&bd(e,e.prev,t)>=0:bd(e,t,e.prev)<0||bd(e,e.next,t)<0}function ef(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function tf(e,t){let n=af(e.i,e.x,e.y),r=af(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function nf(e,t,n,r){let i=af(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function rf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function af(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var sf=class{static triangulate(e,t,n=2){return ed(e,t,n)}},cf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lf(e),uf(n,e);let a=e.length;t.forEach(lf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uf(n,t[e]);let o=sf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var df=class e extends wo{constructor(e=new Eu([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new lo(r,3)),this.setAttribute(`uv`,new lo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ff:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],ne,j=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=A(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=cf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=cf.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],j[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],j[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<M;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<M;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return pf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Cu[i.type]().fromJSON(i)),new e(r,t.options)}},ff={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function pf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var mf=class e extends wo{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new lo(a,3)),this.setAttribute(`uv`,new lo(o,2)),this.setAttribute(`normal`,new lo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},hf=class e extends tu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gf=class e extends wo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_f=class e extends wo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new lo(s,3)),this.setAttribute(`normal`,new lo(c,3)),this.setAttribute(`uv`,new lo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vf=class e extends wo{constructor(e=new Eu([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new lo(r,3)),this.setAttribute(`normal`,new lo(i,3)),this.setAttribute(`uv`,new lo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;cf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];cf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=cf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function yf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var bf=class e extends wo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xf=class e extends tu{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sf=class e extends wo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new lo(c,3)),this.setAttribute(`normal`,new lo(l,3)),this.setAttribute(`uv`,new lo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wf(e){let t={};for(let n=0;n<e.length;n++){let r=Cf(e[n]);for(let e in r)t[e]=r[e]}return t}function Tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ef(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ep(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var tp={clone:Cf,merge:wf},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ip=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cf(e.uniforms),this.uniformsGroups=Ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new hr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ap=class extends ip{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},op=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sp=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cp=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function up(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fp=class extends dp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case F:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case F:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hp=class extends dp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vp(n,t,g,y,r);i[p]=gp(x,o,_,b,m)}return i}};function gp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _p(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_p(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lp(t,this.TimeBufferType),this.values=lp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lp(e.times,Array),values:lp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),up(e.settings)&&(n.settings={inTangents:lp(e.settings.inTangents,Array),outTangents:lp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;up(this.settings)&&(bp(this.settings.inTangents,e),bp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;up(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,up(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yp.prototype.ValueTypeName=``,yp.prototype.TimeBufferType=Float32Array,yp.prototype.ValueBufferType=Float32Array,yp.prototype.DefaultInterpolation=dt;var Sp=class extends yp{constructor(e,t,n){super(e,t,n)}};Sp.prototype.ValueTypeName=`bool`,Sp.prototype.ValueBufferType=Array,Sp.prototype.DefaultInterpolation=ut,Sp.prototype.InterpolantFactoryMethodLinear=void 0,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};Cp.prototype.ValueTypeName=`color`;var wp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`number`;var Tp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ep=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}};Ep.prototype.ValueTypeName=`quaternion`,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends yp{constructor(e,t,n){super(e,t,n)}};em.prototype.ValueTypeName=`string`,em.prototype.ValueBufferType=Array,em.prototype.DefaultInterpolation=ut,em.prototype.InterpolantFactoryMethodLinear=void 0,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`vector`;var nm=class extends _i{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new hr,am=new H,om=new H,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new hr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new ur(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new H,lm=new yn,um=new H,dm=class extends _i{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hr,this.projectionMatrix=new hr,this.projectionMatrixInverse=new hr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new H,pm=new V,mm=new V,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_m=class extends sm{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new _m}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ym=-90,bm=1,xm=class extends _i{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(ym,bm,e,t);r.layers=this.layers,this.add(r);let i=new hm(ym,bm,e,t);i.layers=this.layers,this.add(i);let a=new hm(ym,bm,e,t);a.layers=this.layers,this.add(a);let o=new hm(ym,bm,e,t);o.layers=this.layers,this.add(o);let s=new hm(ym,bm,e,t);s.layers=this.layers,this.add(s);let c=new hm(ym,bm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wm(){this._document.hidden===!1&&this.reset()}var Tm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Em=`[^\\[\\]\\.:\\/]`,eh=`((?:WC+[\\/:])*)`.replace(`WC`,Em),th=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Em),nh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Em),rh=RegExp(`^`+eh+`([^\\[\\]:\\/]+)?`+th+nh+`$`),ih=[`material`,`materials`,`bones`,`map`],ah=[`__proto__`,`constructor`,`prototype`],oh=class{constructor(e,t,n){let r=n||sh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tm,``)}static parseTrackName(e){let t=rh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ih.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ah.includes(r)||ah.includes(n.objectIndex)||ah.includes(i)||ah.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sh.Composite=oh,sh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sh.prototype.GetterByBindingType=[sh.prototype._getValue_direct,sh.prototype._getValue_array,sh.prototype._getValue_arrayElement,sh.prototype._getValue_toArray],sh.prototype.SetterByBindingTypeAndVersioning=[[sh.prototype._setValue_direct,sh.prototype._setValue_direct_setNeedsUpdate,sh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sh.prototype._setValue_array,sh.prototype._setValue_array_setNeedsUpdate,sh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sh.prototype._setValue_arrayElement,sh.prototype._setValue_arrayElement_setNeedsUpdate,sh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sh.prototype._setValue_fromArray,sh.prototype._setValue_fromArray_setNeedsUpdate,sh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ch=new hr,lh=class{constructor(e,t,n=0,r=1/0){this.ray=new tc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(e,t=!0,n=[]){return dh(e,this,n,t),n.sort(uh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)dh(e[r],this,n,t);return n.sort(uh),n}};function uh(e,t){return e.distance-t.distance}function dh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)dh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function fh(e,t,n,r){let i=ph(r);switch(n){case T:return e*t;case A:case ee:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case j:return e*t*4/i.components*i.byteLength;case re:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case N:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ph(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var gh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_h=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wl(5,5,5),i=new ip({name:`CubemapFromEquirect`,uniforms:Cf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new xm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xm(1,10,null),this._boxMesh=new bc(new wl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yh(e,t,n){return new _h(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:_t,depthBuffer:n})}function bh(e,t,n){return new ip({name:e,uniforms:t,vertexShader:gh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xh(e){return bh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sh(e){return bh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ch=256,wh=256,Th=512,Eh=class{constructor(e){this._cubeMapGenerator=new vh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mn(6/i),16),Ch),o=Math.min(2*a,wh),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yh(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mn(n),wh),Th);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eg(){return bh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},envMapRotation:{value:new Sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},tg={basic:{uniforms:wf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:gh.meshbasic_vert,fragmentShader:gh.meshbasic_frag},lambert:{uniforms:wf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:gh.meshlambert_vert,fragmentShader:gh.meshlambert_frag},phong:{uniforms:wf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gh.meshphong_vert,fragmentShader:gh.meshphong_frag},standard:{uniforms:wf([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gh.meshphysical_vert,fragmentShader:gh.meshphysical_frag},toon:{uniforms:wf([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:gh.meshtoon_vert,fragmentShader:gh.meshtoon_frag},matcap:{uniforms:wf([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:gh.meshmatcap_vert,fragmentShader:gh.meshmatcap_frag},points:{uniforms:wf([W.points,W.fog]),vertexShader:gh.points_vert,fragmentShader:gh.points_frag},dashed:{uniforms:wf([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gh.linedashed_vert,fragmentShader:gh.linedashed_frag},depth:{uniforms:wf([W.common,W.displacementmap]),vertexShader:gh.depth_vert,fragmentShader:gh.depth_frag},normal:{uniforms:wf([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:gh.meshnormal_vert,fragmentShader:gh.meshnormal_frag},sprite:{uniforms:wf([W.sprite,W.fog]),vertexShader:gh.sprite_vert,fragmentShader:gh.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gh.background_vert,fragmentShader:gh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Sn}},vertexShader:gh.backgroundCube_vert,fragmentShader:gh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gh.cube_vert,fragmentShader:gh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gh.equirect_vert,fragmentShader:gh.equirect_frag},distance:{uniforms:wf([W.common,W.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gh.distance_vert,fragmentShader:gh.distance_frag},shadow:{uniforms:wf([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:gh.shadow_vert,fragmentShader:gh.shadow_frag}};tg.physical={uniforms:wf([tg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:gh.meshphysical_vert,fragmentShader:gh.meshphysical_frag};var ng={r:0,b:0,g:0},rg=new hr,ig=new Sn;ig.set(-1,0,0,0,1,0,0,0,1);function ag(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Eh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ng,ep(e)),n.buffers.color.setClear(ng.r,ng.g,ng.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bc(new wl(1,1,1),new ip({name:`BackgroundCubeMaterial`,uniforms:Cf(tg.backgroundCube.uniforms),vertexShader:tg.backgroundCube.vertexShader,fragmentShader:tg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ig),l.material.toneMapped=En.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bc(new gf(2,2),new ip({name:`BackgroundMaterial`,uniforms:Cf(tg.background.uniforms),vertexShader:tg.background.vertexShader,fragmentShader:tg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function og(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ug=256,dg=3,fg=20,pg=256,mg=16,hg=3,gg=new H,_g=new U,vg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_g));let h=new xm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-dg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=bg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yg(){return bh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`)}function bg(){return bh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`)}function xg(){return bh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function Sg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new _h(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&B(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?co:so)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Eg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function e_(e,t,n){let r=new WeakMap,i=new ur;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function t_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var n_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function r_(e,t,n,r,i,a){let o=new fr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wo;u.setAttribute(`position`,new lo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lo([0,2,0,0,2,0],2));let d=new ap({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bc(u,d),p=new gm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new fr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new fr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xl(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},En.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=n_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var i_=new lr,a_=new xl(1,1),o_=new Sl(1),s_=new pr,c_=new mr,l_=new yl,u_=[],d_=[],f_=new Float32Array(16),p_=new Float32Array(9),m_=new Float32Array(4);function h_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u_[i];if(a===void 0&&(a=new Float32Array(i),u_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function __(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function v_(e,t){let n=d_[t];n===void 0&&(n=new Int32Array(t),d_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function y_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2fv(this.addr,t),__(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g_(n,t))return;e.uniform3fv(this.addr,t),__(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4fv(this.addr,t),__(n,t)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;m_.set(r),e.uniformMatrix2fv(this.addr,!1,m_),__(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;p_.set(r),e.uniformMatrix3fv(this.addr,!1,p_),__(n,r)}}function T_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;f_.set(r),e.uniformMatrix4fv(this.addr,!1,f_),__(n,r)}}function E_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2iv(this.addr,t),__(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g_(n,t))return;e.uniform3iv(this.addr,t),__(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4iv(this.addr,t),__(n,t)}}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2uiv(this.addr,t),__(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g_(n,t))return;e.uniform3uiv(this.addr,t),__(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4uiv(this.addr,t),__(n,t)}}function s1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s1(a_):i_,n.setTexture2D(t||a,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c_,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s1(o_):l_,n.setTextureCube(t||a,i)}function d1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s_,i)}function f1(e){switch(e){case 5126:return y_;case 35664:return b_;case 35665:return x_;case 35666:return S_;case 35674:return C_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return r1;case 36294:return i1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}function p1(e,t){e.uniform1fv(this.addr,t)}function m1(e,t){let n=h_(t,this.size,2);e.uniform2fv(this.addr,n)}function h1(e,t){let n=h_(t,this.size,3);e.uniform3fv(this.addr,n)}function g1(e,t){let n=h_(t,this.size,4);e.uniform4fv(this.addr,n)}function _1(e,t){let n=h_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v1(e,t){let n=h_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function y1(e,t){let n=h_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b1(e,t){e.uniform1iv(this.addr,t)}function x1(e,t){e.uniform2iv(this.addr,t)}function S1(e,t){e.uniform3iv(this.addr,t)}function C1(e,t){e.uniform4iv(this.addr,t)}function w1(e,t){e.uniform1uiv(this.addr,t)}function T1(e,t){e.uniform2uiv(this.addr,t)}function E1(e,t){e.uniform3uiv(this.addr,t)}function e0(e,t){e.uniform4uiv(this.addr,t)}function t0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i),o;g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s1(a_):i_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c_,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i),o;g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s1(o_):l_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s_,a[e])}function a0(e){switch(e){case 5126:return p1;case 35664:return m1;case 35665:return h1;case 35666:return g1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return x1;case 35668:case 35672:return S1;case 35669:case 35673:return C1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return i0}}var o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f1(t.type)}},s0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a0(t.type)}},c0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l0=/(\w+)(\])?(\[|\.)?/g;function u0(e,t){e.seq.push(t),e.map[t.id]=t}function d0(e,t,n){let r=e.name,i=r.length;for(l0.lastIndex=0;;){let a=l0.exec(r),o=l0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u0(n,l===void 0?new o0(s,e,t):new s0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c0(s),u0(n,e)),n=e}}}var f0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m0=37297,h0=0;function g0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _0=new Sn;function v0(e){En._getMatrix(_0,En.workingColorSpace,e);let t=`mat3( ${_0.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g0(e.getShaderSource(t),r)}return i}var b0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x0=new H;function S0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w0(e){return e!==``}function T0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function tv(e){return e.replace(ev,nv)}function nv(e,t){let n=gh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tv(n)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(e){return e.replace(rv,av)}function av(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ov(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},cv={302:`ENVMAP_MODE_REFRACTION`},lv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function uv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:cv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:lv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w0).join(`
`),p=S0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(g+=`
`)):(h=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w0).join(`
`),g=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gh.colorspace_pars_fragment,function(e,t){let n=v0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(En.getLuminanceCoefficients(x0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x0.x.toFixed(4)}, ${x0.y.toFixed(4)}, ${x0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w0).join(`
`)),o=tv(o),o=T0(o,n),o=E0(o,n),s=tv(s),s=T0(s,n),s=E0(s,n),o=iv(o),s=iv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p0(i,i.VERTEX_SHADER,v),x=p0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y0(i,b,`vertex`),n=y0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f0(i,m),w=C0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var dv=0,fv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pv(e),t.set(e,n)),n}},pv=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function mv(e,t,n,r,i,a){let o=new Er,s=new fv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,M=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,N=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,P=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(P=e.toneMapping);let pt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?pt.length-1:null,envMapSize:ae?pt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:N,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:N&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||N),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tg[t];n=tp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new uv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function hv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function gv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _v(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||gv),r.length>1&&r.sort(t||_v),i.length>1&&i.sort(t||_v)}}}function yv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new vv,e.set(t,[i])):n>=r.length?(i=new vv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Sv=0;function Cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wv(e){let t=new bv,n=xv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new hr,o=new hr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Cv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Tv(e){let t=new wv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ev(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tv(e),t.set(n,[a])):r>=i.length?(a=new Tv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`,ny=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ry=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],iy=new hr,ay=new H,oy=new H;function sy(e,t,n){let r=new ll,i=new V,a=new V,s=new ur,c=new sp,u=new cp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ip({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:ey,fragmentShader:ty}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new wo;g.setAttribute(`position`,new oo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new bc(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new fr(i.x,i.y,{format:te,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new xl(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new _h(i.x),p.map.depthTexture=new Sl(i.x,_)):(p.map=new fr(i.x,i.y),p.map.depthTexture=new xl(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ay.setFromMatrixPosition(d.matrixWorld),e.position.copy(ay),oy.copy(e.position),oy.add(ny[t]),e.up.copy(ry[t]),e.lookAt(oy),e.updateMatrixWorld(),n.makeTranslation(-ay.x,-ay.y,-ay.z),iy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(iy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new fr(i.x,i.y,{format:te,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cy(e,t){let n=new function(){let t=!1,n=new ur,r=null,i=new ur(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),ie=new ur().fromArray(re),ae=new ur().fromArray(M);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+k-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ly(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):L(`canvas`)}function D(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function me(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?Ce(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let he={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},ge={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,he[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=ye(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),i=r.colorSpace===``?null:En.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=D(r.image,!1,p.maxTextureSize);l=it(r,l);let u=m.convert(r.format,r.colorSpace),d=m.convert(r.type),f=te(r.internalFormat,u,d,r.normalized,r.colorSpace,r.isVideoTexture);ve(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,v=c.__version===void 0||o===!0,y=s.dataReady,x=j(r,l);if(r.isDepthTexture)f=ne(r.format===k,r.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,null));else if(r.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);r.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height),y&&xe(r,l,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,l.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023){if(u!==null){if(_){if(y){if(r.layerUpdates.size>0){let i=fh(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,u,d,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,l.width,l.height,l.depth),y){if(r.layerUpdates.size>0){let t=fh(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,d,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,l.width,l.height,l.depth,0,u,d,l.data)}else if(r.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,l.width,l.height,l.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)):n.texImage3D(e.TEXTURE_3D,0,f,l.width,l.height,l.depth,0,u,d,l.data);else if(r.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<x;i++)n.texImage2D(e.TEXTURE_2D,i,f,t,r,0,u,d,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),b.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(v||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=at(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);r.generateMipmaps=!1}else if(_){if(v){let t=at(l);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,l)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,l);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Ce(t,r,i){if(r.image.length!==6)return;let a=ye(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=En.getPrimaries(En.workingColorSpace),c=r.colorSpace===``?null:En.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=it(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=te(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=j(r,h),C;if(ve(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=ne(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=at(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function we(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=te(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,nt(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?me(r.depthTexture,0):pe(r.depthTexture,0);let c=o.__webglTexture,l=nt(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)rt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)rt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)Ee(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(r.__webglFramebuffer[0],t,0):Ee(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),Te(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Te(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(p.maxSamples,e.samples)}function rt(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=de;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?Se(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?Se(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=me,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&we(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&et(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,ae),re(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&rt(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=te(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),ve(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)we(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else we(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ve(c,a),we(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),ve(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)we(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else we(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=ee(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function uy(e,t){return{convert:function(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,py=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ip({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bc(new gf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},my=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new py,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new V,E=null,A=null,ee=new hm;ee.viewport=new ur;let te=new hm;te.viewport=new ur;let ne=[ee,te],j=new Sm,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fr(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new xl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fr(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new mh;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ne[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new ur,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Cl,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},hy=new hr,gy=new Sn;gy.set(-1,0,0,0,1,0,0,0,1);function _y(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ep(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function vy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),by=null;function xy(){return by===null&&(by=new Cc(yy,16,16,te,y),by.name=`DFG_LUT`,by.minFilter=l,by.magFilter=l,by.wrapS=i,by.wrapT=i,by.generateMipmaps=!1,by.needsUpdate=!0),by}var Sy=class{constructor(e={}){let{canvas:t=Tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([j,ne,ee]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],te=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=gt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new ur,he=new ur,ge=null,_e=new U(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new ur(0,0,ye,be),Te=new ur(0,0,ye,be),Ee=!1,et=new ll,tt=new dl,nt=!1,rt=!1,it=new hr,at=new H,ot=new ur,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,F,mt,ht,_t,vt,yt,bt,xt,I,Ct,wt,L,Et,tn,B,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),z(`WebGLRenderer: `+e.message),e}function cn(){dt=new Cg(N),dt.init(),an=new uy(N,dt),ft=new cg(N,dt,e,an),P=new cy(N,dt),ft.reversedDepthBuffer&&p&&P.buffers.depth.setReversed(!0),oe=N.createFramebuffer(),se=N.createFramebuffer(),ce=N.createFramebuffer(),pt=new Eg(N),F=new hv,mt=new ly(N,dt,P,F,ft,an,pt),ht=new Sg(M),_t=new hh(N),on=new og(N,_t),vt=new wg(N,_t,pt,on),yt=new t_(N,vt,_t,on,pt),tn=new e_(N,ft,mt),wt=new lg(F),bt=new mv(M,ht,dt,ft,on,wt),xt=new _y(M,F),I=new yv,Ct=new Ev(dt),Et=new ag(M,ht,P,yt,g,s),L=new sy(M,yt,ft),sn=new vy(N,pt,ft,P),B=new sg(N,dt,pt),rn=new Tg(N,dt,pt),pt.programs=bt.programs,M.capabilities=ft,M.extensions=dt,M.properties=F,M.renderLists=I,M.shadowMap=L,M.state=P,M.info=pt}v!==1009&&(re=new r_(v,t.width,t.height,o,r,i));let ln=new my(M,N);this.xr=ln,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ln.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=C.has(t)}if(e){let e=de.texture.type,t=w.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),re!==null&&re.dispose(),Et.dispose(),I.dispose(),Ct.dispose(),mt.dispose(),F.dispose(),ht.dispose(),yt.dispose(),vt.dispose(),on.dispose(),sn.dispose(),bt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()};function un(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),ie=!0}function dn(){en(`WebGLRenderer: Context Restored.`),ie=!1;let e=pt.autoReset,t=L.enabled,n=L.autoUpdate,r=L.needsUpdate,i=L.type;cn(),pt.autoReset=e,L.enabled=t,L.autoUpdate=n,L.needsUpdate=r,L.type=i}function fn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=B;if(c!==null&&(h=_t.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=Ct.get(n),k.init(t),te.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),rt=this.localClippingEnabled,(nt=wt.init(this.clippingPlanes,rt))===!0&&wt.setGlobalState(this.clippingPlanes,t),ae!==null&&L.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),k=te.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new mh;vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=re!==null&&(de===null||n)&&re.begin(M,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,de),k=Ct.get(e,te.length),k.init(t),k.state.textureUnits=mt.getTextureUnits(),te.push(k),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,St,t.reversedDepth),rt=this.localClippingEnabled,nt=wt.init(this.clippingPlanes,rt),O=I.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&V(e,t,-1/0,M.sortObjects)}V(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(Se,Ce),(ct=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&Et.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&wt.beginShadows();let i=k.state.shadowsArray;if(L.render(i,e,t),nt===!0&&wt.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ct&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ct&&Et.render(e),yn(O,e,t)}de!==null&&ue===0&&(mt.updateMultisampleRenderTarget(de),mt.updateRenderTargetMipmap(de)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),on.resetDefaultState(),fe=-1,pe=null,te.pop(),te.length>0?(k=te[te.length-1],mt.setTextureUnits(k.state.textureUnits),nt===!0&&wt.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ae!==null&&ae.renderEnd()};function V(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ot.z,s,t)}}else a.visible&&O.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)V(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),nt===!0&&wt.setGlobalState(M.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new fr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),(ve=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ct&&Et.render(n);let u=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),nt===!0&&wt.setGlobalState(M.clippingPlanes,r),xn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),M.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=st);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=bt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?M.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:En.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tn(r,t,i,s,h):wn(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,mt),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,mt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=xy()),w){if(E.setValue(N,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}f0.upload(N,er(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f0.upload(N,er(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function ir(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nn(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,se),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,P.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}},Cy=new Set([`duration`,`delay`,`ease`,`repeat`,`yoyo`,`overwrite`,`onUpdate`,`onComplete`]),wy={sine:e=>Math.sin(e*Math.PI/2),power1:e=>1-(1-e)**2,power2:e=>1-(1-e)**3,power3:e=>1-(1-e)**4,bounce:e=>e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375};function Ty(e=`power1.out`){if(e===`none`)return e=>e;let[,t,n,r]=/^(\w+)\.(in|out|inOut)(?:\(([\d.]+)\))?$/.exec(e)??[],i=+(r??1.7),a=t===`back`?e=>1+(e-1)**2*((i+1)*(e-1)+i):wy[t];if(!a)throw Error(`unknown ease `+e);let o=e=>1-a(1-e);return n===`out`?a:n===`in`?o:e=>e<.5?o(e*2)/2:.5+a(e*2-1)/2}var Ey=class{constructor(e,t,n,r,i=0){this.o=e,this.goal=t,this.v=n,this.dead=!1,this.begun=!1,this.from={},this.at=i+(n.delay??0),this.len=Math.max(1e-4,n.duration??.5),this.e=Ty(n.ease),this.rep=n.repeat??0,r&&(this.from=r,this.begun=!0,Object.assign(e,r))}get end(){return this.rep<0?1/0:this.at+this.len*(this.rep+1)}step(e){if(e<this.at)return!1;if(!this.begun){this.begun=!0;for(let e in this.goal)this.from[e]=this.o[e]}let t=e>=this.end,n=(e-this.at)/this.len,r=t?this.rep:Math.floor(n),i=t?1:n-r;this.v.yoyo&&r%2&&(i=1-i);let a=this.e(i);for(let e in this.goal)this.o[e]=i===1?this.goal[e]:i===0?this.from[e]:this.from[e]+(this.goal[e]-this.from[e])*a;return this.v.onUpdate?.(),t&&(this.dead=!0,this.v.onComplete?.()),t}},e2=class{constructor(e,t){this.at=e,this.f=t,this.dead=!1,this.o=void 0}get end(){return this.at}step(e){return e<this.at?!1:(this.dead=!0,this.f(),!0)}},t2=e=>{let t={};for(let n in e)Cy.has(n)||(t[n]=e[n]);return t},n2=(e,t)=>{let n={};for(let r in t)n[r]=e[r];return n},r2=class{constructor(e={}){this.v=e,this.items=[],this.t=0,this.dead=!1,this.ended=!1}get length(){return this.items.reduce((e,t)=>Math.max(e,t.end),0)}add(e){return this.items.push(e),this}to(e,t,n=this.length){return this.add(new Ey(e,t2(t),t,void 0,n))}from(e,t,n=this.length){let r=t2(t);return this.add(new Ey(e,n2(e,r),t,r,n))}fromTo(e,t,n,r=this.length){return this.add(new Ey(e,t2(n),n,{...t},r))}call(e,t=[],n=this.length){return this.add(new e2(n,e))}step(e){return this.t+=e,this.show(this.t),this.dead}show(e){if(!this.dead){for(let t of[...this.items].sort((e,t)=>e.at-t.at))t.dead||t.step(e);!this.ended&&this.items.every(e=>e.dead)&&(this.ended=this.dead=!0,this.v.onComplete?.())}}progress(e){this.show(1e9)}},i2=[],a2=0,o2=0,s2=1;function c2(e){for(let t of[...i2])t.dead||t.step(e*s2);i2=i2.filter(e=>!e.dead)}var l2=!1,u2=!1,d2=e=>{l2=e},f2=e=>{let t=(e-o2)/1e3;o2=e;let n=t>.5;l2||c2(n?u2?.5:.033:Math.max(0,t)),u2=n,a2=i2.length?requestAnimationFrame(f2):0},p2=e=>(i2.push(e),!a2&&typeof requestAnimationFrame==`function`&&(o2=performance.now(),a2=requestAnimationFrame(f2)),e),m2=(e,t)=>{let n=Array.isArray(e)?e:[e];for(let e of i2)for(let r of e.items)!r.dead&&r.o&&n.includes(r.o)&&t(r)},h2={timeline:e=>p2(new r2(e)),to:(e,t)=>(t.overwrite&&h2.killTweensOf(e),p2(new r2().to(e,t,0))),from:(e,t)=>p2(new r2().from(e,t,0)),fromTo:(e,t,n)=>p2(new r2().fromTo(e,t,n,0)),delayedCall:(e,t)=>p2(new r2().call(t,[],e)),killTweensOf:e=>m2(e,e=>{e.dead=!0}),isTweening:e=>{let t=!1;return m2(e,()=>{t=!0}),t},timeScale:e=>{s2=e}};function g2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function _2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?v:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new oo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var v2=new Float64Array(1),y2=new Int32Array(v2.buffer);function b2(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)v2[0]=u[e+t],n^=y2[0]^y2[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,x2(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>x2(e,y,b));return x.setIndex(v>65535?new co(_.buffer,1):new so(_,1)),x}function x2(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var S2=(e,t)=>[{from:[0,0],cmds:[[`L`,e,0],[`Q`,e+.025,.045,e-.005,.085],[`L`,e-.035,.09]]},{gold:!0,from:[e-.035,.09],cmds:[[`Q`,e+.01,.115,e-.045,.14]]},{from:[e-.045,.14],cmds:[[`Q`,e-.05,.2,t,.24]]}],C2={p:[...S2(.3,.17),{from:[.17,.24],cmds:[[`Q`,.1,.32,.095,.46]]},{gold:!0,from:[.095,.46],cmds:[[`L`,.165,.475],[`Q`,.185,.495,.155,.515],[`L`,.1,.525]]},{from:[.1,.525],cmds:[[`Q`,.19,.56,.185,.66],[`Q`,.17,.79,0,.8]]}],r:[...S2(.34,.25),{from:[.25,.24],cmds:[[`Q`,.195,.36,.19,.58]]},{gold:!0,from:[.19,.58],cmds:[[`L`,.26,.6],[`Q`,.275,.62,.25,.64]]},{from:[.25,.64],cmds:[[`Q`,.275,.7,.275,.76],[`L`,.275,.79],[`L`,.19,.79],[`L`,.19,.74],[`L`,0,.74]]}],b:[...S2(.33,.2),{from:[.2,.24],cmds:[[`Q`,.11,.38,.1,.66]]},{gold:!0,from:[.1,.66],cmds:[[`L`,.2,.68],[`Q`,.22,.7,.18,.725],[`L`,.11,.735]]}],q:[...S2(.36,.23),{from:[.23,.24],cmds:[[`Q`,.115,.42,.11,.8]]},{gold:!0,from:[.11,.8],cmds:[[`L`,.21,.82],[`Q`,.23,.84,.19,.865],[`L`,.12,.875]]},{from:[.12,.875],cmds:[[`Q`,.13,1.02,.25,1.13],[`L`,.2,1.13],[`Q`,.13,1.09,0,1.17]]}],k:[...S2(.37,.25),{from:[.25,.24],cmds:[[`Q`,.13,.46,.125,.9]]},{gold:!0,from:[.125,.9],cmds:[[`L`,.225,.92],[`Q`,.25,.945,.205,.97],[`L`,.13,.98]]},{from:[.13,.98],cmds:[[`Q`,.15,1.08,.235,1.2]]},{gold:!0,from:[.235,1.2],cmds:[[`Q`,.255,1.22,.22,1.24]]},{from:[.22,1.24],cmds:[[`Q`,.14,1.31,0,1.33]]}]},w2={p:.8,r:.92,n:1.05,b:1.18,q:1.27,k:1.56};function T2(e,t,n=6){if(t[0]===`L`)return[e,[t[1],t[2]]];let r=[];for(let i=0;i<=n;i++){let a=i/n,o=1-a;r.push([o*o*e[0]+2*o*a*t[1]+a*a*t[3],o*o*e[1]+2*o*a*t[2]+a*a*t[4]])}return r}function E2(e,t=!1){if(e===`n`)return`M-.34 0 L.34 0 L.34 .09 L.28 .2 L-.28 .2 L-.34 .09 Z M-.27 .2 C-.33 .5 -.3 .82 -.08 .97 L-.07 1.12 L.03 .99 C.12 .95 .17 .87 .2 .79 C.25 .72 .33 .68 .37 .61 C.39 .54 .36 .48 .29 .48 L.24 .51 C.19 .49 .13 .53 .06 .53 C.05 .45 .1 .4 .17 .34 C.23 .29 .25 .25 .25 .2 Z`+(t?`M.02 .97L.21 1.24L.12 .91Z`:``);let n=[];for(let t of C2[e]){let e=t.from;for(let r of t.cmds)n.push(...T2(e,r)),e=[r.at(-2),r.at(-1)]}let r=n.filter(e=>e[0]>0),i=`M`+[...r,...r.map(([e,t])=>[-e,t]).reverse()].map(e=>e.map(e=>e.toFixed(3)).join(` `)).join(`L`)+`Z`;if(e===`r`)for(let e of[-.275,-.085,.105])i+=`M${e} .76H${e+.17}V.93H${e}Z`;if(e===`b`&&(i+=`M-.12 .72C-.26 .84 -.14 1.02 0 1.13C.05 1.09 .09 1.05 .12 1L.02 .87L.06 .84L.165 .95C.21 .86 .2 .78 .12 .72Z M0 1.1A.05 .05 0 1 1 0 1.2A.05 .05 0 1 1 0 1.1Z`),e===`q`){for(let[e,t]of[[-.26,1.17],[-.13,1.19],[0,1.23],[.13,1.19],[.26,1.17]])i+=`M${e-.055} ${t}A.055 .055 0 1 1 ${e+.055} ${t}A.055 .055 0 1 1 ${e-.055} ${t}Z`;i+=`M-.25 1.13H.25L.15 .95H-.15Z`}return e===`k`&&(i+=`M-.2 1.2H.2L.1 1.32H.045V1.4H.13V1.48H.045V1.57H-.045V1.48H-.13V1.4H-.045V1.32H-.1Z`),i}function e4(e,t){let n=e.index?e.toNonIndexed():e;for(let e of Object.keys(n.attributes))e!==`position`&&e!==`normal`&&n.deleteAttribute(e);return n.setAttribute(`aGold`,new oo(new Float32Array(n.attributes.position.count).fill(t),1)),n}var t4=(e,t,n,r)=>e.translate(t,n,r);function n4(e,t,n,r){let[i,a,o]=t.map((e,t)=>Math.ceil((n[t]-e)/r)+1),s=new Float32Array(i*a*o),c=(e,t,n)=>e+i*(t+a*n);for(let n=0;n<o;n++)for(let o=0;o<a;o++)for(let a=0;a<i;a++)s[c(a,o,n)]=e(t[0]+a*r,t[1]+o*r,t[2]+n*r);let l=new Int32Array(s.length).fill(-1),u=[],d=[],f=[0,1,2,3,4,5,6,7].map(e=>[e&1,e>>1&1,e>>2&1]);for(let e=0;e<o-1;e++)for(let n=0;n<a-1;n++)for(let a=0;a<i-1;a++){let i=f.map(t=>s[c(a+t[0],n+t[1],e+t[2])]),o=0,d=[0,0,0];for(let e=0;e<8;e++)for(let t of[e|1,e|2,e|4])if(t!==e&&i[e]<0!=i[t]<0){let n=i[e]/(i[e]-i[t]);o++;for(let r=0;r<3;r++)d[r]+=f[e][r]+n*(f[t][r]-f[e][r])}o&&(l[c(a,n,e)]=u.length/3,u.push(t[0]+(a+d[0]/o)*r,t[1]+(n+d[1]/o)*r,t[2]+(e+d[2]/o)*r))}let p=[1,i,i*a];for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=1;n<i-1;n++){let r=c(n,t,e);for(let e=0;e<3;e++){let t=s[r]<0;if(t===s[r+p[e]]<0)continue;let n=p[(e+1)%3],i=p[(e+2)%3],a=[l[r],l[r-n],l[r-n-i],l[r-i]];t?d.push(a[0],a[1],a[2],a[0],a[2],a[3]):d.push(a[0],a[2],a[1],a[0],a[3],a[2])}}let m=new wo;return m.setAttribute(`position`,new lo(u,3)),m.setIndex(d),m.computeVertexNormals(),m}var r4=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n/4},i4=(e,t,n,r,i=1)=>(a,o,s)=>{let c=[t[0]-e[0],t[1]-e[1],(t[2]-e[2])/i],l=[a-e[0],o-e[1],s/i-e[2]/i],u=Math.min(1,Math.max(0,(l[0]*c[0]+l[1]*c[1]+l[2]*c[2])/(c[0]**2+c[1]**2+c[2]**2)));return Math.hypot(l[0]-c[0]*u,l[1]-c[1]*u,l[2]-c[2]*u)-(n+(r-n)*u)};function a4(){let e=[i4([-.03,.22,0],[-.1,.52,0],.235,.2,.72),i4([-.1,.52,0],[-.02,.84,0],.2,.15,.68),i4([-.02,.84,0],[.1,.82,0],.145,.125,.78),i4([.08,.82,0],[.27,.6,0],.125,.075,.82),i4([.27,.6,0],[.3,.56,0],.08,.07,.95),i4([.05,.74,0],[.13,.66,0],.125,.08,.72)],t=[i4([-.03,.95,.055],[-.05,1.09,.075],.045,.012),i4([-.03,.95,-.055],[-.05,1.09,-.075],.045,.012)],n=[i4([.33,.515,-.2],[.33,.515,.2],.018,.018),i4([.315,.62,.075],[.34,.6,.09],.014,.01),i4([.315,.62,-.075],[.34,.6,-.09],.014,.01)],r=n4((r,i,a)=>{let o=9;for(let t of e)o=r4(o,t(r,i,a),.07);for(let e of t)o=r4(o,e(r,i,a),.03);for(let e of n)o=Math.max(o,-e(r,i,a));return Math.max(o,.2-i)},[-.42,.17,-.26],[.44,1.15,.26],.026),i=[[.06,.98,.05],[-.02,1,.06],[-.1,.95,.07],[-.17,.87,.075],[-.225,.77,.08],[-.265,.66,.08],[-.285,.54,.075],[-.285,.42,.065]].map(([e,t,n],r)=>i4([e,t,0],[e-.015-r*.004,t-.1,0],n*.75,n*.42,.7)),a=n4((e,t,n)=>{let r=9;for(let a of i)r=r4(r,a(e,t,n),.018);return r},[-.42,.22,-.14],[.18,1.1,.14],.026),o=[e4(r,0),e4(a,1)];for(let e of[1,-1])o.push(e4(t4(new bf(.026,10,8),.135,.825,e*.092),1)),o.push(e4(t4(new bf(.022,8,6),.12,.7,e*.108),1));let s=new Sf(.098,.013,6,24);return s.scale(1,.86,1),s.rotateY(Math.PI/2),s.rotateZ(-.86),o.push(e4(t4(s,.215,.665,0),1)),o}function o4(){return[e4(n4((e,t,n)=>{let r=Math.hypot(e,n),i=Math.min(1,Math.max(0,(t-.72)/.42)),a=(r-.19*Math.sin(Math.PI*Math.min(1,.2+.8*i))**.7)*.75,o=Math.max(a,.72-t,t-1.14),s=.72,c=e-.1,l=t-.99,u=c*Math.cos(s)+l*Math.sin(s),d=-c*Math.sin(s)+l*Math.cos(s);return Math.max(o,-Math.max(Math.abs(d)-.026,-.11-u))},[-.25,.69,-.25],[.25,1.18,.25],.022),0),e4(t4(new bf(.05,14,10),0,1.155,0),1)]}function s4(){let e=[];for(let t=0;t<6;t++){let n=t/6*Math.PI*2,r=Math.PI*2/6*.62,i=new Eu;i.absarc(0,0,.272,n,n+r,!1),i.absarc(0,0,.193,n+r,n,!0);let a=new df(i,{depth:.1,bevelEnabled:!0,bevelSize:.008,bevelThickness:.01,bevelSegments:1,curveSegments:4});a.rotateX(-Math.PI/2),e.push(e4(t4(a,0,.785,0),0))}return e.push(e4(t4(new bf(.11,16,8,0,7,0,1.57),0,.735,0),1)),e}function c4(){let e=[e4(t4(new bf(.062,14,10),0,1.2,0),1)];for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.push(e4(t4(new bf(.043,10,8),Math.cos(n)*.228,1.15,Math.sin(n)*.228),1))}return e}function l4(){let e=new Eu,t=.03,n=.062,r=.115;e.moveTo(-.03,t),e.lineTo(-.115,n),e.lineTo(-.115,-.062),e.lineTo(-.03,-.03),e.lineTo(-.062,-.115),e.lineTo(n,-.115),e.lineTo(t,-.03),e.lineTo(r,-.062),e.lineTo(r,n),e.lineTo(t,t),e.lineTo(n,r),e.lineTo(-.062,r),e.closePath();let i=new df(e,{depth:.035,bevelEnabled:!0,bevelSize:.01,bevelThickness:.012,bevelSegments:2});return i.scale(1.15,1.15,1.5),i.translate(0,0,-.026),i.rotateX(-.35),[e4(t4(i,0,1.44,0),1)]}function u4(){let e=new H(.42,.9,0).normalize(),t=new yn().setFromUnitVectors(new H(0,1,0),e),n=[],r=new eu(.045,.34,12);r.applyQuaternion(t),n.push(e4(t4(r,.06+e.x*.17,.93+e.y*.17,0),1));for(let r=0;r<5;r++){let i=.04+r*.055,a=new Sf(.047*(1-i/.34)+.004,.009,5,14);a.rotateX(Math.PI/2+.3),a.applyQuaternion(t),n.push(e4(t4(a,.06+e.x*i,.93+e.y*i,0),1))}return n}function d4(){let e=new Eu;e.moveTo(0,-.13),e.bezierCurveTo(-.2,.01,-.15,.14,-.07,.14),e.bezierCurveTo(-.03,.14,0,.11,0,.08),e.bezierCurveTo(0,.11,.03,.14,.07,.14),e.bezierCurveTo(.15,.14,.2,.01,0,-.13);let t=new df(e,{depth:.05,bevelEnabled:!0,bevelSize:.018,bevelThickness:.022,bevelSegments:3,curveSegments:10});return t.translate(0,0,-.025),t.rotateX(-.35),[e4(t4(t,0,1.45,0),1)]}function f4(e,t){let n=new Eu;for(let e=0;e<10;e++){let r=e*Math.PI/5,i=e%2?t*.5:t,a=Math.sin(r)*i,o=Math.cos(r)*i;e?n.lineTo(a,o):n.moveTo(a,o)}n.closePath();let r=new df(n,{depth:.02,bevelEnabled:!0,bevelSize:.008,bevelThickness:.016,bevelSegments:2});return r.translate(0,0,-.01),r.rotateX(-.35),e4(t4(r,0,e,0),1)}var p4=(e,t,n,r,i)=>{let a=new hf(r);return a.scale(1,i,1),e4(t4(a,e,t,n),1)};function m4(e,t,n=`classic`){let r=n===`magic`,i=n===`ice`,a=[],o=e===`n`?C2.r.slice(0,3):C2[e];for(let e of o){let n=e.from;for(let r of e.cmds){let o=new mf(T2(n,r,5).map(e=>new V(Math.max(e[0],0),e[1])),i?8:t),s=i?o.toNonIndexed():o;i&&s.computeVertexNormals(),a.push(e4(s,+!!e.gold)),n=[r.at(-2),r.at(-1)]}}if(e===`n`&&(a.push(e4(t4(new El(.25,.25,.01,t),0,.235,0),0)),a.push(...a4()),r&&a.push(...u4())),e===`b`){let e=o4();r&&(e[1]=f4(1.19,.085)),i&&(e[1]=p4(0,1.2,0,.06,1.6)),a.push(...e)}if(e===`r`&&a.push(...s4()),e===`q`){if(i)for(let e=0;e<8;e++){let t=e/8*Math.PI*2;a.push(p4(Math.cos(t)*.215,e%2?1.16:1.21,Math.sin(t)*.215,.045,e%2?2:3))}a.push(...i?[p4(0,1.24,0,.06,2)]:c4())}if(e===`k`){if(r)a.push(...d4());else if(i){a.push(p4(0,1.45,0,.085,1.7));for(let e=0;e<4;e++){let t=e/4*Math.PI*2;a.push(p4(Math.cos(t)*.15,1.32,Math.sin(t)*.15,.04,2.2))}}else a.push(...l4())}return a}var h4={p:[[0,0,0,.54,.12,.54],[0,.12,0,.4,.06,.4,1],[0,.18,0,.28,.22,.28],[0,.4,0,.38,.34,.38]],r:[[0,0,0,.66,.14,.66],[0,.14,0,.52,.06,.52,1],[0,.2,0,.42,.4,.42],[0,.6,0,.58,.14,.58],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,t])=>[e*.2,.74,t*.2,.17,.15,.17]),[0,.74,0,.16,.07,.16,1]],n:[[0,0,0,.64,.14,.64],[0,.14,0,.5,.06,.5,1],[-.08,.2,0,.36,.34,.28],[-.06,.54,0,.32,.36,.26],[.2,.56,0,.3,.22,.22],[-.27,.26,0,.1,.6,.12,1],[-.14,.9,.08,.1,.13,.07],[-.14,.9,-.08,.1,.13,.07],[.03,.74,.125,.07,.07,.03,1],[.03,.74,-.125,.07,.07,.03,1],[.3,.64,.1,.05,.05,.04,1],[.3,.64,-.1,.05,.05,.04,1]],b:[[0,0,0,.62,.14,.62],[0,.14,0,.48,.06,.48,1],[0,.2,0,.26,.38,.26],[0,.58,0,.42,.06,.42,1],[0,.64,0,.36,.2,.36],[-.05,.84,0,.16,.16,.26],[.115,.84,0,.07,.1,.26],[0,1,0,.11,.11,.11,1]],q:[[0,0,0,.68,.14,.68],[0,.14,0,.54,.06,.54,1],[0,.2,0,.3,.5,.3],[0,.7,0,.46,.07,.46,1],[0,.77,0,.38,.2,.38],...[[-1,-1],[1,-1],[-1,1],[1,1],[0,1],[0,-1],[1,0],[-1,0]].map(([e,t])=>[e*.18,.97,t*.18,.1,.13,.1,1]),[0,.97,0,.14,.2,.14,1]],k:[[0,0,0,.7,.14,.7],[0,.14,0,.56,.06,.56,1],[0,.2,0,.34,.58,.34],[0,.78,0,.5,.07,.5,1],[0,.85,0,.42,.28,.42],[0,1.13,0,.46,.07,.46,1],[0,1.2,0,.1,.32,.1,1],[0,1.31,0,.3,.1,.1,1]]};function g4([e,t,n,r,i,a,o]){let s=Math.min(.022,Math.min(r,i,a)*.25),c=new Eu,l=r/2-s,u=a/2-s;c.moveTo(-l,-u),c.lineTo(l,-u),c.lineTo(l,u),c.lineTo(-l,u),c.closePath();let d=new df(c,{depth:i-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2});return d.rotateX(-Math.PI/2),e4(t4(d,e,t+s,n),o??0)}var _4=new Map;function v4(e,t){let n=e+t,r=_4.get(n);return r||((r=b2(g2(e===`blocks`?h4[t].map(g4):m4(t,36,e)),1e-4)).computeBoundingSphere(),_4.set(n,r)),r}var y4=new Map;function b4(e,t){let n=e+t,r=y4.get(n);if(r)return r;let i=11,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o,s,c;if(e===`blocks`){let e=[];s=[],c=[];for(let[n,r,i,a,o,l,u]of h4[t]){let t=[a,o,l].map(e=>Math.max(1,Math.round(e/.15)));for(let d=0;d<t[0];d++)for(let f=0;f<t[1];f++)for(let p=0;p<t[2];p++){if(t[0]>2&&t[2]>2&&t[1]>1&&d&&p&&f&&d<t[0]-1&&p<t[2]-1&&f<t[1]-1)continue;let m=new H(n-a/2+(d+.5)*a/t[0],r+(f+.5)*o/t[1],i-l/2+(p+.5)*l/t[2]),h=e4(new wl(a/t[0],o/t[1],l/t[2]).translate(m.x,m.y,m.z),u??0);e.push(h);for(let e=0;e<h.attributes.position.count/3;e++)c.push(s.length);s.push(m)}}o=g2(e)}else{o=v4(e,t).toNonIndexed();let n=o.attributes.position,r=n.count/3,i=e=>new H((n.getX(e*3)+n.getX(e*3+1)+n.getX(e*3+2))/3,(n.getY(e*3)+n.getY(e*3+1)+n.getY(e*3+2))/3,(n.getZ(e*3)+n.getZ(e*3+1)+n.getZ(e*3+2))/3),l={p:22,r:34,n:34,b:32,q:40,k:44}[t],u=Array.from({length:l},()=>i(Math.floor(a()*r))),d=u.map(()=>new H),f=u.map(()=>0);c=[];for(let e=0;e<r;e++){let t=i(e),n=0,r=9;for(let e=0;e<l;e++){let i=t.distanceToSquared(u[e]);i<r&&(r=i,n=e)}c.push(n),d[n].add(t),f[n]++}s=d.map((e,t)=>e.multiplyScalar(1/Math.max(1,f[t])))}let l=c.length*3,u=new Float32Array(l*3),d=new Float32Array(l*4),f=s.map(()=>[a(),a(),a(),a()]);for(let e=0;e<l;e++){let t=c[Math.floor(e/3)];u.set([s[t].x,s[t].y,s[t].z],e*3),d.set(f[t],e*4)}return o.setAttribute(`aMid`,new oo(u,3)),o.setAttribute(`aRnd`,new oo(d,4)),y4.set(n,o),o}function x4(e,t,n){let r=e.side[t],i=new op({color:r.body,roughness:r.rough,metalness:0,envMapIntensity:r.env??1,side:n?2:0});return i.onBeforeCompile=t=>{t.uniforms.uGold={value:new U(r.trim)},t.uniforms.uRim={value:new U(r.rim)},t.uniforms.uWeb={value:new U(r.web??r.tint??0)},t.vertexShader=`attribute float aGold; varying float vGold; varying vec3 vObj;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGold=aGold; vObj=position;`),t.fragmentShader=`uniform vec3 uGold,uRim,uWeb; varying float vGold; varying vec3 vObj;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float gold = step(.5, vGold);
        diffuseColor.rgb *= mix(.62, 1., smoothstep(0., .5, vObj.y));
        ${r.tint?`diffuseColor.rgb = mix(diffuseColor.rgb, uWeb, smoothstep(.25, 1.2, vObj.y) * .85);`:``}
        ${r.web?`float an = atan(vObj.z, vObj.x) * 10. / 6.28318; float ax = abs(fract(an) - .5) * 2.;
        float rg = abs(fract(vObj.y * 9. + ax * ax * .45) - .5) * 2.;
        float web = max(smoothstep(.1, .03, 1. - ax), smoothstep(.2, .06, 1. - rg));
        diffuseColor.rgb = mix(diffuseColor.rgb, uWeb, web * .85);`:``}
        diffuseColor.rgb = mix(diffuseColor.rgb, uGold, gold);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, ${r.plain?`.3`:`.24`}, gold);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, ${r.plain?`0.`:`1.`}, gold);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += uGold * gold * ${r.plain?`.02`:`.2`} + uRim * pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.);`),n&&(Object.assign(t.uniforms,n,{uHot:{value:new U(e.glow)}}),t.vertexShader=`uniform float uS; uniform vec3 uDir; attribute vec3 aMid; attribute vec4 aRnd; mat3 spin;
`+t.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 ax = normalize(aRnd.xyz - .5 + vec3(.001)); float an = uS * (4. + aRnd.w * 11.), cs = cos(an), sn = sin(an), oc = 1. - cs;
          spin = mat3(oc*ax.x*ax.x+cs, oc*ax.x*ax.y+ax.z*sn, oc*ax.z*ax.x-ax.y*sn, oc*ax.x*ax.y-ax.z*sn, oc*ax.y*ax.y+cs, oc*ax.y*ax.z+ax.x*sn, oc*ax.z*ax.x+ax.y*sn, oc*ax.y*ax.z-ax.x*sn, oc*ax.z*ax.z+cs);
          vec3 objectNormal = spin * normal;`).replace(`vObj=position;`,`vObj=position; { vec3 o = vec3(aMid.x, 0., aMid.z), fly = normalize(o + .02) * (.7 + aRnd.x * 1.5) + uDir * (.9 + aRnd.y * 2.3); fly.y = 1.2 + aRnd.z * 2.6 + aMid.y * 1.6;
          vec3 c = aMid + fly * uS; c.y -= 5.2 * uS * uS; float low = .05 + aRnd.w * .05; if (c.y < low) c.y = low + (low - c.y) * .16 * exp(-uS * 3.); transformed = c + spin * (position - aMid) * (1. - smoothstep(.75, 1.45, uS)); }`),t.fragmentShader=`uniform float uS; uniform vec3 uHot;
`+t.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += uHot * 1.6 * exp(-uS * 7.);`))},i.customProgramCacheKey=()=>(n?`shard`:`piece`)+(r.web?`web`:r.tint?`tint`:r.plain?`plain`:``),i}var S4=2600,C4=[0xff6b8b,0xffa64d,0xffe066,8252047,7325951,0xb98cff],w4={royal:0,web:1,block:2,classic:-1,space:3,unicorn:4,ice:5},T4=class{constructor(){this.group=new vi,this.power=1,this.pace=1,this.shake=0,this.t=0,this.next=0,this.runs=[],this.dirty=!1,this.wait=0,this.a={p:new Float32Array(S4*3),v:new Float32Array(S4*3),c:new Float32Array(S4*3),d:new Float32Array(S4*4),k:new Float32Array(S4)},this.flat=new gf(1,1),this.tube=new El(1,1,1,28,1,!0),this.shards={w:[],b:[]};let e=new wo,t=this.a;for(let[n,r,i]of[[`position`,t.p,3],[`aV`,t.v,3],[`aC`,t.c,3],[`aD`,t.d,4],[`aK`,t.k,1]])e.setAttribute(n,new oo(r,i).setUsage(I));let n={transparent:!0,depthWrite:!1,blending:2};this.sparks=new _l(e,new ip({...n,uniforms:{uT:{value:0},uPx:{value:800}},vertexShader:`attribute vec3 aV,aC; attribute vec4 aD; attribute float aK; uniform float uT,uPx; varying vec3 vC; varying float vA;
        void main(){ float s=uT-aD.x, q=s/max(aD.y,.001); if(s<0.||q>=1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=0.; return; }
        vec3 p=position+aV*(1.-exp(-aK*s))/aK; p.y-=.5*aD.w*s*s; if(aD.w>0.&&p.y<.03&&abs(p.x)<4.7&&abs(p.z)<4.7) p.y=.03+(.03-p.y)*.25*exp(-s*2.);
        vC=aC; vA=smoothstep(0.,.06,q)*(1.-q*q)*(.8+.2*sin(uT*31.+position.x*40.+aC.z*9.));
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(aD.z*(1.-.5*q)*uPx*projectionMatrix[1][1]/-m.z,1.,220.); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ vec2 d=gl_PointCoord-.5; float r=length(d)*2.; if(r>1.) discard; float core=smoothstep(.34,.0,r), halo=(1.-r)*(1.-r);
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*1.4+halo*.8),1.)*vA; }`})),this.sparks.frustumCulled=!1,this.sparks.renderOrder=8,this.ringM=new ip({...n,side:2,uniforms:{uP:{value:0},uC:{value:new U}},vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uP; uniform vec3 uC; varying vec2 v; void main(){ float r=length(v), e=1.-pow(1.-uP,3.), w=.05+.12*(1.-uP), d=abs(r-e*.92); float a=smoothstep(w,0.,d)+.35*smoothstep(e*.92,0.,e*.92-r)*step(r,e*.92)*(1.-uP); gl_FragColor=vec4(mix(uC,vec3(1.),smoothstep(w*.35,0.,d)*.7),1.)*a*(1.-uP)*step(r,1.); }`}),this.rayM=new ip({...n,side:2,uniforms:{uP:{value:0},uC:{value:new U},uT:{value:0},uL:{value:1}},vertexShader:`varying vec2 v; varying float f; void main(){ v=uv; vec3 n=normalize(normalMatrix*normal), e=normalize(-(modelViewMatrix*vec4(position,1.)).xyz); f=abs(dot(n,e)); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uP,uT,uL; uniform vec3 uC; varying vec2 v; varying float f; void main(){ float up=pow(1.-v.y,1.6), s=.6+.4*sin(v.x*75.+sin(v.x*31.)*3.+uT*3.)*sin(v.x*44.-uT*5.); float a=up*s*f*f*sin(3.14159*pow(uP,.45)); gl_FragColor=vec4(mix(uC,vec3(1.),up*.35)*a*1.5*uL,1.); }`}),this.floor=new bc(new Tl(15,48),new ip({...n,uniforms:{uT:{value:0},uK:{value:0},uA:{value:new U},uB:{value:new U},uHit:{value:new H(0,0,9)}},vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uT; uniform int uK; uniform vec3 uA,uB,uHit; varying vec2 v;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5); }
        void main(){ float r=length(v), a=atan(v.y,v.x), f=smoothstep(14.5,7.,r); vec3 c=vec3(0.);
        if(uK==0){ float w=pow(.5+.5*sin(r*1.7-uT*1.1),10.); c=uA*w*(.25+.35*pow(.5+.5*cos(a*16.+sin(uT*.4)*2.),3.)); }                                      // lamp light running outwards
        else if(uK==1){ float n=20., g=abs(fract(a/6.28318*n)-.5)*2., spoke=smoothstep(.93,1.,g), run=pow(fract(r*.12-uT*.28+h(vec2(floor(a/6.28318*n+.5),1.))),9.); c=mix(uA,vec3(1.),.3)*spoke*run*1.6+uB*pow(.5+.5*sin(r*3.7-uT*2.),22.)*.35; }   // pulses along the web
        else if(uK==2){ vec2 q=floor(v/.9375); float k=h(q), b=pow(.5+.5*sin(uT*(.6+k)+k*40.),14.); vec2 e=abs(fract(v/.9375)-.5); c=mix(uA,uB,h(q+3.))*b*.5*smoothstep(.5,.42,max(e.x,e.y)); }   // blocks lighting up
        else if(uK==3){ float s=a+uT*.12-log(r+.6)*2.1, arm=pow(.5+.5*cos(s*2.),3.); vec2 q=floor(v*5.); float k=h(q), st=step(.93,k)*pow(.5+.5*sin(uT*3.*k+k*90.),4.)*smoothstep(.35,.0,length(fract(v*5.)-.5)); c=mix(uA,uB,.5+.5*sin(s+r*.5))*arm*.32+vec3(.9,.95,1.)*st; }   // a slowly turning galaxy
        else if(uK==4){ float x=r*.55-uT*.22; c=(.5+.5*cos(6.28318*(x+vec3(0.,.33,.67))))*(.12+.2*pow(.5+.5*sin(a*3.+uT*.5+r),2.)); vec2 q=floor(v*2.4); float k=h(q); c+=step(.88,k)*pow(.5+.5*sin(uT*2.4+k*80.),8.)*smoothstep(.22,0.,length(fract(v*2.4)-.5))*vec3(1.,.9,1.); }   // rainbow light and twinkles
        else if(uK==5){ float y=v.x*.5+sin(v.y*.35+uT*.25)*1.6, b=pow(.5+.5*sin(y*2.+uT*.35),5.), b2=pow(.5+.5*sin(y*2.7-uT*.3+2.),6.); c=vec3(.25,1.,.7)*b*.28+vec3(.55,.45,1.)*b2*.3; vec2 q=floor(v*3.); float k=h(q); c+=step(.9,k)*pow(.5+.5*sin(uT*3.+k*70.),18.)*smoothstep(.2,0.,length(fract(v*3.)-.5)); }   // northern lights on the ice
        float d=distance(v,uHit.xy), R=uHit.z*9.; c+=mix(uA,vec3(1.),.35)*smoothstep(.9,0.,abs(d-R))*max(0.,1.-uHit.z)*.9;
        gl_FragColor=vec4(c*f,1.); }`})),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.6,this.floor.renderOrder=0,this.group.add(this.sparks,this.floor)}setTheme(e){this.theme=e;let t=this.floor.material.uniforms;t.uK.value=w4[e.id],t.uA.value.set(e.glow),t.uB.value.set(e.fill);for(let t of[`w`,`b`]){for(let e of this.shards[t])this.group.remove(e.m),e.m.material.dispose();this.shards[t]=[0,1].map(()=>{let n={uS:{value:9},uDir:{value:new H}},r=new bc(b4(e.style,`p`),x4(e,t,n));return r.frustumCulled=!1,r.visible=!1,this.group.add(r),{m:r,u:n,t:9,pace:1}})}this.a.d.fill(0),this.dirty=!0}set quiet(e){this.floor.visible=!e&&w4[this.theme.id]>=0}warm(e,t,n){let r=[...this.shards.w,...this.shards.b];for(let e of r)e.m.visible=!0;let i=this.ringMesh(0xffffff),a=this.rayMesh(0xffffff);this.group.add(i,a),e.compile(t,n);for(let e of r)e.m.visible=!1;this.group.remove(i,a)}run(e,t,n){t(0),this.runs.push({t:0,len:e,f:t,end:n})}after(e,t){this.run(e,()=>{},t)}ringMesh(e){let t=new bc(this.flat,this.ringM.clone());return t.material.uniforms.uC.value=new U(e),t.rotation.x=-Math.PI/2,t.renderOrder=6,t}rayMesh(e){let t=new bc(this.tube,this.rayM.clone());return t.material.uniforms.uC.value=new U(e),t.material.uniforms.uL.value=this.theme.open?.5:1,t.renderOrder=7,t.frustumCulled=!1,t}ring(e,t,n,r=3,i=.7,a=.03){let o=this.ringMesh(n);o.position.set(e,a,t),o.scale.setScalar(r),this.group.add(o),this.run(i,e=>{o.material.uniforms.uP.value=e},()=>{this.group.remove(o),o.material.dispose()})}pillar(e,t,n,r=1.4,i=.5,a=9){let o=this.rayMesh(n);o.position.set(e,a/2,t),this.group.add(o),this.run(r,e=>{o.material.uniforms.uP.value=e,o.material.uniforms.uT.value=this.t;let t=i*(.35+.65*Math.min(1,e*5))*(1-e*.35);o.scale.set(t,a,t)},()=>{this.group.remove(o),o.material.dispose()})}wave(e,t){let n=this.floor.material.uniforms.uHit.value;n.set(e,-t,0),this.run(1.5,e=>{n.z=e})}spray(e,t,n,r,i,a={}){let o=this.a,s=new U;i=Math.round(i*this.power),this.dirty=!0;for(let c=0;c<i;c++){let i=this.next=(this.next+1)%S4,l=Math.random()*6.283,u=(a.speed??2.4)*(a.ball?.75+Math.random()*.3:.25+Math.random()*.75),d=a.ball?Math.acos(2*Math.random()-1)-Math.PI/2:0,f=a.spread??.15;o.p.set([e+(Math.random()-.5)*f*2,t+(Math.random()-.5)*f*2,n+(Math.random()-.5)*f*2],i*3),o.v.set(a.ball?[Math.cos(l)*Math.cos(d)*u,Math.sin(d)*u,Math.sin(l)*Math.cos(d)*u]:[Math.cos(l)*u,(a.vy??0)+(a.up??3)*Math.random(),Math.sin(l)*u],i*3),s.set(r[c%r.length]),o.c.set([s.r,s.g,s.b],i*3),o.d.set([this.t,(a.life??.8)*(.6+Math.random()*.6),(a.size??.16)*(.6+Math.random()*.8),a.g??5],i*4),o.k[i]=a.drag??1.2}}streak(e,t,n,r=60,i=.5,a=.13){let o=Math.max(4,Math.round(r*this.power));for(let r=0;r<o;r++){let s=r/o,c=Math.sin(s*Math.PI)*.12;this.one(e[0]+(t[0]-e[0])*s+(Math.random()-.5)*c,e[1]+(t[1]-e[1])*s+(Math.random()-.5)*c,e[2]+(t[2]-e[2])*s+(Math.random()-.5)*c,n,i*(.4+s*.8),a*(.4+s))}}one(e,t,n,r,i,a){let o=this.a,s=this.next=(this.next+1)%S4,c=new U(r);o.p.set([e,t,n],s*3),o.v.set([0,.15,0],s*3),o.c.set([c.r,c.g,c.b],s*3),o.d.set([this.t,i,a,0],s*4),o.k[s]=1,this.dirty=!0}get cols(){let e=this.theme;return e.id===`unicorn`?C4:[e.glow,e.key,e.side.w.trim]}shatter(e,t,n,r,i,a,o,s=1){let c=this.shards[t],l=c[0].t>c[1].t?c[0]:c[1],u={p:.6,n:1,b:1,r:1.1,q:1.5,k:1.8}[e],d=this.theme;l.m.geometry=b4(d.style,e),l.m.position.set(n,0,r),l.m.rotation.y=i,l.m.visible=!0,l.t=0,l.pace=s;let f=Math.hypot(a,o)||1,p=new H(a/f,0,o/f).applyAxisAngle(new H(0,1,0),-i);l.u.uDir.value.copy(p),l.u.uS.value=0,this.impact(n,r,u,d.side[t].body)}impact(e,t,n,r){this.spray(e,.4,t,[...this.cols,r],26+40*n,{speed:2.6+n,up:3.2+n*1.4,life:.9,size:.13}),this.spray(e,.45,t,[this.theme.glow],3,{speed:.1,up:.1,life:.34,size:1.5+n*.6,g:0,spread:.02}),this.ring(e,t,this.theme.glow,1.8+n*1.9,.55+n*.15),this.shake=Math.max(this.shake,.035*n),n>.9&&this.wave(e,t)}firework(e,t,n){let r=this.theme.id===`classic`?[0xffd9a0,0xffb75e]:[[...this.cols],[C4[Math.floor(Math.random()*6)],0xffffff],[this.theme.side.w.body,this.theme.side.b.trim]][Math.floor(Math.random()*3)],i=.55;this.streak([e+(Math.random()-.5),t-5,n],[e,t,n],0xffe6b0,22,i,.14),this.after(i*.7,()=>{let i=6.5+Math.random()*3;this.spray(e,t,n,r,120,{ball:!0,speed:i,life:1.8,size:.4,g:1.5,drag:1.7,spread:.05}),this.spray(e,t,n,[0xffffff],30,{ball:!0,speed:i*.45,life:1.1,size:.3,g:1,drag:1.7,spread:.05}),this.spray(e,t,n,[r[0]],2,{speed:0,up:0,life:.4,size:4.5,g:0,spread:0})})}ambient(e,t){if(this.power<.5||(this.wait-=e)>0)return;let n=this.theme.id,r=()=>Math.random()-.5,i=t?0:-.4;if(n===`royal`)this.wait=.7,this.spray(r()*26,i+Math.random()*3,-7-Math.random()*9,[0xffa94d,0xffc46b],1,{speed:.25,up:.15,vy:.55,life:11,size:.42,g:0,drag:.02}),t&&Math.random()<.09&&this.firework(r()*20,7+Math.random()*3,-14);else if(n===`ice`)this.wait=.09,this.spray(r()*16,6.5,r()*14,[0xffffff,0xcdf1ff],1,{speed:.5,up:0,vy:-.85,life:7,size:.1,g:0,drag:.02});else if(n===`unicorn`)this.wait=.35,this.spray(r()*18,i,r()*16,C4,1,{speed:.3,up:.2,vy:.6,life:7,size:.2,g:0,drag:.02}),Math.random()<.06&&this.star(t);else if(n===`space`)this.wait=1.1,Math.random()<.55&&this.star(t);else if(n===`web`){this.wait=1.6;let e=Math.random()*6.28;this.streak([Math.cos(e)*14,-.3,Math.sin(e)*14],[Math.cos(e)*6.2,-.3,Math.sin(e)*6.2],Math.random()<.5?0xff5566:6265855,30,.7,.16)}else n===`block`?(this.wait=.5,this.spray(r()*20,i,r()*16,[0xffd84d,6283402,7325951,0xff8a6b],1,{speed:.2,up:.2,vy:.8,life:6,size:.24,g:0,drag:.02})):this.wait=5}star(e){let t=(Math.random()-.3)*20,n=e?6+Math.random()*4:-.3,r=e?-14:(Math.random()<.5?-7:7)+Math.random()*2;this.streak([t+5,n+(e?2.4:0),r],[t,n,r],0xe8f4ff,34,.8,.2)}step(e,t,n,r){let i=e*this.pace;this.t+=i;let a=this.sparks.material.uniforms;a.uT.value=this.t,a.uPx.value=t,this.floor.material.uniforms.uT.value=this.t,r||this.ambient(i,n);for(let e of[...this.runs]){e.t+=i;let t=Math.min(1,e.t/e.len);e.f(t),t===1&&(this.runs.splice(this.runs.indexOf(e),1),e.end?.())}for(let e of[`w`,`b`])for(let t of this.shards[e])t.m.visible&&(t.t+=i*t.pace,t.u.uS.value=t.t,t.t>1.5&&(t.m.visible=!1));if(this.shake*=Math.exp(-i*9),this.shake<.001&&(this.shake=0),this.dirty){this.dirty=!1;for(let e of[`position`,`aV`,`aC`,`aD`,`aK`])this.sparks.geometry.attributes[e].needsUpdate=!0}}clear(){for(let e of this.runs.splice(0))e.end?.();this.runs=[];for(let e of[`w`,`b`])for(let t of this.shards[e])t.m.visible=!1,t.t=9;this.shake=0,this.pace=1,this.a.d.fill(0),this.dirty=!0}},E4=[{id:`royal`,name:`Royal Palace`,tag:`Night, gold and marble`,style:`classic`,side:{w:{name:`Ivory`,body:0xefd9b0,rough:.34,trim:0xe0a63c,rim:3812372,flat:`#fbf0d9`,edge:`#6b4a1c`},b:{name:`Emerald`,body:686671,rough:.16,trim:0xe8b04a,rim:2076284,env:1.35,flat:`#0b7a52`,edge:`#f0cf86`}},light:`#d8b683`,dark:`#5a3a26`,frame:`#3b1d10`,inlay:`#d9a441`,floorA:`#1a1638`,floorB:`#0b0a1c`,line:`#c8963c`,key:0xffd9a0,fill:5926143,back:657696,glow:0xffb75e,accent:`#f2c15f`},{id:`web`,name:`Web Hero`,tag:`Rooftop battle, red vs blue`,style:`classic`,side:{w:{name:`Red`,body:0xd8152a,rough:.3,trim:0xe9eef7,rim:7999520,web:2753288,env:1.1,flat:`#ec2438`,edge:`#ffe9ea`},b:{name:`Blue`,body:1332182,rough:.3,trim:0xe9eef7,rim:2386175,web:199206,env:1.1,flat:`#2463ea`,edge:`#e6f0ff`}},light:`#c9d3e6`,dark:`#4a5876`,frame:`#141a2e`,inlay:`#e4293c`,floorA:`#1b2340`,floorB:`#080b18`,line:`#5570b8`,key:0xf3e9ff,fill:4029439,back:461338,glow:0xff4a5c,accent:`#ff5566`},{id:`block`,name:`Block World`,tag:`Chunky blocks, bright colours`,style:`blocks`,side:{w:{name:`Sunny`,body:0xffb400,rough:.45,trim:0xff5a36,rim:3810816,flat:`#ffc933`,edge:`#7a4a00`},b:{name:`Purple`,body:8009192,rough:.45,trim:3662032,rim:5909200,env:1.1,flat:`#8240f0`,edge:`#d9fff9`}},light:`#a9e07a`,dark:`#3f9a52`,frame:`#7a4b2a`,inlay:`#ffd84d`,floorA:`#1d5fa8`,floorB:`#0c2550`,line:`#5fc6ff`,key:0xfff4dc,fill:8376575,back:862812,glow:0xffe27a,accent:`#ffd84d`},{id:`classic`,name:`Classic`,tag:`Real wooden chess set`,style:`classic`,side:{w:{name:`White`,body:0xe8c48a,rough:.36,trim:0xd3a564,rim:2759692,plain:!0,flat:`#fdf3df`,edge:`#3d2a18`},b:{name:`Black`,body:2824722,rough:.3,trim:1707786,rim:8016440,plain:!0,env:1.5,flat:`#2a1c15`,edge:`#f3e3c6`}},light:`#ecd2a2`,dark:`#a06a3f`,frame:`#5b3218`,inlay:`#e9cf9c`,floorA:`#6b4a30`,floorB:`#2a1a10`,line:`#c79a63`,key:0xfff0d8,fill:0xb9c6e0,back:1839627,glow:0xffdca8,accent:`#f0c27a`},{id:`space`,name:`Star Galaxy`,tag:`Moon and nebula`,style:`classic`,side:{w:{name:`Moon`,body:0xb9c9ee,rough:.28,trim:0xffc65c,rim:3103928,env:.8,flat:`#eef4ff`,edge:`#1f4d8a`},b:{name:`Nebula`,body:8199342,rough:.22,trim:0xff8be0,rim:0xd23cff,env:1.4,flat:`#8f2fd0`,edge:`#ffd3f6`}},light:`#8391d8`,dark:`#33286f`,frame:`#120f33`,inlay:`#5fe3ff`,floorA:`#241a5e`,floorB:`#05041a`,line:`#6fd8ff`,key:0xe6ecff,fill:0xb04dff,back:328730,glow:8382975,accent:`#7fe3ff`},{id:`unicorn`,name:`Unicorn Magic`,tag:`Rainbows, hearts and stars`,style:`magic`,open:!0,side:{w:{name:`Unicorn`,body:0xfff2f9,tint:0xffc4e4,rough:.3,trim:0xffc24a,rim:5906504,env:.9,horn:!0,flat:`#fff3fb`,edge:`#b8407f`},b:{name:`Violet`,body:5909696,tint:0xc03fd6,rough:.24,trim:0xffd166,rim:0x9a4dff,env:1.2,horn:!0,flat:`#7d3fe0`,edge:`#ffe3f6`}},light:`#dca9d8`,dark:`#8148b4`,frame:`#6a2f8f`,inlay:`#ffd166`,floorA:`#8a4fc0`,floorB:`#3a1a63`,line:`#ff9fdc`,key:0xffe6f4,fill:0xb98cff,back:2888784,glow:0xffa6e0,accent:`#ff9fdc`},{id:`ice`,name:`Ice Palace`,tag:`Crystals and northern lights`,style:`ice`,open:!0,side:{w:{name:`Snow`,body:0xffffff,tint:0xe6f6ff,rough:.14,trim:0xf0f6ff,rim:4165584,env:1,flat:`#f4fbff`,edge:`#2f7fb8`},b:{name:`Sapphire`,body:733068,tint:1402564,rough:.1,trim:0xdff2ff,rim:4180223,env:1.4,flat:`#1f5fd0`,edge:`#dff6ff`}},light:`#8fc4e2`,dark:`#2f74a8`,frame:`#174a7c`,inlay:`#e8faff`,floorA:`#2f7fb0`,floorB:`#0b2647`,line:`#bdefff`,key:0xeaf6ff,fill:7332095,back:467007,glow:0xc8f4ff,accent:`#8fe4ff`}],e3=E4.filter(e=>!0),t3=(e,t)=>e!==`space`||!!t.keeper,n3=e=>E4.find(t=>t.id===e)??E4[0],r3=(e,t=e)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},i3=e=>{let t=new bl(e);return t.colorSpace=gt,t.anisotropy=8,t},a3=1,G=()=>(a3=a3*16807%0x7fffffff)/0x7fffffff,o3=(e,t,n=1)=>{let r=new U(e);r.convertLinearToSRGB();let i=e=>Math.round(Math.min(1,e*t)*255);return`rgba(${i(r.r)},${i(r.g)},${i(r.b)},${n})`};function s3(e,t,n,r,i,a,o=!1){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.fillStyle=o3(a,.92+G()*.16),e.fillRect(t,n,r,i),o?(e.translate(t+r/2,n+i/2),e.rotate(Math.PI/2),e.translate(-i/2,-r/2),[r,i]=[i,r]):e.translate(t,n);let s=r*G(),c=8+G()*22;for(let t=0;t<r/3;t++){let n=t*3+G()*3;e.strokeStyle=o3(a,G()<.5?.62:1.22,.1+G()*.22),e.lineWidth=.6+G()*2;let o=c*Math.exp(-(((n-s)/(r*.3))**2))*(n<s?-1:1);e.beginPath(),e.moveTo(n,0),e.bezierCurveTo(n+o,i*.3,n+o,i*.7,n+G()*3,i),e.stroke()}e.restore()}function c3(e,t,n){if(e.beginPath(),n)e.moveTo(0,t),e.bezierCurveTo(-t*1.6,-t*.1,-t*.8,-t*1.2,0,-t*.4),e.bezierCurveTo(t*.8,-t*1.2,t*1.6,-t*.1,0,t);else for(let n=0;n<10;n++){let r=n*Math.PI/5,i=n%2?t*.45:t;e.lineTo(Math.sin(r)*i,-Math.cos(r)*i)}e.fill()}function l3(e,t){for(let n=0;n<6;n++){e.save(),e.rotate(n*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(t,0);for(let[n,r]of[[.4,.2],[.62,.24],[.82,.14]])e.moveTo(t*n,0),e.lineTo(t*(n+r*.6),t*r),e.moveTo(t*n,0),e.lineTo(t*(n+r*.6),-t*r);e.stroke(),e.restore()}}var u3=[`#ff6fa8`,`#ff9f5c`,`#ffd95c`,`#7fe08a`,`#5cc8ff`,`#9a7bff`];function d3(e){a3=41;let t=2048,[n,r]=r3(t);for(let t=0;t<8;t++)for(let n=0;n<8;n++){let i=(t+n)%2?e.dark:e.light,a=n*256,o=t*256;if(e.id===`royal`||e.id===`classic`)s3(r,a,o,256,256,i,(t+n)%2==0);else if(r.fillStyle=o3(i,.95+G()*.1),r.fillRect(a,o,256,256),e.id===`block`){for(let e=0;e<64;e++)r.fillStyle=o3(i,.88+G()*.22,.7),r.fillRect(a+e%8*32,o+(e>>3)*32,32,32);r.fillStyle=`rgba(255,255,255,.22)`,r.fillRect(a,o,256,10),r.fillRect(a,o,10,256),r.fillStyle=`rgba(0,0,0,.2)`,r.fillRect(a,o+256-10,256,10),r.fillRect(a+256-10,o,10,256)}else if(e.id===`unicorn`){let e=r.createLinearGradient(a,o,a+256,o+256);e.addColorStop(0,`rgba(255,255,255,.28)`),e.addColorStop(.5,`rgba(255,190,240,.12)`),e.addColorStop(1,`rgba(190,200,255,.25)`),r.fillStyle=e,r.fillRect(a,o,256,256);for(let e=0;e<5;e++)r.save(),r.translate(a+30+G()*196,o+30+G()*196),r.rotate(G()*6),r.fillStyle=`rgba(255,255,255,${.16+G()*.22})`,c3(r,9+G()*10,G()<.5),r.restore()}else if(e.id===`ice`){let e=r.createRadialGradient(a+128,o+128,20,a+128,o+128,192);e.addColorStop(0,`rgba(255,255,255,0)`),e.addColorStop(1,`rgba(255,255,255,.2)`),r.fillStyle=e,r.fillRect(a,o,256,256);for(let e=0;e<5;e++){let e=a+G()*256,t=o+G()*256;r.strokeStyle=`rgba(255,255,255,${.12+G()*.3})`,r.lineWidth=.8+G()*2,r.beginPath(),r.moveTo(e,t);for(let n=0;n<4;n++)r.lineTo(e=Math.min(a+256,Math.max(a,e+(G()-.5)*130)),t=Math.min(o+256,Math.max(o,t+(G()-.5)*130)));r.stroke()}}else for(let e=0;e<260;e++)r.fillStyle=o3(i,.7+G()*.6,.14),r.fillRect(a+G()*256,o+G()*256,2+G()*5,2)}if(e.id===`web`){r.strokeStyle=`rgba(255,255,255,.17)`,r.lineWidth=4;let e=t/2;for(let n=0;n<16;n++){let i=(n+.5)/16*Math.PI*2;r.beginPath(),r.moveTo(e,e),r.lineTo(e+Math.cos(i)*t,e+Math.sin(i)*t),r.stroke()}for(let n=130;n<t*.8;n+=120+n*.08){r.beginPath();for(let t=0;t<=16;t++){let i=(t+.5)/16*6.28318,a=(t-.5)/16*6.28318,o=[e+Math.cos(i)*n,e+Math.sin(i)*n];if(!t)r.moveTo(o[0],o[1]);else{let t=(i+a)/2;r.quadraticCurveTo(e+Math.cos(t)*n*.88,e+Math.sin(t)*n*.88,o[0],o[1])}}r.stroke()}}if(e.id!==`block`&&e.id!==`classic`){r.strokeStyle=o3(e.inlay,.8,.8),r.lineWidth=4;for(let e=0;e<=8;e++)r.beginPath(),r.moveTo(e*256,0),r.lineTo(e*256,t),r.moveTo(0,e*256),r.lineTo(t,e*256),r.stroke()}return i3(n)}function f3(e,t){a3=9;let n=2048,r=n/t,i=(t-8)/2*r,[a,o]=r3(n);e.id===`royal`||e.id===`classic`?s3(o,0,0,n,n,e.frame):(o.fillStyle=e.frame,o.fillRect(0,0,n,n)),o.strokeStyle=e.inlay,o.lineWidth=9,o.strokeRect(i-12,i-12,n-2*i+24,n-2*i+24),o.lineWidth=4,o.strokeRect(i*.22,i*.22,n-i*.44,n-i*.44),o.fillStyle=e.inlay,o.font=`700 ${Math.round(i*.5)}px "Baloo Thambi 2", sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`;let s=(e,t,n,r)=>{o.save(),o.translate(t,n),r&&o.rotate(Math.PI),o.fillText(e,0,3),o.restore()};for(let e=0;e<8;e++){let t=i+(e+.5)*r,a=`abcdefgh`[e];s(a,t,n-i*.6,!1),s(a,t,i*.6,!0),s(String(8-e),i*.6,t,!1),s(String(8-e),n-i*.6,t,!0)}return i3(a)}function p3(e){a3=5;let t=2048,n=t/2,[r,i]=r3(t),a=i.createRadialGradient(n,n,100,n,n,n);if(a.addColorStop(0,e.floorA),a.addColorStop(1,e.floorB),i.fillStyle=a,i.fillRect(0,0,t,t),i.save(),i.translate(n,n),e.id===`royal`){for(let e=0;e<40;e++){i.strokeStyle=`rgba(150,140,220,${.03+G()*.05})`,i.lineWidth=1+G()*5;let e=(G()-.5)*t,n=(G()-.5)*t;i.beginPath(),i.moveTo(e,n);for(let t=0;t<6;t++)i.lineTo(e+=(G()-.5)*320,n+=(G()-.5)*320);i.stroke()}let n=(t,n,r,a,o)=>{for(let s=0;s<n;s++)i.save(),i.rotate(s/n*Math.PI*2),i.beginPath(),i.moveTo(t,0),i.bezierCurveTo(t+r*.3,a,t+r*.7,a,t+r,0),i.bezierCurveTo(t+r*.7,-a,t+r*.3,-a,t,0),i.strokeStyle=o3(e.line,1,o),i.lineWidth=4,i.stroke(),i.fillStyle=o3(e.line,1,o*.16),i.fill(),i.restore()};n(300,16,110,60,.7),n(420,32,80,34,.75),n(520,24,170,62,.6),n(720,48,90,30,.4);for(let[t,n,r]of[[412,7,.9],[512,4,.8],[705,9,.7],[822,5,.35]])i.beginPath(),i.arc(0,0,t,0,7),i.strokeStyle=o3(e.line,1,r),i.lineWidth=n,i.stroke();for(let t=0;t<72;t++)i.save(),i.rotate(t/72*6.28318),i.fillStyle=o3(e.line,1.1,.7),i.beginPath(),i.arc(605,0,t%3?4:8,0,7),i.fill(),i.restore()}else if(e.id===`web`){i.strokeStyle=`rgba(8,12,28,.8)`,i.lineWidth=5;for(let e=-8;e<=8;e++)i.beginPath(),i.moveTo(e*128,-1024),i.lineTo(e*128,n),i.moveTo(-1024,e*128),i.lineTo(n,e*128),i.stroke();i.strokeStyle=o3(e.line,1.3,.6),i.lineWidth=4;for(let e=0;e<20;e++)i.save(),i.rotate(e/20*6.28318),i.beginPath(),i.moveTo(0,0),i.lineTo(980,0),i.stroke(),i.restore();for(let e=330;e<1e3;e+=85){i.beginPath();for(let t=0;t<=20;t++){let n=t/20*6.28318,r=n-3.14159/20;t?i.quadraticCurveTo(Math.cos(r)*e*.9,Math.sin(r)*e*.9,Math.cos(n)*e,Math.sin(n)*e):i.moveTo(e,0)}i.stroke()}}else if(e.id===`space`){for(let e=0;e<700;e++){let e=G()*6.283,t=Math.sqrt(G())*n;i.fillStyle=`rgba(${200+G()*55},${210+G()*40},255,${.15+G()*.7})`,i.beginPath(),i.arc(Math.cos(e)*t,Math.sin(e)*t,.8+G()*2.6,0,7),i.fill()}for(let t=330,n=0;t<980;t+=14+G()*40,n++)i.beginPath(),i.arc(0,0,t,0,7),i.strokeStyle=n%3?o3(e.line,1,.1+G()*.3):`rgba(255,130,230,${.12+G()*.25})`,i.lineWidth=1.5+G()*9,i.stroke();for(let[e,t,n,r]of[[430,.7,26,`#ffcf6a`],[610,2.6,34,`#ff7ad1`],[760,4.4,44,`#6fd8ff`],[880,5.6,30,`#9dff9a`]]){let a=Math.cos(t)*e,o=Math.sin(t)*e,s=i.createRadialGradient(a-n*.3,o-n*.3,2,a,o,n);s.addColorStop(0,`#fff`),s.addColorStop(.35,r),s.addColorStop(1,`#0a0726`),i.fillStyle=s,i.beginPath(),i.arc(a,o,n,0,7),i.fill()}}else if(e.id===`unicorn`){u3.forEach((e,t)=>{i.beginPath(),i.arc(0,0,420+t*30,0,7),i.strokeStyle=e,i.globalAlpha=.6,i.lineWidth=28,i.stroke()}),u3.forEach((e,t)=>{i.beginPath(),i.arc(0,0,760+t*16,0,7),i.strokeStyle=e,i.globalAlpha=.3,i.lineWidth=14,i.stroke()}),i.globalAlpha=1;for(let e=0;e<24;e++)i.save(),i.rotate(e/24*6.28318),i.translate(675,0),i.rotate(Math.PI/2),i.fillStyle=e%2?`#ffe08a`:`#ffb3e2`,c3(i,26,e%2==0),i.restore();for(let e=0;e<260;e++){let e=G()*6.283,t=330+G()*660;i.save(),i.translate(Math.cos(e)*t,Math.sin(e)*t),i.fillStyle=`rgba(255,240,255,${.2+G()*.5})`,c3(i,3+G()*7,!1),i.restore()}}else if(e.id===`ice`){i.strokeStyle=o3(e.line,1,.55),i.lineWidth=10,l3(i,960),i.lineWidth=4,i.rotate(Math.PI/6),l3(i,820),i.rotate(-Math.PI/6);for(let e=0;e<46;e++){let e=G()*6.283,t=380+G()*580;i.save(),i.translate(Math.cos(e)*t,Math.sin(e)*t),i.rotate(G()),i.strokeStyle=`rgba(240,252,255,${.2+G()*.5})`,i.lineWidth=2.5,l3(i,14+G()*36),i.restore()}}else if(e.id===`classic`){for(let n=0;n<8;n++)i.save(),i.globalAlpha=.55,s3(i,-1024,-1024+n*256,t,254,e.floorA,!0),i.restore();let r=i.createRadialGradient(0,0,n*.3,0,0,n);r.addColorStop(0,`transparent`),r.addColorStop(1,e.floorB),i.fillStyle=r,i.fillRect(-1024,-1024,t,t)}else for(let t=0;t<1024;t++){let r=(t%32-16)*64,a=((t>>5)-16)*64,o=Math.hypot(r,a)/n;G()<.16&&(i.fillStyle=[`#ffd84d`,`#ff6b6b`,`#5fe08a`,`#b98cff`][Math.floor(G()*4)],i.globalAlpha=.5*(1-o),i.fillRect(r+4,a+4,56,56)),i.globalAlpha=.35*Math.max(0,1-o),i.strokeStyle=e.line,i.lineWidth=3,i.strokeRect(r,a,64,64),i.globalAlpha=1}i.restore(),i.globalCompositeOperation=`destination-in`;let o=i.createRadialGradient(n,n,n*.55,n,n,n);return o.addColorStop(0,`#000`),o.addColorStop(1,`transparent`),i.fillStyle=o,i.fillRect(0,0,t,t),i3(r)}function m3(e){a3=77;let t=2048,n=1024,[r,i]=r3(t,n),a=i.createLinearGradient(0,0,0,n),[o,s,c]=e.id===`royal`?[`#0a0920`,`#2a1f5c`,`#8a4a6e`]:e.id===`web`?[`#070a1a`,`#17245c`,`#a83252`]:e.id===`classic`?[`#1c120b`,`#3a2618`,`#6b4a30`]:e.id===`space`?[`#05041a`,`#1a1050`,`#5b1f86`]:e.id===`unicorn`?[`#2c1450`,`#6a35a8`,`#e07fc0`]:e.id===`ice`?[`#07203f`,`#1c5f96`,`#a8e4f5`]:[`#123a7c`,`#3f8fe0`,`#bfe9ff`];if(a.addColorStop(0,o),a.addColorStop(.55,s),a.addColorStop(1,c),i.fillStyle=a,i.fillRect(0,0,t,n),e.id===`classic`){for(let e=0;e<46;e++){let e=G()*t,n=300+G()*560,r=26+G()*70,a=i.createRadialGradient(e,n,0,e,n,r);a.addColorStop(0,`rgba(255,214,150,${.08+G()*.16})`),a.addColorStop(.8,`rgba(255,200,130,.07)`),a.addColorStop(1,`transparent`),i.fillStyle=a,i.fillRect(e-r,n-r,2*r,2*r)}return i3(r)}if(e.id!==`block`)for(let e=0;e<260;e++)i.fillStyle=`rgba(255,250,230,${G()*.8})`,i.beginPath(),i.arc(G()*t,G()*n*.6,.6+G()*1.7,0,7),i.fill();if(e.id!==`block`){let e=1214,r=i.createRadialGradient(e,250,40,e,250,330);r.addColorStop(0,`rgba(255,240,205,.75)`),r.addColorStop(.25,`rgba(255,225,180,.22)`),r.addColorStop(1,`transparent`),i.fillStyle=r,i.fillRect(0,0,t,n),i.fillStyle=`#fff3d6`,i.beginPath(),i.arc(e,250,66,0,7),i.fill()}if(e.id===`space`){i.globalCompositeOperation=`lighter`;for(let e=0;e<70;e++){let n=G()*t,r=180+G()*560,a=60+G()*190,o=i.createRadialGradient(n,r,0,n,r,a),s=[`120,50,220`,`220,60,190`,`40,130,240`][e%3];o.addColorStop(0,`rgba(${s},.16)`),o.addColorStop(1,`transparent`),i.fillStyle=o,i.fillRect(n-a,r-a,2*a,2*a)}i.globalCompositeOperation=`source-over`;for(let e=0;e<420;e++)i.fillStyle=`rgba(230,240,255,${.2+G()*.8})`,i.beginPath(),i.arc(G()*t,G()*n,.7+G()*2,0,7),i.fill();let e=i.createRadialGradient(654,290,10,694,330,118);e.addColorStop(0,`#ffe9b8`),e.addColorStop(.5,`#ff9f5c`),e.addColorStop(1,`#5a1f5e`);let r=(e,t)=>{i.save(),i.translate(694,330),i.rotate(-.35),i.scale(1,.28),i.strokeStyle=`rgba(255,225,190,.75)`,i.lineWidth=26,i.beginPath(),i.arc(0,0,190,e,t),i.stroke(),i.restore()};r(Math.PI,Math.PI*2),i.fillStyle=e,i.beginPath(),i.arc(694,330,118,0,7),i.fill(),r(0,Math.PI);for(let[e,r,a,o]of[[30,700,`#2b1a6e`,`#4a2fa8`],[20,800,`#150c40`,`#2d1b78`]])for(let s=0;s<e;s++){let c=t/e*1.3,l=s*t/e,u=r+G()*130;i.fillStyle=a,i.beginPath(),i.moveTo(l,n),i.lineTo(l+c*.45,u),i.lineTo(l+c*.5,n),i.fill(),i.fillStyle=o,i.beginPath(),i.moveTo(l+c*.45,u),i.lineTo(l+c,n),i.lineTo(l+c*.5,n),i.fill()}}else if(e.id===`unicorn`||e.id===`ice`){let r=e.id===`ice`,a=t/2,o=(e,t,a,o,s,c)=>{i.fillStyle=o,i.fillRect(e-a/2,t,a,n),i.fillStyle=s,i.beginPath(),i.moveTo(e-a*.66,t+4),i.lineTo(e,t-a*(r?2.6:1.7)),i.lineTo(e+a*.66,t+4),i.fill(),r&&(i.fillStyle=`rgba(255,255,255,.35)`,i.beginPath(),i.moveTo(e-a*.66,t+4),i.lineTo(e,t-a*2.6),i.lineTo(e-a*.1,t+4),i.fill()),i.fillStyle=c;for(let n=0;n<3;n++)i.beginPath(),i.arc(e,t+34+n*62,a*.13,0,7),i.fill(),i.fillRect(e-a*.13,t+34+n*62,a*.26,18)};if(r){i.globalCompositeOperation=`lighter`;for(let[e,n,r]of[[250,`80,255,190`,.0065],[330,`90,190,255`,.009],[200,`190,120,255`,.005]])for(let a=0;a<t;a+=6){let t=e+Math.sin(a*r)*70+Math.sin(a*r*2.7)*24,o=170+Math.sin(a*r*4)*60,s=i.createLinearGradient(0,t-o,0,t+30);s.addColorStop(0,`rgba(${n},0)`),s.addColorStop(.8,`rgba(${n},.26)`),s.addColorStop(1,`rgba(${n},0)`),i.fillStyle=s,i.fillRect(a,t-o,6,o+30)}i.globalCompositeOperation=`source-over`;for(let[e,r,a,o]of[[14,560,`#2f78ae`,`#5aa8d4`],[18,700,`#1f5f96`,`#8fd0ee`]])for(let s=0;s<e;s++){let c=t/e*1.7,l=(s-.4)*t/e,u=r+G()*120;i.fillStyle=a,i.beginPath(),i.moveTo(l,n),i.lineTo(l+c*.5,u),i.lineTo(l+c,n),i.fill(),i.fillStyle=o,i.beginPath(),i.moveTo(l+c*.5,u),i.lineTo(l+c*.2,n),i.lineTo(l+c*.52,n),i.fill()}}else{u3.forEach((e,t)=>{i.beginPath(),i.arc(a,860,640-t*26,Math.PI,0),i.strokeStyle=e,i.globalAlpha=.62,i.lineWidth=27,i.stroke()}),i.globalAlpha=1;for(let e=0;e<120;e++){let n=G()*t,r=720+G()*300,a=40+G()*90;i.fillStyle=[`rgba(225,150,215,.45)`,`rgba(185,130,235,.45)`,`rgba(250,190,230,.4)`][e%3],i.beginPath(),i.arc(n,r,a,0,7),i.fill()}}let[s,c,l,u,d]=r?[`#7cc4e8`,`#4f9fd0`,`#d8f4ff`,`#a8def5`,`#fff6c8`]:[`#d99be0`,`#b878d0`,`#7d45c4`,`#e85fa0`,`#fff0a8`];for(let e of[-700,0,700]){let t=e?.62:1;for(let[r,i,f,p]of[[-210,700,62,1],[210,690,62,1],[-118,610,74,0],[118,620,74,0],[0,530,104,1]])o(a+e+r*t,n-(n-i)*t,f*t,p?s:c,p?l:u,d);i.fillStyle=s,i.fillRect(a+e-230*t,n-200*t,460*t,200*t)}if(!r)for(let e=0;e<60;e++)i.fillStyle=e%2?`rgba(235,170,220,.7)`:`rgba(205,150,235,.7)`,i.beginPath(),i.arc(G()*t,930+G()*80,34+G()*60,0,7),i.fill()}else if(e.id===`royal`){let e=(e,t,r,a)=>{i.fillStyle=a,i.fillRect(e-r*.5,t,r,n),i.beginPath(),i.moveTo(e-r*.5,t),i.bezierCurveTo(e-r*.75,t-r*.55,e-r*.18,t-r*.7,e,t-r),i.bezierCurveTo(e+r*.18,t-r*.7,e+r*.75,t-r*.55,e+r*.5,t),i.fill(),i.fillRect(e-2,t-r*1.22,4,r*.3),i.beginPath(),i.arc(e,t-r*1.08,r*.045,0,7),i.fill()};for(let t=0;t<26;t++)e(t*84+G()*40,660+G()*90,46+G()*70,`#2b1d50`);for(let t=0;t<15;t++)e(t*146+G()*40,760+G()*70,80+G()*80,`#1a1238`);for(let e=0;e<300;e++)i.fillStyle=`rgba(255,${180+G()*50},100,${.4+G()*.5})`,i.fillRect(G()*t,780+G()*240,4,7)}else if(e.id===`web`)for(let[e,r,a,o]of[[34,560,`#1a2450`,.25],[24,660,`#101736`,.45],[17,780,`#0a0f26`,.6]])for(let s=0;s<e;s++){let c=t/e*(.8+G()*.5),l=s*t/e,u=r+G()*170-(G()<.2?130:0);i.fillStyle=a,i.fillRect(l,u,c,n),G()<.4&&i.fillRect(l+c/2-2,u-50,4,50);for(let e=u+14;e<n;e+=20)for(let t=l+8;t<l+c-10;t+=15)G()<o*.6&&(i.fillStyle=G()<.75?`rgba(255,214,130,.75)`:`rgba(130,190,255,.75)`,i.fillRect(t,e,7,10))}else{for(let e=0;e<12;e++){let e=G()*t,n=90+G()*300;i.fillStyle=`rgba(255,255,255,.85)`,i.fillRect(e,n,182,26),i.fillRect(e+26,n-26,104,26),i.fillRect(e+52,n-52,52,26)}for(let e=0;e<64;e++){let t=Math.round(3+4*Math.sin(e*.35)+G()*5)*32,r=e*32;i.fillStyle=`#3f9a52`,i.fillRect(r,864-t,33,n),i.fillStyle=`#7fd06a`,i.fillRect(r,864-t,33,32),i.fillStyle=`#7a4b2a`,i.fillRect(r,864-t+96,33,n)}}return i3(r)}var h3=new Map;function g3(e,t){let n=e.flat+t,r=h3.get(n);if(!r){let[i,a]=r3(256),o={p:205,r:190,n:182,b:168,q:160,k:140}[t];a.translate(128,128+{p:.8,r:.93,n:1.12,b:1.2,q:1.29,k:1.57}[t]*o/2),a.scale(o,-o);let s=new Path2D(E2(t,e.horn));a.lineJoin=`round`,a.shadowColor=`rgba(0,0,0,.5)`,a.shadowBlur=10,a.shadowOffsetY=5,a.strokeStyle=e.edge,a.lineWidth=.075,a.stroke(s),a.shadowColor=`transparent`,a.fillStyle=e.flat,a.fill(s),h3.set(n,r=i3(i))}return r}function _3(e){let[t,n]=r3(128);if(e===`glow`){let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`#fff`),e.addColorStop(.25,`rgba(255,255,255,.55)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}if(e===`ring`&&(n.strokeStyle=`#fff`,n.lineWidth=11,n.beginPath(),n.arc(64,64,52,0,7),n.stroke()),e===`dot`&&(n.fillStyle=`#fff`,n.beginPath(),n.arc(64,64,22,0,7),n.fill(),n.strokeStyle=`rgba(255,255,255,.5)`,n.lineWidth=5,n.beginPath(),n.arc(64,64,32,0,7),n.stroke()),e===`square`){let e=n.createRadialGradient(64,64,20,64,64,92);e.addColorStop(0,`rgba(255,255,255,.35)`),e.addColorStop(1,`#fff`),n.fillStyle=e,n.fillRect(0,0,128,128)}return i3(t)}var v3=9.3,y3=e=>[e.charCodeAt(0)-97-3.5,3.5-(e[1]-1)],b3=(e,t)=>{let n=Math.round(e+3.5),r=Math.round(3.5-t);return n>=0&&n<8&&r>=0&&r<8?String.fromCharCode(97+n)+(r+1):void 0},x3=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,S3=class{constructor(e,t){this.el=e,this.onTap=()=>{},this.onDragStart=()=>!1,this.canPick=()=>!1,this.onDrop=()=>{},this.onSound=()=>{},this.onQuality=()=>{},this.fps=0,this.quality=`high`,this.auto=!0,this.theme=n3(`royal`),this.scene=new Ei,this.cam=new hm(38,1,.1,120),this.rig={az:0,tilt:.62,dist:16,lookY:0,lookX:0,tx:0,tz:0,cx:0,cy:0,fov:38},this.stage={x:0,y:0,w:1,h:1},this.mode=`home`,this.flatView=!1,this.side=`w`,this.world=new vi,this.set=new vi,this.pieces=new Map,this.key=new vm(0xffffff,3),this.rim=new vm(0xffffff,2),this.hemi=new rm(0xffffff,0,.6),this.things=new vi,this.thing=new Map,this.marks=new vi,this.tx={glow:_3(`glow`),ring:_3(`ring`),dot:_3(`dot`),square:_3(`square`)},this.lamps=[],this.clock=new Cm,this.frames=[],this.slow=0,this.fx=new T4,this.running=!0,this.showUntil=0,this.ray=new lh,this.hot=new Set,this.down=e=>{if(this.show){this.show.stop();return}if(this.mode!==`board`||this.drag)return;this.busy&&this.finish();let t=this.pick(e);t?(this.drag={id:e.pointerId,sq:t,x:e.clientX,y:e.clientY,on:!1},this.el.setPointerCapture(e.pointerId)):this.onTap(void 0)},this.moveP=e=>{let t=this.drag;if(t&&t.id===e.pointerId){if(!t.on&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>10){if(!this.onDragStart(t.sq)){this.drag=void 0;return}t.on=!0,t.piece=this.pieces.get(t.sq),t.piece&&h2.killTweensOf(t.piece.root.position)}if(t.on&&t.piece){this.aim(e);let n=this.ground(.45);n&&t.piece.root.position.set(vn.clamp(n.x,-4.6,4.6),this.flatView?.1:.45,vn.clamp(n.z,-4.6,4.6))}}},this.up=e=>{let t=this.drag;if(!t||t.id!==e.pointerId)return;if(this.drag=void 0,!t.on){this.onTap(t.sq);return}this.aim(e);let n=this.ground(this.flatView?0:.3);this.onDrop(t.sq,n&&b3(n.x,n.z))},this.cancelP=e=>{let t=this.drag;t?.id===e.pointerId&&(this.drag=void 0,t.on&&this.settle(t.sq))},this.m4=new hr,this.quat=new yn,this.eul=new Tr,this.vp=new H,this.vs=new H,this.tick=e=>{this.clock.update();let t=e&&e<1?e:this.clock.getDelta(),n=Math.min(t,.1),r=this.clock.getElapsed();this.mode===`home`&&!x3()&&(this.rig.az=-.5+Math.sin(r*.12)*.28);for(let e of this.lamps){let t=e.userData;e.material.opacity=t.o*(.86+.14*Math.sin(r*9+t.k)*Math.sin(r*5.3+t.k*2))}if(!x3())for(let e of this.thing.values())e.userData.kind===`star`?(e.children[0].rotation.z=Math.sin(r*1.9+e.position.x)*.3,e.children[0].rotation.y=Math.sin(r*1.3+e.position.z)*.5,e.children[0].position.y=.42+Math.sin(r*2.4+e.position.z)*.05):e.userData.kind===`flag`&&(e.children[1].rotation.y=Math.sin(r*3)*.22);if(this.dust.visible){let e=this.dust.geometry.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t)+n*(.1+t%7*.02);i>6&&(i=0),e.setY(t,i),e.setX(t,e.getX(t)+Math.sin(r*.4+t)*n*.07)}e.needsUpdate=!0}let i=this.bits,a=!1;for(let e=0;e<i.life.length;e++)if(i.life[e]>0){a=!0,i.life[e]-=n;let t=e*3;i.v[t+1]-=9*n;for(let e=0;e<3;e++)i.p[t+e]+=i.v[t+e]*n;i.p[t+1]<.05&&i.v[t+1]<0&&(i.p[t+1]=.05,i.v[t+1]*=-.4,i.v[t]*=.7,i.v[t+2]*=.7);let o=Math.max(0,Math.min(1,i.life[e]*2.5));this.m4.compose(this.vp.set(i.p[t],i.p[t+1],i.p[t+2]),this.quat.setFromEuler(this.eul.set(r*7+e,r*5+e*2,0)),this.vs.setScalar(o)),i.m.setMatrixAt(e,this.m4)}if(a&&(i.m.instanceMatrix.needsUpdate=!0),this.fx.step(n,this.r.domElement.height/2,this.mode===`home`,x3()),this.quality===`high`)for(let e of this.pieces.values())e.mirror.position.y=-2*e.root.position.y/Math.max(.01,e.root.scale.y);if(this.place(),this.draw&&this.r.render(this.scene,this.cam),t>8){this.frames=[];return}this.frames.push(t);let o=this.frames.reduce((e,t)=>e+t,0),s=this.frames.length;(s>=60||o>2.5&&s>1)&&(this.fps=Math.round(s/o),this.frames=[],this.auto&&this.quality!==`low`&&(this.slow=this.fps<45?this.slow+1:0,this.slow>=2&&(this.setQuality(this.quality===`high`&&this.fps>=15?`medium`:`low`),this.auto=!0)))},this.draw=!0,this.r=new Sy({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.r.toneMapping=4,this.r.toneMappingExposure=1.08,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.key.position.set(-5,10,4.5),this.key.castShadow=!0,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.025,this.key.shadow.radius=4,Object.assign(this.key.shadow.camera,{left:-6.5,right:6.5,top:6.5,bottom:-6.5,near:1,far:24}),this.rim.position.set(6,5,-8),this.scene.add(this.key,this.rim,this.hemi,this.world,this.set,this.marks,this.things,this.fx.group);let n=new al(new xf(.075),new op({roughness:.3,metalness:.15}),220);n.frustumCulled=!1,n.setColorAt(0,new U),this.bits={m:n,p:new Float32Array(660),v:new Float32Array(660),life:new Float32Array(220),next:0};let r=new hr().makeScale(0,0,0);for(let e=0;e<220;e++)n.setMatrixAt(e,r);this.scene.add(n),this.setQuality(t),this.setTheme(`royal`),e.addEventListener(`pointerdown`,this.down),e.addEventListener(`pointermove`,this.moveP),e.addEventListener(`pointerup`,this.up),e.addEventListener(`pointercancel`,this.cancelP),e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),document.addEventListener(`visibilitychange`,()=>{this.running=!document.hidden,this.running?(this.frames=[],this.clock.reset(),this.r.setAnimationLoop(this.tick)):this.r.setAnimationLoop(null)}),this.r.setAnimationLoop(this.tick)}setQuality(e){this.auto=e===`auto`,e===`auto`&&(e=`high`),this.quality=e,this.frames=[],this.slow=0;let t=e===`high`?2048:1024;this.key.shadow.mapSize.x!==t&&(this.key.shadow.mapSize.set(t,t),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.fx.power=e===`high`?1:e===`medium`?.7:.35,this.field&&(this.fx.quiet=e===`low`||x3()),this.r.shadowMap.autoUpdate=e!==`low`;for(let t of this.pieces.values())t.mirror.visible=e===`high`&&!this.flatView;this.field&&(this.field.material.opacity=e===`high`?.88:1),this.dust&&(this.dust.visible=e!==`low`&&this.theme.id!==`classic`),this.resize(),this.r.shadowMap.needsUpdate=!0,this.onQuality(e)}setTheme(e){let t=this.theme=n3(e);this.world.traverse(e=>{let t=e;if(t.isMesh||e.isPoints){t.geometry.dispose();for(let e of[t.material].flat())e.map?.dispose(),e.dispose()}}),this.world.clear(),this.lamps=[],this.scene.background=new U(t.back),this.key.color.set(t.key),this.key.intensity=t.id===`block`||t.open?1.9:t.id===`royal`?2.8:t.id===`space`?2:3.2,this.rim.color.set(t.fill),this.rim.intensity=2.6,this.hemi.color.set(t.fill),this.hemi.groundColor.set(t.glow),this.hemi.intensity=(t.id,.5),this.scene.environment=this.makeEnv(t),this.scene.environmentIntensity=t.id===`block`?.38:t.id===`space`||t.open?.5:.7;let n=f3(t,v3),r=new op({color:t.frame,roughness:.42}),i=this.field=new bc(new gf(8,8),new op({map:d3(t),roughness:t.id===`block`?.6:.28,transparent:!0}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0;let o=new Eu,s=v3/2-.12;o.moveTo(-4.53,-4.53),o.lineTo(s,-4.53),o.lineTo(s,s),o.lineTo(-4.53,s),o.closePath();let c=new Tu;c.moveTo(-4,-4),c.lineTo(-4,4),c.lineTo(4,4),c.lineTo(4,-4),c.closePath(),o.holes.push(c);let l=new df(o,{depth:.42,bevelEnabled:!0,bevelSize:.12,bevelThickness:.1,bevelSegments:4}),u=l.attributes.uv,d=l.attributes.position;for(let e=0;e<u.count;e++)u.setXY(e,d.getX(e)/v3+.5,d.getY(e)/v3+.5);let f=new bc(l,[new op({map:n,roughness:.38,metalness:.1}),r]);f.rotation.x=-Math.PI/2,f.position.y=-.5,f.castShadow=f.receiveShadow=!0;let p=new bc(new gf(8.2,8.2),new nc({color:t.back}));p.rotation.x=-Math.PI/2,p.position.y=-1.75,p.material.color.multiplyScalar(.5),this.world.add(i,f,p);let m=new op({color:t.id===`web`?0xdfe6f2:0xe0a63c,metalness:1,roughness:.25});for(let[e,n]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let r=new bc(t.style===`blocks`?new wl(.42,.16,.42):new bf(.19,20,12),m);r.position.set(e*4.33,.03,n*4.33),r.castShadow=!0,t.id!==`classic`&&(this.world.add(r),this.lamp(t,m,e*5.55,n*6))}let h=new bc(new Tl(15,48),new op({map:p3(t),roughness:.32,metalness:.1,transparent:!0}));h.rotation.x=-Math.PI/2,h.position.y=-.62,h.receiveShadow=!0,h.renderOrder=-1;let g=m3(t);g.wrapS=a,g.repeat.x=2;let _=new bc(new El(40,40,34,64,1,!0,Math.PI*.5,Math.PI*2),new nc({map:g,side:1,fog:!1,toneMapped:!1}));_.position.y=9,this.world.add(h,_);let v=new Float32Array(390);for(let e=0;e<130;e++)v[e*3]=(Math.random()-.5)*13,v[e*3+1]=Math.random()*6,v[e*3+2]=(Math.random()-.5)*13;let y=new wo;y.setAttribute(`position`,new oo(v,3)),this.dust=new _l(y,new fl({size:.075,map:this.tx.glow,color:t.glow,transparent:!0,opacity:.55,depthWrite:!1,blending:2})),this.dust.visible=this.quality!==`low`&&t.id!==`classic`,this.world.add(this.dust),this.mats={w:x4(t,`w`),b:x4(t,`b`)},this.mirrorMats={w:this.mats.w,b:this.mats.b};let b=[...this.pieces.entries()];this.set.clear(),this.pieces.clear();for(let[e,t]of b)this.put(e,t.type,t.color);this.fx.setTheme(t),this.fx.quiet=this.quality===`low`||x3(),this.fx.warm(this.r,this.scene,this.cam),this.setQualityKeep()}setQualityKeep(){this.field.material.opacity=this.quality===`high`?.88:1,this.r.shadowMap.needsUpdate=!0}lamp(e,t,n,r){let i=new vi;if(i.position.set(n,-.62,r),e.style===`blocks`){let e=new bc(new wl(.5,.5,.5),new op({color:0xffd84d,emissive:0xffb020,emissiveIntensity:1.1}));e.position.y=.25,i.add(e)}else{let e=new bc(new mf([[0,0],[.3,0],[.26,.06],[.09,.12],[.07,.32],[.14,.38],[.34,.44],[.42,.56],[.37,.56],[.2,.48],[0,.47]].map(e=>new V(e[0],e[1])),24),t);e.castShadow=!0,i.add(e)}for(let[t,n,r]of[[.62,.74,1],[3.6,.7,.42]]){let a=new Ss(new cs({map:this.tx.glow,color:e.glow,transparent:!0,opacity:r,blending:2,depthWrite:!1}));a.position.y=e.style===`blocks`?.25:n,a.scale.set(t*(t<1?.55:1),t,1),a.userData={o:r,k:Math.random()*9},this.lamps.push(a),i.add(a)}this.world.add(i)}makeEnv(e){let t=new Ei,n=(e,n,r,i,a,o,s,c)=>{let l=new bc(new wl(o,s,c),new nc({color:new U(e).multiplyScalar(n)}));l.position.set(r,i,a),t.add(l)};return t.background=new U(e.back).lerp(new U(e.fill),.12),n(e.key,9,-3,7,2,5,.1,2.4),n(e.key,5,-8,2.5,0,.1,3,1.4),n(e.key,5,-8,2.5,3,.1,3,1.4),n(e.fill,7,8,3,-3,.1,5,3),n(e.glow,5,0,2,8,2,2,.1),n(e.fill,3,0,3,-8,7,1.4,.1),n(0xffffff,4,5,6,5,1.2,.1,1.2),this.pmrem??=new vg(this.r),this.env?.dispose(),this.env=this.pmrem.fromScene(t,.02),t.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),this.env.texture}put(e,t,n){let r=v4(this.theme.style,t),i=new vi,a=new bc(r,this.mats[n]);a.castShadow=!0,a.receiveShadow=!0;let o=new bc(r,this.mirrorMats[n]);o.scale.y=-1,o.visible=this.quality===`high`&&!this.flatView;let s=new bc(new gf(1,1),new nc({map:g3(this.theme.side[n],t),transparent:!0,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,s.renderOrder=5,a.visible=!this.flatView,s.visible=this.flatView,i.add(a,o,s);let[c,l]=y3(e);i.position.set(c,0,l);let u={type:t,color:n,root:i,body:a,mirror:o,flat:s};return this.face(u),this.set.add(i),this.pieces.set(e,u),u}face(e){if(e.type===`n`){let t=e.color===`w`?Math.PI/2-1.2:-Math.PI/2-1.2;e.body.rotation.y=e.mirror.rotation.y=t}e.flat.rotation.z=this.side===`w`?0:Math.PI}drop(e){let t=this.pieces.get(e);t&&(this.set.remove(t.root),t.flat.geometry.dispose(),t.flat.material.dispose(),this.pieces.delete(e))}sync(e,t=!1){this.finish(),this.show?.stop();let n=new Map;for(let t of e.board())for(let e of t)e&&n.set(e.square,e);for(let[e,t]of[...this.pieces]){let r=n.get(e);r&&r.type===t.type&&r.color===t.color||this.drop(e)}for(let[e,t]of n){let n=this.pieces.get(e)??this.put(e,t.type,t.color),[r,i]=y3(e);n.root.position.set(r,0,i),n.root.rotation.set(0,0,0),n.root.scale.setScalar(1),n.mirror.visible=this.quality===`high`&&!this.flatView}if(this.r.shadowMap.needsUpdate=!0,t&&!x3()){let e=this.busy=h2.timeline({onComplete:()=>{this.busy=void 0,this.r.shadowMap.needsUpdate=!0}});for(let[t,n]of this.pieces){let[r,i]=y3(t),a=Math.abs(r)*.07+(4-Math.abs(i))*.16,o=`kqr`.includes(n.type),s=Math.atan2(i,r)+2.3,c=7+Math.random()*2;e.from(n.root.position,{x:Math.cos(s)*c,z:Math.sin(s)*c,duration:.85,ease:`power2.out`},a).from(n.root.position,{y:6.5+Math.random()*2,duration:.85,ease:`power2.in`},a).from(n.root.rotation,{y:7,duration:.95,ease:`power2.out`},a).from(n.root.scale,{x:.01,y:.01,z:.01,duration:.3,ease:`back.out(2)`},a),e.to(n.root.scale,{y:.8,x:1.12,z:1.12,duration:.06},a+.85).to(n.root.scale,{x:1,y:1,z:1,duration:.16,ease:`back.out(3)`},a+.91),e.call(()=>{this.busy&&(this.fx.spray(r,.1,i,this.fx.cols,o?12:5,{speed:1.6,up:1.4,life:.5,size:.1}),o&&this.fx.ring(r,i,this.theme.glow,1.7,.5))},[],a+.86)}}}finish(){this.show?.stop();let e=this.busy;e&&(this.busy=void 0,e.progress(1),this.fx.shake=0)}get animating(){return!!this.busy}get still(){return!this.busy&&!h2.isTweening(this.rig)}play(e,t,n=!1){this.finish();let r=this.pieces.get(e.from);if(!r)return this.sync(t),Promise.resolve();let[i,a]=y3(e.from),[o,s]=y3(e.to),c=Math.hypot(o-i,s-a),l=r.root,u=x3()||n||this.flatView,d=e.isEnPassant()?e.to[0]+e.from[1]:e.to,f=e.captured?this.pieces.get(d):void 0;return new Promise(p=>{let m=this.busy=h2.timeline({onComplete:()=>{this.busy=void 0,this.sync(t),p()}}),h=n?.1:u?.22:Math.min(.5,.3+c*.03),g=()=>{if(f){let[e,t]=y3(d);this.set.remove(f.root),this.flatView||x3()?this.burst([e,t],f.color,30):this.fx.shatter(f.type,f.color,e,t,f.body.rotation.y,o-i,s-a),this.onSound(`capture`),`qrbn`.includes(f.type)&&this.onSound(`shatter`)}};if(u)m.to(l.position,{x:o,z:s,y:0,duration:h,ease:`power2.out`},0),m.call(g,[],h*.8);else if(e.piece===`n`){h=.52,this.onSound(`leap`),m.to(l.position,{x:o,z:s,duration:h,ease:`power1.inOut`},0).to(l.position,{y:1.75,duration:h*.5,ease:`power2.out`},0).to(l.position,{y:0,duration:h*.5,ease:`power2.in`},h*.5);let e=(s-a)*.13,t=-(o-i)*.13;m.to(l.rotation,{x:-e,z:-t,duration:h*.4},0).to(l.rotation,{x:e*.7,z:t*.7,duration:h*.35},h*.4).to(l.rotation,{x:0,z:0,duration:h*.25},h*.75).call(g,[],h*.9)}else if(e.piece===`r`)this.onSound(`slide`),h=Math.min(.55,.36+c*.03),m.to(l.position,{x:o,z:s,duration:h,ease:`power3.inOut`},0).to(l.rotation,{x:(s-a)/c*-.07,z:(o-i)/c*.07,duration:h*.4},0).to(l.rotation,{x:0,z:0,duration:h*.4,ease:`back.out(4)`},h*.6).call(g,[],h*.72);else if(e.piece===`b`)m.to(l.position,{x:o,z:s,duration:h,ease:`sine.inOut`},0).to(l.position,{y:.3,duration:h*.4,ease:`sine.out`},0).to(l.position,{y:0,duration:h*.4,ease:`sine.in`},h*.6).to(l.rotation,{y:Math.PI*2,duration:h,ease:`sine.inOut`},0).call(g,[],h*.8);else if(e.piece===`q`)this.trail(i,a,o,s,h),m.to(l.position,{x:o,z:s,duration:h,ease:`power2.inOut`},0).to(l.position,{y:.4,duration:h*.45,ease:`power2.out`},0).to(l.position,{y:0,duration:h*.4,ease:`power2.in`},h*.55).call(g,[],h*.78);else if(e.piece===`p`){let e=c>1.9?2:1;h=.3+(e-1)*.12,m.to(l.position,{x:o,z:s,duration:h,ease:`none`},0);for(let t=0;t<e;t++)m.to(l.position,{y:.42,duration:h/e/2,ease:`power2.out`},t*h/e).to(l.position,{y:0,duration:h/e/2,ease:`power2.in`},(t+.5)*h/e);m.call(g,[],h*.7)}else m.to(l.position,{x:o,z:s,duration:h,ease:`power2.inOut`},0).to(l.position,{y:.22,duration:h/2,ease:`sine.out`},0).to(l.position,{y:0,duration:h/2,ease:`sine.in`},h/2).call(g,[],h*.8);if(this.theme.id===`web`&&!u&&c>1.9&&this.webLine(r,o,s,h),u||m.to(l.scale,{y:.88,x:1.07,z:1.07,duration:.05},h-.03).to(l.scale,{x:1,y:1,z:1,duration:.09,ease:`back.out(3)`}),m.call(()=>{this.onSound(`land`),!u&&!f&&e.piece!==`p`&&(this.fx.ring(o,s,this.theme.glow,1.5,.45),this.fx.spray(o,.06,s,this.fx.cols,9,{speed:1.5,up:.9,life:.45,size:.09}))},[],h),!u&&(e.captured||`nqb`.includes(e.piece)))for(let e=1;e<8;e++)m.call(()=>this.fx.spray(l.position.x,l.position.y+.35,l.position.z,this.fx.cols,4,{speed:.35,up:.3,life:.55,size:.12,g:.8}),[],h*e/8);if(e.isKingsideCastle()||e.isQueensideCastle()){let t=e.isKingsideCastle(),n=this.pieces.get((t?`h`:`a`)+e.from[1]),r=t?1.5:-.5;n&&(m.to(n.root.position,{x:r,duration:u?h:.36,ease:`power2.inOut`},u?0:.1),u||m.to(n.root.position,{y:1.8,duration:.18,ease:`power2.out`},.1).to(n.root.position,{y:0,duration:.18,ease:`power2.in`},.28),m.call(()=>this.sparkle(o,s,26),[],h))}e.promotion&&(u?m.call(()=>this.sparkle(o,s,46),[],h):(m.call(()=>{this.onSound(`charge`),this.fx.pillar(o,s,this.theme.glow,1.9,.62),this.fx.wave(o,s)},[],h).to(l.position,{y:1.5,duration:.55,ease:`power2.out`},h+.05).to(l.rotation,{y:14,duration:.75,ease:`power2.in`},h+.05).to(l.scale,{x:.05,y:.05,z:.05,duration:.2,ease:`power2.in`},h+.6),m.call(()=>{this.set.remove(l);let t=this.put(e.to,e.promotion,e.color);this.pieces.set(e.from,r),t.root.position.y=1.5,t.root.scale.setScalar(.05),this.fx.spray(o,1.7,s,this.fx.cols,90,{ball:!0,speed:3.4,life:.9,size:.16,g:2}),this.busy===m?(h2.to(t.root.scale,{x:1,y:1,z:1,duration:.3,ease:`back.out(2)`}),h2.to(t.root.position,{y:0,duration:.45,ease:`bounce.out`})):(t.root.position.y=0,t.root.scale.setScalar(1))},[],h+.81),m.call(()=>{this.busy===m&&(this.fx.impact(o,s,1.4,this.theme.side[e.color].body),this.onSound(`boom`))},[],h+1.02).call(()=>{},[],h+1.32)))})}spawn(e,t,n,r,i,a,o){x3()&&(i=Math.min(i,8));let s=this.bits;for(let c=0;c<i;c++){let i=s.next=(s.next+1)%s.life.length,l=Math.random()*6.283,u=Math.random()*a;s.p.set([e+Math.cos(l)*.15,t+Math.random()*.6,n+Math.sin(l)*.15],i*3),s.v.set([Math.cos(l)*u,o*(.4+Math.random()*.8),Math.sin(l)*u],i*3),s.life[i]=.7+Math.random()*.5,s.m.setColorAt(i,c%4?r:new U(this.theme.glow))}s.m.instanceColor.needsUpdate=!0}burst([e,t],n,r){this.spawn(e,.2,t,new U(this.theme.side[n].body),r,3,3.4)}sparkle(e,t,n){this.spawn(e,.3,t,new U(this.theme.accent),n,2.2,4.6)}sparkleAt(e,t=40){let[n,r]=y3(e);this.sparkle(n,r,t)}fade(e,t){this.scene.add(e),h2.to(e.material,{opacity:0,duration:.4,delay:t,onComplete:()=>{this.scene.remove(e),e.geometry.dispose(),e.material.dispose()}})}trail(e,t,n,r,i){let a=new bc(new gf(Math.hypot(n-e,r-t),.7),new nc({map:this.tx.glow,color:this.theme.glow,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));a.rotation.set(-Math.PI/2,0,-Math.atan2(r-t,n-e)),a.position.set((n+e)/2,.06,(r+t)/2),h2.from(a.scale,{x:.01,duration:i}),this.fade(a,i*.8)}webLine(e,t,n,r){let i=new El(.022,.022,1,5),a=new bc(i,new nc({color:0xffffff,transparent:!0,opacity:.95})),o=new H,s=new H(t,.08,n),c=new H(0,1,0);this.scene.add(a);let l={t:0};h2.to(l,{t:1,duration:r*.92,ease:`none`,onUpdate:()=>{o.copy(e.root.position),o.y+=w2[e.type]*.8;let t=s.clone().sub(o).multiplyScalar(Math.min(1,l.t*5)),n=Math.max(.01,t.length());a.position.copy(o).addScaledVector(t,.5),a.scale.y=n,a.quaternion.setFromUnitVectors(c,t.normalize())},onComplete:()=>{this.scene.remove(a),i.dispose(),a.material.dispose()}});let u=new bc(new _f(.1,.44,8,3),new nc({color:0xffffff,wireframe:!0,transparent:!0,opacity:.8}));u.rotation.x=-Math.PI/2,u.position.set(t,.05,n),h2.from(u.scale,{x:.1,y:.1,duration:.2}),this.fade(u,r)}pace(e){h2.timeScale(e),this.fx.pace=e}strike(e,t){if(x3()||this.flatView)return;let[n,r]=y3(e),[i,a]=y3(t),o=this.pieces.get(t);if(this.fx.streak([n,.7,r],[i,.8,a],0xff5a4a,90,.55,.15),this.fx.after(.12,()=>{this.fx.ring(i,a,0xff3b30,3.4,.8),this.fx.spray(i,.7,a,[0xff5a4a,0xffd0a0],26,{speed:2,up:2,life:.6,size:.12})}),o&&!this.busy){let e=o.root.rotation;h2.killTweensOf(e),h2.timeline().to(e,{z:.16,duration:.06},.12).to(e,{z:-.14,duration:.09}).to(e,{z:.09,duration:.09}).to(e,{z:0,duration:.1})}}finale(e,t){this.finish();let n=this.pieces.get(e);if(!n||x3()||this.flatView)return this.celebrate(t),new Promise(e=>setTimeout(e,1900));let[r,i]=y3(e),a=t===`w`?1:-1,o=this.theme.glow,s=innerHeight>innerWidth,c=n.root,l=[...this.pieces.entries()].filter(t=>t[0]!==e),u=r>0?-1:1,d=(this.side===`w`?0:Math.PI)+u*.75*(this.side===t?1:-1),f=this.rig.az;for(;d-f>Math.PI;)d-=Math.PI*2;for(;f-d>Math.PI;)d+=Math.PI*2;return new Promise(e=>{let f=!1,p=h2.timeline({onComplete:()=>this.show?.stop()}),m=()=>{if(!f){f=!0,this.show=void 0,p.dead=!0,this.pace(1),c.scale.setScalar(1e-4);for(let[,e]of l)e.color===t?e.root.position.y=0:(e.root.rotation.x=-a*1.35,e.root.position.y=.12);this.r.shadowMap.needsUpdate=!0,this.mode=`board`,this.frameBoard(1.3),e()}};this.show={stop:m};for(let[,e]of l)e.color!==t&&(e.mirror.visible=!1);n.mirror.visible=!1,h2.killTweensOf(this.rig),this.onSound(`whoosh`),p.to(this.rig,{az:d,tilt:1.2,dist:s?9.5:6.6,lookY:.75,lookX:0,tx:r,tz:i,cx:0,cy:0,fov:38,duration:1,ease:`power2.inOut`},0),p.call(()=>{this.onSound(`charge`),this.fx.ring(r,i,0xff4a3a,2.6,.8)},[],.75);for(let e=0;e<9;e++)p.to(c.rotation,{z:(e%2?-1:1)*(.03+e*.014),duration:.07},.8+e*.07);for(let e=0;e<12;e++)p.call(()=>{let t=e*1.9;this.fx.streak([r+Math.cos(t)*1.7,1.6,i+Math.sin(t)*1.7],[r,.8,i],o,12,.3,.11)},[],.8+e*.05);p.call(()=>{c.rotation.z=0,c.scale.setScalar(1e-4),this.r.shadowMap.needsUpdate=!0,this.fx.shatter(`k`,n.color,r,i,n.body.rotation.y,0,-a,.42),this.fx.pillar(r,i,o,2.2,.8,14),this.fx.spray(r,.8,i,[...this.fx.cols,0xffffff],170,{ball:!0,speed:5,life:1.5,size:.17,g:1.6,drag:1.5}),this.fx.shake=.09,this.onSound(`shatter`),this.onSound(`boom`)},[],1.45),p.to(this.rig,{az:d+u*.5,dist:s?11:7.6,duration:1.1,ease:`sine.out`},1.45);for(let[,e]of l){let n=e.root,o=1.6+Math.hypot(n.position.x-r,n.position.z-i)*.11;e.color===t?p.to(n.position,{y:.5,duration:.16,ease:`power2.out`},o+.5).to(n.position,{y:0,duration:.3,ease:`bounce.out`},o+.66):p.to(n.rotation,{x:-a*1.35,z:(Math.random()-.5)*.5,duration:.55,ease:`bounce.out`},o).to(n.position,{y:.12,duration:.3},o)}p.to(this.rig,{az:d+u*1.5,tilt:1.3,dist:s?21:15.5,lookY:s?3.4:2.6,tx:0,tz:0,duration:2.7,ease:`sine.inOut`},2.55);for(let e=0;e<16;e++)p.call(()=>{let t=this.rig.az+Math.PI+(Math.random()-.5)*(s?.75:1.3),n=8+Math.random()*5;this.fx.firework(Math.sin(t)*n,4.5+Math.random()*4.5,Math.cos(t)*n),e%2==0&&this.onSound(`firework`)},[],2.4+e*.17);p.call(()=>{},[],5.5)})}bow(e){let t=this.pieces.get(e);t&&!this.flatView&&!x3()&&(t.mirror.visible=!1,h2.to(t.root.rotation,{z:1.45,duration:.9,ease:`bounce.out`}))}opening(){if(this.mode=`board`,x3()||this.flatView){this.frameBoard(0);return}this.frameBoard(0);let e={...this.rig};h2.killTweensOf(this.rig),Object.assign(this.rig,{az:e.az-2.1,tilt:1.22,dist:innerHeight>innerWidth?17:11.5,lookY:1.4,cx:0,cy:0,fov:38}),this.to(e,2.3),this.showUntil=performance.now()+2300,this.onSound(`whoosh`)}celebrate(e){let t=this.theme.side[e],n=0,r=()=>{n++>9||(this.spawn((Math.random()-.5)*8,1+Math.random()*2,(Math.random()-.5)*8,new U(n%2?t.body:this.theme.accent),22,3.5,4.5),!x3()&&!this.flatView&&(this.fx.firework((Math.random()-.5)*7,2.6+Math.random()*1.6,(Math.random()-.5)*5),n%2&&this.onSound(`firework`)),h2.delayedCall(.35,r))};if(r(),!x3()&&!this.flatView){let e=this.rig.az;h2.to(this.rig,{az:e+Math.PI*2,duration:7,ease:`power1.inOut`,onComplete:()=>{this.rig.az=e}})}}items(e={}){let t=new Set,n=(e,t=.5,n=0,r=0)=>new op({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r}),r=(e,n,r)=>{let i=e+n;if(t.add(i),this.thing.has(i))return;let a=r(),[o,s]=y3(n);a.position.set(o,0,s),a.userData.kind=e,a.traverse(e=>{e.castShadow=!0}),this.thing.set(i,a),this.things.add(a),x3()||h2.from(a.scale,{x:.01,y:.01,z:.01,duration:.4,delay:Math.random()*.3,ease:`back.out(2)`})};for(let t of e.stars??[])r(`star`,t,()=>{let e=new vi,t=new Eu;for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,r=e%2?.17:.36;t[e?`lineTo`:`moveTo`](Math.cos(n)*r,Math.sin(n)*r)}t.closePath();let r=new df(t,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.04,bevelSegments:2});r.translate(0,0,-.025);let i=new bc(r,n(0xffc62e,.25,.4,.35));i.position.y=.42,i.rotation.x=-.75;let a=new bc(new gf(1.1,1.1),new nc({map:this.tx.glow,color:0xffd257,transparent:!0,opacity:.6,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=.02,a.renderOrder=2,e.add(i,a),e});for(let t of e.rocks??[])r(`rock`,t,()=>{let e=new vi,t=this.theme.style===`blocks`,r=n(t?9146265:8222599,.85);r.flatShading=!0;for(let[n,i,a]of[[-.12,.08,.27],[.17,-.06,.22],[.06,.2,.15]]){let o=new bc(t?new wl(a*1.7,a*1.7,a*1.7):new nu(a),r);o.position.set(n,a*.8,i),o.rotation.y=t?0:n*20,e.add(o)}return e});e.flag&&r(`flag`,e.flag,()=>{let e=new vi,t=new bc(new El(.04,.04,1.25,8),n(0xe9d9b0,.3,.6));t.position.set(-.3,.57,-.3);let r=new Eu;r.moveTo(0,0),r.lineTo(.7,.22),r.lineTo(0,.44),r.closePath();let i=new bc(new vf(r),new op({color:0xff8a1f,emissive:0xff6a00,emissiveIntensity:.55,side:2}));i.position.set(-.3,.76,-.3),i.rotation.x=-.35,i.name=`cloth`;let a=new bc(new gf(1,1),new nc({map:this.tx.square,color:0xffa53a,transparent:!0,opacity:.95,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=.015,a.renderOrder=2,e.add(t,i,a),e});for(let[e,n]of[...this.thing])if(!t.has(e)){this.thing.delete(e);let t=()=>{this.things.remove(n),n.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())})};n.userData.kind===`star`&&!x3()?h2.to(n.position,{y:1.8,duration:.35,ease:`power2.out`,onComplete:t}):t()}this.r.shadowMap.needsUpdate=!0}mark(e){for(let e of this.marks.children)h2.killTweensOf([e.scale,e.material]),e.geometry.dispose(),e.material.dispose();this.marks.clear();let t=(e,t,n,r,i=1,a=.012)=>{let[o,s]=y3(e),c=new bc(new gf(i,i),new nc({map:t,color:n,transparent:!0,opacity:r,depthWrite:!1,toneMapped:!1}));return c.rotation.x=-Math.PI/2,c.position.set(o,a,s),c.renderOrder=2,this.marks.add(c),c};for(let n of e.last??[])t(n,this.tx.square,this.theme.accent,.42,.97);if(e.check){let n=t(e.check,this.tx.glow,`#ff2a2a`,1,1.9,.02);h2.fromTo(n.material,{opacity:.55},{opacity:1,duration:.5,repeat:9,yoyo:!0})}for(let n of e.danger??[])t(n,this.tx.square,`#ff2f45`,.5,.97,.014);e.selected&&t(e.selected,this.tx.square,`#8dffbe`,.75,.98,.016);for(let n of e.hint??[]){let e=t(n,this.tx.ring,`#ffe066`,1,1.08,.026);x3()||h2.fromTo(e.scale,{x:1.25,y:1.25},{x:.95,y:.95,duration:.45,repeat:-1,yoyo:!0,ease:`sine.inOut`})}for(let n of e.targets??[]){let e=t(n.to,n.capture?this.tx.ring:this.tx.dot,n.capture?`#ff6a4d`:`#8dffbe`,.95,n.capture?1:.9,.022);x3()||h2.from(e.scale,{x:.2,y:.2,duration:.18,ease:`back.out(2)`})}}lift(e){for(let[t,n]of this.pieces)this.busy||h2.to(n.root.position,{y:t===e&&!this.flatView?.22:0,duration:.14,overwrite:`auto`})}setStage(e,t,n,r){this.stage={x:e,y:t,w:n,h:r},this.mode===`board`&&this.frameBoard(0)}home(e=!1){this.mode=`home`;let t=innerWidth>innerHeight;this.to({az:-.5,tilt:1.33,dist:t?11.5:15,lookY:t?1.9:2.6,lookX:t?-2.4:0,tx:0,tz:0,cx:0,cy:0,fov:38},e?0:1.2)}board(e=1.3){this.mode=`board`,this.frameBoard(e)}setSide(e,t=.8){if(e===this.side)return;this.side=e;let n=e===`w`?1:-1;this.key.position.set(-5*n,10,4.5*n),this.rim.position.set(6*n,5,-8*n),this.r.shadowMap.needsUpdate=!0;for(let e of this.pieces.values())this.face(e);this.mode===`board`&&this.frameBoard(t)}setFlat(e){this.finish(),this.flatView=e;for(let t of this.pieces.values())t.body.visible=!e,t.flat.visible=e,t.mirror.visible=!e&&this.quality===`high`;this.r.shadowMap.needsUpdate=!0,this.mode===`board`&&this.frameBoard(.7)}to(e,t){h2.killTweensOf(this.rig),t<=0||x3()?Object.assign(this.rig,e):h2.to(this.rig,{...e,duration:t,ease:`power2.inOut`})}frameBoard(e){let t=this.stage,n=innerWidth,r=innerHeight,i=t.h/t.w,a=this.flatView?1e-4:i>.98&&n<700?.44:i>1.25?.55:i>.95?.72:.86,o=n<700&&r>n,s=o?20:30,c=new hm(s,n/r,.1,200),l=[],u=o?4.42:4.71,d=this.flatView?.1:1.35;for(let e of[-u,u])for(let t of[-u,u])l.push(new H(e,0,t),new H(e*.8,t<0?d:0,t*.8));let f=e=>{c.position.set(0,Math.cos(a)*e,Math.sin(a)*e),c.lookAt(0,0,0),c.updateMatrixWorld();let t=9,n=-9,r=9,i=-9;for(let e of l){let a=e.clone().project(c);t=Math.min(t,a.x),n=Math.max(n,a.x),r=Math.min(r,a.y),i=Math.max(i,a.y)}return[t,n,r,i]},p=6,m=110;for(let e=0;e<26;e++){let e=(p+m)/2,[i,a,o,s]=f(e);(a-i)/2*n>t.w||(s-o)/2*r>t.h?p=e:m=e}let[h,g,_,v]=f(m),y=((h+g)/2+1)/2*n,b=(1-(_+v)/2)/2*r,x=this.side===`w`?0:Math.PI,S=Math.PI*2;this.rig.az=(this.rig.az%S+S)%S,x===0&&this.rig.az>Math.PI&&(x=S),this.to({az:x,tilt:a,dist:m,lookY:0,lookX:0,tx:0,tz:0,cx:y-(t.x+t.w/2),cy:b-(t.y+t.h/2),fov:s},e)}resize(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio,this.quality===`high`?2:this.quality===`medium`?1.35:1)),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.mode===`home`&&this.home(!0)}aim(e){this.ray.setFromCamera(new V(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),this.cam)}ground(e=0){return this.ray.ray.intersectPlane(new as(new H(0,1,0),-e),new H)??void 0}pick(e){this.aim(e);let t=this.ground(),n=t&&b3(t.x,t.z);if(this.flatView||n&&this.hot.has(n))return n;let r,i=1/0,a=new H,o=e.clientX/innerWidth*2-1,s=1-e.clientY/innerHeight*2,c=innerWidth/innerHeight;for(let[e,t]of this.pieces){let l=w2[t.type],{x:u,z:d}=t.root.position,f=new ma(new H(u-.27,0,d-.27),new H(u+.27,l,d+.27));if(e!==n&&!this.ray.ray.intersectBox(f,a))continue;a.set(u,l*.4,d).project(this.cam);let p=Math.hypot((a.x-o)*c,a.y-s)*(this.canPick(e)?.6:1);p<i&&(i=p,r=e)}return r??n}screen(e){this.place();let[t,n]=y3(e),r=new H(t,0,n).project(this.cam);return{x:(r.x+1)/2*innerWidth,y:(1-r.y)/2*innerHeight}}settle(e){let t=this.pieces.get(e),[n,r]=y3(e);t&&h2.to(t.root.position,{x:n,y:0,z:r,duration:.2,ease:`back.out(1.6)`})}place(){let e=this.rig,t=innerWidth,n=innerHeight,r=this.cam,i=Math.sin(e.tilt),a=this.fx.shake,o=a&&(Math.random()-.5)*a,s=a&&(Math.random()-.5)*a,c=e.tx+e.lookX*Math.cos(e.az)+o,l=e.tz-e.lookX*Math.sin(e.az)+s;r.position.set(c+Math.sin(e.az)*i*e.dist,e.lookY+Math.cos(e.tilt)*e.dist,l+Math.cos(e.az)*i*e.dist),r.up.set(-Math.sin(e.az),e.tilt<.3?0:1,-Math.cos(e.az)),e.tilt>=.3?r.up.set(0,1,0):r.up.set(-Math.sin(e.az),1e-4,-Math.cos(e.az)),r.fov!==e.fov&&(r.fov=e.fov,r.updateProjectionMatrix()),r.lookAt(c,e.lookY,l),r.setViewOffset(t,n,e.cx,e.cy,t,n),r.updateMatrixWorld()}hand(e,t=!0){this.draw=t,this.running&&(this.running=!1,this.r.setAnimationLoop(null),d2(!0)),c2(e),this.tick(e)}info(){return{fps:this.fps,quality:this.quality,calls:this.r.info.render.calls,tris:this.r.info.render.triangles}}};function C3(...e){let[t,...n]=e,r=t;for(let e of n)e!==null&&(r.variations=[e,...e.variations],e.variations=[],r=e);return t}function w3(e,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:e,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function T3(e,t,n,r){var i=Error.call(this,e);return Object.setPrototypeOf&&Object.setPrototypeOf(i,T3.prototype),i.expected=t,i.found=n,i.location=r,i.name=`SyntaxError`,i}(function(e,t){function n(){this.constructor=e}n.prototype=t.prototype,e.prototype=new n})(T3,Error);function E3(e,t,n){return n||=` `,e.length>t?e:(t-=e.length,n+=n.repeat(t),e+n.slice(0,t))}T3.prototype.format=function(e){var t=`Error: `+this.message;if(this.location){for(var n=null,r=0;r<e.length;r++)if(e[r].source===this.location.source){n=e[r].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,a=this.location.source&&typeof this.location.source.offset==`function`?this.location.source.offset(i):i,o=this.location.source+`:`+a.line+`:`+a.column;if(n){var s=this.location.end,c=E3(``,a.line.toString().length,` `),l=n[i.line-1],u=(i.line===s.line?s.column:l.length+1)-i.column||1;t+=`
 --> `+o+`
`+c+` |
`+a.line+` | `+l+`
`+c+` | `+E3(``,i.column-1,` `)+E3(``,u,`^`)}else t+=`
 at `+o}return t},T3.buildMessage=function(e,t){var n={literal:function(e){return`"`+i(e.text)+`"`},class:function(e){var t=e.parts.map(function(e){return Array.isArray(e)?a(e[0])+`-`+a(e[1]):a(e)});return`[`+(e.inverted?`^`:``)+t.join(``)+`]`},any:function(){return`any character`},end:function(){return`end of input`},other:function(e){return e.description}};function r(e){return e.charCodeAt(0).toString(16).toUpperCase()}function i(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`).replace(/\0/g,`\\0`).replace(/\t/g,`\\t`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/[\x00-\x0F]/g,function(e){return`\\x0`+r(e)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(e){return`\\x`+r(e)})}function a(e){return e.replace(/\\/g,`\\\\`).replace(/\]/g,`\\]`).replace(/\^/g,`\\^`).replace(/-/g,`\\-`).replace(/\0/g,`\\0`).replace(/\t/g,`\\t`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/[\x00-\x0F]/g,function(e){return`\\x0`+r(e)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(e){return`\\x`+r(e)})}function o(e){return n[e.type](e)}return`Expected `+function(e){var t=e.map(o),n,r;if(t.sort(),t.length>0){for(r=n=1;n<t.length;n++)t[n-1]!==t[n]&&(t[r]=t[n],r++);t.length=r}switch(t.length){case 1:return t[0];case 2:return t[0]+` or `+t[1];default:return t.slice(0,-1).join(`, `)+`, or `+t[t.length-1]}}(e)+` but `+(t?`"`+i(t)+`"`:`end of input`)+` found.`};function e6(e,t){t=t===void 0?{}:t;var n={},r=t.grammarSource,i={pgn:nn},a=nn,o=`[`,s=`"`,c=`]`,l=`.`,u=`O-O-O`,d=`O-O`,f=`0-0-0`,p=`0-0`,m=`$`,h=`{`,g=`}`,_=`;`,v=`(`,y=`)`,b=`1-0`,x=`0-1`,S=`1/2-1/2`,C=`*`,w=/^[a-zA-Z]/,T=/^[^"]/,E=/^[0-9]/,D=/^[.]/,O=/^[a-zA-Z1-8\-=]/,k=/^[+#]/,A=/^[!?]/,ee=/^[^}]/,te=/^[^\r\n]/,ne=/^[ \t\r\n]/,j=tn(`tag pair`),re=Et(`[`,!1),M=Et(`"`,!1),ie=Et(`]`,!1),ae=tn(`tag name`),oe=en([[`a`,`z`],[`A`,`Z`]],!1,!1),se=tn(`tag value`),ce=en([`"`],!0,!1),le=tn(`move number`),ue=en([[`0`,`9`]],!1,!1),de=Et(`.`,!1),fe=en([`.`],!1,!1),pe=tn(`standard algebraic notation`),me=Et(`O-O-O`,!1),he=Et(`O-O`,!1),ge=Et(`0-0-0`,!1),_e=Et(`0-0`,!1),ve=en([[`a`,`z`],[`A`,`Z`],[`1`,`8`],`-`,`=`],!1,!1),ye=en([`+`,`#`],!1,!1),be=tn(`suffix annotation`),xe=en([`!`,`?`],!1,!1),Se=tn(`NAG`),Ce=Et(`$`,!1),we=tn(`brace comment`),Te=Et(`{`,!1),Ee=en([`}`],!0,!1),et=Et(`}`,!1),tt=tn(`rest of line comment`),nt=Et(`;`,!1),rt=en([`\r`,`
`],!0,!1),it=tn(`variation`),at=Et(`(`,!1),ot=Et(`)`,!1),st=tn(`game termination marker`),ct=Et(`1-0`,!1),lt=Et(`0-1`,!1),N=Et(`1/2-1/2`,!1),ut=Et(`*`,!1),dt=tn(`whitespace`),ft=en([` `,`	`,`\r`,`
`],!1,!1),P=function(e,t){return w3(e,t)},pt=function(e){return Object.fromEntries(e)},F=function(e,t){return[e,t]},mt=function(e,t){return{root:e,marker:t}},ht=function(e,t){return C3(e===null?{variations:[]}:{comment:e,variations:[]},...t.flat())},gt=function(e,t,n,r,i){return function(e,t,n,r,i){let a={move:e,variations:i};return t&&(a.suffix=t),n&&(a.nag=n),r!==null&&(a.comment=r),a}(e,t,n,r,i)},_t=function(e){return e},vt=function(e){return e.replace(/[\r\n]+/g,` `)},yt=function(e){return e.trim()},bt=function(e){return e},xt=function(e,t){return{result:e,comment:t}},I=t.peg$currPos|0,St=[{line:1,column:1}],Ct=I,wt=t.peg$maxFailExpected||[],L=t.peg$silentFails|0,Tt;if(t.startRule){if(!(t.startRule in i))throw Error(`Can't start parsing from rule "`+t.startRule+`".`);a=i[t.startRule]}function Et(e,t){return{type:`literal`,text:e,ignoreCase:t}}function en(e,t,n){return{type:`class`,parts:e,inverted:t,ignoreCase:n}}function tn(e){return{type:`other`,description:e}}function R(t){var n=St[t],r;if(n)return n;if(t>=St.length)r=St.length-1;else for(r=t;!St[--r];);for(n=St[r],n={line:n.line,column:n.column};r<t;)e.charCodeAt(r)===10?(n.line++,n.column=1):n.column++,r++;return St[t]=n,n}function z(e,t,n){var i=R(e),a=R(t);return{source:r,start:{offset:e,line:i.line,column:i.column},end:{offset:t,line:a.line,column:a.column}}}function B(e){I<Ct||(I>Ct&&(Ct=I,wt=[]),wt.push(e))}function nn(){return P(function(){for(var e=[],t=rn();t!==n;)e.push(t),t=rn();return t=vn(),pt(e)}(),function(){var e=sn(),t;return vn(),(t=_n())===n&&(t=null),vn(),mt(e,t)}())}function rn(){var t,r,i,a,l,u,d;return L++,t=I,vn(),e.charCodeAt(I)===91?(r=o,I++):(r=n,L===0&&B(re)),r===n?(I=t,t=n):(vn(),(i=an())===n?(I=t,t=n):(vn(),e.charCodeAt(I)===34?(a=s,I++):(a=n,L===0&&B(M)),a===n?(I=t,t=n):(l=on(),e.charCodeAt(I)===34?(u=s,I++):(u=n,L===0&&B(M)),u===n?(I=t,t=n):(vn(),e.charCodeAt(I)===93?(d=c,I++):(d=n,L===0&&B(ie)),d===n?(I=t,t=n):t=F(i,l))))),L--,t===n&&L===0&&B(j),t}function an(){var t,r,i;if(L++,t=I,r=[],i=e.charAt(I),w.test(i)?I++:(i=n,L===0&&B(oe)),i!==n)for(;i!==n;)r.push(i),i=e.charAt(I),w.test(i)?I++:(i=n,L===0&&B(oe));else r=n;return t=r===n?r:e.substring(t,I),L--,t===n&&(r=n,L===0&&B(ae)),t}function on(){var t,r,i;for(L++,t=I,r=[],i=e.charAt(I),T.test(i)?I++:(i=n,L===0&&B(ce));i!==n;)r.push(i),i=e.charAt(I),T.test(i)?I++:(i=n,L===0&&B(ce));return t=e.substring(t,I),L--,r=n,L===0&&B(se),t}function sn(){var e=pn(),t,r;for(e===n&&(e=null),t=[],r=cn();r!==n;)t.push(r),r=cn();return ht(e,t)}function cn(){var e=I,t,r,i,a,o,s,c;if(vn(),ln(),vn(),(t=un())!==n){for((r=dn())===n&&(r=null),i=[],a=fn();a!==n;)i.push(a),a=fn();for(a=vn(),(o=pn())===n&&(o=null),s=[],c=gn();c!==n;)s.push(c),c=gn();e=gt(t,r,i,o,s)}else I=e,e=n;return e}function ln(){var t,r,i,a,o,s;for(L++,t=I,r=[],i=e.charAt(I),E.test(i)?I++:(i=n,L===0&&B(ue));i!==n;)r.push(i),i=e.charAt(I),E.test(i)?I++:(i=n,L===0&&B(ue));if(e.charCodeAt(I)===46?(i=l,I++):(i=n,L===0&&B(de)),i!==n){for(a=vn(),o=[],s=e.charAt(I),D.test(s)?I++:(s=n,L===0&&B(fe));s!==n;)o.push(s),s=e.charAt(I),D.test(s)?I++:(s=n,L===0&&B(fe));t=r=[r,i,a,o]}else I=t,t=n;return L--,t===n&&(r=n,L===0&&B(le)),t}function un(){var t,r,i,a,o,s;if(L++,r=t=I,e.substr(I,5)===u?(i=u,I+=5):(i=n,L===0&&B(me)),i===n&&(e.substr(I,3)===d?(i=d,I+=3):(i=n,L===0&&B(he)),i===n&&(e.substr(I,5)===f?(i=f,I+=5):(i=n,L===0&&B(ge)),i===n&&(e.substr(I,3)===p?(i=p,I+=3):(i=n,L===0&&B(_e)),i===n)))){if(i=I,a=e.charAt(I),w.test(a)?I++:(a=n,L===0&&B(oe)),a!==n){if(o=[],s=e.charAt(I),O.test(s)?I++:(s=n,L===0&&B(ve)),s!==n)for(;s!==n;)o.push(s),s=e.charAt(I),O.test(s)?I++:(s=n,L===0&&B(ve));else o=n;o===n?(I=i,i=n):i=a=[a,o]}else I=i,i=n}return i===n?(I=r,r=n):(a=e.charAt(I),k.test(a)?I++:(a=n,L===0&&B(ye)),a===n&&(a=null),r=i=[i,a]),t=r===n?r:e.substring(t,I),L--,t===n&&(r=n,L===0&&B(pe)),t}function dn(){var t,r,i;for(L++,t=I,r=[],i=e.charAt(I),A.test(i)?I++:(i=n,L===0&&B(xe));i!==n;)r.push(i),r.length>=2?i=n:(i=e.charAt(I),A.test(i)?I++:(i=n,L===0&&B(xe)));return r.length<1?(I=t,t=n):t=r,L--,t===n&&(r=n,L===0&&B(be)),t}function fn(){var t,r,i,a,o;if(L++,t=I,vn(),e.charCodeAt(I)===36?(r=m,I++):(r=n,L===0&&B(Ce)),r!==n){if(i=I,a=[],o=e.charAt(I),E.test(o)?I++:(o=n,L===0&&B(ue)),o!==n)for(;o!==n;)a.push(o),o=e.charAt(I),E.test(o)?I++:(o=n,L===0&&B(ue));else a=n;(i=a===n?a:e.substring(i,I))===n?(I=t,t=n):t=_t(i)}else I=t,t=n;return L--,t===n&&L===0&&B(Se),t}function pn(){var e=mn();return e===n&&(e=hn()),e}function mn(){var t,r,i,a,o;if(L++,t=I,e.charCodeAt(I)===123?(r=h,I++):(r=n,L===0&&B(Te)),r!==n){for(i=I,a=[],o=e.charAt(I),ee.test(o)?I++:(o=n,L===0&&B(Ee));o!==n;)a.push(o),o=e.charAt(I),ee.test(o)?I++:(o=n,L===0&&B(Ee));i=e.substring(i,I),e.charCodeAt(I)===125?(a=g,I++):(a=n,L===0&&B(et)),a===n?(I=t,t=n):t=vt(i)}else I=t,t=n;return L--,t===n&&(r=n,L===0&&B(we)),t}function hn(){var t,r,i,a,o;if(L++,t=I,e.charCodeAt(I)===59?(r=_,I++):(r=n,L===0&&B(nt)),r!==n){for(i=I,a=[],o=e.charAt(I),te.test(o)?I++:(o=n,L===0&&B(rt));o!==n;)a.push(o),o=e.charAt(I),te.test(o)?I++:(o=n,L===0&&B(rt));i=e.substring(i,I),t=yt(i)}else I=t,t=n;return L--,t===n&&(r=n,L===0&&B(tt)),t}function gn(){var t,r,i,a;return L++,t=I,vn(),e.charCodeAt(I)===40?(r=v,I++):(r=n,L===0&&B(at)),r===n||(i=sn())===n?(I=t,t=n):(vn(),e.charCodeAt(I)===41?(a=y,I++):(a=n,L===0&&B(ot)),a===n?(I=t,t=n):t=bt(i)),L--,t===n&&L===0&&B(it),t}function _n(){var t,r,i;return L++,t=I,e.substr(I,3)===b?(r=b,I+=3):(r=n,L===0&&B(ct)),r===n&&(e.substr(I,3)===x?(r=x,I+=3):(r=n,L===0&&B(lt)),r===n&&(e.substr(I,7)===S?(r=S,I+=7):(r=n,L===0&&B(N)),r===n&&(e.charCodeAt(I)===42?(r=C,I++):(r=n,L===0&&B(ut))))),r===n?(I=t,t=n):(vn(),(i=pn())===n&&(i=null),t=xt(r,i)),L--,t===n&&(r=n,L===0&&B(st)),t}function vn(){var t,r;for(L++,t=[],r=e.charAt(I),ne.test(r)?I++:(r=n,L===0&&B(ft));r!==n;)t.push(r),r=e.charAt(I),ne.test(r)?I++:(r=n,L===0&&B(ft));return L--,r=n,L===0&&B(dt),t}if(Tt=a(),t.peg$library)return{peg$result:Tt,peg$currPos:I,peg$FAILED:n,peg$maxFailExpected:wt,peg$maxFailPos:Ct};if(Tt!==n&&I===e.length)return Tt;throw Tt!==n&&I<e.length&&B({type:`end`}),function(e,t,n){return new T3(T3.buildMessage(e,t),e,t,n)}(wt,Ct<e.length?e.charAt(Ct):null,Ct<e.length?z(Ct,Ct+1):z(Ct,Ct))}var t6=18446744073709551615n;function n6(e,t){return(e<<t|e>>64n-t)&18446744073709551615n}function r6(e,t){return e*t&t6}var i6=function(e){return function(){let t=BigInt(e&t6),n=BigInt(e>>64n&t6),r=r6(n6(r6(t,5n),7n),9n);return n^=t,t=(n6(t,24n)^n^n<<16n)&t6,n=n6(n,37n),e=n<<64n|t,r}}(214711438343225530594246349426526445598n),a6=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>i6()))),o6=Array.from({length:8},()=>i6()),s6=Array.from({length:16},()=>i6()),c6=i6(),l6=`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`,u6=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:r,from:i,to:a,flags:o,captured:s,promotion:c}=t,l=ob(i),u=ob(a);this.color=n,this.piece=r,this.from=l,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=l+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags=``;for(let e in p6)p6[e]&o&&(this.flags+=f6[e]);s&&(this.captured=s),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(f6.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(f6.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(f6.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(f6.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(f6.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(f6.BIG_PAWN)>-1}},d6=-1,f6={NORMAL:`n`,CAPTURE:`c`,BIG_PAWN:`b`,EP_CAPTURE:`e`,PROMOTION:`p`,KSIDE_CASTLE:`k`,QSIDE_CASTLE:`q`,NULL_MOVE:`-`},p6={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},m6={Event:`?`,Site:`?`,Date:`????.??.??`,Round:`?`,White:`?`,Black:`?`,Result:`*`},h6={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},g6={...m6,...h6},K={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},_6={b:[16,32,17,15],w:[-16,-32,-17,-15]},v6={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},y6=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],b6=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],x6={p:1,n:2,b:4,r:8,q:16,k:32},S6=`pnbrqkPNBRQK`,C6=[`n`,`b`,`r`,`q`],w6=7,T6=0,E6={k:p6.KSIDE_CASTLE,q:p6.QSIDE_CASTLE},eb={w:[{square:K.a1,flag:p6.QSIDE_CASTLE},{square:K.h1,flag:p6.KSIDE_CASTLE}],b:[{square:K.a8,flag:p6.QSIDE_CASTLE},{square:K.h8,flag:p6.KSIDE_CASTLE}]},tb={b:1,w:6},nb=`--`;function rb(e){return e>>4}function ib(e){return e&15}function ab(e){return`0123456789`.indexOf(e)!=-1}function ob(e){let t=ib(e),n=rb(e);return`abcdefgh`.substring(t,t+1)+`87654321`.substring(n,n+1)}function sb(e){return e===`w`?`b`:`w`}function cb(e){let t=e.split(/\s+/);if(t.length!==6)return{ok:!1,error:`Invalid FEN: must contain six space-delimited fields`};let n=parseInt(t[5],10);if(isNaN(n)||n<=0)return{ok:!1,error:`Invalid FEN: move number must be a positive integer`};let r=parseInt(t[4],10);if(isNaN(r)||r<0)return{ok:!1,error:`Invalid FEN: half move counter number must be a non-negative integer`};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:`Invalid FEN: en-passant square is invalid`};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:`Invalid FEN: castling availability is invalid`};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:`Invalid FEN: side-to-move is invalid`};let i=t[0].split(`/`);if(i.length!==8)return{ok:!1,error:`Invalid FEN: piece data does not contain 8 '/'-delimited rows`};for(let e=0;e<i.length;e++){let t=0,n=!1;for(let r=0;r<i[e].length;r++)if(ab(i[e][r])){if(n)return{ok:!1,error:`Invalid FEN: piece data is invalid (consecutive number)`};t+=parseInt(i[e][r],10),n=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[e][r]))return{ok:!1,error:`Invalid FEN: piece data is invalid (invalid piece)`};t+=1,n=!1}if(t!==8)return{ok:!1,error:`Invalid FEN: piece data is invalid (too many squares in rank)`}}if(t[3][1]==`3`&&t[1]==`w`||t[3][1]==`6`&&t[1]==`b`)return{ok:!1,error:`Invalid FEN: illegal en-passant square`};for(let{color:e,regex:n}of[{color:`white`,regex:/K/g},{color:`black`,regex:/k/g}]){if(!n.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${e} king`};if((t[0].match(n)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${e} kings`}}return Array.from(i[0]+i[7]).some(e=>e.toUpperCase()===`P`)?{ok:!1,error:`Invalid FEN: some pawns are on the edge rows`}:{ok:!0}}function lb(e,t){let n=e.from,r=e.to,i=e.piece,a=0,o=0,s=0;for(let e=0,c=t.length;e<c;e++){let c=t[e].from,l=t[e].to;i===t[e].piece&&n!==c&&r===l&&(a++,rb(n)===rb(c)&&o++,ib(n)===ib(c)&&s++)}return a>0?o>0&&s>0?ob(n):s>0?ob(n).charAt(1):ob(n).charAt(0):``}function ub(e,t,n,r,i,a=void 0,o=p6.NORMAL){let s=rb(r);if(i===`p`&&(s===w6||s===T6))for(let s=0;s<C6.length;s++){let c=C6[s];e.push({color:t,from:n,to:r,piece:i,captured:a,promotion:c,flags:o|p6.PROMOTION})}else e.push({color:t,from:n,to:r,piece:i,captured:a,flags:o})}function db(e){let t=e.charAt(0);return t>=`a`&&t<=`h`?e.match(/[a-h]\d.*[a-h]\d/)?void 0:`p`:(t=t.toLowerCase())===`o`?`k`:t}function fb(e){return e.replace(/=/,``).replace(/[+#]?[?!]*$/,``)}var pb=class{_board=Array(128);_turn=`w`;_header={};_kings={w:d6,b:d6};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=l6,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=Array(128),this._kings={w:d6,b:d6},this._turn=`w`,this._castling={w:0,b:0},this._epSquare=d6,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...g6},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let r=e.split(/\s+/);if(r.length>=2&&r.length<6&&(e=r.concat([`-`,`-`,`0`,`1`].slice(-(6-r.length))).join(` `)),r=e.split(/\s+/),!t){let{ok:t,error:n}=cb(e);if(!t)throw Error(n)}let i=r[0],a=0;this.clear({preserveHeaders:n});for(let e=0;e<i.length;e++){let t=i.charAt(e);if(t===`/`)a+=8;else if(ab(t))a+=parseInt(t,10);else{let e=t<`a`?`w`:`b`;this._put({type:t.toLowerCase(),color:e},ob(a)),a++}}this._turn=r[1],r[2].indexOf(`K`)>-1&&(this._castling.w|=p6.KSIDE_CASTLE),r[2].indexOf(`Q`)>-1&&(this._castling.w|=p6.QSIDE_CASTLE),r[2].indexOf(`k`)>-1&&(this._castling.b|=p6.KSIDE_CASTLE),r[2].indexOf(`q`)>-1&&(this._castling.b|=p6.QSIDE_CASTLE),this._epSquare=r[3]===`-`?d6:K[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n=``;for(let e=K.a8;e<=K.h1;e++){if(this._board[e]){t>0&&(n+=t,t=0);let{color:r,type:i}=this._board[e];n+=r===`w`?i.toUpperCase():i.toLowerCase()}else t++;e+1&136&&(t>0&&(n+=t),e!==K.h1&&(n+=`/`),t=0,e+=8)}let r=``;this._castling.w&p6.KSIDE_CASTLE&&(r+=`K`),this._castling.w&p6.QSIDE_CASTLE&&(r+=`Q`),this._castling.b&p6.KSIDE_CASTLE&&(r+=`k`),this._castling.b&p6.QSIDE_CASTLE&&(r+=`q`),r||=`-`;let i=`-`;if(this._epSquare!==d6){if(e)i=ob(this._epSquare);else{let e=this._epSquare+(this._turn===`w`?16:-16),t=[e+1,e-1];for(let e of t){if(e&136)continue;let t=this._turn;if(this._board[e]?.color===t&&this._board[e]?.type===`p`){this._makeMove({color:t,from:e,to:this._epSquare,piece:`p`,captured:`p`,flags:p6.EP_CAPTURE});let n=!this._isKingAttacked(t);if(this._undoMove(),n){i=ob(this._epSquare);break}}}}}return[n,this._turn,r,i,this._halfMoves,this._moveNumber].join(` `)}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],r={w:0,b:1}[t],i={p:0,n:1,b:2,r:3,q:4,k:5}[n];return a6[r][i][e]}_epKey(){return this._epSquare===d6?0n:o6[this._epSquare&7]}_castlingKey(){return s6[this._castling.w>>5|this._castling.b>>3]}_computeHash(){let e=0n;for(let t=K.a8;t<=K.h1;t++)t&136?t+=7:this._board[t]&&(e^=this._pieceKey(t));return e^=this._epKey(),e^=this._castlingKey(),this._turn===`b`&&(e^=c6),e}_updateSetup(e){this._history.length>0||(e===`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`?(this._header.SetUp=null,this._header.FEN=null):(this._header.SetUp=`1`,this._header.FEN=e))}reset(){this.load(l6)}get(e){return this._board[K[e]]}findPiece(e){let t=[];for(let n=K.a8;n<=K.h1;n++)n&136?n+=7:this._board[n]&&this._board[n]?.color===e.color&&this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(ob(n));return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(S6.indexOf(e.toLowerCase())===-1||!(n in K))return!1;let r=K[n];if(e==`k`&&this._kings[t]!=d6&&this._kings[t]!=r)return!1;let i=this._board[r];return i&&i.type===`k`&&(this._kings[i.color]=d6),this._set(r,{type:e,color:t}),e===`k`&&(this._kings[t]=r),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(K[e]),t&&t.type===`k`&&(this._kings[t.color]=d6),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[K.e1]?.type===`k`&&this._board[K.e1]?.color===`w`,t=this._board[K.e8]?.type===`k`&&this._board[K.e8]?.color===`b`;e&&this._board[K.a1]?.type===`r`&&this._board[K.a1]?.color===`w`||(this._castling.w&=-65),e&&this._board[K.h1]?.type===`r`&&this._board[K.h1]?.color===`w`||(this._castling.w&=-33),t&&this._board[K.a8]?.type===`r`&&this._board[K.a8]?.color===`b`||(this._castling.b&=-65),t&&this._board[K.h8]?.type===`r`&&this._board[K.h8]?.color===`b`||(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===d6)return;let e=this._epSquare+(this._turn===`w`?-16:16),t=this._epSquare+(this._turn===`w`?16:-16),n=[t+1,t-1];this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==sb(this._turn)||this._board[t]?.type!==`p`?(this._hash^=this._epKey(),this._epSquare=d6):n.some(e=>!(e&136)&&this._board[e]?.color===this._turn&&this._board[e]?.type===`p`)||(this._hash^=this._epKey(),this._epSquare=d6)}_attacked(e,t,n){let r=[];for(let i=K.a8;i<=K.h1;i++){if(i&136){i+=7;continue}if(this._board[i]===void 0||this._board[i].color!==e)continue;let a=this._board[i],o=i-t;if(o===0)continue;let s=o+119;if(y6[s]&x6[a.type]){if(a.type===`p`){if(o>0&&a.color===`w`||o<=0&&a.color===`b`){if(n)r.push(ob(i));else return!0}continue}if(a.type===`n`||a.type===`k`){if(n){r.push(ob(i));continue}return!0}let e=b6[s],c=i+e,l=!1;for(;c!==t;){if(this._board[c]!=null){l=!0;break}c+=e}if(!l){if(n){r.push(ob(i));continue}return!0}}}return n?r:!1}attackers(e,t){return t?this._attacked(t,K[e],!0):this._attacked(this._turn,K[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t!==-1&&this._attacked(sb(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,K[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,r=0;for(let i=K.a8;i<=K.h1;i++){if(r=(r+1)%2,i&136){i+=7;continue}let a=this._board[i];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===`b`&&t.push(r),n++)}if(n===2||n===3&&(e.b===1||e.n===1))return!0;if(n===e.b+2){let e=0,n=t.length;for(let r=0;r<n;r++)e+=t[r];if(e===0||e===n)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let r=this._moves({square:t,piece:n});return e?r.map(e=>new u6(this,e)):r.map(e=>this._moveToSan(e,r))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let r=n?n.toLowerCase():void 0,i=t?.toLowerCase(),a=[],o=this._turn,s=sb(o),c=K.a8,l=K.h1,u=!1;if(r){if(r in K)c=l=K[r],u=!0;else return[]}for(let e=c;e<=l;e++){if(e&136){e+=7;continue}if(!this._board[e]||this._board[e].color===s)continue;let{type:t}=this._board[e],n;if(t===`p`){if(i&&i!==t)continue;n=e+_6[o][0],this._board[n]||(ub(a,o,e,n,`p`),n=e+_6[o][1],tb[o]===rb(e)&&!this._board[n]&&ub(a,o,e,n,`p`,void 0,p6.BIG_PAWN));for(let t=2;t<4;t++)(n=e+_6[o][t])&136||(this._board[n]?.color===s?ub(a,o,e,n,`p`,this._board[n].type,p6.CAPTURE):n===this._epSquare&&ub(a,o,e,n,`p`,`p`,p6.EP_CAPTURE))}else{if(i&&i!==t)continue;for(let r=0,i=v6[t].length;r<i;r++){let i=v6[t][r];for(n=e;!((n+=i)&136);){if(!this._board[n])ub(a,o,e,n,t);else{if(this._board[n].color===o)break;ub(a,o,e,n,t,this._board[n].type,p6.CAPTURE);break}if(t===`n`||t===`k`)break}}}}if((i===void 0||i===`k`)&&(!u||l===this._kings[o])){if(this._castling[o]&p6.KSIDE_CASTLE){let e=this._kings[o],t=e+2;this._board[e+1]||this._board[t]||this._attacked(s,this._kings[o])||this._attacked(s,e+1)||this._attacked(s,t)||ub(a,o,this._kings[o],t,`k`,void 0,p6.KSIDE_CASTLE)}if(this._castling[o]&p6.QSIDE_CASTLE){let e=this._kings[o],t=e-2;this._board[e-1]||this._board[e-2]||this._board[e-3]||this._attacked(s,this._kings[o])||this._attacked(s,e-1)||this._attacked(s,t)||ub(a,o,this._kings[o],t,`k`,void 0,p6.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;let d=[];for(let e=0,t=a.length;e<t;e++)this._makeMove(a[e]),this._isKingAttacked(o)||d.push(a[e]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e==`string`)n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(nb,t);else if(typeof e==`object`){let t=this._moves();for(let r=0,i=t.length;r<i;r++)if(e.from===ob(t[r].from)&&e.to===ob(t[r].to)&&(!(`promotion`in t[r])||e.promotion===t[r].promotion)){n=t[r];break}}if(!n)throw Error(typeof e==`string`?`Invalid move: ${e}`:`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&p6.NULL_MOVE)throw Error(`Null move not allowed when in check`);let r=new u6(this,n);return this._makeMove(n),this._incPositionCount(),r}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=sb(t);if(this._push(e),e.flags&p6.NULL_MOVE)t===`b`&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=d6;else{if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&p6.EP_CAPTURE&&(this._turn===`b`?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===`k`){if(this._kings[t]=e.to,e.flags&p6.KSIDE_CASTLE){let t=e.to-1,n=e.to+1;this._movePiece(n,t)}else if(e.flags&p6.QSIDE_CASTLE){let t=e.to+1,n=e.to-2;this._movePiece(n,t)}this._castling[t]=0}if(this._castling[t]){for(let n=0,r=eb[t].length;n<r;n++)if(e.from===eb[t][n].square&&this._castling[t]&eb[t][n].flag){this._castling[t]^=eb[t][n].flag;break}}if(this._castling[n]){for(let t=0,r=eb[n].length;t<r;t++)if(e.to===eb[n][t].square&&this._castling[n]&eb[n][t].flag){this._castling[n]^=eb[n][t].flag;break}}if(this._hash^=this._castlingKey(),e.flags&p6.BIG_PAWN){let r;r=t===`b`?e.to-16:e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===`p`&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===`p`&&this._board[e.to+1]?.color===n?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=d6}else this._epSquare=d6;e.piece===`p`||e.flags&(p6.CAPTURE|p6.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===`b`&&this._moveNumber++,this._turn=n,this._hash^=c6}}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new u6(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=c6;let n=this._turn,r=sb(n);if(t.flags&p6.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured){if(t.flags&p6.EP_CAPTURE){let e;e=n===`b`?t.to-16:t.to+16,this._set(e,{type:`p`,color:r})}else this._set(t.to,{type:t.captured,color:r})}if(t.flags&(p6.KSIDE_CASTLE|p6.QSIDE_CASTLE)){let e,n;t.flags&p6.KSIDE_CASTLE?(e=t.to+1,n=t.to-1):(e=t.to-2,n=t.to+1),this._movePiece(n,e)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],r=!1;for(let t in this._header)this._header[t]&&n.push(`[${t} "${this._header[t]}"]`+e),r=!0;r&&this._history.length&&n.push(e);let i=e=>{let t=this._comments[this.fen()];if(t!==void 0){let n=e.length>0?` `:``;e=`${e}${n}{${t}}`}return e},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],s=``;for(a.length===0&&o.push(i(``));a.length>0;){s=i(s);let e=a.pop();if(!e)break;if(!this._history.length&&e.color===`b`){let e=`${this._moveNumber}. ...`;s=s?`${s} ${e}`:e}else e.color===`w`&&(s.length&&o.push(s),s=this._moveNumber+`.`);s=s+` `+this._moveToSan(e,this._moves({legal:!0})),this._makeMove(e)}if(s.length&&o.push(i(s)),o.push(this._header.Result||`*`),t===0)return n.join(``)+o.join(` `);let c=function(){return n.length>0&&n[n.length-1]===` `&&(n.pop(),!0)},l=function(r,i){for(let a of i.split(` `))if(a){if(r+a.length>t){for(;c();)r--;n.push(e),r=0}n.push(a),r+=a.length,n.push(` `),r++}return c()&&r--,r},u=0;for(let r=0;r<o.length;r++)u+o[r].length>t&&o[r].includes(`{`)?u=l(u,o[r]):(u+o[r].length>t&&r!==0?(n[n.length-1]===` `&&n.pop(),n.push(e),u=0):r!==0&&(n.push(` `),u++),n.push(o[r]),u+=o[r].length);return n.join(``)}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]==`string`&&typeof e[t+1]==`string`&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??m6[e]??null,this.getHeaders()}removeHeader(e){return e in this._header&&(this._header[e]=m6[e]||null,!0)}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,`g`),`
`));let r=e6(e);this.reset();let i=r.headers,a=``;for(let e in i)e.toLowerCase()===`fen`&&(a=i[e]),this.header(e,i[e]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(i.SetUp===`1`){if(!(`FEN`in i))throw Error(`Invalid PGN: FEN tag must be supplied with SetUp tag`);this.load(i.FEN,{preserveHeaders:!0})}let o=r.root;for(;o;){if(o.move){let e=this._moveFromSan(o.move,t);if(e==null)throw Error(`Invalid move in PGN: ${o.move}`);this._makeMove(e),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let s=r.result;s&&Object.keys(this._header).length&&this._header.Result!==s&&this.setHeader(`Result`,s)}_moveToSan(e,t){let n=``;if(e.flags&p6.KSIDE_CASTLE)n=`O-O`;else if(e.flags&p6.QSIDE_CASTLE)n=`O-O-O`;else if(e.flags&p6.NULL_MOVE)return nb;else{if(e.piece!==`p`){let r=lb(e,t);n+=e.piece.toUpperCase()+r}e.flags&(p6.CAPTURE|p6.EP_CAPTURE)&&(e.piece===`p`&&(n+=ob(e.from)[0]),n+=`x`),n+=ob(e.to),e.promotion&&(n+=`=`+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+=`#`:n+=`+`),this._undoMove(),n}_moveFromSan(e,t=!1){let n=fb(e);if(t||(n===`0-0`?n=`O-O`:n===`0-0-0`&&(n=`O-O-O`)),n==nb)return{color:this._turn,from:0,to:0,piece:`k`,flags:p6.NULL_MOVE};let r=db(n),i=this._moves({legal:!0,piece:r});for(let e=0,t=i.length;e<t;e++)if(n===fb(this._moveToSan(i[e],i)))return i[e];if(t)return null;let a,o,s,c,l,u=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),(o||=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/))&&(a=o[1],s=o[2],c=o[3],l=o[4],s.length==1&&(u=!0)),r=db(n),i=this._moves({legal:!0,piece:a||r}),!c)return null;for(let e=0,t=i.length;e<t;e++)if(!s){if(n===fb(this._moveToSan(i[e],i)).replace(`x`,``))return i[e]}else if((!a||a.toLowerCase()==i[e].piece)&&K[s]==i[e].from&&K[c]==i[e].to&&(!l||l.toLowerCase()==i[e].promotion))return i[e];else if(u){let t=ob(i[e].from);if((!a||a.toLowerCase()==i[e].piece)&&K[c]==i[e].to&&(s==t[0]||s==t[1])&&(!l||l.toLowerCase()==i[e].promotion))return i[e]}return null}ascii(){let e=`   +------------------------+
`;for(let t=K.a8;t<=K.h1;t++){if(ib(t)===0&&(e+=` `+`87654321`[rb(t)]+` |`),this._board[t]){let n=this._board[t].type,r=this._board[t].color===`w`?n.toUpperCase():n.toLowerCase();e+=` `+r+` `}else e+=` . `;t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+=`     a  b  c  d  e  f  g  h`}perft(e){let t=this._moves({legal:!1}),n=0,r=this._turn;for(let i=0,a=t.length;i<a;i++)this._makeMove(t[i]),this._isKingAttacked(r)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn!=e&&(this.move(`--`),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=K.a8;n<=K.h1;n++)this._board[n]==null?t.push(null):t.push({square:ob(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in K){let t=K[e];return(rb(t)+ib(t))%2==0?`light`:`dark`}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let r=t.pop();if(!r)break;e?n.push(new u6(this,r)):n.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=e=>{e in this._comments&&(t[e]=this._comments[e])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let t=e.pop();if(!t)break;this._makeMove(t),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace(`{`,`[`).replace(`}`,`]`)}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let n of[`k`,`q`])t[n]!==void 0&&(t[n]?this._castling[e]|=E6[n]:this._castling[e]&=~E6[n]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t.k===void 0||t.k===n.k)&&(t.q===void 0||t.q===n.q)}getCastlingRights(e){return{k:(this._castling[e]&E6.k)!==0,q:(this._castling[e]&E6.q)!==0}}moveNumber(){return this._moveNumber}},mb=class e{constructor(e){this.startFen=e,this.chess=new pb(e)}get turn(){return this.chess.turn()}get fen(){return this.chess.fen()}get ply(){return this.chess.history().length}get last(){return this.chess.history({verbose:!0}).at(-1)}legalFrom(e){return this.chess.moves({square:e,verbose:!0})}needsPromotion(e,t){return this.legalFrom(e).some(e=>e.to===t&&e.promotion)}move(e,t,n){try{return this.chess.move({from:e,to:t,promotion:n})}catch{return null}}moveUci(e){return this.move(e.slice(0,2),e.slice(2,4),e[4])}undo(e=1){let t=0;for(;t<e&&this.chess.undo();)t++;return t}status(){let e=this.chess,t=e.turn(),n=e.isCheck(),r;return e.isCheckmate()?{over:!0,reason:`checkmate`,winner:t===`w`?`b`:`w`,check:n,turn:t}:(e.isStalemate()?r=`stalemate`:e.isInsufficientMaterial()?r=`material`:e.isThreefoldRepetition()?r=`repetition`:e.isDrawByFiftyMoves()&&(r=`fifty`),{over:!!r,reason:r,check:n,turn:t})}kingSquare(e){return this.chess.findPiece({type:`k`,color:e})[0]}captured(e){let t=`qrbnp`;return this.chess.history({verbose:!0}).filter(t=>t.captured&&t.color!==e).map(e=>e.captured).sort((e,n)=>t.indexOf(e)-t.indexOf(n))}uciMoves(){return this.chess.history({verbose:!0}).map(e=>e.from+e.to+(e.promotion??``))}static fromMoves(t,n){let r=new e(n);for(let e of t)if(!r.moveUci(e))throw Error(`bad saved move `+e);return r}},hb=[{id:1,name:`Pawn Pal`,note:`Just starting`,elo:100,depth:4,multipv:60,slip:.55,slipLoss:[150,950],temp:170,maxLoss:500,missMate:.85},{id:2,name:`Rook Rookie`,note:`Still learning`,elo:200,depth:5,multipv:60,slip:.5,slipLoss:[120,900],temp:160,maxLoss:460,missMate:.6},{id:3,name:`Brave Bishop`,note:`Tries hard`,elo:300,depth:5,multipv:60,slip:.44,slipLoss:[120,820],temp:150,maxLoss:420,missMate:.45},{id:4,name:`Swift Knight`,note:`Makes some slips`,elo:450,depth:5,multipv:60,slip:.36,slipLoss:[120,720],temp:135,maxLoss:370,missMate:.3},{id:5,name:`Castle Guard`,note:`Protects more`,elo:650,depth:5,multipv:50,slip:.32,slipLoss:[110,680],temp:120,maxLoss:330,missMate:.2},{id:6,name:`Royal Archer`,note:`Spots free pieces`,elo:800,depth:5,multipv:40,slip:.27,slipLoss:[100,600],temp:105,maxLoss:290,missMate:.15},{id:7,name:`Palace Captain`,note:`Few mistakes`,elo:1150,depth:5,multipv:40,slip:.21,slipLoss:[90,500],temp:88,maxLoss:245,missMate:.1},{id:8,name:`Bishop Brain`,note:`Thinks ahead`,elo:1500,depth:6,multipv:30,slip:.15,slipLoss:[80,400],temp:68,maxLoss:195,missMate:0},{id:9,name:`Royal General`,note:`Plans attacks`,elo:1850,depth:6,multipv:20,slip:.09,slipLoss:[70,300],temp:48,maxLoss:140,missMate:0},{id:10,name:`Queen Storm`,note:`Very sharp`,elo:2200,depth:7,multipv:12,slip:.03,slipLoss:[60,200],temp:32,maxLoss:95,missMate:0},{id:11,name:`Chess Maharaja`,note:`Almost perfect`,elo:2550,depth:9,multipv:6,slip:0,slipLoss:[0,0],temp:15,maxLoss:45,missMate:0},{id:12,name:`Grand King`,note:`Plays like a grandmaster`,elo:2800,depth:16,multipv:1,movetime:1200,slip:0,slipLoss:[0,0],temp:1,maxLoss:0,missMate:0},{id:13,name:`World Champion`,note:`Stronger than any human`,elo:3e3,depth:40,multipv:1,movetime:3e3,slip:0,slipLoss:[0,0],temp:1,maxLoss:0,missMate:0},{id:14,name:`Full Power`,note:`The final boss, nothing held back`,elo:3200,depth:60,multipv:1,movetime:8e3,slip:0,slipLoss:[0,0],temp:1,maxLoss:0,missMate:0}],gb=e=>e>9e4;function _b(e,t){let n=1;return e.captured&&(n*=2.2),e.san.includes(`+`)&&(n*=1.4),e.isKingsideCastle()||e.isQueensideCastle()?n*=2:e.piece===`k`&&t<40&&(n*=.2),t<20&&((e.piece===`n`||e.piece===`b`)&&/[18]$/.test(e.from)&&(n*=1.8),e.piece===`p`&&/^[de]/.test(e.from)&&(n*=1.6),e.piece===`p`&&/^[ah]/.test(e.from)&&(n*=.5),/^[ah]/.test(e.to)&&e.piece===`n`&&(n*=.5)),n}function vb(e,t,n){let r=e.map(t),i=r.reduce((e,t)=>e+t,0),a=n()*i;for(let t=0;t<e.length;t++)if((a-=r[t])<=0)return e[t];return e[e.length-1]}function yb(e,t,n,r=Math.random){let i=new Map(e.moves({verbose:!0}).map(e=>[e.from+e.to+(e.promotion??``),e])),a=t.filter(e=>i.has(e.move)).sort((e,t)=>t.cp-e.cp);if(!a.length)return[...i.keys()][0];if(n.multipv===1)return a[0].move;let o=e.history().length;if(gb(a[0].cp)&&r()<n.missMate){let e=a.filter(e=>!gb(e.cp));e.length&&(a=e)}if(gb(a[0].cp))return a[0].move;a=a.filter((e,t)=>t===0||!/[rbn]$/.test(e.move.slice(4)));let s=a[0].cp,c=e=>_b(i.get(e.move),o);if(r()<n.slip){let[e,t]=n.slipLoss,i=a.filter(n=>s-n.cp>=e&&s-n.cp<=t);if(i.length)return vb(i,c,r).move}return vb(a.filter(e=>s-e.cp<=n.maxLoss),e=>c(e)*Math.exp(-(s-e.cp)/n.temp),r).move}var bb=(e,t)=>1/(1+10**((t-e)/400)),xb=[[0,`Pawn`],[500,`Knight`],[800,`Bishop`],[1100,`Rook`],[1500,`Queen`],[2e3,`King`],[2500,`Grandmaster`]],Sb=e=>xb.filter(t=>e>=t[0]).at(-1)[1],Cb=class{constructor(){this.byRank=new Map}feed(e){if(!e.startsWith(`info`)||!e.includes(` pv `)||/(upper|lower)bound/.test(e))return;let t=+(/ multipv (\d+)/.exec(e)?.[1]??1),n=/ score (cp|mate) (-?\d+)/.exec(e),r=/ pv (\S+)/.exec(e);if(!n||!r)return;let i=+n[2],a=n[1]===`cp`?i:i>0?1e5-i:-1e5-i;this.byRank.set(t,{move:r[1],cp:a})}lines(){let e=new Set;return[...this.byRank.entries()].sort((e,t)=>e[0]-t[0]).map(e=>e[1]).filter(t=>!e.has(t.move)&&!!e.add(t.move))}},wb=e=>`go depth ${e.depth}`+(e.movetime?` movetime ${e.movetime}`:``),Tb=class{constructor(){this.queue=Promise.resolve(),this.hash=16}start(){return this.ready??=new Promise((e,t)=>{this.hash=16;let n=this.w=new Worker(`./engine/stockfish.js`),r=setTimeout(()=>t(Error(`engine did not start`)),3e4);n.onerror=e=>{e.preventDefault(),clearTimeout(r);let i=Error(e.message||`engine error`);t(i),this.w===n&&(n.terminate(),this.ready=void 0,this.onLine=void 0,this.broke?.(i))},n.onmessage=t=>{let n=String(t.data);n===`uciok`?(this.send(`setoption name Hash value 16`),this.send(`isready`)):n===`readyok`?(clearTimeout(r),e()):this.onLine?.(n)},this.send(`uci`)}).catch(e=>{throw this.w?.terminate(),this.ready=void 0,e})}send(e){this.w.postMessage(e)}cancel(){this.onLine&&this.send(`stop`)}analyse(e,t){this.cancel();let n=async()=>(await this.start(),new Promise((n,r)=>{this.broke=r;let i=new Cb;this.onLine=e=>{e.startsWith(`bestmove`)?(this.onLine=void 0,n(i.lines())):i.feed(e)};let a=(t.movetime??0)>=3e3?64:16;a!==this.hash&&(this.hash=a,this.send(`setoption name Hash value `+a)),this.send(`setoption name MultiPV value `+t.multipv),this.send(`position fen `+e),this.send(wb(t))})),r=this.queue.then(n,n);return this.queue=r.catch(()=>{}),r}},Eb=`open-chess-1`,e8={name:``,pet:``,kid:``,ready:!1,photo:``,theme:`royal`,level:1,side:`w`,p2:`Friend`,seat:`turn`,muted:!1,fx:.8,music:.5,talk:1,quality:`auto`,dots:!0,flat:!1,fps:!1,wins:{},game:null,adv:{stars:{},fails:{},crown:`gold`},voice:!0,coach:!0,talkative:`full`,rating:250,rated:0,past:[],best:[],clean:1,badges:[],last:null},t8={};try{t8=JSON.parse(localStorage.getItem(Eb)??`{}`)}catch{}var q={...e8,...t8};function n8(){Object.assign(q,{rating:250,rated:0,past:[],best:[],wins:{},game:null,level:1,side:`w`,adv:{stars:{},fails:{},crown:`gold`},clean:1,badges:[]}),q.theme===`space`&&(q.theme=`royal`),r8()}var r8=()=>{try{return localStorage.setItem(Eb,JSON.stringify(q)),!0}catch{return!1}};Object.keys(t8).length&&!t8.clean&&n8();var i8={royal:{bpm:76,root:57,scale:[0,2,4,7,9],bars:16,lead:`veena`,bass:!1,drone:.05,seed:11,chords:[0,0,3,0,0,2,3,0]},web:{bpm:104,root:52,scale:[0,3,5,7,10],bars:16,lead:`bell`,bass:!0,drone:.022,seed:27,chords:[0,0,2,3,0,0,4,3]},block:{bpm:112,root:60,scale:[0,2,4,7,9],bars:16,lead:`chip`,bass:!0,drone:0,seed:5,chords:[0,3,4,3,0,3,2,0]},classic:{bpm:66,root:55,scale:[0,2,4,7,9],bars:12,lead:`bell`,bass:!1,drone:.02,seed:41,chords:[0,3,0,2,0,3]},unicorn:{bpm:96,root:62,scale:[0,2,4,7,9],bars:16,lead:`bell`,bass:!0,drone:0,seed:91,chords:[0,3,0,4,0,3,2,4]},ice:{bpm:72,root:64,scale:[0,2,3,7,8],bars:12,lead:`bell`,bass:!1,drone:.02,seed:133,chords:[0,0,3,4,0,3]},space:{bpm:70,root:59,scale:[0,2,4,7,11],bars:12,lead:`bell`,bass:!1,drone:.06,seed:63,chords:[0,0,3,2,0,4]}};async function a8(e,t=22050){let n=i8[e]??i8.royal,r=60/n.bpm,i=n.bars*4*r,a=new OfflineAudioContext(1,Math.ceil((i+4)*t),t),o=a.createDynamicsCompressor();o.connect(a.destination);let s=n.seed,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=e=>{let t=n.scale.length,r=Math.floor(e/t);return 440*2**((n.root+r*12+n.scale[e-r*t]-69)/12)},u=(e,t,n,r,i,s=0,c=.008)=>{let l=a.createOscillator(),u=a.createGain();if(l.type=i,l.frequency.value=e,u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(r,t+c),u.gain.exponentialRampToValueAtTime(5e-4,t+n),s){let e=a.createBiquadFilter();e.type=`lowpass`,e.frequency.setValueAtTime(s,t),e.frequency.exponentialRampToValueAtTime(s*.3,t+n),l.connect(e).connect(u)}else l.connect(u);return u.connect(o),l.start(t),l.stop(t+n+.03),l},d=(e,t,r)=>{let i=l(e);if(n.lead===`veena`){let e=u(i,t,1.7,.13*r,`sawtooth`,i*6);c()<.3&&(e.frequency.setValueAtTime(i*.944,t),e.frequency.exponentialRampToValueAtTime(i,t+.12)),u(i*2,t,.7,.03*r,`triangle`)}else n.lead===`chip`?u(i,t,.3,.06*r,`square`,2600):(u(i,t,2,.13*r,`sine`),u(i*2.756,t,.7,.025*r,`sine`),u(i*2,t,1.2,.035*r,`triangle`))},f=()=>{let e=[],t=0,n=5+Math.floor(c()*3);for(;t<16;){let r=[1,1,2,.5,1.5][Math.floor(c()*5)];c()<.82&&e.push([t,n,c()<.3?1:.72]),n=Math.max(3,Math.min(11,n+Math.floor(c()*5)-2)),t+=r}return e},p=f(),m=[p,f(),p,f()];for(let e=0;e<n.bars/4;e++)for(let[t,n,i]of m[e%4])d(n,(e*16+t)*r,i);for(let e=0;e<n.bars;e++){let t=e*4*r,i=n.chords[e%n.chords.length];for(let[e,n]of[0,2,4].entries())u(l(i+n),t+e*.02,4*r,.028,`triangle`,1400,.4);if(n.bass)for(let[e,n]of[[0,1],[1.5,.6],[2,.8],[3,.6]])u(l(i)/2,t+e*r,.4,.12*n,`triangle`,700);if(n.drone)for(let[e,i,a]of[[0,.75,1],[1,1,.8],[2,1,.8],[3,.5,1]])u(l(0)/2*i,t+e*r,3.2,n.drone*a,`sawtooth`,900,.05)}let h=(await a.startRendering()).getChannelData(0),g=Math.floor(i*t),_=h.slice(0,g);for(let e=g;e<h.length;e++)_[e-g]+=h[e];let v=0,y=0;for(let e of _)v+=e*e,y=Math.max(y,Math.abs(e));let b=Math.min(.1/Math.sqrt(v/g),.9/y);for(let e=0;e<g;e++)_[e]*=b;return{d:_,rate:t}}var o8,s8,c8,l8,u8;function d8(){if(!o8){o8=new AudioContext,s8=o8.createGain();let e=o8.createDynamicsCompressor();s8.connect(e).connect(o8.destination),l8=o8.createGain(),u8=o8.createGain(),l8.gain.value=u8.gain.value=0,l8.connect(o8.destination),u8.connect(e),f8(),v8(),c8=o8.createBuffer(1,o8.sampleRate,o8.sampleRate);let t=c8.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}o8.state!==`running`&&!document.hidden&&o8.resume()}function f8(){if(!o8)return;let e=o8.currentTime,t=+!q.muted;s8.gain.setTargetAtTime(t*q.fx,e,.02),u8.gain.setTargetAtTime(t*q.talk*1.15,e,.02),l8.gain.cancelScheduledValues(e),l8.gain.setTargetAtTime(t*q.music*.8*(g8?.35:1),e,g8?.06:.35),t&&q.music&&!m8&&v8()}var p8=`royal`,m8,h8=!1,g8=!1,_8=new Map;async function v8(){if(!o8||h8||m8?.id===p8||q.muted||!q.music)return;h8=!0;let e=p8;try{if(!_8.has(e)){await new Promise(e=>setTimeout(e,4e3));let{d:t,rate:n}=await a8(e),r=o8.createBuffer(1,t.length,n);r.copyToChannel(t,0),_8.size>1&&_8.clear(),_8.set(e,r)}let t=o8.createBufferSource(),n=o8.createGain(),r=o8.currentTime;t.buffer=_8.get(e),t.loop=!0,n.gain.setValueAtTime(0,r),n.gain.linearRampToValueAtTime(1,r+2),t.connect(n).connect(l8),t.start(),m8&&(m8.g.gain.setTargetAtTime(0,r,.4),m8.s.stop(r+2)),m8={id:e,s:t,g:n}}catch(e){console.error(e)}finally{h8=!1,p8!==e&&v8()}}function y8(e){g8!==e&&(g8=e,f8())}var b8,x8=0;function S8(){x8++;try{b8?.stop()}catch{}b8=void 0,y8(!1)}async function C8(e){if(S8(),!o8)return!1;let t=x8;try{let n=await fetch(e);if(!n.ok)return!1;let r=await o8.decodeAudioData(await n.arrayBuffer());if(t!==x8)return!0;let i=b8=o8.createBufferSource();return i.buffer=r,i.connect(u8),y8(!0),i.onended=()=>{b8===i&&(b8=void 0,y8(!1))},i.start(),!0}catch{return!1}}globalThis.document?.addEventListener(`visibilitychange`,()=>{document.hidden?o8?.suspend():o8&&o8.resume()});function w8(e,t,n,r,i=`sine`,a=e){let o=o8.currentTime+t,s=o8.createOscillator(),c=o8.createGain();s.type=i,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(a,o+n),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(r,o+.006),c.gain.exponentialRampToValueAtTime(8e-4,o+n),s.connect(c).connect(s8),s.start(o),s.stop(o+n+.02)}function T8(e,t,n,r,i=1,a=r){let o=o8.currentTime+e,s=o8.createBufferSource(),c=o8.createBiquadFilter(),l=o8.createGain();s.buffer=c8,c.type=`bandpass`,c.Q.value=i,c.frequency.setValueAtTime(r,o),c.frequency.exponentialRampToValueAtTime(a,o+t),l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(8e-4,o+t),s.connect(c).connect(l).connect(s8),s.start(o,Math.random()*.5,t+.05)}var E8=(e,t,n=1.1,r=.16)=>{w8(e,t,n,r),w8(e*2.76,t,n*.5,r*.35),w8(e*5.4,t,n*.25,r*.15)},ex={tap:()=>{w8(880,0,.06,.09,`triangle`,1200)},pick:()=>{T8(0,.05,.16,2600),w8(520,0,.07,.08,`triangle`,700)},land:()=>{T8(0,.05,.5,900,.8),w8(190,0,.12,.5,`sine`,95)},slide:()=>T8(0,.4,.2,320,.7,620),leap:()=>{T8(0,.35,.12,700,1.2,2200)},capture:()=>{T8(0,.22,.5,2600,.6,600),w8(150,0,.2,.5,`sine`,60);for(let[e,t]of[2100,2900,2450,3300].entries())w8(t,.03+e*.035,.16,.07)},shatter:()=>{T8(0,.5,.35,5200,.5,1800);for(let e=0;e<12;e++)w8(1700+Math.random()*3200,.02+Math.random()*.42,.12+Math.random()*.1,.045)},boom:()=>{w8(110,0,.9,.55,`sine`,32),T8(0,.7,.4,260,.5,70)},whoosh:()=>T8(0,1.1,.2,240,.8,1500),charge:()=>{w8(150,0,.8,.09,`triangle`,900),T8(0,.8,.1,500,2,3600)},firework:()=>{T8(0,.5,.07,900,3,3200),T8(.55,.45,.3,1400,.5,300),w8(90,.55,.3,.22,`sine`,45);for(let e=0;e<7;e++)T8(.7+Math.random()*.5,.03,.07,4200)},check:()=>{E8(622,0,.8),E8(466,.14,1)},castle:()=>{ex.land(),setTimeout(ex.land,110)},promote:()=>[523,659,784,1047,1319].forEach((e,t)=>E8(e,t*.08,.9,.13)),win:()=>{[523,659,784,1047,784,1047,1319].forEach((e,t)=>E8(e,t*.14,1.5,.17)),[262,330,392,523].forEach(e=>w8(e,1,2,.08,`triangle`))},lose:()=>[587,523,440,523].forEach((e,t)=>E8(e,t*.2,1.1,.1)),draw:()=>[523,587,523].forEach((e,t)=>E8(e,t*.2,1,.11)),star:()=>{E8(1047,0,.6,.14),E8(1568,.07,.8,.12)},oops:()=>{w8(420,0,.16,.14,`triangle`,300),w8(300,.15,.22,.14,`triangle`,200)},no:()=>w8(240,0,.12,.12,`triangle`,190)},tx=e=>{o8&&o8.state===`running`&&!q.muted&&ex[e]()},nx=e=>Object.values(e.adv.stars).reduce((e,t)=>e+t,0),rx=(e,t)=>Object.entries(e.wins).some(([e,n])=>+e>=t&&n>0),ix=(e,t,n,r,i,a)=>({id:e,name:n,how:`Finish world ${e.slice(1)}`,face:r,a:i,b:a,got:e=>!!e.adv.stars[t]}),ax=[ix(`w1`,`boss`,`Village Hero`,`p`,`#8fe07a`,`#1f7a3a`),ix(`w2`,`runrun`,`Castle Keeper`,`r`,`#9fc4ff`,`#2450a8`),ix(`w3`,`trick`,`Trick Master`,`n`,`#8ff0d8`,`#0f7d74`),ix(`w4`,`dragon`,`Dragon Tamer`,`q`,`#ffb27a`,`#b5300f`),ix(`w5`,`pirate`,`Treasure Finder`,`b`,`#ffe08a`,`#a8700c`),ix(`w6`,`keeper`,`Crown Legend`,`k`,`#f3a8ff`,`#7a1aa0`),{id:`mate`,name:`Checkmate!`,how:`Give a checkmate in a game`,face:`k`,a:`#ffd0d6`,b:`#b01e3c`,got:e=>e.best.length>0},{id:`l1`,name:`First win`,how:`Beat any computer level`,face:`p`,a:`#fff0b8`,b:`#b07a12`,got:e=>rx(e,1)},{id:`l4`,name:`Knight rider`,how:`Beat level 4`,face:`n`,a:`#d5e2ff`,b:`#4560b0`,got:e=>rx(e,4)},{id:`l7`,name:`Captain`,how:`Beat level 7`,face:`b`,a:`#c4ffd9`,b:`#13804c`,got:e=>rx(e,7)},{id:`l10`,name:`Storm breaker`,how:`Beat level 10`,face:`q`,a:`#e3c9ff`,b:`#5f22b8`,got:e=>rx(e,10)},{id:`l12`,name:`Grand King`,how:`Beat level 12`,face:`k`,a:`#fff7d6`,b:`#c98a10`,got:e=>rx(e,12)},{id:`l14`,name:`Beat the machine`,how:`Beat level 14, Full Power`,face:`q`,a:`#ffffff`,b:`#3b3f55`,got:e=>rx(e,14)},{id:`s25`,name:`Star catcher`,how:`Collect 25 stars`,face:`p`,a:`#ffe59a`,b:`#a86a00`,got:e=>nx(e)>=25},{id:`s60`,name:`Star keeper`,how:`Collect 60 stars`,face:`r`,a:`#ffd76a`,b:`#9a5200`,got:e=>nx(e)>=60},{id:`s100`,name:`Star king`,how:`Collect 100 stars`,face:`k`,a:`#ffcb45`,b:`#8a3d00`,got:e=>nx(e)>=100},{id:`three`,name:`Perfect ten`,how:`Get 3 stars at 10 stops`,face:`q`,a:`#ffc2ea`,b:`#a81a78`,got:e=>Object.values(e.adv.stars).filter(e=>e>2).length>=10}],ox={id:`w1`,name:`Pawn Village`,stops:[{id:`rook`,kind:`solo`,face:`r`,name:`Rook`,game:`Star Road`,hello:`Rook straight-a pogum. Star mela tap pannu!`,learn:`Rook goes straight: up, down, left, right.`,rounds:[{piece:`r`,at:`a1`,stars:[`a6`,`f6`],say:`Rook straight-a pogum. Star mela tap pannu!`},{piece:`r`,at:`d1`,stars:[`d5`,`g5`,`g2`],rocks:[`d6`,`b5`,`g7`],say:`Kallu mela poga mudiyaadhu. Suthi po!`},{piece:`r`,at:`a1`,stars:[`c4`,`c8`,`h8`,`f2`],rocks:[`a4`,`c2`,`e8`,`f5`,`h3`],say:`Ippo konjam tough. Aana unnaala mudiyum!`}]},{id:`bishop`,kind:`solo`,face:`b`,name:`Bishop`,game:`Slanting Slide`,hello:`Bishop cross-a dhaan pogum. Slide pannu!`,learn:`Bishop slides on slants and stays on one colour.`,rounds:[{piece:`b`,at:`c1`,stars:[`f4`,`d6`],say:`Bishop cross-a dhaan pogum. Slide pannu!`},{piece:`b`,at:`f1`,stars:[`b5`,`e8`,`h5`],rocks:[`c6`,`g4`],say:`Paathiya? Ore colour-la dhaan irukkum!`},{piece:`b`,at:`a1`,stars:[`d4`,`g7`,`b6`,`h2`],rocks:[`e5`,`c7`,`f2`],say:`Kallu vazhila irukku. Vera vazhi thedu!`}]},{id:`queen`,kind:`solo`,face:`q`,name:`Queen`,game:`Queen’s Raid`,hello:`Queen dhaan super hero! Ella pakkamum povaanga.`,learn:`Queen is rook and bishop together. The strongest piece!`,rounds:[{piece:`q`,at:`d1`,stars:[`d7`,`g4`,`a4`],say:`Queen dhaan super hero! Ella pakkamum povaanga.`},{piece:`q`,at:`a1`,foes:[[`a5`,`p`],[`e5`,`n`],[`h8`,`r`]],raid:!0,asleep:!0,say:`Thoongara guards ellaaraiyum pudi!`},{piece:`q`,at:`h1`,foes:[[`b7`,`p`],[`f7`,`n`],[`c4`,`b`],[`h5`,`p`],[`e2`,`r`]],raid:!0,asleep:!0,say:`Anju per! Ethana move-la mudippa?`}]},{id:`knight`,kind:`solo`,face:`n`,name:`Knight`,game:`Ninja Maze`,hello:`Naan dhaan Knight! L maadhiri kudhippen.`,learn:`Knight jumps in an L, even over other pieces.`,rounds:[{piece:`n`,at:`b1`,stars:[`c3`,`e4`],rocks:[`a2`,`b2`,`c2`,`a1`,`c1`],say:`Naan dhaan Knight! Kallu mela kooda jump pannuven.`},{piece:`n`,at:`g1`,stars:[`f3`,`d4`,`e6`],rocks:[`e4`,`f4`,`d5`,`e5`],say:`Rendu kattam straight, oru kattam side. L!`},{piece:`n`,at:`a1`,flag:`h8`,foes:[[`d5`,`r`],[`f3`,`b`]],say:`Sevappu kattam danger! Ninja maadhiri po.`}]},{id:`king`,kind:`solo`,face:`k`,name:`King`,game:`Safe Walk Home`,hello:`King oru oru step. Avara safe-a kootittu po.`,learn:`King moves one step, and never into danger.`,rounds:[{piece:`k`,at:`e1`,flag:`e4`,rocks:[`e2`,`d2`,`f2`],say:`King oru oru step dhaan povaaru. Flag kitta kootittu po!`},{piece:`k`,at:`a1`,flag:`d6`,foes:[[`h3`,`r`]],rocks:[`c3`],say:`Rook paakura vazhi danger. Kallu pinnaadi olinjiko!`},{piece:`k`,at:`g1`,flag:`c7`,foes:[[`d3`,`n`],[`f8`,`r`],[`e5`,`p`]],rocks:[`f6`],say:`Sevappu kattam venaam. Medhuva po, avasaram illa.`}]},{id:`pawn`,kind:`solo`,face:`p`,name:`Pawn`,game:`Little Hero`,hello:`Pawn chinna hero. Mela pona Queen aagalaam!`,learn:`Pawn walks straight, but captures on a slant.`,rounds:[{piece:`p`,at:`d2`,stars:[`d4`,`d6`],flag:`d8`,say:`First step mattum rendu kattam pogalaam!`},{piece:`p`,at:`c2`,foes:[[`d4`,`p`],[`c6`,`n`],[`e5`,`b`]],stars:[`e5`],asleep:!0,flag:`e8`,say:`Straight-a nadakkum, cross-a pudikkum. Try pannu!`},{piece:`p`,at:`b2`,foes:[[`c4`,`n`],[`b5`,`p`],[`d5`,`r`],[`c6`,`b`],[`d7`,`p`]],stars:[`d5`],asleep:!0,flag:`c8`,say:`Mela pona Queen aagidum! Vazhi kandupudi.`}]},{id:`war`,kind:`war`,face:`p`,name:`Pawn Battle`,game:`Race to the top`,hello:`Yaaru mudhalla mela poraanga? Adhu dhaan win!`,learn:`Go forward, but look for a slanted capture first.`},{id:`boss`,kind:`boss`,face:`k`,name:`Captain Grumble`,game:`Boss fight`,hello:`Avanoda Rook, Bishop, Knight moonaiyum pudi!`,learn:`Look before you move: is that square safe?`,boss:`Captain Grumble ran away!`}]},sx=[{id:`gold`,name:`Gold`,at:0,a:`#ffd36b`,b:`#8a5a12`},{id:`emerald`,name:`Emerald`,at:8,a:`#3fdc97`,b:`#0a5a3a`},{id:`sapphire`,name:`Sapphire`,at:16,a:`#69a8ff`,b:`#143a86`},{id:`ruby`,name:`Ruby`,at:0,boss:`boss`,a:`#ff5d70`,b:`#7d0e20`},{id:`amethyst`,name:`Amethyst`,at:0,boss:`runrun`,a:`#c58bff`,b:`#4d1a86`},{id:`diamond`,name:`Diamond`,at:0,boss:`trick`,a:`#e9fbff`,b:`#3f7f9c`},{id:`fire`,name:`Fire`,at:0,boss:`dragon`,a:`#ff9a3c`,b:`#8a2208`},{id:`pearl`,name:`Pearl`,at:0,boss:`pirate`,a:`#ffe3ef`,b:`#8d4f73`},{id:`legend`,name:`Legend`,at:0,boss:`keeper`,a:`#fff27a`,b:`#b3127a`}];function J(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r);a.className=i.join(` `);for(let[e,n]of Object.entries(t))e in a&&!e.startsWith(`aria`)?a[e]=n:a.setAttribute(e,String(n));return a.append(...n.filter(e=>!!e||e===``)),a}var Y=(e,t,n,r)=>{let i=J(`button`,{type:`button`},...[t].flat());return i.className=e,r&&i.setAttribute(`aria-label`,r),i.addEventListener(`click`,()=>{tx(`tap`),n()}),i};function cx(e,t=`0 0 24 24`){let n=document.createElement(`template`);return n.innerHTML=`<svg viewBox="${t}" aria-hidden="true" focusable="false">${e}</svg>`,n.content.firstChild}function lx(e,t,n=q.theme){let r=n3(n).side[t];return cx(`<g transform="scale(1,-1)"><path d="${E2(e,r.horn)}" fill="${r.flat}" stroke="${r.edge}" stroke-width=".06" stroke-linejoin="round" paint-order="stroke"/></g>`,`-.5 -1.62 1 1.68`)}var ux=e=>cx(`<path d="${e}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`),dx={undo:()=>ux(`M9 7H15a5 5 0 0 1 0 10H8M9 7l3.5-3.5M9 7l3.5 3.5`),flip:()=>ux(`M7 4v15M7 4 4 7M7 4l3 3M17 20V5M17 20l3-3M17 20l-3-3`),flat:()=>ux(`M4 4h16v16H4zM4 12h16M12 4v16`),cube:()=>ux(`M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5`),menu:()=>ux(`M5 7h14M5 12h14M5 17h14`),sound:()=>ux(`M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11`),mute:()=>ux(`M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4`),hint:()=>ux(`M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.1.9 1.7h5.4c0-.6.3-1.2.9-1.7A6 6 0 0 0 12 3z`),star:()=>cx(`<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" fill="currentColor"/>`),lock:()=>ux(`M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3`),map:()=>ux(`M9 5L4 7v12l5-2 6 2 5-2V5l-5 2zM9 5v12M15 7v12`),heart:()=>cx(`<path d="M12 20.5C5 15.5 2.5 12 2.5 8.4A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.5 1.8c0 3.6-2.5 7.1-9.5 12.1z" fill="currentColor"/>`),cup:()=>ux(`M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.700 4.700M16 6h3.500c0 3-1.500 4.500-3.700 4.700M12 14v4M8.500 20h7M10 18h4`),back:()=>ux(`M15 5l-7 7 7 7`),next:()=>ux(`M9 5l7 7-7 7`),jump:()=>ux(`M5 5l7 7-7 7M13 5l6 7-6 7`),search:()=>ux(`M10.5 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20 20`),gear:()=>ux(`M5 7h7M17 7h2M5 17h2M12 17h7M14.5 4.5v5M9.5 14.5v5`),close:()=>ux(`M6 6l12 12M18 6L6 18`),camera:()=>ux(`M4 8h4l1.5-2.5h5L16 8h4v11H4zM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z`)},fx=``;function px(e=``,t=!1){let n=q.photo||fx,r=()=>J(`b`,{},q.name[0]??`♞`),i=n?J(`img`,{src:n,alt:q.name,draggable:!1}):null,a=J(`span`,{},i??r());i&&(i.onerror=()=>{q.photo||(fx=``),i.replaceWith(r())}),a.className=`portrait `+e;let o=sx.find(e=>e.id===q.adv.crown)??sx[0];return t&&a.append(cx(`<path d="M3 17 1.5 6l6 4.2L12 2l4.5 8.2 6-4.2L21 17z" fill="${o.a}" stroke="${o.b}" stroke-width="1" stroke-linejoin="round"/><circle cx="12" cy="13" r="1.6" fill="#e8344a"/><circle cx="7" cy="13.6" r="1.1" fill="#1aa06c"/><circle cx="17" cy="13.6" r="1.1" fill="#1aa06c"/>`,`0 0 24 19`)),a}function mx(e,t,n){let r=()=>{i.classList.contains(`out`)||(i.classList.add(`out`),setTimeout(()=>i.remove(),180),n?.())},i=J(`div.sheet`,{role:`dialog`,"aria-modal":`true`,"aria-label":e},J(`div.panel`,{},J(`header`,{},J(`h2`,{},e),Y(`round`,dx.close(),r,`Close`)),...t));return i.addEventListener(`pointerdown`,e=>{e.target===i&&r()}),i.close=r,document.getElementById(`ui`).append(i),r}function hx(){let e=[...document.querySelectorAll(`.sheet:not(.out)`)].at(-1);return e?.close?(e.close(),!0):!1}function gx(e){document.querySelector(`.toast`)?.remove();let t=J(`div.toast`,{role:`status`},e);document.getElementById(`ui`).append(t),setTimeout(()=>t.remove(),2600)}var _x=(e,t)=>{let n=`m`+e.id,r=J(t?`span.medal.on`:`span.medal`,{},cx(`<defs><radialGradient id="${n}" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${e.a}"/><stop offset="1" stop-color="${e.b}"/></radialGradient></defs><path d="M15 40 9 62l9-4 5 7 7-21zM45 40l6 22-9-4-5 7-7-21z" fill="${e.b}"/><circle cx="30" cy="27" r="25" fill="${e.b}"/><circle cx="30" cy="27" r="22" fill="url(#${n})"/><circle cx="30" cy="27" r="18.500" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.200" stroke-dasharray="2 2.400"/>`,`0 0 60 66`)),i=lx(e.face,`w`,`classic`);return r.append(t?i:dx.lock()),r};function vx(e,t){let n=ax.filter(e=>q.badges.includes(e.id)||e.got(q)).length;mx(`Trophy room`,[J(`p.hint`,{},n?`${n} of ${ax.length} trophies. Once won, always yours.`:`Your first trophy is waiting. Win a game or finish a world!`),J(`ul.shelf`,{},...ax.map(e=>{let t=q.badges.includes(e.id)||e.got(q);return J(t?`li.on`:`li`,{},_x(e,t),J(`strong`,{},e.name),J(`small`,{},e.how))})),J(`h3`,{},`My crown`),t,...q.best.length?[J(`h3`,{},`My best checkmates`),J(`div.mates`,{},...q.best.map(t=>Y(`secondary`,[`Against ${t.vs}`,J(`small`,{},`${t.day}, ${Math.ceil(t.moves.length/2)} moves`)],()=>e(t))))]:[]])}function yx(){let e=function(e){let t=ax.filter(t=>t.got(e)&&!e.badges.includes(t.id));return e.badges.push(...t.map(e=>e.id)),t}(q);e.length&&(r8(),e.slice(0,3).forEach((e,t)=>setTimeout(()=>{document.querySelector(`.earned`)?.remove();let t=J(`div.earned`,{role:`status`},_x(e,!0),J(`span`,{},J(`small`,{},`New trophy`),J(`strong`,{},e.name)));document.getElementById(`ui`).append(t),tx(`promote`),setTimeout(()=>t.remove(),3e3)},2300+t*3200)))}var bx={p:`Pawn`,n:`Knight`,b:`Bishop`,r:`Rook`,q:`Queen`,k:`King`},xx={p:1,n:3,b:3,r:5,q:9,k:0},Sx=e=>Math.max(-1500,Math.min(1500,e));function Cx(e,t,n,r){if(!e.length||!t.length)return{loss:0,great:!1};let i=e[0].cp,a=-t[0].cp,o=Math.max(0,Sx(i)-Sx(a)),s={loss:o,great:!1};if(a<-9e4&&i>-9e4)return{...s,warn:`warnMate`};if(o>200&&i>-700&&!(a>600)){let e=new pb(n),r=t[0].move,i=e.get(r.slice(2,4));return i&&i.color!==e.turn()&&xx[i.type]>=3?{...s,warn:`warn`,piece:i.type}:{...s,warn:`warnPlain`}}let c=e.find(t=>t.move!==e[0].move);return s.great=r===e[0].move&&!!c&&Sx(i)-Sx(c.cp)>=130&&a>-300,s}function wx(e,t){let n=new pb(e),r=n.turn(),i=t.slice(0,2),a=n.get(i),o;try{o=n.move({from:i,to:t.slice(2,4),promotion:t[4]})}catch{return`cluePlan`}if(n.isCheckmate())return`clueMate`;if(o.captured&&xx[o.captured]>=1)return`clueTake`;if(o.isKingsideCastle()||o.isQueensideCastle())return`clueCastle`;if(n.isCheck())return`clueCheck`;let s=new pb(e);return a&&xx[a.type]>=3&&s.attackers(i,r===`w`?`b`:`w`).some(e=>xx[s.get(e).type]<xx[a.type]||!s.attackers(i,r).length)?`clueSafe`:`cluePlan`}var Tx={safe:`Before you let go, look at that square. Can anyone take your piece there?`,mate:`Look at your king first. Can the other side give check?`,plan:`Look for two good moves, then pick the better one.`,none:`You played carefully. Bring all your pieces out early and castle!`},Ex=(e,t,n,r,i,a,o)=>({id:e,kind:`quest`,face:t,name:n,game:r,hello:a,learn:o,goal:e,n:i}),e5=[ox,{id:`w2`,name:`King’s Castle`,stops:[Ex(`check`,`b`,`Check!`,`Scare the king`,5,`Avan King-ku check kudu! Aana safe-a.`,`Check means the king is under attack.`),Ex(`escape`,`k`,`Save the king`,`Run, block or take`,5,`Un King check-la irukkaaru. Kaapaathu!`,`Three ways out of check: run, block, or take.`),Ex(`mate1`,`q`,`Checkmate`,`Win in one move`,5,`Ore move-la checkmate! Kandupudi.`,`Checkmate: the king is attacked and has nowhere to go.`),Ex(`castle`,`r`,`Castling`,`Hide the king`,4,`King rendu kattam povaaru. Rook jump pannum!`,`Castle early. The king is safe and the rook wakes up.`),Ex(`promote`,`p`,`Promotion`,`Pawn to queen`,3,`Pawn-a mela kondu po. Queen aagidum!`,`A pawn that reaches the far side becomes a queen.`),Ex(`passant`,`p`,`En passant`,`The secret capture`,3,`Rendu kattam jump panna Pawn-a cross-a pudi!`,`If a pawn jumps two past yours, you may take it as if it moved one.`),{id:`rooks`,kind:`mate`,face:`r`,name:`Two Rooks`,game:`Walk him to the edge`,hello:`Rendu Rook vechu King-a orama thallu!`,learn:`One rook guards a row, the other gives check. Like a ladder!`,fen:`8/8/8/4k3/8/8/8/R3K2R w - - 0 1`,par:[14,24]},{id:`runrun`,kind:`mate`,face:`q`,name:`King Run-Run`,game:`Boss fight`,hello:`Naan odikitte iruppen! Mudinja Queen vechu pudi.`,learn:`Queen makes the cage, your king comes to help. Careful with stalemate!`,fen:`8/8/8/4k3/8/8/8/3QK3 w - - 0 1`,par:[16,28],boss:`King Run-Run is caught!`}]},{id:`w3`,name:`Trickster Forest`,stops:[Ex(`free`,`n`,`Free gifts`,`Take what is free`,6,`Yaaro guard illaama nikkaraanga. Pudi!`,`Before every move, look for a piece nobody is guarding.`),Ex(`fork`,`n`,`Forks`,`One hits two`,5,`Ore move-la rendu pera attack pannu!`,`A fork attacks two things. Only one can run away!`),Ex(`skewer`,`r`,`Skewers`,`King moves, piece falls`,4,`King-a attack pannu. Pinnaadi irukkaradha pudi!`,`Check the king and take what stands behind him.`),Ex(`pin`,`b`,`Pins`,`Stuck to the king`,4,`King munnaadi nikkara piece-a kattipodu!`,`A pinned piece cannot move, because its king is behind it.`),Ex(`mate2`,`q`,`Think two ahead`,`Checkmate in two`,4,`Rendu move-la checkmate. Mudhalla yosi!`,`Ask: what will the other side do after my move?`),{id:`trick`,kind:`duel`,face:`n`,name:`The Trickster`,game:`Boss fight`,hello:`En kitta Queen illa. Mudinja jeyi paakalaam!`,learn:`You won with more pieces: trade, stay safe, then checkmate.`,fen:`rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`,boss:`The Trickster ran away!`}]},{id:`w4`,name:`Dragon Mountain`,stops:[Ex(`backrank`,`r`,`Back row trap`,`Checkmate on the last row`,5,`Avan King-ku door close! Last row paaru.`,`A king stuck behind his own pawns can be mated on the last row.`),Ex(`defend`,`k`,`Stop the attack`,`He wants checkmate!`,5,`Avan checkmate plan panraan! Stop pannu.`,`Always ask: what does he want to do next?`),Ex(`discover`,`b`,`Surprise check`,`Move one, open another`,4,`Oruthar nagarndha, pinnaadi irukkaravar check kuduppaaru!`,`When a piece steps aside, the one behind it can give check.`),Ex(`give`,`q`,`Give to win`,`A brave gift`,4,`Onnu kudutha, periya gift kedaikkum. Dhairiyama po!`,`Sometimes giving a piece wins the game. Count first!`),{id:`dragon`,kind:`duel`,face:`k`,name:`Fire Dragon`,game:`Boss fight`,hello:`Naan fire vidara Dragon! Oru Rook illaamale aaduven.`,learn:`You used your extra rook, kept your king safe and attacked.`,fen:`1nbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQk - 0 1`,boss:`The Dragon flew away!`}]},{id:`w5`,name:`Treasure Island`,stops:[{id:`onerook`,kind:`mate`,face:`r`,name:`One Rook`,game:`King and rook together`,hello:`Oru Rook, oru King. Rendu perum sendhu pudinga!`,learn:`The rook makes a box. Your king walks up and makes it smaller.`,fen:`8/8/8/4k3/8/8/8/R3K3 w - - 0 1`,par:[22,38]},{id:`parade`,kind:`mate`,face:`p`,name:`Pawn Parade`,game:`Make a queen, then mate`,hello:`Moonu Pawn irukku. Onna Queen aakidu!`,learn:`Pawns walk together and the king walks with them.`,fen:`4k3/8/8/8/8/8/2PPP3/4K3 w - - 0 1`,par:[26,42]},Ex(`kpk`,`k`,`King leads the way`,`Only one move wins`,5,`Pawn-ku munnaadi King poganum. Oru move dhaan win!`,`In the ending the king is strong. He goes first, the pawn follows.`),Ex(`ending`,`n`,`Treasure moves`,`Few pieces, one best move`,4,`Konjam piece dhaan irukku. Best move enga olinjirukku?`,`With few pieces every move counts. Look at the whole board.`),{id:`pirate`,kind:`duel`,face:`r`,name:`Captain Bandana`,game:`Boss fight`,hello:`En treasure box-a thoda mudiyaadhu! Vaa paakalaam.`,learn:`An extra knight wins pawns, a pawn becomes a queen.`,fen:`r5k1/ppp2ppp/8/8/8/8/PPP2PPP/R1N3K1 w - - 0 1`,level:3,boss:`Captain Bandana sailed away!`}]},{id:`w6`,name:`Crown Palace`,stops:[Ex(`trap`,`q`,`Opening traps`,`Punish the first mistake`,4,`Game ippo dhaan start. Avan thappu pannitaan, paaru!`,`In the opening: centre, knights and bishops out, castle. And watch his mistakes!`),Ex(`best`,`b`,`Best move`,`No clues this time`,6,`Clue ellaam illa! Check, capture, danger: ellaam paaru.`,`Checks, captures, threats: look at them in this order.`),Ex(`mate3`,`q`,`Think three ahead`,`Checkmate in three`,3,`Moonu move-la checkmate. Idhu Grandmaster velai!`,`You planned three moves. That is how strong players think!`),{id:`guard`,kind:`duel`,face:`n`,name:`Royal Guards`,game:`A full game`,hello:`Rendu army-um equal. Unna nambi aadu!`,learn:`Equal armies, and your plan was better.`,fen:`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`},{id:`keeper`,kind:`duel`,face:`k`,name:`The Crown Keeper`,game:`The last boss`,hello:`Crown venuma? Mudhalla en kooda aadu!`,learn:`You finished the whole journey, from the first rook move to a real win!`,fen:`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`,level:4,boss:`The crown is yours!`}]}],t5=e5.flatMap(e=>e.stops),X=(e,t)=>({d:e,s:t}),n5={star:[X(`Super!`,`சூப்பர்!`),X(`Apdi dhaan!`,`அப்டி தான்!`),X(`Semma!`,`செம்ம!`),X(`Oru star pocket-la!`,`ஒரு star பாக்கெட்ல!`),X(`Nice, {n}!`,`Nice, {n}!`)],round:[X(`Mudichitta! Adutha round.`,`முடிச்சிட்ட! அடுத்த round.`),X(`Kalakkitta {n}!`,`கலக்கிட்ட {n}!`),X(`Easy-a pannita! Next?`,`ஈஸியா பண்ணிட்ட! Next?`),X(`Vera level da!`,`வேற level டா!`),X(`Super {p}! Adutha round.`,`சூப்பர் {p}! அடுத்த round.`)],guarded:[X(`Anga guard paakuraan! Vera vazhi po.`,`அங்க guard பாக்குறான்! வேற வழி போ.`),X(`Sevappu kattam danger, {n}!`,`செவப்பு கட்டம் danger, {n}!`),X(`Wait! Anga pona pudichiduvaan.`,`Wait! அங்க போனா புடிச்சிடுவான்.`),X(`Aiyo, anga pogaadha!`,`ஐயோ, அங்க போகாத!`),X(`Avan kannu anga dhaan irukku!`,`அவன் கண்ணு அங்க தான் இருக்கு!`)],cannot:[X(`Andha kattathukku poga mudiyaadhu da.`,`அந்த கட்டத்துக்கு போக முடியாது டா.`),X(`Pachai dot mela tap pannu.`,`பச்சை dot மேல tap பண்ணு.`)],notyet:[X(`Adhu illa. Innoru idea?`,`அது இல்ல. இன்னொரு idea?`),X(`Close! Innum nalla paaru.`,`Close! இன்னும் நல்லா பாரு.`),X(`Hmm, vera move irukku. Thedu!`,`ம்ம், வேற move இருக்கு. தேடு!`),X(`Paravala {n}, innoru try podu!`,`பரவால்ல {n}, இன்னொரு try போடு!`)],second:[X(`Correct! Ippo mudi, {n}.`,`Correct! இப்போ முடி, {n}.`),X(`Super! Adutha move enna?`,`சூப்பர்! அடுத்த move என்ன?`)],stale:[X(`Avanaala move panna mudiyala, aana check illa. Idhu draw!`,`அவனால move பண்ண முடியல, ஆனா check இல்ல. இது draw!`)],stuck:[X(`Idhukku mela vazhi illa. Undo pannidalaam!`,`இதுக்கு மேல வழி இல்ல. Undo பண்ணிடலாம்!`),X(`Oops! Oru step pinnaadi polaam.`,`Oops! ஒரு step பின்னாடி போலாம்.`),X(`Paravala! Undo pannitu vera vazhi po.`,`பரவால்ல! Undo பண்ணிட்டு வேற வழி போ.`)],help:[X(`Inga po, {n}!`,`இங்க போ, {n}!`),X(`Indha yellow round paaru.`,`இந்த yellow round பாரு.`),X(`Naan oru idea sollatuma? Idhu dhaan!`,`நான் ஒரு idea சொல்லட்டுமா? இது தான்!`)],won:[X(`Super {p}!`,`சூப்பர் {p}!`),X(`{n}, nee dhaan champion!`,`{n}, நீ தான் champion!`),X(`Semma game da!`,`செம்ம game டா!`),X(`GG bro! Vera level!`,`GG bro! வேற level!`),X(`Let’s gooo {n}!`,`Let’s gooo {n}!`),X(`Semma win bro!`,`செம்ம win bro!`),X(`Nee jeyichitta, {n}!`,`நீ ஜெயிச்சிட்ட, {n}!`),X(`{p}, oore kai thattudhu!`,`{p}, ஊரே கை தட்டுது!`)],lost:[X(`Parava illa {p}! Innoru vaatti?`,`பரவா இல்ல {p}! இன்னொரு வாட்டி?`),X(`Close-a vandhutta! Try again?`,`Close-ஆ வந்துட்ட! Try again?`),X(`Nalla try! Ippo naan konjam easy-a vaikkaren.`,`நல்ல try! இப்போ நான் கொஞ்சம் ஈஸியா வைக்கறேன்.`),X(`Indha vaatti avan. Adutha vaatti nee dhaan!`,`இந்த வாட்டி அவன். அடுத்த வாட்டி நீ தான்!`),X(`Pudhusa onnu kathukitta. Adhu dhaan mass!`,`புதுசா ஒண்ணு கத்துக்கிட்ட. அது தான் mass!`)],took:[X(`Pudichitta! Semma!`,`புடிச்சிட்ட! செம்ம!`),X(`Oru guard out!`,`ஒரு guard out!`),X(`Super capture, {n}!`,`சூப்பர் capture, {n}!`),X(`Free-a kedachudhu! Nalla paatha da.`,`Free-ஆ கெடச்சுது! நல்லா பாத்த டா.`),X(`Bag-la pottaachu!`,`Bag-ல போட்டாச்சு!`)],lostPiece:[X(`Ayyo, oru piece pochu. Paravala vidu!`,`அய்யோ, ஒரு piece போச்சு. பரவால்ல விடு!`),X(`Paravala. Adutha move-ku munnaadi nalla paaru.`,`பரவால்ல. அடுத்த move-க்கு முன்னாடி நல்லா பாரு.`),X(`Avan pudichitaan. Naama thiruppi pudippom!`,`அவன் புடிச்சிட்டான். நாம திருப்பி புடிப்போம்!`),X(`Ada vidu! Innum neraya per irukkaanga.`,`அட விடு! இன்னும் நெறைய பேர் இருக்காங்க.`),X(`Chess-la idhellaam normal, {n}.`,`Chess-ல இதெல்லாம் normal, {n}.`)],check:[X(`Check! King-a kaapaathu da.`,`Check! King-அ காப்பாத்து டா.`),X(`King-ku danger! Mudhalla avara paaru.`,`King-க்கு danger! முதல்ல அவர பாரு.`),X(`King-a oda vidu, illana oru friend-a munnaadi vai.`,`King-அ ஓட விடு, இல்லனா ஒரு friend-அ முன்னாடி வை.`),X(`Bayapadaadha! Check-ku vazhi irukku.`,`பயப்படாத! Check-க்கு வழி இருக்கு.`),X(`{n}, King koopidaraaru. Help pannu!`,`{n}, King கூப்பிடறாரு. Help பண்ணு!`)],gaveCheck:[X(`Check kuduthutta! Semma.`,`Check குடுத்துட்ட! செம்ம.`),X(`Avan King odaraan paaru!`,`அவன் King ஓடறான் பாரு!`),X(`Check! Avanukku verkudhu!`,`Check! அவனுக்கு வேர்க்குது!`),X(`Apdi dhaan King-a thorathanum!`,`அப்டி தான் King-அ தொரத்தணும்!`),X(`Check! Nalla attack, {n}.`,`Check! நல்ல attack, {n}.`)],warn:[X(`Wait {n}, un {x} danger-la irukku. Paaru!`,`Wait {n}, உன் {x} danger-ல இருக்கு. பாரு!`),X(`Oru nimisham! Un {x}-a pudichiduvaan.`,`ஒரு நிமிஷம்! உன் {x}-அ புடிச்சிடுவான்.`),X(`Hmm, un {x} safe-a? Innoru vaatti paaru.`,`ம்ம், உன் {x} safe-ஆ? இன்னொரு வாட்டி பாரு.`),X(`{n}, un {x}-a yaaru kaapaathuva?`,`{n}, உன் {x}-அ யாரு காப்பாத்துவா?`),X(`Un {x} "bye bye" solludhu. Vera move?`,`உன் {x} "bye bye" சொல்லுது. வேற move?`)],warnMate:[X(`Wait {n}! Un King-ku periya danger.`,`Wait {n}! உன் King-க்கு பெரிய danger.`),X(`Oru nimisham! Avan checkmate paakuraan.`,`ஒரு நிமிஷம்! அவன் checkmate பாக்குறான்.`),X(`King-a paaru! Avar thaniya irukkaaru.`,`King-அ பாரு! அவர் தனியா இருக்காரு.`),X(`Idhu trap! Mudhalla King-a kaapaathu.`,`இது trap! முதல்ல King-அ காப்பாத்து.`),X(`Stop {n}! Avan oru move-la mudichiduvaan.`,`Stop {n}! அவன் ஒரு move-ல முடிச்சிடுவான்.`)],warnPlain:[X(`Hmm, idha vida nalla move onnu irukku. Thedalaama?`,`ம்ம், இத விட நல்ல move ஒண்ணு இருக்கு. தேடலாமா?`),X(`{n}, innoru vaatti yosi.`,`{n}, இன்னொரு வாட்டி யோசி.`),X(`Avasarapadaadha da. Innum onnu paaru.`,`அவசரப்படாத டா. இன்னும் ஒண்ணு பாரு.`),X(`Un nalla move innum board-la olinjirukku!`,`உன் நல்ல move இன்னும் board-ல ஒளிஞ்சிருக்கு!`),X(`Mosamaana move illa. Aana nee innum better!`,`மோசமான move இல்ல. ஆனா நீ இன்னும் better!`)],great:[X(`{n}, semma move da!`,`{n}, செம்ம move டா!`),X(`Wow! Adhu dhaan best move!`,`Wow! அது தான் best move!`),X(`Grandmaster maadhiri yosikkara da!`,`Grandmaster மாதிரி யோசிக்கற டா!`),X(`Apdi podu!`,`அப்டி போடு!`),X(`Ennaiye shock aakitta!`,`என்னையே shock ஆக்கிட்ட!`)],castle:[X(`Super! King ippo safe-a irukkaaru.`,`சூப்பர்! King இப்போ safe-ஆ இருக்காரு.`),X(`Castling! King veetukulla poitaaru.`,`Castling! King வீட்டுக்குள்ள போயிட்டாரு.`),X(`Tharamaana castling, {n}!`,`தரமான castling, {n}!`),X(`King thoonga poitaaru. Ini Rook paathukkum!`,`King தூங்க போயிட்டாரு. இனி Rook பாத்துக்கும்!`),X(`Semma! Ippo attack pannalaam.`,`செம்ம! இப்போ attack பண்ணலாம்.`)],promote:[X(`Pawn Queen aayiduchu! Mass!`,`Pawn Queen ஆயிடுச்சு! Mass!`),X(`Chinna Pawn, periya Queen!`,`சின்ன Pawn, பெரிய Queen!`),X(`Pudhu Queen vandhaachu! Dance podu!`,`புது Queen வந்தாச்சு! Dance போடு!`),X(`Pawn-oda dream nadandhuduchu!`,`Pawn-ஓட dream நடந்துடுச்சு!`),X(`{n}, un Pawn superstar!`,`{n}, உன் Pawn superstar!`)],draw:[X(`Draw! Rendu perume strong.`,`Draw! ரெண்டு பேருமே strong.`),X(`Equal! Nalla fight.`,`Equal! நல்ல fight.`),X(`Yaarum tholkala! Innoru game?`,`யாரும் தோக்கல! இன்னொரு game?`),X(`Draw-um super dhaan, {n}.`,`Draw-உம் சூப்பர் தான், {n}.`),X(`Kai kudu! Nalla game.`,`கை குடு! நல்ல game.`)],hint1:[X(`Un army-la yaaro ready-a irukkaanga. Thedu!`,`உன் army-ல யாரோ ready-ஆ இருக்காங்க. தேடு!`)],clueTake:[X(`Edhayo pudikkalaam! Nalla paaru.`,`எதையோ புடிக்கலாம்! நல்லா பாரு.`)],clueCheck:[X(`King-ku check kudukka mudiyudha paaru.`,`King-க்கு check குடுக்க முடியுதா பாரு.`)],clueMate:[X(`Checkmate irukku! Kandupudi.`,`Checkmate இருக்கு! கண்டுபுடி.`)],clueSafe:[X(`Un piece onnu danger-la irukku. Kaapaathu!`,`உன் piece ஒண்ணு danger-ல இருக்கு. காப்பாத்து!`)],clueCastle:[X(`King-a safe-a vaikkalaama?`,`King-அ safe-ஆ வைக்கலாமா?`)],cluePlan:[X(`Innum velila varaadha piece-a edu.`,`இன்னும் வெளில வராத piece-அ எடு.`)],hint2:[X(`Indha piece dhaan! Enga pogum sollu?`,`இந்த piece தான்! எங்க போகும் சொல்லு?`),X(`Indha piece-ku oru velai irukku.`,`இந்த piece-க்கு ஒரு வேலை இருக்கு.`)],hint3:[X(`Inga po!`,`இங்க போ!`),X(`Idho, indha box!`,`இதோ, இந்த box!`),X(`Anga kondu po, {n}.`,`அங்க கொண்டு போ, {n}.`)],hello:[X(`Hey {n}! Start pannalaama?`,`Hey {n}! Start பண்ணலாமா?`),X(`Hi {n}! Ready-a?`,`Hi {n}! Ready-ஆ?`),X(`Yo {n}! Oru super game podalaam!`,`Yo {n}! ஒரு சூப்பர் game போடலாம்!`),X(`What’s up {n}? Vaa, game start!`,`What’s up {n}? வா, game start!`),X(`Un army ready. Nee ready-a?`,`உன் army ready. நீ ready-ஆ?`)],idle:[X(`Avasarame illa. Nalla yosi.`,`அவசரமே இல்ல. நல்லா யோசி.`),X(`Help venumna Hint tap pannu.`,`Help வேணும்னா Hint tap பண்ணு.`),X(`Naan inga dhaan irukken. Medhuva yosi.`,`நான் இங்க தான் இருக்கேன். மெதுவா யோசி.`),X(`Check, capture, danger: moonaiyum paaru.`,`Check, capture, danger: மூணையும் பாரு.`),X(`Horse-ku pasikkudhu... seekiram da, hehe!`,`Horse-க்கு பசிக்குது... சீக்கிரம் டா, ஹி ஹி!`)],good:[X(`Nalla move!`,`நல்ல move!`),X(`Correct-a yosikkara.`,`கரெக்டா யோசிக்கற.`),X(`Nice! Piece velila vandhaachu.`,`Nice! Piece வெளில வந்தாச்சு.`),X(`Hmm, nallaa irukke!`,`ம்ம், நல்லா இருக்கே!`),X(`Good, {n}. Apdiye po.`,`Good, {n}. அப்டியே போ.`)],comeback:[X(`Paathiya? Thiruppi vandhutta!`,`பாத்தியா? திருப்பி வந்துட்ட!`),X(`Ippo nee dhaan lead, {n}!`,`இப்போ நீ தான் lead, {n}!`),X(`Vidaama aadina paathiya? Semma!`,`விடாம ஆடின பாத்தியா? செம்ம!`),X(`Game maariduchu! Apdiye po.`,`Game மாறிடுச்சு! அப்டியே போ.`),X(`Singam maadhiri thiruppi vandhutta!`,`சிங்கம் மாதிரி திருப்பி வந்துட்ட!`)],start:[X(`Game start! Rendu army-um ready!`,`Game start! ரெண்டு army-உம் ready!`),X(`Board ready, crowd ready, nee ready-a?`,`Board ready, crowd ready, நீ ready-ஆ?`),X(`First move-e mass-a irukkanum!`,`First move-ஏ mass-ஆ இருக்கணும்!`)],goPawn:[X(`Pawn oru step. Chinna aalu, periya dream!`,`Pawn ஒரு step. சின்ன ஆளு, பெரிய dream!`),X(`Pawn munnaadi poiduchu! Bayame illa!`,`Pawn முன்னாடி போயிடுச்சு! பயமே இல்ல!`),X(`Chinna Pawn-nu easy-a nenaikkaadha!`,`சின்ன Pawn-னு ஈஸியா நெனைக்காத!`)],goKnight:[X(`Knight jump! Yaaralayum pudikka mudiyaadhu!`,`Knight jump! யாராலயும் புடிக்க முடியாது!`),X(`Horse kelambiduchu! Vazhi vidu!`,`Horse கெளம்பிடுச்சு! வழி விடு!`),X(`Knight oru L poattu vandhutaaru!`,`Knight ஒரு L போட்டு வந்துட்டாரு!`)],goBishop:[X(`Bishop cross-la parakkaraaru!`,`Bishop cross-ல பறக்கறாரு!`),X(`Bishop anga irundhe target vaikkaraaru!`,`Bishop அங்க இருந்தே target வைக்கறாரு!`)],goRook:[X(`Rook vandhaachu! Straight road, full speed!`,`Rook வந்தாச்சு! Straight road, full speed!`),X(`Rook kelambitaaru! Ippo power double!`,`Rook கெளம்பிட்டாரு! இப்போ power double!`)],goQueen:[X(`Queen entry! Ellaarum othungunga!`,`Queen entry! எல்லாரும் ஒதுங்குங்க!`),X(`Queen vandhutaanga! Ippo dhaan game-e start!`,`Queen வந்துட்டாங்க! இப்போ தான் game-ஏ start!`)],goKing:[X(`King oru chinna walking poraaru!`,`King ஒரு சின்ன walking போறாரு!`),X(`King-e field-ku vandhutaaru!`,`King-ஏ field-க்கு வந்துட்டாரு!`)],foe:[X(`Avan plan enna? Konjam yosi!`,`அவன் plan என்ன? கொஞ்சம் யோசி!`),X(`Avanum summa illa. Paathu aadu!`,`அவனும் சும்மா இல்ல. பாத்து ஆடு!`),X(`Avan move pottutaan. Ippo un turn!`,`அவன் move போட்டுட்டான். இப்போ உன் turn!`),X(`Avan edho plan panraan. Usharu!`,`அவன் ஏதோ plan பண்றான். உஷாரு!`),X(`Oho, idhu dhaan avan idea-va!`,`ஓஹோ, இது தான் அவன் idea-வா!`)],trade:[X(`Onnukku onnu! Kanakku tally!`,`ஒண்ணுக்கு ஒண்ணு! கணக்கு tally!`),X(`Rendu perum exchange! Fight soodu pudikkudhu!`,`ரெண்டு பேரும் exchange! Fight சூடு புடிக்குது!`),X(`Nee onnu, avan onnu! Semma exchange!`,`நீ ஒண்ணு, அவன் ஒண்ணு! செம்ம exchange!`)],bigQueen:[X(`Queen out! Periya wicket!`,`Queen out! பெரிய wicket!`),X(`Avan Queen-aye thookitta! Crowd shock!`,`அவன் Queen-அயே தூக்கிட்ட! Crowd shock!`)],bigRook:[X(`Rook out! Clean bowled da!`,`Rook out! Clean bowled டா!`)],streak:[X(`Moonu semma move! Hat-trick!`,`மூணு செம்ம move! Hat-trick!`),X(`Nee full form-la irukka!`,`நீ full form-ல இருக்க!`),X(`Oru thappu kooda pannala! Vera level!`,`ஒரு தப்பு கூட பண்ணல! வேற level!`)],lead:[X(`Nee dhaan munnaadi! Apdiye po!`,`நீ தான் முன்னாடி! அப்டியே போ!`),X(`Game un kaila! Avasarapadaadha!`,`Game உன் கைல! அவசரப்படாத!`),X(`Un army semma strong! Attack podu!`,`உன் army செம்ம strong! Attack போடு!`)],behind:[X(`Avan konjam munnaadi. Paravala, thookidalaam!`,`அவன் கொஞ்சம் முன்னாடி. பரவால்ல, தூக்கிடலாம்!`),X(`Oru nalla move podhum, game-e maaridum!`,`ஒரு நல்ல move போதும், game-ஏ மாறிடும்!`),X(`Vidaadha! Hero entry last-la dhaan!`,`விடாத! Hero entry last-ல தான்!`)],tight:[X(`Rendu perum equal! Yaaru jeyippaanga?`,`ரெண்டு பேரும் equal! யாரு ஜெயிப்பாங்க?`),X(`Enna fight-u! Enakke tension-a irukku!`,`என்ன fight-உ! எனக்கே tension-ஆ இருக்கு!`),X(`Semma tight! Oru nalla move podu!`,`செம்ம tight! ஒரு நல்ல move போடு!`)],endgame:[X(`Endgame vandhaachu! King-um ippo fight pannuvaaru!`,`Endgame வந்தாச்சு! King-உம் இப்போ fight பண்ணுவாரு!`),X(`Konjam per dhaan irukkaanga. Paathu aadu!`,`கொஞ்சம் பேர் தான் இருக்காங்க. பாத்து ஆடு!`),X(`Last over maadhiri irukku! Cool-a aadu!`,`Last over மாதிரி இருக்கு! Cool-ஆ ஆடு!`)],race:[X(`Pawn odudhu, odudhu! Queen aaga pogudhu!`,`Pawn ஓடுது, ஓடுது! Queen ஆக போகுது!`),X(`Andha Pawn-a yaaralayum pudikka mudiyala!`,`அந்த Pawn-அ யாராலயும் புடிக்க முடியல!`)],hunt:[X(`Avan King-ku oda edame illa!`,`அவன் King-க்கு ஓட எடமே இல்ல!`),X(`Checkmate romba kitta! Vidaadha!`,`Checkmate ரொம்ப கிட்ட! விடாத!`),X(`Avan King thaniya maatikitaan!`,`அவன் King தனியா மாட்டிக்கிட்டான்!`)],mate:[X(`Checkmate! Stadium full-a whistle!`,`Checkmate! Stadium full-ஆ whistle!`),X(`Mudichitta! Avan King out!`,`முடிச்சிட்ட! அவன் King out!`),X(`Checkmate-na idhu dhaan checkmate!`,`Checkmate-னா இது தான் checkmate!`)]};function r5(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619)>>>0;return t.toString(16).padStart(8,`0`)}var i5=new Set(`01548467.01c231d2.01e91f68.02d04e5d.02e66ca4.033d2449.042ae2c9.0454668c.05383a3a.05b35c6b.06106076.07044d29.07077059.07be7363.08c5b127.09c22131.0a7bbd5f.0aa08c3d.0b65c009.0bed65cc.0c27db90.0cef246d.0d4e6ea8.0dbceab7.0e742ce6.0e9aada9.0f2a96f7.108c715e.11bf11a8.12603fc0.126f5e76.13cb420f.13dd8714.14426a9f.1462a637.14782e66.14eb2793.15715aa0.15d6d2bd.15ede778.16ee67ce.170299ab.170e4663.17688891.184fa9de.189c7d0a.18a7295a.18c5e4df.1907555f.1afff2c9.1bd0421d.1c0ca926.1c580184.1ccb29e6.1d1f815e.1da18a74.1dd6cc2d.1e72ca4e.1f13621a.1f274d96.1f5aa140.1f8b9bf5.1fbe778f.21e948ee.22e70a08.237345b5.24b31c85.24c253a8.2540a917.26c95129.27bad6ef.28ea8184.29a8219a.2a5d67c0.2a7615fd.2b63094e.2be4c245.2be4d1d9.2e6c07c3.2eb5edb2.2fe54ef8.304715f7.31d5cad5.31f7463c.3205048b.320f2031.324f2ad8.349df0a8.34f80854.355955c5.355c69ea.3715d66d.374a8d7f.37d0281b.380abfbd.38474eae.388b5b52.38b7eeb3.38c3cda2.38d4ddab.38f540e7.3987fccf.3ac8a430.3b590424.3bef117a.3c300e31.3d44adeb.3d4500b7.3dbd4671.3dc46a65.3f97e0de.40086968.402cbfca.40399330.4195d360.421666fc.4315511a.43491e30.434f5062.438e979c.43a82787.4458f251.44645829.452f3b16.45dff1df.45ed3231.47e00339.489a9e6a.492994ad.4a798d6a.4ae2e845.4be75885.4c552d88.4cefd09b.4d774abd.4dcd139f.4f4b975c.4f7768da.50627537.509a5ef3.50a124b4.5109f0f4.51158aea.51aa4848.51f25de9.5287c031.5309b47d.559f134a.56be1180.56ddcd9c.57097e28.57c66acb.58db99f2.59475e18.59a708aa.5a8ca4ac.5aec7334.5aff2472.5c0010a3.5c7d6c23.5cdf1149.5d70233d.5d9b4957.5e0653ad.5ec69f12.5ec8a03d.5ef1c98f.60fd8cc4.6107ca23.6115497e.61e83ec3.62500291.6373aa3b.64796305.66238941.666f41c5.66711ef0.67f0e871.687ce54a.68c75270.694f4749.6a5a50f1.6b82e266.6b8d2884.6c9e66ac.6cd24ac5.6d71ab84.6e6152ac.6f9589b2.7047b0b6.705f86c6.7076f25c.71e5046c.73109f24.73bb5369.74b72c42.75095b7f.754817e6.755f2033.75798fcc.772abcee.788ce32c.78c46f83.7985a725.7aabb511.7aadd9f4.7b7d0d92.7cc29849.7d3a7022.7d3c13b4.7d7c6f49.7d904e45.7dcd6971.7e09194f.7efa34ba.800dea46.808b717f.80ce0d01.817e680a.823bdb5a.8276d826.8286e368.831d07da.836b0ce9.83fe687d.84532996.846cddac.84933c0a.8498913f.84d9a881.8541d6e2.85a3079a.884fca76.88862386.88efa677.8985a750.8a0da6f3.8b6dbdef.8d7c6c82.8d85825b.8d8e739f.8daac3d9.8dc6e598.8fef65a4.900b8152.90610f92.90a97727.91777be3.92115a60.9297b8ec.929b447e.938d95f4.9421119a.94e781f1.951e9151.956ee30c.95ab2a1b.95ac77f0.95fa805f.960f5be7.985a3ff5.9969fd2c.9a04be7f.9b89e369.9c6d237d.9cc532df.9cece23b.9da3d464.9dbc1d59.9e1b126a.9ee5fd42.9f502785.9f63aa80.9fdfdda5.a0cbd025.a1479221.a1653c96.a1c10ca2.a26c6005.a48a7376.a4a23ddd.a4a4d9fe.a53751e4.a5e4025a.a606faf5.a6b5e0b3.a7a792d0.a7fdfa4d.a852d5cb.a9587307.aa305431.aa7beaae.abfe42f4.ac4509f4.ac680778.acdddf82.adf7886d.adf8eaed.ae969d18.aee767ac.b021eb81.b0ad878b.b0ddb82c.b200c868.b37a9b25.b55d84fd.b663fad2.b67a77fd.b70caac1.b768011e.b96740cc.b9afdf63.baef42b9.bb95c207.bcbabe15.bd619239.bf072e7d.bff46451.c0a10ab5.c1b5b0b5.c30199f9.c3875bfd.c3d840a5.c42dc56f.c4729c7c.c47f633f.c5b7a687.c6034a9e.c72eae91.ca12cde3.ccabe8cf.ccf75d46.cdbda4d2.ce433860.cea2a720.cf4c6b20.cf9a24d8.cfa2b5c1.cfcc22cd.d05ebcc1.d0afc415.d0e757d3.d16973d8.d1e1bdce.d304bd59.d4042632.d42929cc.d44f0bcc.d4f2e5a8.d5cabe96.d5dec72b.d6060a5a.d64e6278.d685ccfd.d6fd583d.d8651733.d87b54b0.d9de6cca.da023750.db5b76c2.dcee5956.dd016db9.dd375792.dde45252.dde9528d.df6dcc09.e136af45.e24b7a46.e2a3945d.e2ef2cc9.e39c3b1c.e4286f4e.e44a4277.e4a96701.e67843e6.e7811b69.e873301c.e92efcd7.e9df81b3.eb485d2b.eb5225fc.ebc51e8f.ec6eebcf.ee655acf.ee956400.eeefd40a.ef3ee256.efacd62e.efb664bf.f0a044af.f0f041b2.f1051919.f30cca23.f30eff4f.f6484d1c.f6b05a5b.f6ccd235.f70be97c.f7d50a4d.f81028bf.f9e50732.fa16f63c.fc7c309d.fc8c33c8.fd4264fd.fd835b83.fd842a11.fde19c41.fe544b44.fead58b3`.split(`.`)),a5=globalThis.ChessApp,o5=!1,s5=0,c5=()=>a5?void 0:globalThis.speechSynthesis?.getVoices().find(e=>/^ta([-_]|$)/i.test(e.lang)),l5=e=>{o5=e.includes(`ta-IN`)},u5=()=>a5?o5:!!c5(),d5=()=>i5.size>0||u5(),f5=()=>{try{a5?.ttsStart?.()}catch{}},p5={};function m5(e,t=Math.random){let n=n5[e],r=Math.floor(t()*n.length);return n.length>1&&r===p5[e]&&(r=(r+1)%n.length),p5[e]=r,n[r]}function h5(r,i=``){{let a=q.pet||q.name,o=e.find(e=>e.d.toLowerCase()===a.toLowerCase())?.s??a,s=t(r.s,q.kid).replace(`{x}`,i),c=s.replace(/\{[np]\}/,o),l=n(s);return{d:t(r.d,q.kid).replace(`{n}`,q.name).replace(`{p}`,a).replace(`{x}`,i),s:i5.has(r5(c))?c:l}}}function g5(e){if(v5(),q.muted||!q.voice||!q.talk)return;let t=r5(e.s),n=++s5;i5.has(t)?C8(`./voice/${t}.mp3`).then(t=>{!t&&n===s5&&_5(e)}):_5(e)}function _5(e){if(!u5())return;if(a5){try{a5.speak?.(`c`+s5,e.s,`ta-IN`,1,1.12,q.talk)}catch{}return}let t=c5(),n=new SpeechSynthesisUtterance(e.s);t&&(n.voice=t),n.lang=`ta-IN`,n.pitch=1.12,n.volume=q.talk,speechSynthesis.speak(n)}function v5(){if(s5++,S8(),a5)try{a5.hush?.()}catch{}else globalThis.speechSynthesis?.cancel()}var y5={"Rook straight-a pogum. Star mela tap pannu!":`Rook straight-ஆ போகும். Star மேல tap பண்ணு!`,"Kallu mela poga mudiyaadhu. Suthi po!":`கல்லு மேல போக முடியாது. சுத்தி போ!`,"Ippo konjam tough. Aana unnaala mudiyum!":`இப்போ கொஞ்சம் tough. ஆனா உன்னால முடியும்!`,"Bishop cross-a dhaan pogum. Slide pannu!":`Bishop cross-ஆ தான் போகும். Slide பண்ணு!`,"Paathiya? Ore colour-la dhaan irukkum!":`பாத்தியா? ஒரே colour-ல தான் இருக்கும்!`,"Kallu vazhila irukku. Vera vazhi thedu!":`கல்லு வழில இருக்கு. வேற வழி தேடு!`,"Queen dhaan super hero! Ella pakkamum povaanga.":`Queen தான் super hero! எல்லா பக்கமும் போவாங்க.`,"Thoongara guards ellaaraiyum pudi!":`தூங்கற guards எல்லாரையும் புடி!`,"Anju per! Ethana move-la mudippa?":`அஞ்சு பேர்! எத்தன move-ல முடிப்ப?`,"Naan dhaan Knight! Kallu mela kooda jump pannuven.":`நான் தான் Knight! கல்லு மேல கூட jump பண்ணுவேன்.`,"Rendu kattam straight, oru kattam side. L!":`ரெண்டு கட்டம் straight, ஒரு கட்டம் side. L!`,"Sevappu kattam danger! Ninja maadhiri po.":`செவப்பு கட்டம் danger! Ninja மாதிரி போ.`,"King oru oru step dhaan povaaru. Flag kitta kootittu po!":`King ஒரு ஒரு step தான் போவாரு. Flag கிட்ட கூட்டிட்டு போ!`,"Rook paakura vazhi danger. Kallu pinnaadi olinjiko!":`Rook பாக்குற வழி danger. கல்லு பின்னாடி ஒளிஞ்சிக்கோ!`,"Sevappu kattam venaam. Medhuva po, avasaram illa.":`செவப்பு கட்டம் வேணாம். மெதுவா போ, அவசரம் இல்ல.`,"First step mattum rendu kattam pogalaam!":`First step மட்டும் ரெண்டு கட்டம் போகலாம்!`,"Straight-a nadakkum, cross-a pudikkum. Try pannu!":`Straight-ஆ நடக்கும், cross-ஆ புடிக்கும். Try பண்ணு!`,"Mela pona Queen aagidum! Vazhi kandupudi.":`மேல போனா Queen ஆகிடும்! வழி கண்டுபுடி.`,"Yaaru mudhalla mela poraanga? Adhu dhaan win!":`யாரு முதல்ல மேல போறாங்க? அது தான் win!`,"Avanoda Rook, Bishop, Knight moonaiyum pudi!":`அவனோட Rook, Bishop, Knight மூணையும் புடி!`,"Avan King-ku check kudu! Aana safe-a.":`அவன் King-க்கு check குடு! ஆனா safe-ஆ.`,"Un King check-la irukkaaru. Kaapaathu!":`உன் King check-ல இருக்காரு. காப்பாத்து!`,"Ore move-la checkmate! Kandupudi.":`ஒரே move-ல checkmate! கண்டுபுடி.`,"King rendu kattam povaaru. Rook jump pannum!":`King ரெண்டு கட்டம் போவாரு. Rook jump பண்ணும்!`,"Pawn-a mela kondu po. Queen aagidum!":`Pawn-அ மேல கொண்டு போ. Queen ஆகிடும்!`,"Rendu kattam jump panna Pawn-a cross-a pudi!":`ரெண்டு கட்டம் jump பண்ண Pawn-அ cross-ஆ புடி!`,"Rendu Rook vechu King-a orama thallu!":`ரெண்டு Rook வெச்சு King-அ ஓரமா தள்ளு!`,"Naan odikitte iruppen! Mudinja Queen vechu pudi.":`நான் ஓடிக்கிட்டே இருப்பேன்! முடிஞ்சா Queen வெச்சு புடி.`,"Yaaro guard illaama nikkaraanga. Pudi!":`யாரோ guard இல்லாம நிக்கறாங்க. புடி!`,"Ore move-la rendu pera attack pannu!":`ஒரே move-ல ரெண்டு பேர attack பண்ணு!`,"King-a attack pannu. Pinnaadi irukkaradha pudi!":`King-அ attack பண்ணு. பின்னாடி இருக்கறத புடி!`,"King munnaadi nikkara piece-a kattipodu!":`King முன்னாடி நிக்கற piece-அ கட்டிப்போடு!`,"Rendu move-la checkmate. Mudhalla yosi!":`ரெண்டு move-ல checkmate. முதல்ல யோசி!`,"En kitta Queen illa. Mudinja jeyi paakalaam!":`என் கிட்ட Queen இல்ல. முடிஞ்சா ஜெயி பாக்கலாம்!`,"Avan King-ku door close! Last row paaru.":`அவன் King-க்கு door close! Last row பாரு.`,"Avan checkmate plan panraan! Stop pannu.":`அவன் checkmate plan பண்றான்! Stop பண்ணு.`,"Oruthar nagarndha, pinnaadi irukkaravar check kuduppaaru!":`ஒருத்தர் நகர்ந்தா, பின்னாடி இருக்கறவரு check குடுப்பாரு!`,"Onnu kudutha, periya gift kedaikkum. Dhairiyama po!":`ஒண்ணு குடுத்தா, பெரிய gift கெடைக்கும். தைரியமா போ!`,"Naan fire vidara Dragon! Oru Rook illaamale aaduven.":`நான் fire விடற Dragon! ஒரு Rook இல்லாமலே ஆடுவேன்.`,"Oru Rook, oru King. Rendu perum sendhu pudinga!":`ஒரு Rook, ஒரு King. ரெண்டு பேரும் சேந்து புடிங்க!`,"Moonu Pawn irukku. Onna Queen aakidu!":`மூணு Pawn இருக்கு. ஒண்ண Queen ஆக்கிடு!`,"Pawn-ku munnaadi King poganum. Oru move dhaan win!":`Pawn-க்கு முன்னாடி King போகணும். ஒரு move தான் win!`,"Konjam piece dhaan irukku. Best move enga olinjirukku?":`கொஞ்சம் piece தான் இருக்கு. Best move எங்க ஒளிஞ்சிருக்கு?`,"En treasure box-a thoda mudiyaadhu! Vaa paakalaam.":`என் treasure box-அ தொட முடியாது! வா பாக்கலாம்.`,"Game ippo dhaan start. Avan thappu pannitaan, paaru!":`Game இப்போ தான் start. அவன் தப்பு பண்ணிட்டான், பாரு!`,"Clue ellaam illa! Check, capture, danger: ellaam paaru.":`Clue எல்லாம் இல்ல! Check, capture, danger: எல்லாம் பாரு.`,"Moonu move-la checkmate. Idhu Grandmaster velai!":`மூணு move-ல checkmate. இது Grandmaster வேலை!`,"Rendu army-um equal. Unna nambi aadu!":`ரெண்டு army-உம் equal. உன்ன நம்பி ஆடு!`,"Crown venuma? Mudhalla en kooda aadu!":`Crown வேணுமா? முதல்ல என் கூட ஆடு!`},b5=e=>e.charCodeAt(0)-97,x5=e=>e[1]-1,S5=(e,t)=>e>=0&&e<8&&t>=0&&t<8?String.fromCharCode(97+e)+(t+1):void 0,C5=[[1,0],[-1,0],[0,1],[0,-1]],w5=[[1,1],[1,-1],[-1,1],[-1,-1]],T5=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],E5={r:[C5,!0],b:[w5,!0],q:[[...C5,...w5],!0],k:[[...C5,...w5],!1],n:[T5,!1],p:[[],!1]},e7=e=>({at:e.at,stars:(1<<(e.stars?.length??0))-1,foes:(1<<(e.foes?.length??0))-1}),t7=(e,t)=>(e.foes??[]).filter((e,n)=>t.foes>>n&1),n7=(e,t)=>(e.stars??[]).filter((e,n)=>t.stars>>n&1);function r7(e,t,n){let[r,i]=E5[e],a=[];for(let[e,o]of r)for(let r=1;r<8;r++){let s=S5(b5(t)+e*r,x5(t)+o*r);if(!s||(a.push(s),n.has(s)||!i))break}return a}function i7(e,t,n){if(e.asleep)return!1;let r=t7(e,t).filter(([e])=>e!==n),i=new Set([...e.rocks??[],...r.map(e=>e[0]),n]);return r.some(([e,t])=>t===`p`?x5(n)===x5(e)-1&&Math.abs(b5(n)-b5(e))===1:r7(t,e,i).includes(n))}function a7(e,t){let n=new Set(t7(e,t).map(e=>e[0])),r=new Set(e.rocks??[]),i=new Set([...n,...r]),a;if(e.piece===`p`){let e=b5(t.at),r=x5(t.at),o=S5(e,r+1),s=S5(e,r+2);a=[],o&&!i.has(o)&&(a.push(o),r===1&&s&&!i.has(s)&&a.push(s));for(let t of[-1,1]){let i=S5(e+t,r+1);i&&n.has(i)&&a.push(i)}}else a=r7(e.piece,t.at,i).filter(e=>!r.has(e));return a.map(r=>({to:r,capture:n.has(r),guarded:i7(e,t,r)}))}function o7(e,t,n){let r=(e.stars??[]).indexOf(n),i=(e.foes??[]).findIndex(e=>e[0]===n);return{at:n,stars:r<0?t.stars:t.stars&~(1<<r),foes:i<0?t.foes:t.foes&~(1<<i)}}var s7=(e,t)=>!t.stars&&(!e.flag||t.at===e.flag)&&(!e.raid||!t.foes);function c7(e,t){let n=e=>e.at+e.stars+`.`+e.foes,r=new Set([n(t)]),i=[[t,[]]];for(;i.length;){let t=[];for(let[a,o]of i){if(s7(e,a))return o;for(let i of a7(e,a))if(!i.guarded){let s=o7(e,a,i.to),c=n(s);r.has(c)||(r.add(c),t.push([s,[...o,i.to]]))}}i=t}return null}var l7=(e,t,n)=>Math.max(1,(e<=t?3:e<=t+3?2:1)-!!n),u7=(e=[1,2,3,4,5,6])=>({w:e.map(e=>8+e),b:e.map(e=>48+e),turn:`w`}),d7=e=>`abcdefgh`[e%8]+((e>>3)+1),f7=e=>e.charCodeAt(0)-97+(e[1]-1)*8;function p7(e){let t=e[e.turn],n=e[e.turn===`w`?`b`:`w`],r=e.turn===`w`?8:-8,i=e.turn===`w`?1:6,a=[],o=e=>!t.includes(e)&&!n.includes(e);for(let e of t){o(e+r)&&(a.push({from:e,to:e+r,take:!1}),e>>3===i&&o(e+2*r)&&a.push({from:e,to:e+2*r,take:!1}));for(let t of[-1,1]){let i=e+r+t;e%8+t>=0&&e%8+t<8&&n.includes(i)&&a.push({from:e,to:i,take:!0})}}return a}function m7(e,t){let n=e.turn===`w`?`b`:`w`;return{...e,[e.turn]:e[e.turn].map(e=>e===t.from?t.to:e),[n]:e[n].filter(e=>e!==t.to),turn:n}}function h7(e){if(e.w.some(e=>e>>3==7)||!e.b.length)return`w`;if(e.b.some(e=>!(e>>3))||!e.w.length)return`b`;if(!p7(e).length)return e.w.length===e.b.length?`draw`:e.w.length>e.b.length?`w`:`b`}function g7(e,t){let n=h7(e);if(n)return n===`draw`?0:n===t?1e3:-1e3;let r=e.w.reduce((e,t)=>e+10+(t>>3)**2/4,0)-e.b.reduce((e,t)=>e+10+(7-(t>>3))**2/4,0);return t===`w`?r:-r}function _7(e,t,n,r){if(!t||h7(e))return g7(e,e.turn)*(1+t/100);for(let i of p7(e).sort((e,t)=>+t.take-e.take))if((n=Math.max(n,-_7(m7(e,i),t-1,-r,-n)))>=r)break;return n}function v7(e,t,n=3,r=Math.random){let i=p7(e),a=i.find(t=>h7(m7(e,t))===e.turn);if(a&&(t>=1||r()<.5+t/2))return a;if(r()>t)return i[Math.floor(r()*i.length)];let o=i[0],s=-1/0;for(let t of i){let i=-_7(m7(e,t),n-1,-1e9,1e9)+r();i>s&&(s=i,o=t)}return o}var y7={check:[[`8/2B2B2/8/8/8/4K3/1k6/8 w - - 0 1`,`c7e5`],[`7R/8/1p6/pP6/k7/8/3KR3/8 w - - 0 1`,`h8h4 e2e4`],[`8/8/8/1PK1R3/2p2k2/N4P1p/8/8 w - - 0 1`,`e5e4`],[`8/4p3/p2p3R/3qk3/6P1/8/7K/8 w - - 0 1`,`h6h5`],[`8/R7/8/pkp2P2/4p2P/8/2Kp4/8 w - - 0 1`,`a7b7`],[`8/8/8/p1p2P2/1r2R3/2P4k/1p6/1K6 w - - 0 1`,`e4e3`],[`8/8/2p5/4p3/1KP5/P2B4/2p2b2/7k w - - 0 1`,`d3e4`],[`1k6/4P1p1/8/5pP1/7p/8/4K3/1N1r4 w - - 0 1`,`e7e8r e7e8q`],[`4r3/1p4k1/p1N4N/P4R2/5K2/8/2B5/8 w - - 0 1`,`f5f7 f5g5`],[`k5B1/8/P4ppb/2P5/2K5/3p4/6P1/8 w - - 0 1`,`g8d5`],[`8/2p4P/5k2/1r6/8/pR2pPP1/8/2K5 w - - 0 1`,`h7h8b h7h8q`],[`2k5/8/7P/6p1/PP2P1p1/R7/2P3K1/8 w - - 0 1`,`a3c3`],[`3k4/8/2r4p/8/3p4/1P3p2/8/qN2QKn1 w - - 0 1`,`e1h4`],[`4n3/7P/4Ppp1/3p4/3P4/4K2N/7P/7k w - - 0 1`,`h3f2`],[`2b4R/8/4p3/p2p2k1/1P1P4/7p/2r5/K7 w - - 0 1`,`h8g8`],[`8/7Q/2n1r3/p2p1pp1/5k2/P7/3K4/1N6 w - - 0 1`,`h7h2 h7c7`],[`8/3k2p1/4p1Pp/7P/R7/P2r4/6R1/N5K1 w - - 0 1`,`a4a7`],[`7k/2P3p1/3p4/8/1n5p/K3B3/5PbP/2N5 w - - 0 1`,`c7c8r c7c8q`],[`3r4/6k1/2p4p/R7/8/4P3/4N1BP/2N1K2R w K - 0 1`,`a5a7`],[`1k6/7p/p2b4/P2P1P2/4r2P/2R2N2/6R1/3K4 w - - 0 1`,`c3b3 g2g8 g2b2`],[`r3k3/5RR1/P3p2p/3p4/3P4/2KP1p2/8/7q w - - 0 1`,`f7e7 g7g8`],[`7B/7p/p2nk3/8/pPr4Q/K3P3/7P/7R w - - 0 1`,`h4f6 h4h6 h4h3`],[`5k1b/4r3/1Q2pp2/p1p2n2/P2r4/2K3p1/8/N7 w - - 0 1`,`b6b8`],[`8/3p4/bk6/8/1P1P3p/5P2/2Q1BK1P/r5NR w - - 0 1`,`c2c5 c2g6`],[`r7/pp6/r5kB/3p4/P3b1p1/6R1/6PP/4K3 w - - 0 1`,`g3g4`],[`8/1p1k1b2/5r2/1p5p/1Pp5/4B2P/4KN2/1R3R2 w - - 0 1`,`b1d1 f1d1`],[`2kr4/p7/1b4r1/5p2/RPnP1P2/2R4p/K6P/8 w - - 0 1`,`c3c4`],[`2R1n2Q/4k1r1/8/p3p3/3PP2p/7P/1P1P4/2BK4 w - - 0 1`,`c8e8 h8h4 h8e8`],[`8/1rk5/2N1Qp2/R3p3/8/1P1PBP1P/P6P/5K2 w - - 0 1`,`e6e7 e6f7`],[`8/1bp1r3/3kpQ2/p6R/8/4P1P1/P1PKNP2/4R3 w - - 0 1`,`f6f4 f6e5 f6d4`],[`rnb2k1r/8/1p6/p2P2Pp/2PP4/1PK5/P7/3R4 w - - 0 1`,`d1f1`],[`r1nr4/2p2k1p/2P3p1/2B5/6P1/P2pP3/P7/1R5K w - - 0 1`,`b1f1`],[`4rk2/7r/p4pnp/7Q/1Pp1PP1P/7K/1q2N3/8 w - - 0 1`,`h5c5`],[`rn2Q3/p6k/4b2p/1P3p2/3p1B2/P7/1P5K/RN2q3 w - - 0 1`,`e8e7`],[`1qk3b1/4n2p/3R4/1B4Q1/Pb1P2P1/8/3N3P/B3K1R1 w - - 0 1`,`b5a6 b5d7`],[`6n1/6kN/r1p1p2p/p1B1P3/PpR2P2/1P6/5K2/3R4 w - - 0 1`,`c5f8 d1d7 d1g1`],[`5b2/2r1k3/4n1P1/1pP2Q2/1P3P2/1qB1p3/4N2r/4K1R1 w - - 0 1`,`f5f6 f5f7 c3f6`],[`5r2/5p1p/k3p3/1Np1P1b1/2P5/1P2P3/P2B4/R2K1BR1 w - - 0 1`,`b5c7`],[`1n5k/1p2p3/rB5p/7N/P2p4/1P4Pb/R1P2R2/Q5K1 w - - 0 1`,`b6d4 f2f8 a1d4`],[`2B4r/2r4k/2p2b2/p4R1p/4p3/P3P2K/1B1P3P/RN6 w - - 0 1`,`f5h5`]],escape:[[`8/8/5k2/8/8/8/1K6/2q5 w - - 0 1`,`b2c1`],[`8/8/3k4/1p3P2/3p1n2/8/4K3/7Q w - - 0 1`,`e2f3 e2f2`],[`8/8/1p6/pP6/P4k2/7R/3rK2R/8 w - - 0 1`,`e2d2`],[`7Q/2p5/2k2p1p/7P/p2p4/8/8/4r1K1 w - - 0 1`,`g1f2 g1g2`],[`b2k4/3r4/8/1pB5/7p/8/n1PR4/2K1R3 w - - 0 1`,`c1b2`],[`5k2/3R4/5p2/1P6/1nPb1P2/4r3/4K2P/4R3 w - - 0 1`,`e2f1 e2d2 e2d1`],[`3k4/N1pr4/b7/4r2P/1P6/2P5/3R4/B3K3 w - - 0 1`,`e1d1`],[`6k1/2pr4/1p5Q/2P1p2p/8/5P2/p5B1/3K4 w - - 0 1`,`d1c2 d1e2`],[`1r3k2/1p6/p1N2N1p/P1R5/5Kr1/2p5/8/3B4 w - - 0 1`,`d1g4 f4g4`],[`8/p2p3p/1pp5/6Q1/3N2P1/Pn4k1/3K4/4R3 w - - 0 1`,`d2e3 d4b3`],[`6Q1/3k4/pp1p3B/P1pPp3/2q3K1/3n4/P7/8 w - - 0 1`,`g4g3 g4f5 g4h5 g4f3`],[`r7/1pQ5/2n1B3/1p6/5B2/1b4P1/5P1P/R2K3k w - - 0 1`,`e6b3 d1d2`],[`b3k1n1/3r4/2p5/1p6/4p2p/B3RB2/n1P4R/3K4 w - - 0 1`,`d1e1 d1e2`],[`8/p2p3p/npp5/5Qq1/3N2P1/PP4k1/3K4/7R w - - 0 1`,`f5g5`],[`8/5k1p/3p1rn1/Q7/2PP4/P4P2/2PR3P/K3qB2 w - - 0 1`,`a1b2 a1a2`],[`4k3/2Bn4/p5pp/P2p2N1/8/1P2P1r1/R1p3K1/6R1 w - - 0 1`,`c7g3`],[`1n3b2/5k2/8/1N2pp2/1p3P2/4B1pP/PP2R3/3r3K w - - 0 1`,`h1g2`],[`3k2nr/p5Qp/B1p5/4p3/1b1P2b1/8/P1NK4/6NR w - - 0 1`,`c2b4`],[`5k1r/6pp/1q3n2/3p1Q2/5PPP/5N2/P2RR3/2B3K1 w - - 0 1`,`g1g2`],[`4k3/B1pr1p2/8/1N3npp/4Bb2/2P5/Pr6/R2KR1N1 w - - 0 1`,`a7d4 e4d3 b5d4`],[`6r1/2p1R2p/5pkb/p1Qr1p2/8/6P1/PPP4P/R2K4 w - - 0 1`,`c5d5`],[`r5r1/1B6/1k2p1n1/p4pp1/2PR2p1/Q7/P1n1PP2/4K1N1 w - - 0 1`,`e1f1 e1d1`],[`5q1k/4p2P/1r2P3/2pP4/2PbBP2/P7/1P3K2/1RBQ2r1 w - - 0 1`,`d1d4 f2e2`],[`1nk3r1/2p2p2/5n1p/p1B3P1/P2r4/4R2N/2PP1Q1b/6K1 w - - 0 1`,`g1f1 g1h1 f2h2`],[`1n5r/3k3p/P5p1/1N3p2/P1ppK1PP/8/b1p1PR2/R4B2 w - - 0 1`,`e4d5 g4f5`],[`r3k1nB/pppb4/7p/8/P5P1/3nP3/5KPP/RN4NR w q - 0 1`,`f2g3 f2e2 f2f1`],[`r1q3kb/p3p3/2P1b2p/4nPp1/1P6/1R5P/P4K2/2BQR1q1 w - - 0 1`,`f2g1`],[`4r3/rb4kp/p2p4/1p3p2/PP1PPP2/3n2P1/6P1/RN2K1R1 w Q - 0 1`,`e1e2 e1d2 e1f1`],[`1r3k2/ppp1q3/3p4/3n1p2/3P2p1/PP3Bp1/Q1PB2P1/2R1K1N1 w - - 0 1`,`f3e2`],[`2k4r/p1p2qbp/1p2pn2/4p3/Q5PN/2Pn4/1P3P2/2R1K1NR w - - 0 1`,`e1d2 e1f1`],[`rn2k3/p3q2p/4b2b/1P2np2/3p1P1P/5R2/PP4r1/RNB2QK1 w q - 0 1`,`f1g2`],[`1rb2k2/pp3pp1/n1p5/3p3Q/P2P1P1P/1PP1q3/R6P/1N3RK1 w - - 0 1`,`g1h1 a2f2 f1f2`],[`r2N1knr/p5bp/2P5/3pP1pQ/7N/4P2b/P1PP3p/R1B3K1 w - - 0 1`,`g1h1 g1h2`],[`r2k3r/p2p2bp/b1n1p3/2p1Pp2/5N2/1p2P2P/PB1P4/3RNK1R w - - 0 1`,`f1f2 d2d3`],[`1Bb2k1r/1ppp1p1p/6p1/4P3/PqP2PP1/8/R1nKP2P/2Q2B1R w - - 0 1`,`d2d1 d2c2`],[`2bq1k2/p1ppbPR1/2n4Q/B2p4/p2P2P1/4rN2/1PPN1P2/R3KB2 w Q - 0 1`,`e1d1`],[`4kbr1/1r2n1p1/2b4p/pp1pBp2/3P4/P1P3PN/1P2p2P/1R1K1B1R w - - 0 1`,`f1e2`],[`r1b1kr2/pp1p1pp1/n7/1Bp3Pp/8/N2P1q2/PPP2K1P/R1BQ4 w q - 0 1`,`d1f3`],[`r1b1k1r1/p1pp1p1p/1pn3p1/1Bb5/4q1P1/P1N2N2/1PPB1K1P/R5R1 w q - 0 1`,`f2g3`],[`5rk1/1p2ppbp/r1n1q3/3n1Np1/3p2PP/PP1B4/R2B2P1/1N1QK1R1 w - - 0 1`,`e1f2 d1e2 e1f1`],[`2r1kb1r/pp2pppp/2n5/1N1b2Q1/4n3/8/PPPP1KPP/R1B2B1R w k - 0 1`,`f2e1`],[`1r1nk3/pp3p1p/3q1prb/2pNp2b/P6P/1P3N2/2P1PP2/R1KQ1B1R w - - 0 1`,`d5e3`],[`rnbqk3/ppppnpp1/8/4p3/2P3p1/N6N/P2bPP1P/1RBQK2R w Kq - 0 1`,`d1d2 c1d2`],[`r1bq2nr/pp3kpp/2n5/1P1Np3/1b3Bp1/3Q4/P1P1PP1P/R3KBNR w KQ - 0 1`,`d5b4`],[`rnbq2k1/pppp1N1p/5n2/6p1/1bP5/N7/PP1PrPPP/R1BQK1R1 w Q - 0 1`,`d1e2`],[`r1bqk1r1/1ppp1ppp/p1n5/4p1P1/3Pn3/8/P1PKPP1P/R1BQ1BNR w q - 0 1`,`d2e1`],[`r1b1k1nr/1p1p2bp/p4p2/q1P1p1p1/P4P2/Q2PP3/1P1K1NPP/RNB4R w kq - 0 1`,`b2b4 a3c3`],[`r1q1kb1r/p1p1pppp/5n2/2P2bN1/Pp3P2/2P1p3/1P2BKPP/RNBQ1R2 w kq - 0 1`,`f2g1`],[`rnb1k2r/p2p1ppp/3B3n/qpp1p3/P3P1P1/3P3N/1PP1QP1P/RN2KB1R w KQkq - 0 1`,`e2d2 b1d2`],[`r1bqkb1r/ppp2pp1/4p2p/4P3/1n1N3P/3n2P1/PPPPBP2/RNBQK2R w Qkq - 0 1`,`c2d3 e2d3`]],mate1:[[`1Q6/8/3K4/8/8/7p/2R5/3k4 w - - 0 1`,`b8b1`],[`3Q4/3R4/7k/8/1p6/1K3p1N/8/8 w - - 0 1`,`d8g5`],[`6Q1/4k3/8/pB6/P7/3P4/5Q2/1K6 w - - 0 1`,`f2f8`],[`2k5/2n5/2Q5/6N1/4P2P/6K1/R7/8 w - - 0 1`,`a2a8`],[`5Q1R/8/6k1/8/p7/BP1K4/2p5/2R5 w - - 0 1`,`c1g1`],[`Q7/6Q1/8/2p2k2/P1P4p/4P3/8/2K5 w - - 0 1`,`a8d5`],[`5k2/2R5/4PB2/8/p3P3/P7/5p2/5K2 w - - 0 1`,`c7c8`],[`2k5/7Q/3p4/6R1/8/1P4Np/2P5/7K w - - 0 1`,`g5g8`],[`8/8/5Q2/7k/2p1P3/p3B3/5P1P/4K3 w - - 0 1`,`f6g5`],[`8/8/p4Q2/2p4k/8/N2P4/P7/3N1BK1 w - - 0 1`,`f1e2`],[`4k3/2R5/p2B3p/n5R1/4N3/4P3/8/5K2 w - - 0 1`,`g5g8`],[`k7/2P2p2/1P2p3/6NK/3P4/8/2pn4/8 w - - 0 1`,`c7c8q`],[`5k2/3Q4/8/5p1p/2R2P2/4K2P/4N3/6R1 w - - 0 1`,`c4c8`],[`1k6/4R2p/P7/8/p6P/2B5/K7/n6Q w - - 0 1`,`h1b7`],[`2k5/8/1Q4pp/p1r5/5P2/7P/5K2/3R4 w - - 0 1`,`d1d8`],[`k7/8/1Q1N4/p3P1P1/p3P3/6R1/5K1N/8 w - - 0 1`,`b6b7`],[`8/7R/1k1b4/3Q2P1/1pP5/1p6/PP6/1K6 w - - 0 1`,`d5b5`],[`3Q4/1k6/8/1P1p4/3P4/5P1p/4BK1P/6R1 w - - 0 1`,`g1g7`],[`5k2/8/1R1r2Q1/1pBpP3/8/5K2/2P5/1N6 w - - 0 1`,`c5d6`],[`4kr2/1Q4p1/8/p5P1/5p2/1P6/P1R5/6K1 w - - 0 1`,`c2c8`],[`8/7k/p7/P4R1p/2P4B/1PN2P2/6R1/2K5 w - - 0 1`,`f5h5`],[`5Q2/7k/1r1pB3/1ppPp3/4P3/K7/4P3/8 w - - 0 1`,`e6f5`],[`3k4/1p3R1p/8/3P4/6p1/P5b1/6P1/2RKQ3 w - - 0 1`,`e1e7`],[`6k1/6p1/6Pp/p3BR2/3P4/2R3K1/PP6/8 w - - 0 1`,`c3c8`],[`6N1/2R5/6k1/p6p/P4R2/4KNB1/6PP/8 w - - 0 1`,`f4f6`],[`8/8/1pp5/p2p4/3N2Pp/P4R2/4Q3/2K3k1 w - - 0 1`,`f3f1`],[`6k1/R5p1/3p4/1PP2Q2/8/5p1N/2P4P/1K1R4 w - - 0 1`,`a7a8`],[`6k1/p2R3p/1p6/1P3Q1N/5b2/7P/PP4K1/8 w - - 0 1`,`d7d8`],[`6k1/3Q4/2p5/p3B2P/P5P1/5r2/2P2P2/1R3K2 w - - 0 1`,`d7g7`],[`k7/p4p2/8/P1Rr4/r2P4/4P3/2P2K1P/1R6 w - - 0 1`,`c5c8`],[`4k1rR/1R6/5p2/2pB4/2NpP3/3P4/P7/5K2 w - - 0 1`,`h8g8`],[`R7/6k1/4ppp1/3N2p1/6P1/1Q3P1R/3K4/7B w - - 0 1`,`b3b7`],[`6k1/p6R/4p3/8/2RpBPP1/3P4/p2K4/1N6 w - - 0 1`,`c4c8`],[`8/5Q2/4Rq2/1pP2k1p/3n4/P4p1P/7R/5K2 w - - 0 1`,`f7f6`],[`k6r/2Q4p/p3N3/5P2/5P2/PP6/5P1P/4KB2 w - - 0 1`,`f1g2`],[`4k3/R6r/1Q2p1p1/4n1p1/3P1r2/2P4P/1R6/4K3 w - - 0 1`,`b6b8`],[`4k3/1R6/n1N4p/2B2B2/5P1b/8/1p4PP/5K1R w - - 0 1`,`f5g6`],[`6R1/2p5/5k2/4pP2/3qP3/2NB2r1/Q3K1PR/8 w - - 0 1`,`a2e6`],[`8/2p2R2/3r4/p6P/5QPk/1PPP4/1P2R3/4K3 w - - 0 1`,`e2h2`],[`8/pr3n1k/3BBQ2/Pp5p/7p/3b3K/8/6R1 w - - 0 1`,`f6g7`],[`1RQ5/1R6/8/1Pp1Pp1k/2B1PB2/6P1/8/4K1N1 w - - 0 1`,`c8f5`],[`r2k4/1p5Q/3p4/4p3/p2p4/2P2PR1/3K1P1P/8 w - - 0 1`,`g3g8`],[`8/7R/1p1p1p2/1Nk5/P2p1NP1/2PK2p1/8/1R6 w - - 0 1`,`h7c7`],[`rnk2N2/p5Rb/5B2/7P/Qp5P/2p5/2P2K2/8 w - - 0 1`,`a4e8`],[`6R1/R2b3k/3P4/3B3p/p1P4P/p5P1/P2B4/4K3 w - - 0 1`,`a7d7`],[`r7/8/kp6/3Q1P2/p1R5/BP1P3p/P1P4P/2K5 w - - 0 1`,`c4a4`],[`1R6/7Q/2k1p2n/p1P4p/P1P4P/2B3PN/3K4/8 w - - 0 1`,`b8c8`],[`3k4/8/1P1pR3/B5p1/P1Q2P2/1B3KPP/1P6/R7 w - - 0 1`,`c4c7`],[`6r1/p7/1p1Q4/5k2/P7/5BP1/1PP1PP2/3RR1K1 w - - 0 1`,`d1d5`],[`3k4/5Q2/3r4/1R5p/P2Pp3/2B4P/2PP3q/3K1R2 w - - 0 1`,`b5b8`],[`1r4k1/3R4/2p1NB1p/p3P3/Pp3p2/1P6/5K2/2R5 w - - 0 1`,`c1g1`],[`5k1r/b2Q3p/5p2/4p1PB/8/2P5/2P3PP/5K1R w - - 0 1`,`d7f7`],[`8/7p/r2pQn1k/P4R2/5p1p/1p1P4/5P2/1R5K w - - 0 1`,`e6f6`],[`5b2/Q1N4r/8/6pp/2B2kP1/P7/1P3PP1/2RKR3 w - - 0 1`,`a7d4`],[`4Rn2/k4P2/3r3p/pQ1P3B/P2P4/6KP/1P6/2R5 w - - 0 1`,`c1c7`],[`3k4/1R6/3Np3/2p1Pp2/P1P4p/1P2PB2/3BK3/R7 w - - 0 1`,`d2a5`],[`5rr1/k7/p1Q5/1pP2p1p/8/P2P2B1/P4N2/4RK2 w - - 0 1`,`e1e7`],[`1n2QBk1/1P5p/6p1/p7/1P6/3K1N2/P4P1P/4R2R w - - 0 1`,`f8h6`],[`r1n1k3/6Q1/2P2B2/1p3p2/p6P/3B4/P1KP2P1/2R5 w - - 0 1`,`g7g8`],[`8/Q2p1q1r/3k1p2/5P2/1P4p1/8/2KPp1PP/RN6 w - - 0 1`,`a7c5`],[`5k2/2Q5/2N1p1B1/4P2p/1PP5/p4P2/P4P1P/1R3K1R w - - 0 1`,`c7f7`],[`3k4/Q2b4/p1B3p1/7p/1p3P1P/P7/1PP1NK2/R2R4 w - - 0 1`,`a7d7`],[`5b1k/5Q2/3p4/1P1B4/p2P3P/2N5/PP2PP2/R3K2R w KQ - 0 1`,`f7g8`],[`3r3k/4p2p/5p2/1p1n1Q1R/2Bp2P1/1P6/R5P1/1N3K2 w - - 0 1`,`f5h7`],[`1r6/1Bp4k/p3PBq1/3p3P/8/3Q2R1/P1P1PP2/4K3 w - - 0 1`,`d3g6`],[`4rkr1/6p1/3N2p1/Pp1p1p2/5P2/P4n2/1B4KP/4R3 w - - 0 1`,`e1e8`],[`r4N2/8/p2R1pQP/2N5/2kP1BP1/P4P2/1pP5/4K3 w - - 0 1`,`g6d3`],[`2k5/Q6r/3b4/B2P1pp1/2K4p/2P2P1P/PP6/1R2R3 w - - 0 1`,`e1e8`],[`4N2k/4p2p/2N1P1p1/3p4/1P2r3/4BR1P/P3KP2/2R5 w - - 0 1`,`f3f8`],[`r7/6Pk/1p1R3p/2pN1p1P/p1B2P2/6R1/P1nP1K2/8 w - - 0 1`,`d5f6`],[`4N1rr/3R4/4p1p1/pp4pP/5Pk1/1P1Q4/2P1NB2/4K3 w - - 0 1`,`e8f6`],[`3r1k2/pp3p1p/5Q2/8/2p1P3/2B1p3/PPP4P/4KB1R w K - 0 1`,`f6d8`],[`rn1k2n1/1R3R2/2p4r/p1N1p2p/6b1/3P4/P3N3/2BK4 w - - 0 1`,`f7f8`],[`2k5/1p2Q3/r2p1Bp1/7p/p1PpP3/6Pp/PP6/RN2K3 w Q - 0 1`,`e7d8`],[`6kr/7p/pP3Qn1/4p3/2p1P3/1PBP4/R5NP/1NK2R2 w - - 0 1`,`f6f7`],[`r3k3/2p1bp2/p1Pp3B/5p2/3P4/1P1B4/2P2P1P/4RKR1 w - - 0 1`,`g1g8`],[`r1r1k3/pp4Qp/2pp2p1/8/4P3/3P3P/2P3P1/R1B1KR2 w Q - 0 1`,`f1f8`],[`rn6/p7/n1pq3R/6p1/2Bk4/bP3QP1/2PP1P2/1NB2K2 w - - 0 1`,`f3e3`],[`2bk3r/3p1p1p/3Q4/p3R3/1p3p2/8/PPP4P/RNBK1B2 w - - 0 1`,`d6b6`],[`2Rb2k1/5ppp/8/p6b/P1P2n2/2P2PKB/4P2P/4r1NR w - - 0 1`,`c8d8`],[`4k1r1/2p1q2p/2p1RQp1/p5BP/P1P3pR/8/3NP1P1/4KB2 w - - 0 1`,`f6e7`],[`3kbQnr/4p3/1p5p/1Bp1B3/p4P2/2N3P1/P2P3P/2R1K2R w K - 0 1`,`f8e8`],[`1k1r1bnr/p1p5/Q2p4/3B2pp/P7/3b4/1PPK3P/R1B1N2R w - - 0 1`,`a6b7`],[`1k5r/3Q2bp/B1P2p2/p2Pp1p1/Pn6/R3P1PP/1P3P1R/3K4 w - - 0 1`,`d7b7`],[`2br1r1k/2p1BpRp/p6Q/1p1p4/1n1P4/P1P4N/2R1P2P/5K2 w - - 0 1`,`h6h7`],[`Q6r/4k2p/R2p1pqn/3Pp3/5P2/2Np2PB/1P1B3P/4K1NR w K - 0 1`,`a6a7`],[`3rk3/r2pP2p/qpn4b/p2pQN2/2P2PP1/4B3/P1P2K1p/5R2 w - - 0 1`,`f5d6`],[`2bqkb1r/1pppp1p1/6p1/r2n4/8/6P1/PPQ1PP1P/R3K1NR w KQk - 0 1`,`c2g6`],[`2bq1k2/p1ppbPrR/2n4Q/B2p4/p2P2P1/1r3N2/1PPN1P2/R3KB2 w Q - 0 1`,`h6g7`],[`r1b2knB/p1q1p3/2P2pQ1/1p5p/1P6/2NP1NPP/P1P1BP2/1R2Kn1R w K - 0 1`,`h8g7`]],free:[[`k7/8/2r5/3P4/8/6K1/8/8 w - - 0 1`,`d5c6`],[`8/1b2k3/B7/8/5KP1/P7/1P6/6b1 w - - 0 1`,`a6b7`],[`2K5/2p5/7b/pk6/8/4B3/6PP/8 w - - 0 1`,`e3h6`],[`8/2P5/6R1/8/1p6/1P5p/7K/5kr1 w - - 0 1`,`g6g1`],[`8/7p/3Pk1pK/8/8/6bP/7B/8 w - - 0 1`,`h2g3`],[`4k3/8/8/2r2p2/P4p2/1NP2P2/2K5/8 w - - 0 1`,`b3c5`],[`8/7p/2k5/6P1/3pP3/BK5P/8/2b5 w - - 0 1`,`a3c1`],[`8/5kN1/1p2p3/4P3/4P3/8/P2n4/2K5 w - - 0 1`,`c1d2`],[`8/1Pp5/r7/8/5k2/R1KPp3/2P5/8 w - - 0 1`,`a3a6`],[`2q5/8/2P2p2/3p1Q2/k7/2p2K2/5P2/8 w - - 0 1`,`f5c8`],[`5k2/2n5/1P5K/8/N1P5/1pP5/p7/8 w - - 0 1`,`b6c7`],[`8/P3Q2p/2K5/4qp2/7p/P6k/1P6/8 w - - 0 1`,`e7e5`],[`3n4/3N4/8/p7/5P2/2r3p1/6kP/K1R5 w - - 0 1`,`c1c3`],[`2k5/1R6/p5P1/r1p5/1P1p4/8/1P4K1/8 w - - 0 1`,`b4a5`],[`8/P2bp2p/4P3/6BP/6kp/8/8/3K4 w - - 0 1`,`e6d7`],[`1R4r1/3k1p2/5P2/3p3p/7P/8/2P5/7K w - - 0 1`,`b8g8`],[`8/4k3/3pN3/p6P/2RP4/4P2P/2r5/4K3 w - - 0 1`,`c4c2`],[`8/1B4b1/3p1Pp1/K1p5/1P6/P6p/8/5k2 w - - 0 1`,`f6g7`],[`8/n1Pp3R/1Pp2r2/6P1/8/3N3K/8/6k1 w - - 0 1`,`g5f6`],[`8/4k3/p7/3p2bp/2nP3P/1N4P1/6KN/8 w - - 0 1`,`h4g5`],[`2r4k/8/1p3p2/1q5p/1NN3Q1/1K2P3/7R/8 w - - 0 1`,`g4c8`],[`7r/P7/k5p1/5p2/1p6/8/2P1n1PR/1K5N w - - 0 1`,`h2h8`],[`8/p4k2/1pR4p/1P3n2/5P2/2Nr3B/5K2/8 w - - 0 1`,`h3f5`],[`3N1r2/p5kB/4bn2/8/3R2PP/5P2/2P5/3K4 w - - 0 1`,`d8e6`],[`8/rp4Rp/3p4/P6k/2KB4/5P2/1PP4P/8 w - - 0 1`,`d4a7`],[`1R6/1r6/2p2p2/pkpp4/5P1P/1P6/3PR3/2K5 w - - 0 1`,`b8b7`],[`5b2/6pQ/8/4k3/ppPN3P/5q2/PP6/1K5R w - - 0 1`,`d4f3`],[`7K/2P5/8/p7/1pr2R2/1p5N/k1pPnPP1/8 w - - 0 1`,`f4c4`],[`2r5/8/2pk2pp/p3p2P/P7/1P1bK3/2N2P2/6R1 w - - 0 1`,`e3d3`],[`1n1k4/4bQq1/3p1p2/7P/p1p1P3/P1P5/K7/5b2 w - - 0 1`,`f7g7`],[`3k2nr/8/1r5p/p2N1P2/P3PpBP/3b1K2/8/R7 w - - 0 1`,`d5b6`],[`2b5/4k3/1p2n1p1/1P6/7P/2pr1QP1/P1P2P2/4R1K1 w - - 0 1`,`f3d3`],[`r3k3/p4n2/P1q5/4N1B1/2p2P2/1P6/PK3P1R/4R3 w - - 0 1`,`e5c6`],[`6r1/1k6/3p4/ppp4q/P3pp2/7p/2R4P/R2N1KQ1 w - - 0 1`,`g1g8`],[`3b1rk1/5p2/p7/1p2P2p/8/P1P3PN/1B5P/n5KR w - - 0 1`,`b2a1`],[`2k3n1/2p5/4P3/pp4P1/P6p/R2n1K2/4N1PP/1N5R w - - 0 1`,`a3d3`],[`5k2/1Rr2p2/3Pb3/1Pp1P1P1/2B1PB1R/8/6P1/4K1N1 w - - 0 1`,`d6c7`],[`Bn5r/4pk1p/8/pN1P1p2/1P4N1/8/P1P3P1/Q1R3K1 w - - 0 1`,`a1h8`],[`2N4r/1Q3pk1/n5pn/3Np3/4P2p/5B2/P4P1P/2R4K w - - 0 1`,`b7a6`],[`2q1k3/p4p1p/3b4/4p2P/P1B5/2P1P3/1N2KPbR/R7 w - - 0 1`,`h2g2`],[`3k1b1r/8/p2p1P1p/P1p4P/2p1pPR1/P1n5/4N3/5K2 w - - 0 1`,`e2c3`],[`2k4r/1pp3rp/p1n1N3/5P2/5P2/PPQ5/5P1P/2R1KB2 w - - 0 1`,`c3g7`],[`3k2n1/p1N1pp2/q7/2pr2P1/P4PP1/1K2P1N1/1b6/R5R1 w - - 0 1`,`c7a6`],[`5r2/pP1k1p2/P6r/3pPNpR/8/3Pb3/2P1P3/2RK1Q2 w - - 0 1`,`h5h6`],[`5b2/2k4B/n1N2p1p/r1nq4/1p3PQ1/4B3/6PP/3R1K1R w - - 0 1`,`d1d5`],[`1n2k3/2Qb4/p4p2/1p1pp2R/1P5P/B5N1/P2P1K2/RN6 w - - 0 1`,`c7b8`],[`1q2Rn2/p4Npk/1p5p/3p4/3P4/1PP2R2/PB1N2P1/2K2n2 w - - 0 1`,`e8b8`],[`3k2nr/2p1p1Bp/pp4p1/P4P2/1R1r4/N7/P4P1P/5K1R w - - 0 1`,`b4d4`],[`3r4/pP2kp2/P2N3r/3pP1pp/8/3P4/2PKPb2/2R2Q1R w - - 0 1`,`f1f2`],[`r7/2pnk3/pp1p2np/3Pp3/P1Pq4/2N3QK/P2B4/5R2 w - - 0 1`,`g3g6`],[`2b5/2k2r1p/2n3P1/1p2pP2/2nP4/1P3Q2/r1P1N1RP/4R1K1 w - - 0 1`,`g6f7`],[`4k3/2pn2pp/2r1b3/pQ2b3/2PP1BP1/8/PP3K1P/R6R w - - 0 1`,`b5c6`],[`3b2rr/Nk3p1p/4p2B/1bp1P1N1/8/2P5/PP2P3/R2K1BR1 w - - 0 1`,`a7b5`],[`2k3nr/2p1p1Q1/1p4bp/p7/3B4/6P1/P2P1P1P/RN2KB1R w KQ - 0 1`,`g7h8`],[`1rnq4/p1p3k1/1p1pP3/7p/3PBr1p/1P2N3/P1Q1N3/1K5R w - - 0 1`,`e2f4`],[`3b3r/2k1n3/p3Qp2/3P2pp/3nP3/2PK1P1P/PP6/1RB4R w - - 0 1`,`c3d4`],[`1r3k1r/pp3p1p/n5p1/4R3/N7/P5Pb/1PP1PP1P/2K3NR w - - 0 1`,`g1h3`],[`r5nr/p1k5/2pb4/5Qpp/8/P3P1PR/R1PP1P2/BN2K1N1 w - - 0 1`,`a1h8`],[`1nbq4/r2p1k2/ppp5/4p1Q1/2P3p1/N5RN/P3PP1P/4K2R w K - 0 1`,`g5d8`],[`rn1k2r1/pb1p2Q1/3q2pp/1P2p3/4P3/2N2P2/P3N1PP/4KR2 w - - 0 1`,`g7g8`],[`r3kbr1/1pq1ppBQ/p1np4/2p5/2N4P/1P3P2/P2P2R1/R3K3 w Qq - 0 1`,`h7g8`],[`rn1qkb2/1P1p4/7p/p3pp2/8/P3P3/1P1PB1KN/RNBQ3R w q - 0 1`,`b7a8q`],[`4k2r/r2q1p1p/1p1p1np1/1P3bN1/2pQ4/4PP1P/2P3R1/1NK2B2 w k - 0 1`,`d4f6`],[`2k2bnB/Q7/1rPp2p1/4pbpp/P7/5P2/2PP3P/RN2K1NR w KQ - 0 1`,`a7b6`],[`3b1r1k/r6p/2n4n/ppp5/P3QNb1/4P1P1/1PP3BP/RN2K2R w KQ - 0 1`,`e4c6`],[`r2nk2r/p4ppp/4b3/P1ppB3/P4n2/1N6/R1p1P1PP/4KB1R w Kkq - 0 1`,`e5f4`],[`r4bkr/3Q4/p4pp1/q2p3p/PP1nPBnP/2NP4/1R6/R3K1N1 w Q - 0 1`,`b4a5`],[`Qn1k1bnr/p1p1p1p1/1p4bp/8/3B4/6P1/P2P1P1P/RN2KB1R w KQ - 0 1`,`a8b8`],[`1n2k3/1pp3pp/2rbb3/p3N3/Q1PP1rP1/8/PP1B1n1P/R3K2R w Q - 0 1`,`d2f4`],[`r3k2r/pb1p2p1/2n2p2/PPn1p3/3PP3/N2Q1p1N/2P4P/R3KB1R w KQkq - 0 1`,`d4c5`],[`r1bk2r1/6bN/2q4n/N1pppp1B/8/P3P3/1P1Pp1PP/1RB1KR2 w - - 0 1`,`a5c6`],[`1rb2kr1/p2p1n1p/1p3q1b/3NpPp1/4P3/1Q3N2/P2B1P1P/R3K2R w K - 0 1`,`d5f6`],[`r1b1k2r/1p5p/p2p3b/2n1pp2/2QP4/5P2/PPP3PR/RN2KBN1 w Qkq - 0 1`,`h2h6`],[`r2qkb2/pb2n1p1/p2p4/3N1PBr/2p5/P4Q2/1PP2P1P/2KR2NR w q - 0 1`,`f3h5`],[`r2q2k1/p2b4/p2Pp3/nP1p2p1/8/P3prP1/NBP1QP1P/R4RK1 w - - 0 1`,`e2f3`],[`2b2k1r/pr1p1p2/1pp2n1p/4P3/2P2NP1/4P3/PPn1BKP1/2B3NR w - - 0 1`,`e5f6`],[`3rk2r/pp3pp1/2nP1n1p/5qB1/1p1PP3/1P4P1/P3B1bP/RN1QK3 w Qk - 0 1`,`e4f5`],[`rnbk2r1/pp1pb1Q1/5p2/3p2pp/8/4PP2/PPPP2PP/R1B1K2R w KQ - 0 1`,`g7g8`],[`r3k1nr/p1p3pp/1pb5/3pPp2/7P/b1P1P1P1/PP3P2/R1B1K1NR w KQkq - 0 1`,`b2a3`],[`r1b2b1r/ppppk1pp/8/4N3/1n1B2q1/2N5/PP2PPPP/2R1KB1R w K - 0 1`,`e5g4`]],fork:[[`5Q2/8/8/7p/7P/4k3/2K5/7N w - - 0 1`,`f8h6`],[`8/6Rp/8/5r1k/8/4P3/7P/3n3K w - - 0 1`,`g7h7`],[`4K3/2p3p1/8/3P4/1p1RP3/7r/8/1k6 w - - 0 1`,`d4b4`],[`8/8/1P6/4B2P/6K1/p1pp4/8/1b2k3 w - - 0 1`,`e5c3`],[`8/8/2R5/P5p1/3P2Pp/1P4kP/8/2K5 w - - 0 1`,`c6c3`],[`8/3k1P2/1p4K1/6P1/3p4/p1P4q/8/3Q4 w - - 0 1`,`d1d4`],[`8/2k4P/P2n4/3K4/8/R1pN1r2/p7/8 w - - 0 1`,`a3c3`],[`3Q4/5q1k/p7/7p/8/1p3NP1/1P4K1/7R w - - 0 1`,`f3g5`],[`2k1r3/2pr4/2N5/7P/1Pb5/8/3R4/B2K4 w - - 0 1`,`c6a7`],[`1Q6/p7/5P1P/5q1p/3K2p1/5kp1/7P/8 w - - 0 1`,`b8g3`],[`q4k2/4n2Q/8/1p3p2/1PP5/6P1/4P3/2B1K3 w - - 0 1`,`c1h6`],[`8/8/3QP3/kp5p/1p6/p1n4P/P7/K5N1 w - - 0 1`,`d6d8`],[`8/n3pNR1/2r3P1/8/p4P2/4P3/6p1/4K2k w - - 0 1`,`g7h7`],[`6n1/p4kN1/2K2P2/2p3P1/P3NP2/4b3/8/3R4 w - - 0 1`,`d1d7`],[`8/4kp2/q7/1p2K3/p2R2Q1/3P4/PP2N2P/8 w - - 0 1`,`g4d7`],[`8/1k5P/3p1P2/3p4/p2P4/4P2P/1rr5/6RK w - - 0 1`,`g1g7`],[`1n6/2k5/3p1Q2/7P/p1p1p3/P1Pb2b1/1K6/8 w - - 0 1`,`f6g7`],[`8/p1k1b3/1p6/3p2r1/3P1N2/PP2p3/8/R6K w - - 0 1`,`f4e6`],[`8/p5P1/1kP5/N5B1/4pP1p/P1P1P3/7P/3K4 w - - 0 1`,`g5d8`],[`8/2p1k3/8/R3pP2/3qP1r1/2NB4/3QK1PR/8 w - - 0 1`,`h2h7`],[`7n/8/2ppN3/3P1p2/1qk2P2/1p3N2/1P6/3Q1K2 w - - 0 1`,`d1e2`],[`rkrQ4/p7/6pp/8/1p6/6P1/1P3P1P/4RK1R w - - 0 1`,`d8d6`],[`8/2r5/3k1p2/2pB3R/3pP3/3P2P1/P2N4/R3nK2 w - - 0 1`,`d2c4`],[`r7/p2k1n2/P1q5/6B1/2N2P2/1P6/PK3P1R/4R3 w - - 0 1`,`e1e7`],[`8/8/1QN1k2p/p1P3n1/P5P1/2p1P2P/3N3R/2B1K3 w - - 0 1`,`b6b3`],[`5k2/5r2/1p1p2P1/pP2r1NP/2R5/K2R3P/3B4/3Q4 w - - 0 1`,`c4c8`],[`k4b2/2pr3p/p3Qp2/2pp4/q7/3P1RN1/5K1P/8 w - - 0 1`,`e6e8`],[`3k4/4R2p/1p2B2B/3PP3/p1qp4/3P4/P3KP1P/8 w - - 0 1`,`e7d7`],[`r3Q3/p6k/n3b2p/1P3p2/3p1B2/P7/1P1N3K/R3q3 w - - 0 1`,`e8e7`],[`1r3kn1/4p3/7P/1p1p1P2/P7/1p1B4/1B1N4/3RK1NR w K - 0 1`,`h6h7`],[`r7/p3k3/1p3N2/3BP1pp/8/P5n1/1NPB3K/R4R2 w - - 0 1`,`d2b4`],[`6r1/2kp4/p1n1p3/P1p3p1/8/1QP5/2BB1RP1/R5K1 w - - 0 1`,`b3b6`],[`4r2r/3k4/1p6/2p2P2/6PP/1PQP1B2/P4K2/R1B4R w - - 0 1`,`c3g7`],[`1kb5/3p4/8/2r1pPQP/p5pP/2N1N3/P2R4/R5KB w - - 0 1`,`a1b1`],[`1nQ5/3r1pk1/3N2pn/3Np3/4P2p/P4B2/5P1P/2R4K w - - 0 1`,`d6e8`],[`4k3/r4p2/qp5P/p2pnP2/6R1/1Q1PK3/PP2N2P/8 w - - 0 1`,`g4g8`],[`r1n5/p4k1p/P3b3/2Q5/4P1P1/2B3NP/P4p2/R4K1R w - - 0 1`,`c5h5`],[`r6Q/pppk1p1p/8/6qb/1P6/3Pr3/RP3K1P/5B2 w - - 0 1`,`h8d4`],[`3bq1kr/8/p2P3p/3pN1p1/4Q3/1p1B1NP1/1P1K1P2/7R w - - 0 1`,`e4d5`],[`r1b4R/pp4p1/2n5/1P2Pk2/5Nn1/P1N1B1P1/8/1R2KB2 w - - 0 1`,`h8f8`],[`4r2r/2pkp2p/8/p2P4/1pRQ1B2/PP3N1P/3N4/R3K3 w Q - 0 1`,`c4c7`],[`3rk2r/pqp1b3/1p2Q1p1/P3P3/3P4/2P1P3/4N2P/2R1K3 w - - 0 1`,`e6g6`],[`2kr2nr/1pp4p/p4p2/2P1q3/5Q2/P2P2B1/P3N3/R4K2 w - - 0 1`,`f4g4`],[`2bQ2rk/2p2p1p/p7/1p1p4/1B1P4/P1P4N/2R1P2P/5K2 w - - 0 1`,`d8f6`],[`r1bq3r/1p1p4/7k/p1Q1P2P/P3NpB1/7P/3R4/5RK1 w - - 0 1`,`c5d6`],[`3r4/P7/4p3/p1k1PnP1/2Pp3p/3P4/1BK1Bp1P/1R5R w - - 0 1`,`b2a3`],[`r6r/4k2p/n1Pn4/1P2pp2/2Bb1RQ1/P6P/1B5P/1R5K w - - 0 1`,`g4g7`],[`1q3b2/4kppr/2Q5/p6p/1p1n3P/8/PPPN1PP1/2K4R w - - 0 1`,`c6e4`],[`r6r/2pkp1Qp/p6B/2pP4/1p6/1P5P/P5R1/RN2K1N1 w Q - 0 1`,`g7g4`],[`r1b1k1nr/3p3p/p2Q4/P1p5/P3P2P/2K1p3/6P1/R1B4R w kq - 0 1`,`d6e5`],[`5r1b/3k4/1p3nQ1/p1nP2Np/3p3P/6N1/PP3P2/R1B1R1K1 w - - 0 1`,`g6f5`],[`r5r1/pB6/4p1n1/k4pp1/1nPq2p1/p1Q4R/P3PP2/4K1N1 w - - 0 1`,`c3a3`],[`n2k4/1r2bR2/7r/3pp1p1/2B4p/p1PQP2P/1P1N3P/5RK1 w - - 0 1`,`d3d5`],[`1nb4k/1p2p1Nq/rBp4p/3B4/P7/1P4PP/R1P2R2/3Q2K1 w - - 0 1`,`f2f8`],[`5b1r/4kp2/1RQ2n1p/P3q3/2p5/P1P4P/4Pp1P/1NB2K1R w - - 0 1`,`b6b7`],[`rkbq1r2/2p2p2/pp1p3p/4R3/1NBp4/P7/2PR1PQP/2K5 w - - 0 1`,`b4c6`],[`2bq4/Q2n1k2/p1p2Pp1/1p5p/4NP1P/P7/1PP1NKB1/R6R w - - 0 1`,`e4g5`],[`5b1r/p1N1pp2/3p2k1/3Q2p1/1B1P2p1/8/PPP2P1P/2R1KBN1 w - - 0 1`,`f1d3`],[`4rk2/ppp1q3/3p4/3n1p2/3P2p1/PP3Bp1/Q1PBN1P1/2R1K3 w - - 0 1`,`d2h6`],[`5q1r/rbpk4/2p3pn/p3Q1Np/6pP/P7/2P1P3/1RB1K2R w K - 0 1`,`e5e6`],[`7r/1Q6/B2pkppp/q6n/3p4/6PP/PPPPN3/R1B1K2R w K - 0 1`,`e2d4`],[`5Qnr/2pkp1p1/1p4bp/p7/3B4/6P1/P2P1P1P/RN2KB1R w KQ - 0 1`,`f8g7`],[`4kb1r/1b2n3/7p/2pN1Pp1/r1QPB1P1/1p6/q2PK2P/2B4R w k - 0 1`,`d5f6`],[`r4r2/4qk2/1pnpb2p/P2np3/R6P/2BB1PR1/3P4/1NQ2K2 w - - 0 1`,`d3g6`],[`r4rk1/p1p4p/bp4q1/5np1/2Pn4/P3pB1P/1B5Q/RNK2R2 w - - 0 1`,`f3d5`],[`r7/2pkrQ1p/2nb4/p3p1p1/4p3/2P3PN/PP1BKP1P/4R2R w - - 0 1`,`f7f5`],[`2b1k1n1/5r2/rp3qpp/p7/P1p2B2/R1P2PP1/2PQ3P/3K1BR1 w - - 0 1`,`f1c4`],[`rn5Q/p1pp1k1p/5b2/1b6/1p6/6P1/PPPPNP1P/RNB1K2R w KQ - 0 1`,`h8h7`],[`rn5R/p1nq2p1/2p3k1/4p3/2Bp4/b3P1P1/1PPP1P2/1NBQ1KN1 w - - 0 1`,`d1h5`],[`2r2q1r/1p1kn3/1Q1N3p/3P1pP1/p4B1R/N7/PPP1PPB1/2KR4 w - - 0 1`,`b6b5`],[`rnqr4/2ppk2p/1p2P2b/pQ6/2PP1PP1/4N2p/P1PB4/5RK1 w - - 0 1`,`e3f5`],[`r1b1k1r1/pp4p1/n7/1NppBpP1/B6p/3P1Q2/PPP4P/R5K1 w q - 0 1`,`b5d6`],[`2b4N/r1Nk2p1/p2p1n2/4p2p/1P5b/7P/PBQPPPP1/2R1KB1R w K - 0 1`,`c2c6`],[`r2k1br1/p3pp2/N1bp4/6pp/1B1P2P1/Q7/PPP2P1P/2R1KBN1 w - - 0 1`,`a3a5`],[`rnkn3r/1bq1P1pQ/p1p5/1p1p4/5P2/2P1P3/PB1K3p/1R3BNR w - - 0 1`,`f1h3`],[`r2q1r1k/p3p2P/n2pP3/1pp5/2PbPN2/7R/PP3P2/R1BQKB2 w Q - 0 1`,`f4g6`],[`r1b4Q/pppk3p/n2p2r1/3N1pN1/P7/6P1/1PP1PP1P/R3KB1R w KQ - 0 1`,`h8h7`],[`rn2k2r/p1ppn1bp/3qp3/1B4P1/1P2b3/2PPBQ2/P6P/2R2RK1 w kq - 0 1`,`f3f7`],[`r1bq1k1r/pppn4/3bpnQ1/2N5/3P2p1/2P1P2P/PP4BR/R3K1N1 w Q - 0 1`,`c5e6`],[`r1bqkn1Q/p7/2pp1b2/5pPp/n7/2N1B2N/PPP1PPRP/R3K3 w Qq - 0 1`,`h8h5`]],pin:[[`1r6/3k4/8/5p2/1P1b1P2/K6p/7P/5R2 w - - 0 1`,`f1d1`],[`2r3k1/5r1p/5n2/pP2Np2/R7/7P/2PK4/Q4B1R w - - 0 1`,`a1a2`],[`3k4/8/1n1pR1p1/2b5/P1QP1P2/1B3KPP/1P1B4/R7 w - - 0 1`,`d2a5`],[`2bk4/Q2n4/p1B3p1/1p5p/5P1P/P7/1PP1NK2/R6R w - - 0 1`,`a1d1`],[`r6k/2P2r1p/2n2n2/pP3p2/R7/5N1P/2PK4/3Q1B1R w - - 0 1`,`d1a1`],[`2bk4/Q2n1P2/p1p3p1/1p5p/5P1P/P7/1PP1NKB1/R6R w - - 0 1`,`a1d1`],[`1rnq1kr1/ppp5/3pP3/7p/3PBb1p/1P2N3/P1Q5/2KR2NR w - - 0 1`,`d1f1`],[`3r1k2/p3n1r1/2q1b1Pp/p1p4Q/3pP3/PP1P2NP/2P5/R1B1KN2 w Q - 0 1`,`c1h6`],[`r3kb1r/1pp1n2p/6p1/p1p4Q/2P2P2/1P1q1P2/P2P3P/RN2K1NR w KQkq - 0 1`,`h5e5`],[`rq2k2r/p1p1pp2/2np2p1/p2Pb3/2P5/1Q1B1P1b/1P1BN2P/R2K3R w q - 0 1`,`b3a4`],[`1r1qnrk1/ppp1ppb1/7Q/3p1P2/5P2/1P1BPN1P/P1P2R2/RN4K1 w - - 0 1`,`f2g2`]],skewer:[[`4K3/2Q3q1/5k2/3P4/8/2p4p/6P1/8 w - - 0 1`,`c7c3`],[`5Q2/2p5/2k2p1p/p7/3pr2P/8/8/6K1 w - - 0 1`,`f8a8`],[`3k2r1/5p2/1R6/3p1P1p/7P/8/2P5/7K w - - 0 1`,`b6b8`],[`4k1r1/5p2/1R3P2/3p3p/7P/8/2P5/7K w - - 0 1`,`b6b8`],[`b1k5/3r4/1B6/1p6/8/7p/n1PR4/1K2R3 w - - 0 1`,`e1e8`],[`3R4/3Q4/3p4/1p1k4/2p2p2/7p/3q3P/R4K2 w - - 0 1`,`d7d6`],[`3R4/8/3p4/1p3Q2/2pk1p2/7p/3q3P/R4K2 w - - 0 1`,`d8d6`],[`5kr1/1R5p/p4p2/P7/2P1Pp1P/8/8/3K4 w - - 0 1`,`b7b8`],[`4k2r/8/5p1p/2p5/2P1pPPr/1Q6/n7/5K2 w - - 0 1`,`b3b8`],[`2r2k2/P5R1/1p3N1b/1P1p4/P6P/6P1/4P3/3K4 w - - 0 1`,`g7g8`],[`5q2/p4k1p/b7/1p6/4P3/N7/P1KBQ1r1/3R2N1 w - - 0 1`,`d1f1`],[`5r1b/1p3k2/pR6/2pP1p2/3p4/4p3/4P2p/5Q1K w - - 0 1`,`f1f5`],[`5k1r/6p1/7p/pB3n2/P1Q4P/5P2/3B4/R3K2R w KQ - 0 1`,`c4c8`],[`5k1r/6p1/7p/pB3n2/P1Q4P/5P2/3B4/R3KR2 w Q - 0 1`,`c4c8`],[`r1n2r2/2p2k1p/2P3p1/8/1B4P1/P2pP3/P7/1R5K w - - 0 1`,`b1f1`],[`3r4/2k5/5p2/2B1p2p/P7/3NPP1p/2P1K2P/1R4R1 w - - 0 1`,`c5b6`],[`1q2k3/3p4/4p3/RpP5/1B6/1P1QP3/2PN2r1/3K3R w - - 0 1`,`h1h8`],[`rnr5/1b2P3/p6p/2k5/3p1NP1/PP6/1B5P/3R2K1 w - - 0 1`,`d1c1`],[`4n1Q1/3k4/3p2p1/8/3b1P2/1B1P2PP/PP2K3/R1B1R3 w - - 0 1`,`b3a4`],[`Bn1k2nr/p1p4p/b7/8/1P1P4/P7/4P2P/R4RK1 w - - 0 1`,`f1f8`],[`2rk4/q3b3/1nppR3/6pQ/1R6/2N1P2P/5P2/4K2b w - - 0 1`,`h5h8`],[`r1k5/ppp2p1p/8/6qb/1P6/2QPr3/RP3K1P/5B2 w - - 0 1`,`c3h8`],[`8/5kb1/2Np4/1p3P2/3B2P1/P1N4p/b1P2Q1P/1R1KR3 w - - 0 1`,`e1e7`],[`Q7/3p4/n4bk1/P1p5/Rp4b1/3P3P/1PP2P2/1NB1K2R w K - 0 1`,`a8g8`],[`2b3R1/1p1kr3/r6p/p1bNQp2/P7/1P3B2/2P1N3/1K5R w - - 0 1`,`e5c7`],[`1rbqk3/1p4R1/p7/2p1bp2/2Pp4/1R2p3/4P1Bp/5Q1K w - - 0 1`,`g7g8`],[`rnb4Q/2kpn3/6p1/1B5p/1p6/P4P2/5P1P/2B2KNR w - - 0 1`,`h8e5`],[`1n3r2/1p2k1b1/1Q2P3/p4b1p/P3B3/8/R4PPP/1N1R2K1 w - - 0 1`,`b6d6`],[`1r1k4/3p3p/2p4Q/5p2/P4P1P/BP2P3/2PP3b/RN2K3 w Q - 0 1`,`h6f8`],[`rn6/p1n5/2pq3R/6p1/2Bk4/b4QP1/1PPP1P2/1NB2K2 w - - 0 1`,`f3d3`],[`2b4r/2q1k2p/3p3n/2p5/P4p1b/1BP2p1P/P2Q1P2/4K1R1 w - - 0 1`,`g1g7`],[`Rnb1k3/1p1p1p1R/1r6/1Pp1P1P1/4PB2/8/4P1P1/4KBN1 w - - 0 1`,`h7h8`],[`3r4/p2bn1k1/2q3P1/p1p4Q/3pP3/PP1P2NP/2P5/R3KN2 w Q - 0 1`,`h5h7`],[`r1bq1r2/1kp2p2/pp1p3p/4R3/1NBp2Q1/P7/2PR1P1P/2K5 w - - 0 1`,`g4e4`],[`b4b1B/r3k3/1n1p4/pP5Q/3P3P/8/PP2PPP1/RN2KB1R w KQ - 0 1`,`h5h7`],[`r1bq1r2/2pk1pQ1/pp1p3p/3NR3/2Bp2p1/P7/2PR1P1P/2K5 w - - 0 1`,`g7g4`],[`3r1br1/p4k1p/2Qp1ppP/1p2p3/3B4/Pn5P/3PPK2/1q3BNR w - - 0 1`,`c6d5`],[`2bk4/rp1pnQ2/5p2/p1q1pP1P/1n1PP1pP/8/P7/RN1RNK1B w - - 0 1`,`f7f8`],[`r1b1k3/ppp4p/n2p3r/5pN1/P2Q4/2N3P1/1PP1PP1P/R3KB1R w KQq - 0 1`,`d4h8`],[`r1b1k3/ppp4p/n2p2r1/3N1pN1/P2Q4/6P1/1PP1PP1P/R3KB1R w KQq - 0 1`,`d4h8`]],mate2:[[`8/1P6/3K4/8/8/7p/2R5/4k3 w - - 0 1`,`b7b8q`,`h3h2`],[`3Q4/6k1/8/8/1p6/1K3p1N/3R4/8 w - - 0 1`,`d2d7`,`g7h6`],[`8/6Q1/6P1/pB1k4/P7/3P1p2/8/2K5 w - - 0 1`,`d3d4`,`f3f2`],[`1Q5R/8/6k1/p7/8/BP1K4/2p5/2R5 w - - 0 1`,`b8f8`,`a5a4`],[`6k1/2R5/5B2/4P3/p3P3/P7/5p2/5K2 w - - 0 1`,`e5e6`,`g8f8`],[`8/8/8/2NPB1Q1/5p1p/P6P/3K1k2/8 w - - 0 1`,`e5d4`,`f2f3`],[`1k6/3Q4/8/1P4Pp/3N3P/4P3/r7/3K4 w - - 0 1`,`d4c6`,`b8a8`],[`8/k2PB3/8/p3P2N/p7/5N2/1R6/4K3 w - - 0 1`,`d7d8q`,`a4a3`],[`4r3/R7/6P1/8/2p5/2pP2K1/3pP3/6k1 w - - 0 1`,`a7a1`,`d2d1q`],[`8/k7/q7/Q7/4p1P1/1RP1N2P/3K4/8 w - - 0 1`,`a5c7`,`a6b7`],[`4Q3/1P5k/8/6P1/1P3p2/p5P1/P5K1/8 w - - 0 1`,`e8f7`,`h7h8`],[`2k5/1R2P3/p7/P4P1p/3R3P/5N2/8/3K4 w - - 0 1`,`b7d7`,`c8b8`],[`8/7R/3b4/2k3P1/1pP5/1p3Q2/PP6/1K6 w - - 0 1`,`f3d5`,`c5b6`],[`6k1/3Q4/6p1/1p2K3/p7/3P4/PP2N2P/8 w - - 0 1`,`e5f6`,`a4a3`],[`6k1/4Q3/6p1/4K3/pp6/3P4/PP2N2P/8 w - - 0 1`,`e5f6`,`a4a3`],[`6K1/1P2k3/P6r/3P3n/4N3/2p5/7p/5R2 w - - 0 1`,`f1f7`,`e7e8`],[`7Q/8/2k5/7p/1R1Pp3/8/2PP4/B2K1R2 w - - 0 1`,`h8d8`,`e4e3`],[`6k1/8/2N5/1P2R3/pP3PP1/P7/4K3/3R4 w - - 0 1`,`e5e7`,`g8h8`],[`7k/8/p7/P4R1p/2P4B/1PN2P2/7R/2K5 w - - 0 1`,`h2g2`,`h8h7`],[`1R3rk1/8/2P3P1/6PN/P6P/3P4/2KN4/8 w - - 0 1`,`c6c7`,`g8h8`],[`2k5/1R6/2P4p/4p2P/P3N3/4P2P/2K5/2B5 w - - 0 1`,`e4d6`,`c8d8`],[`7k/4Q3/1r1pB3/1ppPp3/4P3/K7/4P3/8 w - - 0 1`,`e7f8`,`h8h7`],[`3Q2n1/4p2R/8/4kP2/3N4/B2B4/8/3RK1N1 w - - 0 1`,`d4e6`,`g8f6`],[`3Q4/4p2R/3BNn2/3k1P2/8/3B4/8/3RK1N1 w - - 0 1`,`d8b6`,`e7d6`],[`5Q2/6R1/4r3/3p2pk/3p4/P2P3P/4P1K1/8 w - - 0 1`,`g7h7`,`e6h6`],[`8/3q1rk1/2p2p2/3pR3/7R/1P1Q2P1/8/6K1 w - - 0 1`,`d3h7`,`g7f8`],[`7k/6p1/7p/p3BRP1/3P4/2R3K1/PP6/8 w - - 0 1`,`g5g6`,`a5a4`],[`8/3pQ3/1pp5/p6p/3N2P1/P4R2/6k1/2K5 w - - 0 1`,`e7e2`,`g2h1`],[`8/4Q3/1pp5/p2p3p/3N2P1/P4R2/8/2K3k1 w - - 0 1`,`e7e2`,`a5a4`],[`6Q1/p7/2P5/k5B1/4pP1p/P1P1P3/7P/3K4 w - - 0 1`,`g8c4`,`h4h3`],[`2k5/8/2BQp2p/p7/P6P/1P5q/1KP5/1R6 w - - 0 1`,`d6d7`,`c8b8`],[`R7/6k1/1N2p1p1/6p1/5pP1/1Q3P1R/2K5/7B w - - 0 1`,`b6d7`,`e6e5`],[`8/p5k1/4p3/8/2RpBPPR/3P4/p2K4/1N6 w - - 0 1`,`h4h7`,`g7f6`],[`8/1Q1P4/p6k/3Np1n1/P7/1P3P1P/1K6/6R1 w - - 0 1`,`d7d8q`,`e5e4`],[`8/3Q3p/1k1B4/2p5/P6P/1PN1P3/3PK3/R7 w - - 0 1`,`d6b8`,`c5c4`],[`3Q4/1k6/8/pNp3Pp/P7/1P4P1/R2P2K1/2B5 w - - 0 1`,`d8c7`,`b7a6`],[`8/1k6/8/pN2Q1Pp/P1p5/1P4P1/RB1P2K1/8 w - - 0 1`,`e5c7`,`b7a6`],[`8/p2N4/P1p5/k6p/4q3/1QP1p1P1/8/3RKR2 w - - 0 1`,`d1a1`,`e4a4`],[`4k3/pr6/1p6/3BP1BN/8/P5K1/1NP5/4RR2 w - - 0 1`,`d5c6`,`b7d7`],[`R7/2p3k1/8/4pP2/3qP3/2NB2r1/Q3K1PR/8 w - - 0 1`,`a8g8`,`g7f6`],[`r6r/4q1k1/p4p2/2P4Q/3p1N2/P7/8/R4K1R w - - 0 1`,`h5g6`,`g7f8`],[`8/2p2R2/3r4/p5kP/4Q1P1/1PPP4/1P2R3/4K3 w - - 0 1`,`e4f4`,`g5h4`],[`1k6/7R/3P3B/2PBP3/pp1p4/8/P3KP1P/8 w - - 0 1`,`h7h8`,`b8a7`],[`7k/pr3n2/3BB3/Pp5p/7p/3b1Q1K/8/6R1 w - - 0 1`,`f3f6`,`h8h7`],[`8/8/B1p5/2BrkN1P/4N1p1/P7/6P1/2K1RR2 w - - 0 1`,`e4g5`,`e5f6`],[`8/5k2/B1p5/2Br1N1P/4N1p1/P7/6P1/2K1RR2 w - - 0 1`,`e4g5`,`f7g8`],[`2k5/8/1p1p4/1B1PpPp1/4N3/R6P/3N1KP1/R7 w - - 0 1`,`a3a8`,`c8b7`],[`2B2Qnr/p1k4p/2p5/8/1N1p2b1/8/P2K4/6NR w - - 0 1`,`b4a6`,`c7b6`],[`7k/r2n1P2/p7/3N2Np/2r3P1/6Q1/P4R1P/6K1 w - - 0 1`,`g3e5`,`d7e5`],[`3k4/5Q2/3p1Pn1/N1p1p1N1/Prp3K1/8/1P6/3R4 w - - 0 1`,`g5e6`,`d8c8`],[`5Q1R/3k4/p6p/P1pp3P/2p2P2/P1N1p3/8/5K2 w - - 0 1`,`f8f7`,`d7c6`],[`8/5r2/2k5/p2R1p1p/Pp5P/5B2/2PQ1P2/2K4R w - - 0 1`,`d5d7`,`c6b6`],[`1R6/2k5/3Np3/2p1Pp2/P1P4p/1P2PB2/3BK3/R7 w - - 0 1`,`b8b7`,`c7d8`],[`5k2/8/2QR2rp/1N3NP1/p4B1R/8/PP2PP2/2K5 w - - 0 1`,`d6d8`,`f8f7`],[`6kr/p1Q1B2p/8/1pP2nN1/8/8/P2PB2P/R5K1 w - - 0 1`,`e7f6`,`b5b4`],[`r1b2k1r/1p1R4/6Q1/p3P2P/P3NqB1/7P/8/6K1 w - - 0 1`,`g6g7`,`f8e8`],[`3R4/5p1k/2p3p1/p1P3Pp/2b2Q1P/2P5/4PK2/6N1 w - - 0 1`,`f4f6`,`a5a4`],[`6r1/P4Qr1/1R2P2B/3k3p/P2P4/5N2/4P2P/4KB2 w - - 0 1`,`f7f5`,`d5c4`],[`5b1k/3Q4/3p4/pP1B4/3P3P/2N5/PP2PP2/R3K2R w KQ - 0 1`,`d7f7`,`a5a4`],[`b4R2/6Rp/1knQ4/1p1Q4/r2p4/8/2PnN2P/4R1K1 w - - 0 1`,`d6c5`,`b6a5`],[`5k2/4Rbb1/2Np4/1R3P2/3B2P1/P1N4p/2P2Q1P/3K4 w - - 0 1`,`b5b8`,`f7e8`],[`5r2/1P4kn/5R2/2p4p/2B1P1p1/2B1Qp1P/2P2R2/4K3 w - - 0 1`,`e3h6`,`g7h8`],[`5k2/3Q4/p2n1BR1/1p1p4/4r3/1P1PP3/2q2P1P/R3K3 w - - 0 1`,`g6g8`,`f8g8`],[`4N1rr/3R4/3Qp1p1/pp3kpP/5P2/1P6/2P1NB2/4K3 w - - 0 1`,`d6d3`,`f5g4`],[`r4kr1/6p1/3N2p1/Pp1p1p2/5P2/P3Rn2/1B4KP/4R3 w - - 0 1`,`e3e8`,`a8e8`],[`n3k3/3rbR2/2B5/6p1/2Q1p2p/p1P1P2P/1P1N3P/5RK1 w - - 0 1`,`c4e6`,`a3a2`],[`1n3r2/1p2P1b1/3Q4/p4bkp/P3B3/8/R4PPP/1N1R2K1 w - - 0 1`,`h2h4`,`g5h4`],[`1n2R3/6r1/p1PkN1p1/Pp3pPp/1P5P/1R4P1/6B1/2K5 w - - 0 1`,`b3d3`,`d6e5`],[`7r/p2pq2p/npp1N3/5QNk/3b3P/PP6/3K2P1/R7 w - - 0 1`,`g5f7`,`e7g5`],[`4r3/P1k5/4p1P1/p3P3/2Pp3p/B2P1Bn1/3K1p1P/1R5R w - - 0 1`,`b1b7`,`c7d8`],[`2Q5/1r4n1/p4p1b/P1B1k1pP/8/1P1P2N1/R1P2P1P/1N3K2 w - - 0 1`,`c8c6`,`g5g4`],[`2b1k2r/3p1p1p/3Q4/p5R1/1p3p2/8/PPP4P/RNBK1B2 w - - 0 1`,`g5e5`,`e8d8`],[`3k3r/1b1p1p1p/3Q4/p7/1p3p2/8/PPP4P/RNBKRB2 w - - 0 1`,`d6b8`,`b7c8`],[`3k3r/1b1p1p2/3Q4/7p/pp3p2/8/PPP1R2P/RNB1KB2 w - - 0 1`,`d6b8`,`b7c8`],[`3krr2/Q3p2p/2p2pb1/8/2p4R/NN1PP1P1/PPP5/2KR4 w - - 0 1`,`a7b8`,`d8d7`],[`k2r3r/1bQ4p/6pn/2R2p2/1p1P4/4PN2/PB3PP1/4KB1q w - - 0 1`,`c5a5`,`b7a6`],[`3k2nr/4p1Q1/1p4bp/1Bp1B3/p4P2/2N3P1/P2P3P/2R1K2R w K - 0 1`,`g7f8`,`g6e8`],[`rn2k1n1/pp3p2/1P1p4/6p1/4PNQ1/1P1p3P/2P2P2/q1B1K2R w Kq - 0 1`,`g4c8`,`e8e7`],[`r4k1r/1qpQ4/5pp1/p1P4p/P4N1P/4R1P1/3b1P2/1NB2RK1 w - - 0 1`,`f4e6`,`f8g8`],[`r2b1k1r/1bR4p/3p1n2/PppP1p1B/2P5/NR5P/P5KN/Q1B5 w - - 0 1`,`c1h6`,`f8g8`]],backrank:[[`6k1/1pR2ppp/2p3N1/8/2r5/8/PPP5/1K6 w - - 0 1`,`c7c8`],[`6k1/5ppp/p1p5/8/P6R/6Q1/PPP5/1K6 w - - 0 1`,`g3b8`],[`7k/p4ppp/8/1Qr5/8/P7/P4PPP/6K1 w - - 0 1`,`b5e8`],[`2k5/pppp1p2/5p2/8/5Q1R/5P2/5PPP/6K1 w - - 0 1`,`h4h8`],[`2k5/pppp2p1/1n3p2/4Q3/8/6b1/5PPP/6K1 w - - 0 1`,`e5e8`],[`2k3r1/pppp3Q/5R2/8/5P1P/7P/5PP1/6K1 w - - 0 1`,`h7g8`],[`6k1/1pp2ppp/8/8/1PP4Q/7P/r4PP1/6K1 w - - 0 1`,`h4d8`],[`7k/p4ppp/p7/r7/P1R2N2/8/PPP3r1/1K6 w - - 0 1`,`c4c8`],[`6k1/1p3ppp/1pp5/3Q4/1PP3r1/8/PPP5/1K6 w - - 0 1`,`d5d8`],[`7k/2p2ppp/1p3B2/8/8/1P1R4/1qP2PPP/7K w - - 0 1`,`d3d8`],[`1k6/pppp1p2/R5p1/8/4QPP1/7P/5PP1/6K1 w - - 0 1`,`e4e8`],[`6k1/1p3ppp/1rp5/8/5Q2/1PP5/2b2PPP/6K1 w - - 0 1`,`f4b8`],[`6k1/pp3ppp/2p5/5Q2/P7/1P6/2P2PPP/6K1 w - - 0 1`,`f5c8`],[`2k5/pppp3p/4Qp2/8/7P/5PrP/5PP1/6K1 w - - 0 1`,`e6e8`],[`7k/2p2ppp/p7/6N1/8/P7/P1P2PPP/1R5K w - - 0 1`,`b1b8`],[`2k5/pppp1p1r/5p1p/8/1Q5P/5P2/5PPP/7K w - - 0 1`,`b4f8`],[`2k5/pppp3p/3r3p/6Q1/7P/7P/5PPP/3R3K w - - 0 1`,`g5g8`],[`6k1/2p2ppp/p1p5/5RQ1/2P3r1/P6P/5PP1/6K1 w - - 0 1`,`g5d8`],[`1k6/pppp1p1R/6p1/B7/6P1/5P2/5PPP/5b1K w - - 0 1`,`h7h8`],[`6k1/p4ppp/pp6/8/8/P2Q3P/PP3PP1/5n1K w - - 0 1`,`d3d8`],[`7k/pp3ppp/p7/2R4R/P7/6q1/1P3PPP/7K w - - 0 1`,`c5c8`],[`7k/pRp2ppp/p7/8/2P4R/P6P/P4PP1/6K1 w - - 0 1`,`b7b8`],[`2k5/pppp3R/6p1/8/6PP/6P1/2q2PPP/1Q5K w - - 0 1`,`h7h8`],[`1k6/pppp2pp/5p2/8/2b4P/6B1/5PPP/4R1K1 w - - 0 1`,`e1e8`],[`2k5/pppp2pp/6p1/q1Q5/6PP/7P/5PP1/6K1 w - - 0 1`,`c5f8`],[`6k1/p1p2ppp/p7/7q/Q1P5/6R1/P4PPP/7K w - - 0 1`,`a4e8`],[`4b1k1/5ppp/ppp5/q3Q3/PP6/8/2P2PPP/6K1 w - - 0 1`,`e5e8`],[`1k6/pppp1pp1/5p2/1q6/5P2/4Q1PP/5PP1/5bK1 w - - 0 1`,`e3e8`],[`6k1/1p3ppp/1pp5/6n1/2P1Q2R/1P6/5PPP/6Kb w - - 0 1`,`e4e8`],[`1k6/pppp1p1q/1N5p/8/1b5P/7P/4RPPP/7K w - - 0 1`,`e2e8`],[`7k/1pp2ppp/2p5/4R3/2r1r3/1P5P/2P2PP1/3R3K w - - 0 1`,`d1d8`],[`1k6/pppp4/6pp/1Q3R2/6PP/6n1/PPP4P/1K6 w - - 0 1`,`f5f8`],[`6k1/1p3ppp/p1p3R1/8/P7/2P4P/1Pq2PP1/4R1K1 w - - 0 1`,`e1e8`],[`2k4q/pppp1p2/5p2/8/5P2/5P2/PPP1RP2/1K5R w - - 0 1`,`h1h8`],[`7k/1Rp2ppp/1p6/6b1/1PP1Q2n/1P5P/5PP1/6K1 w - - 0 1`,`e4e8`],[`6k1/2p1Rppp/ppr5/4b2N/P1P5/1P6/PPP5/1K6 w - - 0 1`,`e7e8`],[`7k/p1N2ppp/pR4r1/7R/P7/1P5P/P4PP1/6bK w - - 0 1`,`b6b8`],[`6k1/1p3ppp/pp6/5b2/P7/1nR4P/1P1R1PP1/1N4K1 w - - 0 1`,`d2d8`],[`1rk5/pppp1pp1/6NR/8/7P/R3nP1P/5PP1/7K w - - 0 1`,`h6h8`],[`6kb/2pN1ppp/p1p5/8/2P5/PRP2R1P/5PP1/6K1 w - - 0 1`,`b3b8`]],defend:[[`8/5p1N/8/pB1P4/8/4k3/r7/4K3 w - - 0 1`,`e1d1`],[`5k2/8/8/2b1q3/8/R7/3R1PPP/7K w - - 0 1`,`a3f3 a3a8`],[`4k3/8/8/2b1q3/8/5R2/3R1PPP/7K w - - 0 1`,`d2d1`],[`8/6P1/5p2/7B/5P2/5np1/8/kN3b1K w - - 0 1`,`h5f3`],[`8/3B4/1Pp5/8/5N2/6nP/k5p1/2b1K3 w - - 0 1`,`f4g2 d7e6`],[`1q6/4P3/P6K/5k2/1Qp5/1ppP4/7p/8 w - - 0 1`,`b4b8`],[`7k/1p6/4P1r1/p6P/P3N2P/7K/8/1r6 w - - 0 1`,`h5g6`],[`8/5p1p/8/1p3kP1/5n2/p4R1P/q4B2/2RK4 w - - 0 1`,`c1c5`],[`2r2q2/4k2B/1p4Q1/pP2B3/2b5/2N5/3P4/4K3 w - - 0 1`,`g6d6 e5d6`],[`8/6k1/pQ6/Kpp1Pp2/7r/2PP2p1/1B6/8 w - - 0 1`,`b6f6`],[`6k1/P2r4/6pp/1P6/3n1Qp1/KN1q4/7P/8 w - - 0 1`,`a7a8q`],[`Q7/3r3k/6pp/1P6/3n1Qp1/KN1q4/7P/8 w - - 0 1`,`f4g3 a8a4`],[`5b2/1pkb4/6B1/5NB1/3qP3/6p1/P1P2R2/5K2 w - - 0 1`,`f5d4 g5f4`],[`4k2B/5p2/2n1p2p/1r6/6Pq/1NPP4/Q3r3/2RK4 w - - 0 1`,`a2e2`],[`2r2qk1/4n3/1p6/pP2B3/2b1B2p/2N5/P1QP4/4K3 w - - 0 1`,`d2d3`],[`3r4/2k3p1/4p3/2p3p1/p1P1P3/BP3p1P/P4P1R/7K w - - 0 1`,`h2g2`],[`2r2q2/4n1k1/1p1B4/pP2p3/2b1B2p/2N5/P1QP4/4K3 w - - 0 1`,`d2d3 d6e5`],[`1r2k2r/pp2n3/3p3p/5pqN/2B5/4b2P/PB5K/3Qn3 w k - 0 1`,`h5f6`],[`2r1k3/6Rp/2p5/5p2/1qPp1P1P/1P1P4/4rP1R/2QK2N1 w - - 0 1`,`d1e2 g1e2`],[`rn5r/pk1p3p/1p5Q/1Np2p2/P1P5/6P1/1PP4P/2K1Rq2 w - - 0 1`,`e1f1 b5d6`],[`7r/3pbk2/b1p2pp1/pPq5/6n1/1P3N2/5PP1/RN1QR1K1 w - - 0 1`,`f3e5`],[`2b2r2/2p4k/1P4pp/pP6/P2Nq1pb/4P3/Q1RP3P/1N1K2n1 w - - 0 1`,`c2c7 d1c1`],[`r3k2r/2pp1pBp/b5p1/p2p4/P4P2/1P2P3/2QP2P1/R3KBq1 w Qkq - 0 1`,`e1c1`],[`r3k1nr/6bp/P2p4/R1p2qp1/1P2b3/2P1P1KP/1N4P1/2B1QB1R w kq - 0 1`,`b2c4 g3h2 f1b5`],[`r5nr/5kbp/P2p4/RBp2qp1/1P2b3/2P1P1KP/1N4P1/2B1Q2R w - - 0 1`,`g3h2 b2c4`],[`qr4rb/p1p4k/2b1p1p1/4n3/1n2P2P/2NP4/P1PBQ1B1/K3RR2 w - - 0 1`,`e1c1 d2c1`]],discover:[[`Q3R3/8/2P5/K4p2/8/P4kp1/8/8 w - - 0 1`,`c6c7`],[`K7/3q1P1p/8/7p/8/5p2/1QP1k3/8 w - - 0 1`,`c2c4`],[`q7/3K4/3p1P2/k1P4Q/8/1p2P2p/8/8 w - - 0 1`,`c5c6 c5d6`],[`8/1P3p2/8/8/n7/2P2pN1/1k3KR1/7r w - - 0 1`,`f2f3`],[`8/8/4P2p/3p4/p7/P6r/R1P4k/4K3 w - - 0 1`,`c2c3 c2c4`],[`R7/8/8/1kp5/1P6/BRKp1P2/3P4/8 w - - 0 1`,`b4c5`],[`8/r1P4p/6p1/1p2p3/8/P1RPk3/8/4K3 w - - 0 1`,`d3d4`],[`8/3k4/4b1p1/p3P3/PpPK4/1P4B1/3R4/8 w - - 0 1`,`d4c5 d4e3`],[`8/p1p5/1nk2B2/P1P2p1p/5P2/3p3K/8/2R5 w - - 0 1`,`c5b6`],[`2n4B/7p/pk6/1P3Q2/p1r5/K3P3/7P/1R6 w - - 0 1`,`b5a6`],[`1r6/8/7k/pp2P3/2p1bp1B/P7/4P2R/2R2K2 w - - 0 1`,`h4e1 h4d8 h4e7`],[`6k1/5q2/2p5/p4p2/P3p1PR/2p1P3/2P3RK/8 w - - 0 1`,`g4f5`],[`1r3k2/p2B4/3q1Bn1/Pp5p/7p/3b1Q2/6K1/2R5 w - - 0 1`,`f6e5`],[`2k5/3R3p/1p2B2B/3PP3/p1qp4/3P4/P3KP1P/8 w - - 0 1`,`d7h7`],[`6k1/1r6/1p4Np/1Bp2p2/Pp3P1b/4K2b/3P4/1R4R1 w - - 0 1`,`g6h4 g6e5`],[`8/2pk2pp/4b3/p3b3/2rP1BP1/8/PP3K1P/R2R4 w - - 0 1`,`d4e5`],[`8/2k1B2Q/2p5/p2p3p/6p1/2PPPP2/P3B1RP/3K4 w - - 0 1`,`e7f6`],[`1n6/3pk3/1p4p1/1NP2p1p/1B3P1P/P4b2/2P5/5K1R w - - 0 1`,`c5b6 c5c6`],[`7r/q1k2p2/p1N4B/4p3/3r4/1PQP1P1P/P3K2P/3R4 w - - 0 1`,`c6a7`],[`1n3r2/1p4b1/3QPk2/p4b1p/P3B3/8/R4PPP/1N1R2K1 w - - 0 1`,`e6e7`],[`1k3Bnr/8/5p2/3pp2p/P7/1N1NPP1p/2P1K2P/1R4R1 w - - 0 1`,`b3c5 b3d2`],[`1r3q1k/pp6/2n1b1Pp/1P3p2/3PPP2/R7/1Q6/1N2KB2 w - - 0 1`,`d4d5`],[`1n6/1b1pk1p1/1p6/1rP2p1p/1B3P1P/P1p5/2P1N3/5K1R w - - 0 1`,`c5c6`],[`1n6/5pk1/1pp3p1/p3P1Br/P1P5/N1Q4p/RP3K1P/3r4 w - - 0 1`,`e5e6`],[`2kr3r/q4p2/p6B/n2pp3/2N3R1/2QP1P1P/PP2K2P/3R4 w - - 0 1`,`c4e5 c4a5`],[`4k1r1/p6p/1bp2pr1/3p4/PnPPP2p/2N2K2/4QP1R/5B2 w - - 0 1`,`e4d5`],[`4k1r1/p6p/1bp2pr1/3pP3/PnPP4/2N2K1p/4QP1R/5B2 w - - 0 1`,`e5f6`],[`1nb1k1r1/1p3Nb1/5r2/p2P3p/P3B3/8/1P2QPPP/RN3RK1 w - - 0 1`,`e4g6`],[`1nb1k2r/1p3p1p/r5p1/p1p5/P1P5/3P4/RP1BB1q1/2QKR3 w - - 0 1`,`e2f1 e2f3`],[`r1b3k1/2b1n1p1/p4p2/R1PP3p/2B3q1/1P3N2/3N2PP/1Q2K2R w K - 0 1`,`d5d6`],[`r3qb2/p7/bn4kp/1p1n4/3PN1p1/PP1Q2P1/2rN3P/R1B2RK1 w - - 0 1`,`e4f6`],[`rnq2b1N/2pp3p/p2kp3/3N1nPB/1p6/8/PPP3PP/R1BQK2R w KQ - 0 1`,`d5b6`],[`r2k2nr/2n1p1b1/4bp1p/1p1P2pB/p5P1/7P/PPP2K2/1RBQ2NR w - - 0 1`,`d5e6`],[`3rkbr1/p1pn2pp/b7/5p2/1p2BP1q/N1P5/PP1PR3/1RBK1QN1 w - - 0 1`,`e4d3`],[`r4knr/3b2p1/pqn2p2/3p3p/1P5P/B2PPN2/P3KPP1/RN1Q1R2 w - - 0 1`,`b4b5`]],kpk:[[`8/8/8/8/8/P2k4/K7/8 w - - 0 1`,`a2b3`],[`3k4/8/8/8/8/1P6/K7/8 w - - 0 1`,`a2a3`],[`8/8/k7/8/8/1PK5/8/8 w - - 0 1`,`c3c4`],[`8/1k6/8/3K4/8/1P6/8/8 w - - 0 1`,`d5c5`],[`4k3/8/8/8/8/2P5/2K5/8 w - - 0 1`,`c2b3`],[`8/k7/8/8/8/1KP5/8/8 w - - 0 1`,`b3c4`],[`8/8/8/1k6/3K4/2P5/8/8 w - - 0 1`,`d4d5`],[`k7/8/8/8/8/3P4/8/2K5 w - - 0 1`,`c1d2`],[`8/8/5k2/8/8/3P4/3K4/8 w - - 0 1`,`d2c3`],[`8/8/8/4k3/8/2KP4/8/8 w - - 0 1`,`c3c4`],[`8/2k5/8/8/1K6/3P4/8/8 w - - 0 1`,`b4c5`],[`8/4k3/8/5K2/8/3P4/8/8 w - - 0 1`,`f5e5`],[`8/8/8/8/8/4Pk2/3K4/8 w - - 0 1`,`d2d3`],[`8/8/8/5k2/8/2K1P3/8/8 w - - 0 1`,`c3d4`],[`8/8/8/3k4/8/4P1K1/8/8 w - - 0 1`,`g3f4`],[`8/4k3/8/2K5/8/4P3/8/8 w - - 0 1`,`c5d5`],[`8/8/8/8/8/5Pk1/4K3/8 w - - 0 1`,`e2e3`],[`8/8/8/6k1/8/4KP2/8/8 w - - 0 1`,`e3e4`],[`8/8/4k3/8/3K4/5P2/8/8 w - - 0 1`,`d4e4`],[`8/8/8/8/3k4/6P1/8/5K2 w - - 0 1`,`f1g2`],[`8/8/8/4k3/8/6P1/7K/8 w - - 0 1`,`h2h3`],[`8/5k2/8/8/8/6PK/8/8 w - - 0 1`,`h3h4`],[`8/8/4k3/7K/8/7P/8/8 w - - 0 1`,`h5g6`],[`8/3k4/8/8/1P6/K7/8/8 w - - 0 1`,`a3a4`],[`8/k7/8/8/1PK5/8/8/8 w - - 0 1`,`c4c5`],[`8/8/8/8/k1P5/8/1K6/8 w - - 0 1`,`b2c3`],[`8/8/8/8/1kP5/4K3/8/8 w - - 0 1`,`e3d4`],[`8/1k6/8/8/2PK4/8/8/8 w - - 0 1`,`d4d5`],[`8/3k4/8/4K3/2P5/8/8/8 w - - 0 1`,`e5d5`],[`6k1/8/8/8/3P4/8/4K3/8 w - - 0 1`,`e2d3`],[`8/6k1/8/8/3P4/5K2/8/8 w - - 0 1`,`f3e4`],[`8/4k3/8/8/3PK3/8/8/8 w - - 0 1`,`e4e5`],[`4k3/8/8/5K2/3P4/8/8/8 w - - 0 1`,`f5e6`],[`7k/8/8/8/4P3/8/5K2/8 w - - 0 1`,`f2e3`],[`8/7k/8/8/4P3/6K1/8/8 w - - 0 1`,`g3f4`],[`8/5k2/8/8/4PK2/8/8/8 w - - 0 1`,`f4f5`],[`5k2/8/8/6K1/4P3/8/8/8 w - - 0 1`,`g5f6`],[`2k5/8/8/8/5P2/3K4/8/8 w - - 0 1`,`d3e4`],[`8/4k3/8/8/4KP2/8/8/8 w - - 0 1`,`e4e5`],[`4k3/8/8/3K4/5P2/8/8/8 w - - 0 1`,`d5e6`],[`8/3k4/8/8/6P1/8/5K2/8 w - - 0 1`,`f2g3`],[`8/5k2/8/8/4K1P1/8/8/8 w - - 0 1`,`e4f5`],[`8/7k/8/5K2/6P1/8/8/8 w - - 0 1`,`f5f6`],[`8/8/8/1P2k3/8/2K5/8/8 w - - 0 1`,`c3b4`],[`1k6/8/2K5/1P6/8/8/8/8 w - - 0 1`,`c6b6`],[`8/8/8/1kP5/3K4/8/8/8 w - - 0 1`,`d4d5`],[`8/K7/8/2Pk4/8/8/8/8 w - - 0 1`,`a7b6`],[`8/5k2/8/3P4/3K4/8/8/8 w - - 0 1`,`d4c5`],[`3k4/8/2K5/3P4/8/8/8/8 w - - 0 1`,`c6d6`],[`8/8/1k6/4P3/2K5/8/8/8 w - - 0 1`,`c4d5`],[`3k4/8/8/4P1K1/8/8/8/8 w - - 0 1`,`g5f6`],[`8/8/8/5Pk1/3K4/8/8/8 w - - 0 1`,`d4e5`],[`4k3/8/8/5P1K/8/8/8/8 w - - 0 1`,`h5g6`],[`8/8/4k3/6P1/6K1/8/8/8 w - - 0 1`,`g4h5`],[`8/8/8/4k2P/7K/8/8/8 w - - 0 1`,`h4g5`],[`1k6/8/2P5/K7/8/8/8/8 w - - 0 1`,`a5b6`],[`8/8/3Pk3/1K6/8/8/8/8 w - - 0 1`,`b5c6`],[`5K2/8/2kP4/8/8/8/8/8 w - - 0 1`,`f8e7`],[`5k2/8/3KP3/8/8/8/8/8 w - - 0 1`,`d6d7`],[`6k1/8/5P2/7K/8/8/8/8 w - - 0 1`,`h5g6`]],ending:[[`8/5k2/5P2/7K/7P/8/8/8 w - - 0 1`,`h5g5`],[`6k1/6Pp/8/4p3/8/3K4/8/8 w - - 0 1`,`d3e4`],[`6N1/2K3k1/P6p/7P/1n6/6p1/8/8 w - - 0 1`,`a6a7`],[`6B1/K7/5pk1/4b3/P7/8/5p1P/8 w - - 0 1`,`g8c4`],[`8/8/2k3q1/2Pp4/5K2/4p3/1Q5P/8 w - - 0 1`,`b2b6`],[`8/8/2P2k2/n2p1N1K/1p1P4/8/8/8 w - - 0 1`,`c6c7`],[`8/8/1p6/1KR5/4k1p1/7r/P5P1/8 w - - 0 1`,`c5c4`],[`8/P3Q3/8/1p3K2/6P1/8/3k2qp/8 w - - 0 1`,`e7d8`],[`4K3/1P6/7p/8/5P2/n7/Np3k2/8 w - - 0 1`,`a2c3`],[`1K3k2/8/1p6/4R3/8/P2P4/5rp1/8 w - - 0 1`,`e5g5`],[`8/8/4k3/2B2p2/7K/4PP2/4p1b1/8 w - - 0 1`,`c5b4`],[`6R1/8/8/p6p/P4k2/6p1/4p1K1/8 w - - 0 1`,`g8e8`],[`n4N2/7p/1P3P2/7K/2k5/5p2/1P6/8 w - - 0 1`,`b6b7`],[`4Q2K/4p3/5P2/P3p3/2q5/8/3P4/3k4 w - - 0 1`,`e8h5`],[`K7/3bp3/3BP3/8/4P3/8/P5p1/k7 w - - 0 1`,`d6e5`],[`5r2/P1p1k3/3R4/4K3/8/8/2p1P2P/8 w - - 0 1`,`d6c6`],[`8/3K4/1k3p2/6pP/3p4/1P6/2n2N2/8 w - - 0 1`,`h5h6`],[`1K6/1R5p/7p/1P5P/1k6/2r5/3p4/8 w - - 0 1`,`b7d7`],[`8/2b2pP1/1k4p1/4BP2/2K5/8/6p1/8 w - - 0 1`,`e5d4`],[`7K/k4p2/q1PP3p/8/8/8/1Qp5/8 w - - 0 1`,`d6d7`],[`8/8/2P5/2p4k/8/P4p1p/1K5n/3N4 w - - 0 1`,`c6c7`],[`8/8/6p1/1PP2p2/Nk4n1/6K1/1P6/8 w - - 0 1`,`c5c6`],[`8/2P3k1/8/8/1p6/1P3R1P/2K3p1/3r4 w - - 0 1`,`f3g3`],[`8/2P5/p3R3/6pn/2r4P/8/8/3N1K1k w - - 0 1`,`e6e3`],[`8/7n/4b1P1/8/1P3k2/p7/4p3/BNK5 w - - 0 1`,`c1d2`],[`8/3K3p/4PPk1/1P6/8/1p5p/b7/3B4 w - - 0 1`,`e6e7`],[`8/6k1/4p3/1p3B2/1P4K1/5P1p/1b2P3/8 w - - 0 1`,`f5e4`],[`8/8/1PK5/5p2/1P2p1P1/1b6/k5Bp/8 w - - 0 1`,`b6b7`],[`6k1/8/2Pp2r1/P5P1/3p3p/8/1K4R1/8 w - - 0 1`,`c6c7`],[`8/4P1p1/3p4/7b/1B1PK1k1/8/p6P/8 w - - 0 1`,`b4c3`],[`3k4/1K1P4/P4P2/3p2p1/6R1/8/1pr5/8 w - - 0 1`,`g4b4`],[`3b4/1K6/p1P1P3/8/8/2p2BkP/1p6/8 w - - 0 1`,`f3e4`],[`8/1r2P1K1/1k6/8/P1R2p2/5p2/4P1p1/8 w - - 0 1`,`c4b4`],[`3B4/4b2P/5p2/8/5N1P/3K1k2/1p5n/8 w - - 0 1`,`d3c2`],[`2N5/4p3/P3P2K/2kp3p/4n3/3R4/7r/8 w - - 0 1`,`d3a3`],[`8/n7/4P1P1/8/k3B3/3K1P2/1p3p1N/6b1 w - - 0 1`,`d3e2`]],trap:[[`1r1qkb1r/p1pppp1p/6p1/n7/1P1Pb1P1/4B3/P2QBP1P/R3K1NR w KQk - 0 1`,`f2f3`],[`r1b1k1r1/pp1pqppp/n7/1Bp5/6P1/5N2/PPPP1n1P/RNBQ2K1 w q - 0 1`,`g1f2`],[`rn1qk1nr/p1p3bp/1p2p3/3p2B1/P2P4/3PPN1p/1P3P1P/RNQ2RK1 w kq - 0 1`,`g5d8`],[`r1bqkb1r/1p1p1p1p/p3p3/2p5/2nP2p1/N3PN2/PP3KBP/R1BQ3R w kq - 0 1`,`a3c4`],[`r3kbnr/p2qp1p1/n2p3p/1Qp2P2/6P1/N1P4P/PP1P1P2/R1B1K1NR w KQkq - 0 1`,`b5a6`],[`r2qkb1r/p1p1pppp/p4n2/4P3/2Pp2P1/8/1P1PBP1P/1NBQK1NR w Kkq - 0 1`,`e5f6`],[`r1bqk1nr/p1pp3p/p7/4bpp1/8/P1N1PP2/1PP3PP/R1BQK1NR w KQkq - 0 1`,`d1d5`],[`r1b1kb1r/p1p1n3/1p5p/2np1P2/4p1Pq/2QP3B/PPP1P2P/R1B2KNR w kq - 0 1`,`c3h8`],[`rn2k1nr/p2pq2p/1p1b1p2/2p2p2/P1b1P2B/3P4/1PP1N1PP/R2QKB1R w KQkq - 0 1`,`d3c4`],[`r2qkbnr/p3p1p1/n2p3p/1pp2P2/6P1/N1PQ3P/PP1P1P2/R1B1K1NR w KQkq - 0 1`,`d3b5`],[`rnb1k2r/3pqp1p/p1p1p3/1p2b3/1P2P3/P2P1N2/2P2PPP/RN1QKBR1 w Qkq - 0 1`,`f3e5`],[`r3kbr1/pp1b1p1p/2pqp3/3p2p1/P2QnP2/3BBN2/RPP3PP/1N2K2R w Kq - 0 1`,`d3e4`],[`1n2kr2/1pp3pp/r2bb3/p2qNp2/3Pn1P1/2PQP3/PP1B1P1P/R3K1RB w Q - 0 1`,`c3c4`],[`rnbqk2r/pp1pbp2/3p2p1/1N1n3p/4p3/4P2P/PPP2PP1/R1BQKB1R w KQq - 0 1`,`d1d5`],[`Bn1q1rk1/p1pp3p/b3p2n/1p3pp1/1b4P1/N1B5/P1PPPP1P/R2QK1NR w KQ - 0 1`,`c3b4`],[`rn1qkbn1/4pppr/p2p3p/2p2b2/P7/4B3/1PP1PPPP/RN1QKBNR w Kq - 0 1`,`d1d5`],[`r1bqkb1r/4p1pp/pnp2n2/3p1P2/1PPP4/5PP1/P2N3P/R1BQKBNR w KQkq - 0 1`,`c4c5`],[`rn1qkr2/p1pp3p/b3pppb/3P4/Pp2P3/3RB2N/1PPNQP1P/4KB1R w Kq - 0 1`,`e3h6`],[`r1bqkr2/p2p4/1p3pp1/1Nn1pP1p/PbPp3N/R5P1/1P2BP1P/2BQ1RK1 w q - 0 1`,`f5g6`],[`rnbqk2r/p2p1p1p/4pn2/1p4p1/P1Nb4/5N2/2PPPPPP/R1BQKB1R w KQkq - 0 1`,`c4d6`],[`r3k1nr/p1q1pp1p/np5b/2p1pbp1/6P1/3P1N1B/PPP1Q2P/RNB1K2R w KQkq - 0 1`,`g4f5`],[`r1bqk2r/ppppppbp/8/3n2P1/P2P4/RP3N2/2PBPnP1/1N1QKB1R w Kkq - 0 1`,`e1f2`],[`r1b1k2r/pp1nppbp/3p4/2p3p1/1qN3P1/1Pn5/PQPBPP1P/R3KBNR w KQkq - 0 1`,`a2a3`],[`rnbk2nr/ppN1b1p1/2p1p2p/3pB3/5p1q/3P1PP1/P1P1P2P/R2QKBNR w KQ - 0 1`,`g3h4`],[`rnbqk2r/ppppbp2/6p1/1N1n3p/2N1p3/4P2P/PPP2PP1/R1BQKB1R w KQq - 0 1`,`d1d5`],[`rnbq1k1r/1pNp3p/8/p2nppp1/1b1P2P1/4PP1N/PPPB3P/R2QKB1R w KQ - 0 1`,`c7d5`],[`r1bqkbnr/pp5p/2n5/1P1pPpp1/2p5/5NP1/P1PPP1BP/RNBQK2R w KQkq - 0 1`,`b5c6`],[`rnbq2nr/pppkbNpp/3pp3/8/3P2p1/2N5/PPP1PP1P/R1BQKB1R w KQ - 0 1`,`f7d8`],[`r1bqkr2/p2p4/np3pp1/1N2pn1p/PbPpP2N/R5P1/1P2BP1P/2BQ1RK1 w q - 0 1`,`e4f5`],[`r1b1kbn1/pp1nq1pr/3ppp2/1Np3p1/4P3/7P/PPPP1PB1/1RBQK1NR w Kq - 0 1`,`b5c7`],[`rnbqk2r/ppp1ppb1/4n1pp/3p1P2/3P4/1B6/PPP3PP/RNBQK1NR w KQkq - 0 1`,`f5e6`],[`rn2kbn1/p1qbp3/1p5r/2pN2Np/2Pp1p2/P3P2Q/1P1P1PPP/R1B1KB1R w KQq - 0 1`,`d5c7`],[`rnbqk1nr/p1ppbp1p/4p3/1B4p1/4Q3/2P1PP2/PP1P2PP/RNB1K1NR w KQkq - 0 1`,`e4a8`],[`rnb1k2r/ppppn1bp/2q2p2/Q3p1p1/1PP1P3/B1N5/P2PNPPP/R3KB1R w KQkq - 0 1`,`b4b5`],[`r2qk1nr/2pbb1pp/1p1pp3/p2P1p2/2B2Pn1/2N1P1P1/PPP4P/R1BQK1NR w KQkq - 0 1`,`d5e6`],[`r2qkb1r/pppnp1pp/4bn2/3p2P1/3P1p2/5P2/PPPKP2P/RNBQ1BNR w kq - 0 1`,`g5f6`],[`r1bqk1nr/ppp1pp1p/2np3b/8/3PP1p1/2NQ4/PPP1BPPP/R1B1K1NR w KQkq - 0 1`,`c1h6`],[`rnb1k1nr/pp1p1p1p/3q4/1Pp1b1p1/2PPp2P/2N2P2/P3P1P1/1RBQKBNR w Kkq - 0 1`,`d4e5`]],give:[[`8/8/2P4p/1P1P1NpK/4b3/1n6/2pk4/3B4 w - - 0 1`,`d1c2`],[`5k2/6n1/4P1bp/P3K3/N1P5/1Ppp4/2B5/8 w - - 0 1`,`c2d3`],[`5r2/3q4/2p2pk1/3pn3/5R2/1P4P1/3QR3/6K1 w - - 0 1`,`e2e5`],[`4rr2/2p4k/1p1bP2p/5p2/p4P2/P1P5/1BP3QP/2KR3R w - - 0 1`,`d1d6`],[`2rq1k1r/pp6/5BB1/7p/1PP3b1/P3PQ2/2nP1P1P/3K2R1 w - - 0 1`,`g1g4`],[`5rnQ/4kb2/3b1p1p/pP1p3Q/3q4/2RBP1P1/P2P1P2/5R1K w - - 0 1`,`h5f7`],[`1nb3k1/1p2p1Nq/rBp4p/3p4/P1B5/1P4PP/R1P2R2/3Q2K1 w - - 0 1`,`c4d5`],[`3q3k/6rp/3Npp2/4P3/p2P1Rn1/2P3P1/PPQ2PBP/5KNR w - - 0 1`,`f4g4`],[`2br1rk1/2p1Bppp/p1n5/1p1p4/1P1P4/P1P4N/2R1P2P/2Q2KR1 w - - 0 1`,`g1g7`],[`4k1nr/2pn1ppp/8/p1rp1Q2/8/p1PPPP2/P5RP/1RB1KB2 w k - 0 1`,`b1b8`]],best:[[`8/5K2/1P2p2P/1r1p4/1p6/k2P4/3p4/3R4 w - - 0 1`,`h6h7`],[`8/8/4ppP1/3P3k/2p5/4r2p/P7/5KR1 w - - 0 1`,`g6g7`],[`8/8/1P6/P3B3/p1pP4/kp6/5P1b/5K2 w - - 0 1`,`b6b7`],[`8/2p5/3p1P2/P4P1R/1p1K4/r1p2k2/8/8 w - - 0 1`,`f6f7`],[`8/p7/3k1ppP/7P/3n1K2/8/3pN2P/8 w - - 0 1`,`e2c3`],[`8/p1K4p/5P2/1P1P4/2R5/3rp3/P3p3/5k2 w - - 0 1`,`f6f7`],[`2K5/6P1/7p/1p1p2R1/2P2P2/2P2k2/1r4p1/8 w - - 0 1`,`g5g6`],[`8/3P1Rp1/P1K5/kP6/5p2/3r1pP1/1p6/8 w - - 0 1`,`a6a7`],[`5N2/2K5/2p3P1/p6P/6n1/7R/p1P5/4k1r1 w - - 0 1`,`h3a3`],[`8/1Q3bkn/p2P4/4p3/PN6/1P3P1P/1K6/4R3 w - - 0 1`,`d6d7`],[`3R4/p2br1k1/1p4Pp/1P3n2/5P2/2N5/5K2/5B2 w - - 0 1`,`c3d5`],[`r7/p3B2k/P5p1/1p1P4/5Pp1/8/1p2p2K/3R4 w - - 0 1`,`d1b1`],[`5k2/8/p1n5/2P1Pp2/p1P4p/P2P1prP/8/3K1BR1 w - - 0 1`,`g1h1`],[`7k/p4p1r/bp3P1p/P1p1p3/2P3P1/4P3/2K3P1/5R2 w - - 0 1`,`f1d1`],[`1q2k1r1/3p4/4p3/RpP2Q2/1B6/1P2P3/2PN2P1/3K3R w - - 0 1`,`f5h7`],[`5r2/p4k1p/P1Q1b1n1/8/6P1/2B3NP/P3Pp2/R4K1R w - - 0 1`,`g3e4`],[`r7/p3nk1p/P3b3/2Q5/4P1P1/2B3NP/P4p2/3R1K1R w - - 0 1`,`h1h2`],[`5r2/3BkbRp/p6P/2P5/2P1NP2/1P6/P1NK4/R1B5 w - - 0 1`,`c5c6`],[`3r2nr/p4k1p/2P5/3pQ3/6pN/4P3/P1PP2K1/R1B5 w - - 0 1`,`c1b2`],[`r5nr/2k2p2/2p5/N6n/4P1p1/1P2PN2/P1PQ2BP/2K4R w - - 0 1`,`h1d1`],[`1r4n1/2k2p2/2p4r/N6n/1Q2P1p1/1P2PN2/P1P3BP/2KR4 w - - 0 1`,`b4d4`],[`4kb2/rp5p/p1qpb3/8/7B/N7/PPP2P1P/R1KQR3 w - - 0 1`,`d1g4`],[`r3NR2/pb2k3/1nr3n1/1p6/3P2Q1/PP4P1/3N1K1P/R1B5 w - - 0 1`,`f8g8`],[`2bb2k1/1n1n2r1/5pBQ/1P2P2P/1P2P1P1/2p1N1R1/1B3P2/6K1 w - - 0 1`,`e3f5`],[`q2rkb2/5r1p/n5p1/1pPpP3/3Q2R1/2B1PP2/2P5/RN3K2 w - - 0 1`,`e5e6`],[`1r3r2/4n1N1/3kpp1p/p2p2p1/P2B1P2/2PB3P/2NK4/R1R5 w - - 0 1`,`c1e1`],[`1nb1k2r/1pp2p1p/r5p1/p7/P1P5/3P4/RP1BB1q1/2QK3R w - - 0 1`,`h1e1`],[`r3NR2/p3n2Q/bnr1k2p/1p6/3P2p1/PP4P1/3N3P/R1B3K1 w - - 0 1`,`d2e4`],[`r2r1k2/n1p2p1p/p1P1P1p1/2N1q3/1p4P1/P2pP3/P2B2K1/R2Q4 w - - 0 1`,`d1f3`],[`2r2k1r/p1pqp2P/5p2/6P1/1Pb1p1n1/6P1/P2PB3/R1BQ1K1R w - - 0 1`,`f1g2`],[`2kr1b1r/ppp2ppp/2n1b3/2PN4/4nB2/P7/2P3PP/R2QKR2 w Q - 0 1`,`c2c4`],[`r2qkr2/ppp3pp/8/4Nb2/2Qn4/2N5/PPPB1PPP/R3KB1R w KQq - 0 1`,`e1c1`],[`r1b1k3/ppp4p/n2p1r2/5pN1/P7/2N3P1/1PP1PP1P/R2QKB1R w KQq - 0 1`,`d1d4`],[`r4bnr/p1k3p1/2Ppp3/5bpp/8/5P2/PBPPQ2P/RN2K1NR w KQ - 0 1`,`e2a6`],[`r4bnr/p1k5/2Ppp1p1/5bpp/P7/5P2/1BPPQ2P/RN2K1NR w KQ - 0 1`,`e2a6`]],mate3:[[`k7/4Pp2/r7/8/P7/3p3K/6P1/2R5 w - - 0 1`,`e7e8q`,`a8a7`,`e8d7`,`a7b6`],[`8/2p3P1/k1p2B2/5p2/5N2/8/2K5/4R3 w - - 0 1`,`e1b1`,`c6c5`,`g7g8q`,`c5c4`],[`8/8/5Q2/p6k/2pB4/4P3/5P1P/4K3 w - - 0 1`,`h2h4`,`h5g4`,`f6f4`,`g4h5`],[`8/6P1/1P4p1/6r1/RP4p1/4P3/1p1K4/1k6 w - - 0 1`,`g7g8q`,`g5d5`,`g8d5`,`g4g3`],[`4k3/3p4/5p1p/8/5P2/Q1R1K2P/4N3/4R3 w - - 0 1`,`c3c8`,`e8f7`,`f4f5`,`h6h5`],[`5k2/8/2N5/1P4R1/pP3PP1/P7/4K3/3R4 w - - 0 1`,`g5e5`,`f8g8`,`e5e7`,`g8h8`],[`1Q6/6k1/8/2p4p/1p3p2/7K/3P4/1R1BR3 w - - 0 1`,`b8b7`,`g7g6`,`e1e6`,`g6f5`],[`8/1k5P/3B2p1/2P1p3/P3P3/P5P1/8/5K2 w - - 0 1`,`h7h8q`,`g6g5`,`h8b8`,`b7a6`],[`k7/p6P/7p/4P3/1N1Pp3/2R4n/7K/4r3 w - - 0 1`,`h7h8q`,`a8b7`,`h8c8`,`b7b6`],[`8/k2P4/2P5/3p4/4Np2/1R3pnP/2K5/4r3 w - - 0 1`,`b3b7`,`a7a6`,`e4c5`,`a6a5`],[`5Q2/5R2/4r1k1/3p2p1/3p4/P2P3P/4P1K1/8 w - - 0 1`,`f7g7`,`g6h5`,`g7h7`,`e6h6`],[`8/1r1P2R1/2k4P/p7/Pp6/1N2P3/4KR2/8 w - - 0 1`,`d7d8q`,`b7g7`,`b3a5`,`c6c5`],[`8/3q1r2/2p2p1k/3pR3/5R2/1P1Q2P1/8/6K1 w - - 0 1`,`f4h4`,`h6g7`,`d3h7`,`g7f8`],[`8/3pQ3/1pp5/p6p/3N2P1/P3R3/5k2/2K5 w - - 0 1`,`e3f3`,`f2g2`,`e7e2`,`g2h1`],[`8/6R1/2p2B1k/P2r4/3Pp3/N3P2p/1R5P/4K3 w - - 0 1`,`b2b8`,`d5d8`,`b8d8`,`c6c5`],[`6k1/8/5Q2/p2rn1Bp/P3p2p/3q4/1P6/R3K1R1 w - - 0 1`,`g5h6`,`d3g3`,`g1g3`,`h4g3`],[`8/2N4p/4B1k1/3Q4/3p4/P1P3P1/1P3P1P/5KNR w - - 0 1`,`d5f5`,`g6g7`,`f5g5`,`g7h8`],[`5Q2/8/qp2r1k1/5p2/3P1p2/4PP1p/3P3P/5R1K w - - 0 1`,`f1g1`,`g6h5`,`f8f5`,`h5h6`],[`2k5/1r6/2N2p2/R3p3/2Q5/1P1PBP1P/P6P/5K2 w - - 0 1`,`c4e6`,`b7d7`,`a5a7`,`e5e4`],[`6r1/p7/1p2k3/5N2/P2Q4/5BP1/1PP1PP2/3RR1K1 w - - 0 1`,`d4d6`,`e6f7`,`f3d5`,`f7e8`],[`b7/6Rp/1knQ1P2/1p1Q4/3p4/1n6/r1P1N2P/4R1K1 w - - 0 1`,`d6c7`,`b6a6`,`d5c6`,`a8c6`],[`5k1r/6p1/3qQn1p/3p4/5PPP/5N2/PR2R1K1/2B5 w - - 0 1`,`b2b8`,`d6b8`,`c1a3`,`b8b4`],[`3r1k2/5n2/p3Q1R1/1p1p4/3B4/1P1PP3/2q2P1P/R3K3 w - - 0 1`,`d4g7`,`f8g8`,`g7f6`,`g8f8`],[`r3k3/p4b1p/P5nN/2Q5/4P1P1/2B4P/P4p1R/3R1K2 w - - 0 1`,`c3b4`,`f7c4`,`c5c4`,`g6f4`],[`1n5k/1p2p1N1/rB5p/3p4/P7/1P4Pb/R1P2R2/Q5K1 w - - 0 1`,`g7e6`,`d5d4`,`a1d4`,`h8g8`],[`2br4/r2p4/1p1P1k2/P5N1/1p2p2Q/5P2/2PP4/R3K2R w - - 0 1`,`h4f4`,`f6g6`,`f4f7`,`g6g5`],[`1n2R3/2k3r1/p1P3p1/Pp3pPp/1P3N1P/1R4P1/6B1/2K5 w - - 0 1`,`f4e6`,`c7d6`,`b3d3`,`d6e5`],[`r1b3nr/3p1k1p/p7/P1p1Q3/P3P2P/2K1p3/6P1/R1B4R w - - 0 1`,`h1f1`,`g8f6`,`f1f6`,`f7g8`],[`rq4nr/p1N1pk1p/2b5/1p3pP1/5B2/PnPP1N1P/R3B3/4K2R w K - 0 1`,`f3e5`,`f7f8`,`c7e6`,`f8e8`]]},b7={mate2:2,mate3:3},x7={castle:[[`4k3/pppppppp/8/8/8/8/PPPPPPPP/4K2R w K - 0 1`,`e1g1`],[`r3k2r/pppq1ppp/2npbn2/4p3/4P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1`,`e1g1 e1c1`],[`4k3/pppppppp/8/8/8/8/PPPPPPPP/R3K3 w Q - 0 1`,`e1c1`],[`r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1`,`e1g1`],[`2kr3r/ppp2ppp/2n5/8/6b1/2N1B3/PPP2PPP/R3K2R w KQ - 0 1`,`e1g1`],[`4k3/ppp2ppp/8/8/8/5r2/PPP3PP/R3K2R w KQ - 0 1`,`e1c1`]],promote:[[`8/P6k/8/8/8/8/8/K7 w - - 0 1`,`a7a8`],[`1r5k/P7/8/8/8/8/8/K7 w - - 0 1`,`a7b8 a7a8`],[`3r3k/4P3/8/8/8/8/6K1/8 w - - 0 1`,`e7d8 e7e8`],[`8/2P2k2/8/8/8/8/2K5/7r w - - 0 1`,`c7c8`]],passant:[[`4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1`,`e5d6`,`d7d5`],[`4k3/6p1/8/5P2/8/8/8/4K3 b - - 0 1`,`f5g6`,`g7g5`],[`4k3/pppp1ppp/8/1P2p3/4P3/8/P1PP1PPP/4K3 b - - 0 1`,`b5a6`,`a7a5`],[`r3k3/1p3ppp/8/2P5/8/8/5PPP/2R1K3 b - - 0 1`,`c5b6`,`b7b5`]]},S7=e=>x7[e]??y7[e]??[];function C7(e,t,n=0,r=Math.random){let i=S7(e);if(x7[e])return i.map(e=>({q:e,r:r()})).sort((e,t)=>e.r-t.r).slice(0,t).map(e=>e.q).sort((e,t)=>i.indexOf(e)-i.indexOf(t));let a=Math.max(t,Math.round(i.length*.5)),o=Math.round((i.length-a)*n),s=i.slice(o,o+a);return Array.from({length:Math.min(t,s.length)},(e,n)=>s[Math.floor((n+r())*s.length/t)])}function w7(e,t){let n=new pb(t[0]);return e===`passant`&&T7(n,t[2]),n}var T7=(e,t)=>e.move({from:t.slice(0,2),to:t.slice(2,4),promotion:t[4]??`q`});function E7(e,t,n,r,i=0){if(r.isCheckmate())return{ok:!0,done:!0};if(e===`check`)return{ok:r.isCheck()&&!r.moves({verbose:!0}).some(e=>e.captured&&e.to===n.to),done:!0};let a=b7[e]??1;if(e===`mate1`||e===`backrank`||a>1&&i===a-1)return{ok:!1,done:!0};let o=t[i?3:1].split(` `).some(e=>e.slice(0,4)===n.from+n.to);return a>1?{ok:o,done:!1,reply:t[i?4:2]}:{ok:o,done:!0}}function e9(e,t,n,r=0){let i=r&&r===b7[e]-1?n.moves({verbose:!0}).find(e=>e.san.endsWith(`#`)).lan:t[r?3:1].split(` `)[0];return[i.slice(0,2),i.slice(2,4)]}var t9=3,n9=[`r`,`b`,`n`],r9=(e=`small`)=>J(`span.portrait.piece.coach.${e}`,{},lx(`n`,`w`,`royal`),cx(`<path d="M12 9.2c-1.7-2-4.6-2-5.6-.4-.7 1.2-1.9 1.4-3 .9 1.2 2.6 5.6 3.3 8.6 1 3 2.3 7.4 1.600 8.600-1-1.100.5-2.300.3-3-.9-1-1.600-3.900-1.600-5.600.4z" fill="#5a3412" stroke="#2c1705" stroke-width=".6"/>`,`0 0 24 16`)),i9=()=>t5.reduce((e,t)=>e+(q.adv.stars[t.id]??0),0),a9=e=>e===0||!!q.adv.stars[t5[e-1].id],o9=e=>e.boss?!!q.adv.stars[e.boss]:i9()>=e.at;function s9(e){let t=J(`div.crowns`,{role:`radiogroup`,"aria-label":`Crown`});for(let n of sx){let r=o9(n),i=n.boss?`World ${e5.findIndex(e=>e.stops.some(e=>e.id===n.boss))+1}`:`${n.at} stars`,a=Y(`crown`+(r?``:` shut`),[cx(`<path d="M3 17 1.5 6l6 4.200L12 2l4.500 8.200 6-4.200L21 17z" fill="${n.a}" stroke="${n.b}" stroke-linejoin="round"/>`,`0 0 24 19`),J(`small`,{},r?n.name:i)],()=>{if(!r)tx(`no`);else{q.adv.crown=n.id,r8(),tx(`star`);for(let e of t.children)e.setAttribute(`aria-checked`,String(e===a));e()}});a.setAttribute(`role`,`radio`),a.setAttribute(`aria-checked`,String(q.adv.crown===n.id)),t.append(a)}return t}var c9=class{constructor(e){this.x=e,this.round=0,this.past=[],this.used=0,this.best=0,this.helped=!1,this.warPast=[],this.hearts=t9,this.won=[],this.quests=[],this.step=0,this.world=-1,this.busy=!1,this.id=0,this.line={d:``,s:``},this.idle=0,this.misses=0,this.top=J(`div.bar.top.say`),this.bottom=J(`div.bar.bottom`),this.dock=J(`div.dock`),this.mine=()=>!!this.stop&&!this.busy}get state(){return{stop:this.stop?.id,round:this.round,busy:this.busy,pos:this.pos,war:this.war,hearts:this.hearts,won:this.won,fen:this.stop?.kind===`quest`?this.c?.fen():this.game?.fen,step:this.step}}say(e,t=``){this.line=h5(typeof e==`string`?m5(e):e,t),this.paintTop(!0),g5(this.line)}paintTop(e=!1){this.top.replaceChildren(r9(),J(`p`,{role:`status`},this.line.d)),e&&(this.top.classList.remove(`pop`),this.top.offsetWidth,this.top.classList.add(`pop`))}wait(){clearTimeout(this.idle);let e=this.id;this.idle=window.setTimeout(()=>{e===this.id&&this.mine()&&this.say(`idle`)},25e3)}map(e=this.world){this.leave();let{hud:t,view:n}=this.x;n.items(),n.mark({}),n.sync(new mb().chess),n.home();let r=t5.findIndex(e=>!q.adv.stars[e.id]);r<0&&(r=t5.length-1),e<0&&(e=e5.findIndex(e=>e.stops.includes(t5[r]))),this.world=e;let i=e5[e],a=i9(),o=t5.indexOf(i.stops[0]),s=J(`nav.worldtabs`,{"aria-label":`Worlds`},...e5.map((t,n)=>{let r=a9(t5.indexOf(t.stops[0])),i=Y(`tab`+(n===e?` here`:``)+(r?``:` shut`),[r?J(`b`,{},String(n+1)):dx.lock(),J(`span`,{},t.name)],()=>{n!==e&&this.map(n)});return n===e&&i.setAttribute(`aria-current`,`true`),i})),c=i.stops.map((e,t)=>{let n=o+t,i=q.adv.stars[e.id]??0,a=a9(n);return J(`li`,{},Y(`node`+(a?``:` shut`)+(n===r?` now`:``)+(e.boss?` boss`:``),[J(`span.disc`,{},a?lx(e.face,e.boss?`b`:`w`):dx.lock()),J(`span.tag`,{},J(`strong`,{},e.name),J(`small`,{},e.game),u9(i))],()=>{a?this.begin(n):(tx(`no`),gx(`Finish the stop before this one first.`))},`${e.name}, ${e.game}. ${a?`${i} of 3 stars`:`Locked`}`))});t.replaceChildren(J(`main.map`,{},J(`header`,{},Y(`round`,dx.close(),()=>this.back(),`Home`),px(`small`,!0),J(`div`,{},J(`h1`,{},i.name),J(`p`,{},J(`i.st`,{},dx.star()),` ${a} of ${t5.length*3} stars`))),s,J(`ol.path`,{},...c))),t.querySelector(`.now`)?.scrollIntoView({block:`center`})}leave(){this.id++,clearTimeout(this.idle),this.x.engine.cancel(),v5(),this.stop=void 0,this.busy=!1,this.x.view.finish(),this.x.view.hot.clear()}begin(e){this.leave();let t=this.stop=t5[e];this.world=e5.findIndex(e=>e.stops.includes(t)),this.round=0,this.used=this.best=0,this.helped=!1;let{hud:n,view:r,stage:i}=this.x;n.replaceChildren(this.top,i,this.bottom,this.dock),r.setFlat(!1),r.setSide(`w`,0),r.items(),r.mark({}),this.x.shown(),r.board(),t.kind===`solo`?this.setRound():t.kind===`war`?this.setWar():t.kind===`quest`?this.setQuests():this.setBoss()}intro(e){this.say({d:e,s:y5[e]??e})}get d(){return this.stop.rounds[this.round]}setRound(){this.pos=e7(this.d),this.past=[],this.hintAt=void 0,this.misses=0,this.best+=c7(this.d,this.pos).length,this.drawSolo(!0),this.intro(this.d.say),this.wait()}board(){let e=new pb(`8/8/8/8/8/8/8/8 w - - 0 1`,{skipValidation:!0}),t=this.d;e.put({type:t.piece===`p`&&this.pos.at[1]===`8`?`q`:t.piece,color:`w`},this.pos.at);for(let[n,r]of t7(t,this.pos))e.put({type:r,color:`b`},n);return e}drawSolo(e=!1){let{view:t}=this.x,n=this.d;t.sync(this.board(),e),t.items({stars:n7(n,this.pos),rocks:n.rocks,flag:n.flag}),this.markSolo(),this.paint()}markSolo(){let e=a7(this.d,this.pos),t=e.filter(e=>!e.guarded),{view:n}=this.x;n.hot=new Set(e.map(e=>e.to)),n.mark({selected:this.pos.at,targets:t,danger:e.filter(e=>e.guarded).map(e=>e.to),hint:this.hintAt?[this.hintAt]:void 0})}async goSolo(e,t=!1){let n=a7(this.d,this.pos).find(t=>t.to===e),{view:r}=this.x;if(!n||n.guarded){if(t&&r.settle(this.pos.at),e===this.pos.at)return;tx(n?`oops`:`no`),this.say(n?`guarded`:`cannot`),this.wait();return}let i=this.id,a=this.d,o=this.pos;this.past.push(o),this.used++,this.hintAt=void 0,this.busy=!0,this.pos=o7(a,o,e),r.mark({}),r.hot.clear();let s=this.pos.stars!==o.stars;if(await r.play(d9(o.at,e,a.piece,n.capture?a.foes.find(t=>t[0]===e)[1]:void 0),this.board(),t),i!==this.id)return;if(s&&(tx(`star`),r.sparkleAt(e,34)),this.busy=!1,this.drawSolo(),s7(a,this.pos)){this.busy=!0,a.piece===`p`&&(tx(`promote`),r.sparkleAt(e,60));let t=this.round===this.stop.rounds.length-1;if(t||this.say(a.piece===`p`?`promote`:`round`),r.mark({}),r.hot.clear(),await l9(t?700:1700),i!==this.id)return;this.busy=!1,t?this.finish(l7(this.used,this.best,this.helped)):(this.round++,this.setRound());return}let c=c7(a,this.pos);c?s||n.capture?this.say(s?`star`:`took`):++this.misses===4&&(this.hintAt=c[0],this.say(`help`),this.markSolo()):(tx(`oops`),this.say(`stuck`)),this.wait()}warBoard(){let e=new pb(`8/8/8/8/8/8/8/8 w - - 0 1`,{skipValidation:!0});for(let t of[`w`,`b`])for(let n of this.war[t])e.put({type:(t===`w`?n>>3==7:!(n>>3))?`q`:`p`,color:t},d7(n));return e}setWar(){this.war=u7(),this.warPast=[],this.sel=void 0,this.x.view.sync(this.warBoard(),!0),this.markWar(),this.paint(),this.intro(this.stop.hello),this.wait()}markWar(e){let t=this.sel?p7(this.war).filter(e=>d7(e.from)===this.sel):[],{view:n}=this.x;n.hot=new Set(t.map(e=>d7(e.to))),n.mark({selected:this.sel,targets:t.map(e=>({to:d7(e.to),capture:e.take})),hint:e})}async goWar(e,t=!1){let n=this.id,{view:r}=this.x,i=this.war.turn;if(i===`w`&&this.warPast.push(this.war),this.busy=!0,this.sel=void 0,this.war=m7(this.war,e),r.mark({}),r.hot.clear(),r.lift(),await r.play(d9(d7(e.from),d7(e.to),`p`,e.take?`p`:void 0,i),this.warBoard(),t),n!==this.id)return;this.paint();let a=h7(this.war);if(a){if(a===`w`&&(tx(`promote`),r.celebrate(`w`)),await l9(1300),n!==this.id)return;this.busy=!1,a===`w`?this.finish(Math.max(1,(this.war.w.length>=4?3:this.war.w.length>=2?2:1)-!!this.helped)):this.fail(a===`draw`)}else{if(i===`w`){if(e.take&&this.say(`took`),await l9(450),n!==this.id)return;let t=q.adv.fails.war??0;return this.goWar(v7(this.war,Math.max(.1,.55-t*.15),2))}this.busy=!1,e.take&&this.say(`lostPiece`),this.markWar(),this.wait()}}setBoss(){this.game=new mb(this.stop.fen??`r1b1k1n1/1ppppp2/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ - 0 1`),this.hearts=t9,this.won=[],this.sel=void 0,this.x.view.sync(this.game.chess,!0),this.markBoss(),this.paint(),this.intro(this.stop.hello),this.wait()}markBoss(e){let t=this.sel?this.game.legalFrom(this.sel):[],n=this.game.last,r=this.game.status(),{view:i}=this.x;i.hot=new Set(t.map(e=>e.to)),i.mark({last:n&&[n.from,n.to],selected:this.sel,targets:[...new Map(t.map(e=>[e.to,{to:e.to,capture:!!e.captured}])).values()],check:r.check?this.game.kingSquare(r.turn):void 0,hint:e??(this.sel?void 0:n9.flatMap(e=>this.game.ply<1&&this.stop.kind===`boss`?this.game.chess.findPiece({type:e,color:`b`}):[]))})}async goBoss(e,t,n=!1,r){let i=this.id,{view:a,engine:o}=this.x,s=this.game.move(e,t,r??(this.game.needsPromotion(e,t)?`q`:void 0));if(!s||(this.sel=void 0,this.busy=!0,a.mark({last:[e,t]}),a.hot.clear(),a.lift(),await a.play(s,this.game.chess,n),i!==this.id))return;let c=this.stop.kind;c===`boss`&&s.color===`w`&&s.captured&&n9.includes(s.captured)?(this.won.push(s.captured),tx(`star`),a.sparkleAt(t,50),this.say(`took`)):c===`duel`&&s.color===`w`&&s.captured&&s.captured!==`p`?this.say(`took`):s.promotion&&s.color===`w`&&(tx(`promote`),this.say(`promote`)),s.color===`b`&&s.captured&&s.captured!==`p`&&(this.hearts--,tx(`oops`),this.say(`lostPiece`));let l=this.game.status();l.check&&tx(`check`),l.check&&!l.over&&!(s.captured&&s.captured!==`p`)&&this.say(l.turn===`w`?`check`:`gaveCheck`),this.paint(),this.markBoss();let u=c===`boss`,d=u&&this.won.length>=3||l.winner===`w`,f=u&&this.hearts<=0||l.winner===`b`;if(l.reason===`stalemate`&&this.say(`stale`),d||f||l.over){if(a.hot.clear(),d&&(tx(`win`),a.celebrate(`w`)),await l9(d?2200:l.over?2400:1200),i!==this.id)return;this.busy=!1,d?this.finish(this.rate()):this.fail(!f)}else if(this.game.turn===`w`)this.busy=!1,this.markBoss(),this.wait();else try{let e=q.adv.fails[this.stop.id]??0,t=hb[c===`duel`?Math.max(0,(this.stop.level??2)-e):0],n=c===`mate`&&e<2?{...t,depth:8,multipv:1}:{...t,slip:Math.min(.9,t.slip+(c===`boss`?e*.12:0))},r=performance.now(),a=await o.analyse(this.game.fen,n);if(i!==this.id)return;let s=yb(this.game.chess,a,n);if(await l9(Math.max(0,600-(performance.now()-r))),i!==this.id)return;await this.goBoss(s.slice(0,2),s.slice(2,4),!1,s[4])}catch(e){if(console.error(e),i===this.id){let e=this.game.chess.moves({verbose:!0}),t=e[Math.floor(Math.random()*e.length)];await this.goBoss(t.from,t.to,!1,t.promotion)}}}get myMoves(){return Math.ceil(this.game.ply/2)}rate(){let e=this.stop,t=this.myMoves,n=e.kind===`boss`?this.hearts:e.kind===`mate`?t<=e.par[0]?3:t<=e.par[1]?2:1:t<=45?3:2;return Math.max(1,Math.min(3,n)-+!!this.helped)}setQuests(){let e=this.stop;this.quests=C7(e.goal,e.n,(q.adv.stars[e.id]??0)>1?.7:0),this.setQuest()}async setQuest(){let e=this.id,{view:t}=this.x,n=this.stop,r=this.quests[this.round];if(this.step=0,this.misses=0,this.sel=void 0,this.hintNow=void 0,this.c=w7(n.goal,r),t.hot.clear(),t.mark({}),t.lift(),this.paint(),n.goal===`passant`){if(this.busy=!0,t.sync(new pb(r[0]),!0),this.intro(n.hello),await l9(1100),e!==this.id||(await t.play(this.c.history({verbose:!0})[0],this.c),e!==this.id))return;this.busy=!1}else t.sync(this.c,!0),this.round||this.intro(n.hello);this.markQuest(),this.wait()}markQuest(e){let t=this.sel?this.c.moves({square:this.sel,verbose:!0}):[],n=this.c.history({verbose:!0}).at(-1),{view:r}=this.x;r.hot=new Set(t.map(e=>e.to)),r.mark({selected:this.sel,last:n&&[n.from,n.to],targets:[...new Map(t.map(e=>[e.to,{to:e.to,capture:!!e.captured}])).values()],check:this.c.isCheck()?this.c.findPiece({type:`k`,color:this.c.turn()})[0]:void 0,hint:e})}async goQuest(e,t,n=!1){let r=this.id,{view:i}=this.x,a=this.stop,o=this.quests[this.round],s=T7(this.c,e+t),c=E7(a.goal,o,s,this.c,this.step);if(this.sel=void 0,this.busy=!0,i.mark({last:[e,t]}),i.hot.clear(),i.lift(),await i.play(s,this.c,n),r!==this.id)return;if(!c.ok){if(tx(`oops`),this.used++,this.misses++,this.say(`notyet`),await l9(850),r!==this.id)return;this.c.undo(),i.sync(this.c),this.busy=!1,this.markQuest(this.misses>=3?[e9(a.goal,o,this.c,this.step)[0]]:void 0),this.wait();return}if(s.promotion&&tx(`promote`),!c.done){if(this.say(`second`),await l9(700),r!==this.id||(await i.play(T7(this.c,c.reply),this.c),r!==this.id))return;this.step++,this.misses=0,this.busy=!1,this.markQuest(),this.wait();return}tx(`star`),i.sparkleAt(t,40);let l=this.round===this.quests.length-1,u=new pb(this.c.fen().replace(/ b .*/,` w - - 0 1`),{skipValidation:!0}).moves({square:t,verbose:!0}).filter(e=>e.captured&&e.captured!==`p`).map(e=>e.to);if(i.mark({last:[e,t],hint:[`fork`,`skewer`,`pin`,`check`].includes(a.goal)?u:void 0}),this.say(a.goal===`free`?`took`:a.goal===`promote`?`promote`:a.goal===`castle`?`castle`:`round`),await l9(1700),r===this.id){if(this.busy=!1,l){let e=this.quests.length;this.finish(this.used<=1?3:this.used<=e?2:1)}else this.round++,this.setQuest()}}finish(e){let t=this.stop,n=t5.indexOf(t),r=sx.filter(o9);q.adv.stars[t.id]=Math.max(e,q.adv.stars[t.id]??0),q.adv.fails[t.id]=0;let i=sx.find(e=>o9(e)&&!r.includes(e));i&&(q.adv.crown=i.id),r8(),[`boss`,`mate`,`duel`].includes(t.kind)||tx(`win`),this.card(h5(m5(`won`)),e,t.id===`keeper`?`The Legend crown is on your photo, and a new world is open: Star Galaxy!`:i?`New ${i.name} crown! It is on your photo now.`:t.learn,n+1<t5.length?Y(`primary`,t.boss?`Next world: ${e5[this.world+1].name}`:`Next: ${t5[n+1].name}`,()=>t.boss?this.map(this.world+1):this.begin(n+1)):Y(`primary`,`See the map`,()=>this.map()),t.boss)}fail(e){let t=this.stop;q.adv.fails[t.id]=(q.adv.fails[t.id]??0)+1,r8(),tx(e?`draw`:`lose`);let n=t5.indexOf(t);this.card(h5(m5(e?`draw`:`lost`)),0,t.learn,Y(`primary`,`Try again`,()=>this.begin(n)))}card(e,t,n,r,i){yx(),g5(e),clearTimeout(this.idle),this.busy=!0;let a=t5.indexOf(this.stop),{hud:o,view:s}=this.x;if(s.mark({}),s.hot.clear(),o.append(J(`div.endcard`,{role:`dialog`,"aria-label":e.d},t?px(`big`,!0):r9(`mid`),J(`h2`,{},e.d),t?u9(t,!0):null,i&&J(`p.news`,{},i),J(`p`,{},n),J(`div.stack`,{},r,J(`div.row`,{},t?Y(`secondary`,`Play again`,()=>this.begin(a)):null,Y(`secondary`,`Map`,()=>this.map()))))),t)for(let e=0;e<t;e++)setTimeout(()=>tx(`star`),500+e*260)}paint(){let e=this.stop,t=[px(`small`)],n=(e,t)=>J(`span.count`,{},...Array.from({length:e},(e,n)=>J(n<t?`i.on`:`i`,{},dx.star())));if(e.kind===`solo`){let r=this.d,i=r.stars?.length??0,a=r.raid?r.foes.length:0;t.push(J(`div.who`,{},J(`strong`,{},e.game),J(`small`,{},`Round ${this.round+1} of ${e.rounds.length}`)),i?n(i,i-n7(r,this.pos).length):a?n(a,a-t7(r,this.pos).length):J(`span.count`,{},`Reach the flag`))}e.kind===`war`&&t.push(J(`div.who`,{},J(`strong`,{},e.name),J(`small`,{},`Reach the far side first`)),J(`span.count`,{},lx(`p`,`w`),String(this.war.w.length),lx(`p`,`b`),String(this.war.b.length))),e.kind===`boss`&&t.push(J(`div.who`,{},J(`strong`,{},`Catch all three`),J(`span.hearts`,{"aria-label":`${this.hearts} hearts left`},...Array.from({length:t9},(e,t)=>J(t<this.hearts?`i.on`:`i`,{},dx.heart())))),J(`span.count.prizes`,{},...n9.map(e=>J(this.won.includes(e)?`i.on`:`i`,{},lx(e,`b`))))),e.kind===`quest`&&t.push(J(`div.who`,{},J(`strong`,{},e.name),J(`small`,{},e.game)),n(this.quests.length,this.round)),e.kind===`mate`&&t.push(J(`div.who`,{},J(`strong`,{},e.name),J(`small`,{},`Checkmate him`)),J(`span.count`,{},`Move ${this.myMoves+1}`)),e.kind===`duel`&&t.push(J(`div.who`,{},J(`strong`,{},e.name),J(`small`,{},`Checkmate him to win`)),J(`span.count.took`,{},...this.game.captured(`b`).filter(e=>e!==`p`).map(e=>lx(e,`b`)))),this.bottom.replaceChildren(...t),this.bottom.classList.add(`active`);let r=(e,t,n,r=!1)=>{let i=Y(``,[e,J(`span`,{},t)],n);return i.disabled=r,i},i=e.kind===`solo`?this.past.length:e.kind===`war`?this.warPast.length:e.kind===`quest`?0:this.game.ply;this.dock.replaceChildren(e.kind===`quest`?``:r(dx.undo(),`Undo`,()=>this.undo(),!i),r(dx.hint(),`Hint`,()=>void this.hint()),d5()?r(dx.sound(),`Repeat`,()=>g5(this.line)):``,r(dx.map(),`Map`,()=>this.map()))}undo(){if(!this.mine())return;let e=this.stop.kind;if(e===`solo`)this.pos=this.past.pop(),this.used--,this.hintAt=void 0,this.drawSolo();else if(e===`war`)this.war=this.warPast.pop(),this.sel=void 0,this.x.view.sync(this.warBoard()),this.markWar(),this.paint();else{this.helped=!0,this.game.undo(2);let e=this.game.chess.history({verbose:!0});this.won=e.filter(e=>e.color===`w`&&e.captured&&n9.includes(e.captured)).map(e=>e.captured),this.hearts=t9-e.filter(e=>e.color===`b`&&e.captured&&e.captured!==`p`).length,this.sel=void 0,this.x.view.sync(this.game.chess),this.markBoss(),this.paint()}this.wait()}async hint(){if(!this.mine())return;let e=this.stop.kind,t=this.id;if(e===`solo`){let e=c7(this.d,this.pos);if(!e){this.say(`stuck`);return}this.helped=!0,this.hintAt=e[0],this.say(`help`),this.markSolo()}else if(e===`war`){this.helped=!0;let e=v7(this.war,1,4);this.sel=void 0,this.markWar(this.hintNow=[d7(e.from),d7(e.to)]),this.say(`help`)}else if(e===`quest`){let e=e9(this.stop.goal,this.quests[this.round],this.c,this.step);this.used++,this.sel=void 0,this.say(this.misses++?`hint3`:`hint2`),this.markQuest(this.hintNow=this.misses>1?e:[e[0]])}else{this.busy=!0;let e=this.game.ply;try{let n=(await this.x.engine.analyse(this.game.fen,{depth:10,multipv:1,movetime:700}))[0]?.move;if(t!==this.id||e!==this.game.ply||(this.busy=!1,!n))return;this.helped=!0,this.sel=void 0,this.markBoss(this.hintNow=[n.slice(0,2),n.slice(2,4)]),this.say(`help`)}catch{t===this.id&&(this.busy=!1)}}this.wait()}tap(e){if(!e||!this.mine())return;let t=this.stop.kind;t===`solo`?e!==this.pos.at&&this.goSolo(e):this.sel&&this.sel!==e&&this.send(this.sel,e,!1)||(this.own(e)&&e!==this.sel?(this.sel=e,tx(`pick`)):(this.sel&&t!==`war`&&(t===`quest`?this.c.isCheck():this.game.status().check)&&gx(`Your king is in check. Save him first.`),this.sel=void 0),this.x.view.lift(this.sel),this.remark())}remark(){let e=this.stop.kind;e===`war`?this.markWar():e===`quest`?this.markQuest():this.markBoss()}send(e,t,n){if(this.stop.kind===`war`){let r=p7(this.war).find(n=>d7(n.from)===e&&d7(n.to)===t);return r&&this.goWar(r,n),!!r}if(this.stop.kind===`quest`){let r=this.c.moves({square:e,verbose:!0}).some(e=>e.to===t);return r&&this.goQuest(e,t,n),r}let r=this.game.legalFrom(e).some(e=>e.to===t);return r&&this.goBoss(e,t,n),r}own(e){if(!this.mine())return!1;let t=this.stop.kind;return t===`solo`?e===this.pos.at:t===`war`?this.war.w.includes(f7(e)):(t===`quest`?this.c:this.game.chess).get(e)?.color===`w`}drag(e){return this.own(e)?(tx(`pick`),this.stop.kind!==`solo`&&(this.sel=e,this.remark()),!0):!1}drop(e,t){let{view:n}=this.x;!t||t===e||!this.mine()?n.settle(e):this.stop.kind===`solo`?this.goSolo(t,!0):this.send(e,t,!0)||(n.settle(e),tx(`no`))}back(){this.stop?this.map():(this.world=-1,this.x.home())}},l9=e=>new Promise(t=>setTimeout(t,e)),u9=(e,t=!1)=>J(t?`span.stars.big`:`span.stars`,{"aria-hidden":`true`},...[0,1,2].map(t=>J(t<e?`i.on`:`i`,{},dx.star()))),d9=(e,t,n,r,i=`w`)=>{let a=()=>!1;return{from:e,to:t,piece:n,color:i,captured:r,isEnPassant:a,isKingsideCastle:a,isQueensideCastle:a}},f9={great:{name:`Great move`,mark:`!`,color:`#4fc3ff`},best:{name:`Best move`,mark:`★`,color:`#5fe08a`},good:{name:`Good move`,mark:`✓`,color:`#a8d88a`},slip:{name:`Small slip`,mark:`?!`,color:`#ffd84d`},mistake:{name:`Mistake`,mark:`?`,color:`#ff9f45`},blunder:{name:`Big mistake`,mark:`??`,color:`#ff5d6c`}},p9=9e4,m9={p:`pawn`,n:`knight`,b:`bishop`,r:`rook`,q:`queen`,k:`king`},h9={p:1,n:3,b:3,r:5,q:9,k:0},g9=e=>1/(1+Math.exp(-.00368*Math.max(-1500,Math.min(1500,e)))),_9=e=>e.isCheckmate()?[{move:``,cp:-1e5}]:e.isGameOver()?[{move:``,cp:0}]:void 0;function v9(e,t){let n=new mb(t),r=[n.fen];for(let t of e)n.moveUci(t),r.push(n.fen);return r}function y9(e,t,n,r){let i=new pb(e),a=i.turn(),o=i.move({from:t.slice(0,2),to:t.slice(2,4),promotion:t[4]}),s=n[0]??{move:t,cp:-(r[0]?.cp??0)},c=-(r[0]?.cp??0),l=s.move===t,u=l||o.san.endsWith(`#`)?0:Math.max(0,g9(s.cp)-g9(c)),d=n.find(e=>e.move!==s.move),f=!!d&&g9(s.cp)-g9(d.cp)>=.2,p=s.cp>p9&&c<p9,m=c<-9e4&&s.cp>-9e4,h=l||o.san.endsWith(`#`)?f&&g9(c)>.35?`great`:`best`:u<.05?`good`:u<.1?`slip`:u<.2?`mistake`:`blunder`;m?h=`blunder`:p&&(h===`good`||h===`slip`)&&(h=g9(c)>.95?`slip`:`mistake`);let g={san:o.san,uci:t,color:a,grade:h,drop:u,why:``,white:g9(a===`w`?c:-c)};if(l)return g.why=o.san.endsWith(`#`)?`Checkmate! It does not get better than this.`:h===`great`?`The only move that keeps everything together. Well found!`:`The computer would play this too.`,g;if(o.san.endsWith(`#`))return g.why=`Checkmate! It does not get better than this.`,g;h===`good`&&(g.why=`A sound move.`);let _=new pb(e);try{let e=_.move({from:s.move.slice(0,2),to:s.move.slice(2,4),promotion:s.move[4]});if(g.best=s.move,g.bestSan=e.san,h!==`good`){let t=r[0]?.move&&i.get(r[0].move.slice(2,4)),n=t&&t.color===a&&h9[t.type]>=3?t.type:void 0;g.why=m?`This lets the other side force checkmate.`:p?_.isCheckmate()?`There was a checkmate in one here!`:`There was a forced checkmate here.`:n?`Now your ${m9[n]} can be taken.`:e.captured&&h9[e.captured]>=3?`You could have taken the ${m9[e.captured]}.`:_.isCheck()?`A check was stronger here.`:e.captured===`p`?`A free pawn was waiting.`:e.isKingsideCastle()||e.isQueensideCastle()?`Castling first was safer for the king.`:`Another move kept more of your chances.`}}catch{}return g}function b9(e,t){let n=e.filter(e=>e.color===t);return n.length?Math.round(n.reduce((e,t)=>e+Math.max(0,Math.min(100,103.17*Math.exp(-4.354*t.drop)-3.17)),0)/n.length):100}var x9=e=>e.grade===`slip`||e.grade===`mistake`||e.grade===`blunder`,S9=0,C9=()=>{S9++,delete document.body.dataset.review};async function w9(e,t){let n=++S9,r=v9(e.moves,e.fen),i=[],a=[],o=e.moves.length,s=()=>n===S9,c=0,l=0,u=!1,d=!1;document.body.dataset.review=`1`;let f=e.human,p=f===`w`?`b`:`w`,m=J(`div.chart`,{role:`img`}),h=J(`div.score`),g=J(`div.bar.top.rev`,{},h,m),_=J(`div.why`,{role:`status`}),v=J(`div.bar.bottom.rev`,{},_),y=J(`div.dock`);t.hud.replaceChildren(g,t.stage,v,y),t.view.finish(),t.view.hot.clear(),t.view.setFlat(!1),t.view.setSide(f,0),t.layout(),t.view.sync(new pb(r[0])),t.view.board();let b=()=>i.map((e,t)=>({s:e,i:t})).filter(t=>t.s&&x9(t.s)&&(!e.ai||t.s.color===f));function x(){let n=c?i[c-1]:void 0,a=i.filter(Boolean),s=Math.round(m.clientWidth)||300,d=e=>e/Math.max(1,o)*s,g=e=>44-(f===`w`?e:1-e)*42,v=[`0,${g(.5)}`,...a.map((e,t)=>`${d(t+1).toFixed(1)},${g(e.white).toFixed(1)}`)];if(m.replaceChildren(cx(`<path d="M0 46L${v.join(`L`)}L${d(l)} 46Z" fill="var(--accent)" opacity=".28"/><path d="M0 23H${s}" stroke="#fff4" stroke-dasharray="3 4"/><path d="M${v.join(`L`)}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>${b().map(e=>`<circle cx="${d(e.i+1)}" cy="${g(e.s.white)}" r="4.2" fill="${f9[e.s.grade].color}"/>`).join(``)}<path d="M${d(c)} 0V46" stroke="#fff" stroke-width="2"/>`,`0 0 ${s} 46`)),m.firstElementChild.setAttribute(`preserveAspectRatio`,`none`),m.setAttribute(`aria-label`,`Your chances through the game`),h.replaceChildren(J(`b`,{},l<o?`${Math.round(l/o*100)}%`:`${b9(a,f)}%`),J(`small`,{},l<o?`Checking`:`Accuracy`)),c){let t=`${Math.ceil((c+ +!!e.fen?.includes(` b `))/2)}${new pb(r[c-1]).turn()===`w`?`.`:`…`} `,i=n&&f9[n.grade],a=i&&J(`span.grade`,{},`${i.mark} ${i.name}`);a&&a.style.setProperty(`--g`,i.color),_.replaceChildren(J(`strong`,{},t+(n?.san??`…`),a),J(`p`,{},n?(e.ai&&n.color!==f&&x9(n)?`The computer slipped here.`:n.why)+(n.bestSan&&x9(n)?` Better: ${n.bestSan}.`:``):`Checking this move…`))}else{let t=e=>a.filter(t=>t.color===f&&e.includes(t.grade)).length;_.replaceChildren(J(`strong`,{},l<o?`Looking at your game…`:`${e.names[f]} ${b9(a,f)}%, ${e.names[p]} ${b9(a,p)}%`),J(`p`,{},l<o?`You can already step through it.`:`${t([`great`,`best`,`good`])} good moves, ${t([`slip`])} small ${t([`slip`])===1?`slip`:`slips`}, ${t([`mistake`,`blunder`])} ${t([`mistake`,`blunder`])===1?`mistake`:`mistakes`}.`))}let x=(e,t,n,r=!1)=>{let i=Y(``,[e,J(`span`,{},t)],n);return i.disabled=r,i},T=b().find(e=>e.i+1>c),E=!!n?.best&&x9(n);y.replaceChildren(x(dx.back(),`Back`,()=>w(c-1),c===0),x(dx.next(),`Next`,()=>w(c+1),c===o),E?x(dx.hint(),u?`Hide`:`Better`,()=>{u=!u,C()}):x(dx.jump(),`Mistake`,()=>T&&w(T.i+1),!T),E&&(!e.ai||n.color===f)?x(dx.undo(),`Try it`,()=>t.retry(e.moves.slice(0,c-1),n.color)):x(dx.close(),`Close`,t.close)),S()}function S(){let n=c?i[c-1]:void 0,a=c?e.moves[c-1]:``,o=new pb(r[c]);t.view.mark(u&&n?.best?{hint:[n.best.slice(0,2),n.best.slice(2,4)]}:{last:a?[a.slice(0,2),a.slice(2,4)]:void 0,check:o.isCheck()?o.findPiece({type:`k`,color:o.turn()})[0]:void 0,danger:n&&(n.grade===`blunder`||n.grade===`mistake`)?[a.slice(2,4)]:void 0})}async function C(){let e=i[c-1],n=c;if(t.view.finish(),t.view.sync(new pb(r[u?c-1:c])),x(),!u||(await new Promise(e=>setTimeout(e,550)),!s()||c!==n||!u))return;let a=new mb(r[c-1]),o=a.moveUci(e.best);o&&await t.view.play(o,a.chess)}function w(n){if((n=Math.max(0,Math.min(o,n)))===c)return;let a=n===c+1&&!u&&!d;u=!1,t.view.finish(),c=n,x();let l=c;if(a){let n=new mb(r[c-1]),a=n.moveUci(e.moves[c-1]);a&&(d=!0,t.view.play(a,n.chess).then(()=>{d=!1,s()&&c===l&&!u&&(S(),i[c-1]?.grade===`great`&&(tx(`star`),t.view.sparkleAt(a.to,40)))}))}else t.view.sync(new pb(r[c]))}m.onpointerdown=e=>{let t=m.getBoundingClientRect();w(Math.round((e.clientX-t.left)/t.width*o))},x();let T=async e=>_9(new pb(r[e]))??t.engine.analyse(r[e],{depth:13,multipv:2,movetime:Math.max(160,Math.min(450,24e3/o))});try{a[0]=await T(0);for(let t=0;t<o;t++){if(!s()||(a[t+1]=await T(t+1),!s()))return;i[t]=y9(r[t],e.moves[t],a[t],a[t+1]),l=t+1,u||x()}}catch(e){console.error(e),s()&&_.replaceChildren(J(`strong`,{},`The review stopped`),J(`p`,{},`Close it and open it again.`))}}var T9={p:1,n:3,b:3,r:5,q:9,k:0},E9={p:`goPawn`,n:`goKnight`,b:`goBishop`,r:`goRook`,q:`goQueen`,k:`goKing`},eS=e=>e.board().flat().reduce((e,t)=>e+(t&&t.type!==`p`?T9[t.type]:0),0),tS=e=>e>250?`lead`:e<-250?`behind`:`tight`;function nS(e,t,n=0){let{move:r,chess:i,mine:a}=e,o=i.isCheck(),s=r.captured,c=!!s&&!!e.before?.captured&&e.before.to===r.to&&Math.abs(T9[s]-T9[e.before.captured])<=1&&T9[s]>=3,l=e=>({e,big:!0}),u=t===`full`?2:4,d=n=>t!==`limited`&&e.since>=u?{e:n,big:!1}:void 0,f=t=>!e.said.has(t)&&(e.said.add(t),!0);if(a){if(r.promotion)return l(`promote`);if(s===`q`&&!c)return l(`bigQueen`);if(s===`r`&&!c)return l(`bigRook`);if(e.helped&&e.came)return l(`comeback`);if(e.helped&&e.praise)return l(`great`);if(r.isKingsideCastle()||r.isQueensideCastle())return t===`limited`?void 0:l(`castle`)}else if(o)return l(`check`);if(t!==`limited`){if(c)return d(`trade`);if(a&&o)return d(e.helped&&(e.score??0)>900?`hunt`:`gaveCheck`);if(s&&s!==`p`)return d(a?`took`:`lostPiece`);if(!(e.since<u)){if(a&&e.helped&&e.good>=3&&e.good%3==0)return d(`streak`);if(a&&r.piece===`p`&&/[67]/.test(r.to[1])&&r.color===`w`==r.to[1]>`5`&&f(`race`+r.to[0]))return d(`race`);if(eS(i)<=26&&f(`endgame`))return d(`endgame`);if(a&&e.helped&&e.score!==void 0&&i.moveNumber()>=8){let t=tS(e.score);if(f(t+Math.floor(i.moveNumber()/12)))return d(t)}if(t===`full`)return n<(a?.7:.45)?d(a?E9[r.piece]:`foe`):void 0;if(a&&e.helped&&e.fine&&e.since>=9)return d(`good`)}}}function rS(e){let t=J(`input`,{type:`file`,accept:`image/*`,hidden:!0});document.body.append(t),t.addEventListener(`cancel`,()=>t.remove()),t.onchange=async()=>{let n=t.files?.[0],r;if(t.remove(),n){try{r=await createImageBitmap(n,{imageOrientation:`from-image`})}catch{gx(`That file could not be opened as a photo.`);return}iS(r,e)}},t.click()}function iS(e,t){let n=J(`canvas.crop`,{width:640,height:640}),r=n.getContext(`2d`),i=640/Math.min(e.width,e.height),a=i,o=320,s=320,c=()=>{let t=e.width*a/2,n=e.height*a/2;o=Math.min(t,Math.max(640-t,o)),s=Math.min(n,Math.max(640-n,s))},l=()=>{c(),r.drawImage(e,o-e.width*a/2,s-e.height*a/2,e.width*a,e.height*a)},u=(e,t=320,n=320)=>{e=Math.min(i*8,Math.max(i,e)),o=t+(o-t)*e/a,s=n+(s-n)*e/a,a=e,d.value=String(Math.log2(a/i)),l()},d=J(`input`,{type:`range`,min:`0`,max:`3`,step:`.01`,value:`0`,"aria-label":`Zoom`});d.oninput=()=>u(i*2**d.value);let f=new Map,p=e=>{let t=n.getBoundingClientRect();return[(e.clientX-t.left)/t.width*640,(e.clientY-t.top)/t.height*640]};n.onpointerdown=e=>{n.setPointerCapture(e.pointerId),f.set(e.pointerId,p(e))},n.onpointerup=n.onpointercancel=e=>{f.delete(e.pointerId)},n.onpointermove=e=>{let t=f.get(e.pointerId);if(!t)return;let n=p(e),r=[...f].find(([t])=>t!==e.pointerId)?.[1];r?u(a*Math.hypot(n[0]-r[0],n[1]-r[1])/Math.max(1,Math.hypot(t[0]-r[0],t[1]-r[1])),r[0],r[1]):(o+=n[0]-t[0],s+=n[1]-t[1],l()),f.set(e.pointerId,n)},l();let m=mx(`Move and zoom`,[J(`p.hint`,{},`Drag to move. Pinch or use the slider to zoom.`),J(`div.cropbox`,{},n),d,Y(`primary`,`Use this photo`,()=>{let e=q.photo;q.photo=n.toDataURL(`image/jpeg`,.86),r8()?(m(),t()):(q.photo=e,gx(`No space to save the photo on this device.`))})])}var aS=13,oS=document.getElementById(`ui`),sS=new URLSearchParams(location.search);await Promise.all([`700 40px "Baloo Thambi 2"`,`40px "Yeseva One"`].map(e=>document.fonts.load(e).catch(()=>[])));var Z=new S3(document.getElementById(`gl`),sS.get(`q`)??q.quality),cS=new Tb,Q=new mb,$=null,lS=!1,uS=0,dS,fS=`home`,pS=!1,mS=null,hS=J(`div.hud`),gS=Y(`round mute`,dx.sound(),()=>{q.muted=!q.muted,r8(),f8(),_S()},`Sound`);function _S(){gS.replaceChildren(q.muted?dx.mute():dx.sound()),gS.setAttribute(`aria-pressed`,String(q.muted)),gS.setAttribute(`aria-label`,q.muted?`Sound is off`:`Sound is on`)}var vS=J(`output.fps`);setInterval(()=>{vS.hidden=!q.fps;let e=Z.info();vS.textContent=`${e.fps} fps · ${e.quality} · ${e.calls} draws · ${Math.round(e.tris/1e3)}k`},500),oS.append(hS,gS,vS),_S();function yS(e){t3(e,q.adv.stars)||(e=`royal`),q.theme=e,function(e){p8=e,v8()}(e),r8(),Z.setTheme(e),document.documentElement.dataset.theme=e,document.documentElement.style.setProperty(`--accent`,n3(e).accent)}var bS=(e,t,n,r)=>{let i=J(`div.seg`,{role:`radiogroup`,"aria-label":e});for(let[e,a]of n){let n=Y(``,a,()=>{for(let e of i.children)e.setAttribute(`aria-checked`,String(e===n));r(e)});n.setAttribute(`role`,`radio`),n.setAttribute(`aria-checked`,String(e===t)),i.append(n)}return J(`div.field`,{},J(`span.label`,{},e),i)},xS=e=>{let t=J(e3.length>5?`div.worlds.many`:`div.worlds`,{role:`radiogroup`,"aria-label":`World`});for(let n of q.kid===`girl`?[...e3].sort((e,t)=>+!!t.open-!!e.open):e3){let r=t3(n.id,q.adv.stars),i=Y(`world `+n.id+(r?``:` shut`),[J(`span.pair`,{},...r?[lx(`n`,`w`,n.id),lx(`k`,`b`,n.id)]:[dx.lock()]),J(`strong`,{},n.name)],()=>{if(!r)tx(`no`),gx(`Beat the last boss of the adventure to open this world.`);else{yS(n.id);for(let e of t.children)e.setAttribute(`aria-checked`,String(e===i));e?.()}});i.setAttribute(`role`,`radio`),i.setAttribute(`aria-checked`,String(q.theme===n.id)),t.append(i)}return t},SS=(/iPhone|iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches&&!navigator.standalone,CS=window.ChessApp,wS=()=>{fS===`home`&&!document.querySelector(`.sheet:not(.out)`)&&CS?.idle()};function TS(){q.ready?(C9(),tC.leave(),Z.items(),Z.pace(1),fS=`home`,uS++,cS.cancel(),lS=!1,dS=void 0,Z.hot.clear(),Z.mark({}),document.body.dataset.screen=`home`,Z.setFlat(!1),Z.setSide(`w`,0),Z.sync(new mb().chess,!0),Z.home(),hS.replaceChildren(J(`main.home`,{},J(`div.hello`,{},px(`big`,!0),q.pet&&J(`p.pet`,{},`Hi ${q.pet}!`),J(`h1`,{},J(`span`,{},q.name+`’s`),`Chess`),Y(`rating`,[J(`b`,{},String(q.rating)),J(`span`,{},q.rated?`${Sb(q.rating)} rank`:`My rating`)],aC,`My rating is ${q.rating}. See the ladder`)),J(`nav.play`,{},Y(`primary adventure`,[`Coach Adventure`,J(`small`,{},i9()?`${i9()} stars collected`:`Learn chess by playing`)],nC),q.game&&Y(`secondary`,[`Continue game`,J(`small`,{},q.game.mode===`ai`?`Level ${q.game.level} · ${hb[q.game.level-1].name}`:`with ${q.game.p2}`)],bC),J(`div.row`,{},Y(`secondary`,[`Play computer`,J(`small`,{},`${hb.length} levels`)],sC),Y(`secondary`,[`Two players`,J(`small`,{},`Same tablet`)],uC))),J(`section.pickworld`,{},J(`h2`,{},`Choose your world`),xS(()=>{fS===`home`&&TS()})),Y(`round gear`,dx.gear(),dC,`Sound settings`),Y(`round cups`,dx.cup(),()=>vx(e=>void cC(e),s9(()=>{fS===`home`&&TS()})),`Trophy room`))),setTimeout(wS,400)):eC()}function ES(t,n){let r=q.kid,i=q.pet,a=J(`input`,{type:`text`,value:q.name,maxLength:14,id:`nm`,autocomplete:`off`,placeholder:`Type the name`}),o=J(`input`,{type:`text`,value:i,maxLength:14,id:`pet`,autocomplete:`off`,placeholder:`Or type your own`}),s=J(`div.photo`,{},px(`mid`)),c=J(`div.seg.pets`,{role:`group`,"aria-label":`Pet name ideas`}),l=()=>c.replaceChildren(...e.filter(e=>!e.for||e.for===r).map(e=>{let t=Y(``,e.d,()=>{i=o.value=i===e.d?``:e.d,l()});return t.setAttribute(`aria-pressed`,String(e.d===i)),t}));o.oninput=()=>{i=o.value.trim(),l()},l();let u=J(`input`,{type:`number`,inputMode:`numeric`,min:`100`,max:`3000`,id:`elo`,autocomplete:`off`,placeholder:`Leave empty if new to chess`}),d=bS(`Player`,r,[[`boy`,`Boy`],[`girl`,`Girl`]],e=>{r=e,l()});return[J(`div.photorow`,{},s,J(`div`,{},Y(`secondary`,[dx.camera(),q.photo?`Change photo`:`Add a photo`],()=>rS(()=>s.replaceChildren(px(`mid`)))),J(`p.hint`,{},`You can also add it later.`))),d,J(`div.field`,{},J(`label.label`,{htmlFor:`nm`},`Name`),a),J(`div.field`,{},J(`label.label`,{htmlFor:`pet`},`Chella peru (optional)`),J(`p.hint`,{},`The loving name used at home. Leave it empty and the coach just uses the name on screen.`),c,o),q.ready?null:J(`div.field`,{},J(`label.label`,{htmlFor:`elo`},`Chess rating (optional)`),u),Y(`primary`,n,()=>{let e=a.value.trim();if(!r){gx(`Choose boy or girl first.`);return}if(!e){gx(`Type the name first.`),a.focus();return}let n=!q.ready;Object.assign(q,{name:e,pet:o.value.trim(),kid:r,ready:!0}),n&&r===`girl`&&yS(`unicorn`),n&&+u.value&&(q.rating=Math.round(Math.min(3e3,Math.max(100,+u.value))),q.level=iC().id),r8(),t()})]}function eC(){fS=`home`,document.body.dataset.screen=`home`,Z.setFlat(!1),Z.sync(new mb().chess,!0),Z.home(),hS.replaceChildren(J(`main.welcome`,{},J(`div.panel`,{},J(`h1`,{},`UV Forge Chess`),J(`h2`,{},`Who is playing?`),SS&&J(`p.install`,{},J(`b`,{},`First put the game on your ${/iPhone/.test(navigator.userAgent)?`iPhone`:`iPad`}: `),`tap Share in Safari, then Add to Home Screen. Open it from that icon and it works without internet too.`),...ES(()=>{TS(),g5(h5(m5(`hello`)))},`Start playing`),J(`p.hint`,{},`No login, no ads. The photo and names stay on this device.`),Y(`text`,`Licences`,pC))))}var tC=new c9({view:Z,engine:cS,hud:hS,stage:J(`div.stage`),home:TS,shown:()=>iT()});function nC(){uS++,cS.cancel(),lS=!1,fS=`adv`,document.body.dataset.screen=`adv`,document.body.dataset.seat=``,tC.map()}var rC=[`p`,`p`,`r`,`r`,`n`,`n`,`b`,`b`,`q`,`q`,`k`,`k`,`k`,`k`],iC=()=>hb.reduce((e,t)=>Math.abs(t.elo-q.rating)<Math.abs(e.elo-q.rating)?t:e);function aC(){let e=[],t=()=>J(`li.me`,{},px(`small`),J(`span`,{},J(`strong`,{},q.name),J(`small`,{},q.rated?`${Sb(q.rating)} rank · ${q.rated} rated ${q.rated===1?`game`:`games`}`:`Starting rating. Play to find your real one`)),J(`b`,{},String(q.rating))),n=!1;for(let r of[...hb].reverse())!n&&q.rating>=r.elo&&(e.push(t()),n=!0),e.push(J(`li`,{},J(`i`,{},lx(rC[r.id-1],`b`)),J(`span`,{},J(`strong`,{},`${r.id}. ${r.name}`),J(`small`,{},q.wins[r.id]?`${q.wins[r.id]} ${q.wins[r.id]===1?`win`:`wins`}`:r.note)),J(`b`,{},String(r.elo))));n||e.push(t());let r=J(`ol.ladder`,{},...e),i=mx(`Where you stand`,[J(`p.hint`,{},`The rating goes up when you win and down a little when you lose. Games with the coach, Undo or Hint are practice, so they don’t change it. It is this game’s own estimate, not an official chess rating.`),r,Y(`primary`,`Play level ${iC().id}, a fair match`,()=>{q.level=iC().id,i(),sC()}),q.last?Y(`secondary`,[dx.search(),`Review my last game`],()=>lC(q.last)):null]);r.querySelector(`.me`).scrollIntoView({block:`center`})}var oC=e=>q.game&&q.game.moves.length>1?()=>{let t=mx(`Start a new game?`,[J(`p`,{},`The game you were playing will be replaced.`),J(`div.row`,{},Y(`secondary`,`Keep my game`,()=>t()),Y(`primary`,`Start new`,()=>{t(),e()}))])}:e;function sC(){let e=q.level,t=q.side,n=J(`div.levels`,{role:`radiogroup`,"aria-label":`Level`});hb.forEach((t,r)=>{let i=q.wins[t.id]??0,a=Y(`level`,[lx(rC[r],`b`),J(`span`,{},J(`strong`,{},`${t.id}. ${t.name}`),J(`small`,{},`Rating ${t.elo}${i?` · ${i} ${i===1?`win`:`wins`}`:``}`))],()=>{e=t.id;for(let e of n.children)e.setAttribute(`aria-checked`,String(e===a))});a.setAttribute(`role`,`radio`),a.setAttribute(`aria-checked`,String(t.id===e)),n.append(a)});let r=n3(q.theme).side,i=mx(`Play the computer`,[n,bS(`You play`,t,[[`w`,`${r.w.name} (first)`],[`b`,r.b.name],[`r`,`Surprise me`]],e=>{t=e}),bS(`Coach`,q.coach?`y`:`n`,[[`y`,`Coach helps me`],[`n`,`Rated match, on my own`]],e=>{q.coach=e===`y`,r8()}),Y(`primary`,`Start game`,oC(()=>{q.level=e,q.side=t,i(),yC({mode:`ai`,moves:[],human:t===`r`?Math.random()<.5?`w`:`b`:t,level:e,p2:``,turn:!1,coach:q.coach,helped:q.coach})}))])}async function cC(e){hx(),C9(),tC.leave(),Z.items(),cS.cancel(),uS++;let t=uS;fS=`replay`,document.body.dataset.screen=`game`,document.body.dataset.seat=``;let n=Math.max(0,e.moves.length-6),r=mb.fromMoves(e.moves.slice(0,n),e.fen),i=()=>t===uS&&fS===`replay`,a=e=>new Promise(t=>setTimeout(t,e)),o=J(`div.who`,{},J(`strong`,{},`Checkmate against ${e.vs}`),J(`small`,{},e.day)),s=J(`div.bar.bottom.active`,{},px(`small`),o),c=J(`div.dock`,{},Y(``,[dx.undo(),J(`span`,{},`Again`)],()=>void cC(e)),Y(``,[dx.close(),J(`span`,{},`Close`)],TS));hS.replaceChildren(J(`div.bar.top`,{hidden:!0}),vC,s,c),Z.finish(),Z.hot.clear(),Z.mark({}),Z.setFlat(!1),Z.setSide(e.human,0),Z.sync(r.chess),iT(),Z.board(),await a(1200);for(let[t,o]of e.moves.slice(n).entries()){if(!i())return;let s=t===e.moves.length-n-1,c=r.moveUci(o);if(!c||(Z.pace(s?.4:.8),await Z.play(c,r.chess),!i()))return;Z.mark({last:[c.from,c.to],check:r.status().check?r.kingSquare(r.turn):void 0}),s||await a(260)}Z.pace(1),tx(`win`);let l=r.kingSquare(e.human===`w`?`b`:`w`);l?await Z.finale(l,e.human):Z.celebrate(e.human)}function lC(e){for(;hx(););tC.leave(),Z.items(),cS.cancel(),uS++,fS=`review`,document.body.dataset.screen=`game`,document.body.dataset.seat=``,w9(e,{view:Z,engine:cS,hud:hS,stage:J(`div.stage`),layout:iT,close:TS,retry:(t,n)=>yC({mode:e.ai?`ai`:`two`,moves:t,fen:e.fen,human:n,level:e.level,p2:e.names.b,turn:!1,coach:e.coach,helped:!0,retry:!0})})}function uC(){let e=``,t=q.seat,n=J(`input`,{type:`text`,value:q.p2,maxLength:14,id:`p2`,autocomplete:`off`}),r=mx(`Two players`,[J(`div.field`,{},J(`label.label`,{htmlFor:`p2`},`Second player’s name`),n),bS(`How are you sitting?`,t,[[`turn`,`Side by side`],[`face`,`Facing each other`],[`still`,`Keep board still`]],e=>{t=e}),bS(`Head start for `+q.name,`none`,[[`none`,`None`],[`r`,`Rook`],[`q`,`Queen`],[`qr`,`Both`]],t=>{e=t===`none`?``:`${t===`q`?`rnb1kbnr`:t===`r`?`1nbqkbnr`:`1nb1kbnr`}/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ${t===`q`?`kq`:`k`} - 0 1`}),J(`p.hint`,{},`Head start: the other player begins without that piece. Side by side: the board turns after each move. Facing: the top player’s buttons are upside down for you, right way up for them.`),Y(`primary`,`Start game`,oC(()=>{q.p2=n.value.trim()||`Friend`,q.seat=t,r(),yC({mode:`two`,moves:[],human:`w`,level:1,p2:q.p2,turn:t===`turn`,fen:e||void 0})}))])}function dC(){let e=(e,t,n)=>{let r=J(`input`,{type:`range`,min:`0`,max:`1`,step:`.05`,value:String(q[e]),id:`vol-`+e});return r.oninput=()=>{q[e]=+r.value,f8(),r8()},n&&(r.onchange=n),J(`div.field`,{},J(`label.label`,{htmlFor:`vol-`+e},t),r)},t=0,n=J(`button`,{type:`button`,className:`text version`},`Version 1.${aS}`),r=()=>clearTimeout(t);n.addEventListener(`pointerdown`,()=>{r(),t=window.setTimeout(()=>{i(),fC()},3e3)});for(let e of[`pointerup`,`pointerleave`,`pointercancel`])n.addEventListener(e,r);n.addEventListener(`contextmenu`,e=>e.preventDefault());let i=mx(`Sound`,[e(`music`,`Music`),e(`fx`,`Sound effects`,()=>tx(`land`)),e(`talk`,`Coach`,()=>g5(h5(m5(`hello`)))),bS(`Commentary`,q.talkative,[[`full`,`Full`],[`medium`,`Medium`],[`limited`,`Limited`]],e=>{q.talkative=e,r8()}),Y(`secondary`,`Player details`,()=>{i();let e=mx(`Player details`,ES(()=>{e(),mC()},`Save`))}),Y(`secondary`,`More settings`,()=>{i(),fC()}),n])}function fC(){let e=J(`input`,{type:`text`,value:q.name,maxLength:14,id:`nm`,autocomplete:`off`});e.onchange=()=>{q.name=e.value.trim()||q.name,r8(),mC()};let t=J(`input`,{type:`text`,value:q.pet,maxLength:14,id:`pet`,autocomplete:`off`});t.onchange=()=>{q.pet=t.value.trim(),r8(),mC()};let n=J(`div.photo`,{},px(`mid`)),r=()=>{n.replaceChildren(px(`mid`)),i.hidden=!q.photo,mC()},i=Y(`text`,`Use the first photo again`,()=>{q.photo=``,r8(),r()});i.hidden=!q.photo,mx(`For grown-ups`,[!1,!1,!1,bS(`Show where a piece can go`,q.dots?`y`:`n`,[[`y`,`Yes`],[`n`,`No`]],e=>{q.dots=e===`y`,r8()}),bS(`Picture quality`,q.quality,[[`auto`,`Automatic`],[`high`,`High`],[`medium`,`Medium`],[`low`,`Low`]],e=>{q.quality=e,r8(),Z.setQuality(e)}),bS(`Coach voice`,q.voice?`y`:`n`,[[`y`,`On`],[`n`,`Off`]],e=>{q.voice=e===`y`,r8()}),!d5()&&J(`p.hint`,{},`No Tamil voice was found on this device, so the coach’s lines are shown but not spoken. Android settings → Text-to-speech → install the Tamil voice.`),bS(`Speed counter`,q.fps?`y`:`n`,[[`y`,`On`],[`n`,`Off`]],e=>{q.fps=e===`y`,r8()}),Y(`secondary`,`Start fresh`,()=>{let e=mx(`Start fresh for `+q.name+`?`,[J(`p`,{},`This clears the rating, wins, stars, crowns and the saved game. The photo and names stay. It cannot be undone.`),J(`div.row`,{},Y(`secondary`,`Cancel`,()=>e()),Y(`primary`,`Start fresh`,()=>{n8(),e(),hx(),TS(),gx(`All clear. Ready for `+q.name+`!`)}))])}),J(`p.hint`,{},`Computer player: Stockfish (GPL-3.0). Everything stays on this device.`),Y(`text`,`Licences`,pC)])}function pC(){let e=async e=>(await fetch(`./`+e)).blob(),t=mx(`Licences`,[J(`p`,{},`UV Forge Chess is free software under the GNU General Public License, version 3. It comes without any warranty. You may use, change and share its code under the same licence. The code is at games.uvforge.in/chess/source.zip`),J(`p.hint`,{},`Computer player: Stockfish. 3D: three.js. Rules: chess.js. Fonts: Baloo Thambi 2, Yeseva One.`),Y(`secondary`,`Read the licences`,async()=>{let n=await(await e(`licences.txt`)).text();t(),mx(`Licences`,[J(`pre.legal`,{},n)])})])}function mC(){fS===`home`?TS():ew()}var hC=J(`div.bar.top`),gC=J(`div.bar.bottom`),_C=J(`div.dock`),vC=J(`div.stage`);function yC(e){C9(),$=e,fw=null,dw=-9,cw=new Set,lw=0,uw=void 0,mw=hw=gw=_w=!1,pw={bestGap:0,worstLoss:0},mS=null,Q=mb.fromMoves(e.moves,e.fen),lS=pS=!1,dS=void 0,uS++,q.game=e,r8(),xC(e.moves.length===0)}function bC(){try{yC(q.game)}catch{q.game=null,r8(),gx(`That game could not be opened. Start a new one.`),TS()}}function xC(e){fS=`game`,document.body.dataset.screen=`game`,hS.replaceChildren(hC,vC,gC,_C),document.body.dataset.seat=$.mode===`two`?q.seat:``,Z.setSide(SC(),0),Z.setFlat(q.flat),ew(),iT(),Z.sync(Q.chess,e),e?Z.opening():Z.board(),e&&q.talkative!==`limited`&&vw(`start`,!0),Cw()}var SC=()=>$.mode===`ai`?$.human:$.turn?Q.turn:`w`,CC=e=>$.mode===`ai`?e===$.human?q.name:hb[$.level-1].name:e===`w`?q.name:$.p2,wC=e=>$.mode===`ai`?e===$.human:e===`w`,TC={p:1,n:3,b:3,r:5,q:9};function EC(e,t,n){let r=Q.captured(t===`w`?`b`:`w`),i=Q.captured(t),a=r.reduce((e,t)=>e+TC[t],0)-i.reduce((e,t)=>e+TC[t],0),o=Q.status(),s=!o.over&&o.turn===t,c=o.over?``:n?`Thinking…`:s?o.check?`Check! Save the king`:$.mode===`ai`&&t!==$.human?``:`Your turn`:``;e.classList.toggle(`active`,s),e.replaceChildren(wC(t)?px(`small`):J(`span.portrait.small.piece`,{},lx($.mode===`ai`?rC[$.level-1]:`k`,t)),J(`div.who`,{},J(`strong`,{},CC(t)),J(`small`,{role:`status`},c||($.mode===`ai`?`Rating ${wC(t)?q.rating:hb[$.level-1].elo}`:n3(q.theme).side[t].name))),J(`div.taken`,{"aria-label":`Captured ${r.length} pieces`},...r.map(e=>lx(e,t===`w`?`b`:`w`)),a>0?J(`b`,{},`+`+a):null))}function ew(){let e=SC();EC(gC,e,lS&&Q.turn===e),EC(hC,e===`w`?`b`:`w`,lS&&Q.turn!==e);let t=(e,t,n,r=!1)=>{let i=Y(``,[e,J(`span`,{},t)],n);return i.disabled=r,i};_C.replaceChildren(t(dx.undo(),`Undo`,eT,!Ew()),t(dx.hint(),`Hint`,()=>void ww(),!nw()),t(q.flat?dx.cube():dx.flat(),q.flat?`3D`:`2D`,()=>{q.flat=!q.flat,r8(),Z.setFlat(q.flat),ew()}),t(dx.menu(),`Menu`,tT))}function tw(){let e=Q.last,t=Q.status(),n=dS?Q.legalFrom(dS):[];Z.hot=new Set(n.map(e=>e.to)),Z.mark({last:e&&[e.from,e.to],check:t.check?Q.kingSquare(t.turn):void 0,selected:dS,hint:mS&&mS.ply===Q.ply?mS.step>2?[mS.from,mS.to]:mS.step>1?[mS.from]:[]:void 0,targets:q.dots?[...new Map(n.map(e=>[e.to,{to:e.to,capture:!!e.captured}])).values()]:[]})}var nw=()=>!lS&&!pS&&fS===`game`&&($.mode===`two`||Q.turn===$.human),rw=e=>Q.chess.get(e)?.color===Q.turn;function iw(e){dS=e,Z.lift(e),tw()}async function aw(e,t,n){if(!Q.legalFrom(e).some(e=>e.to===t))return!1;let r;if(Q.needsPromotion(e,t)){let t=uS;if(r=await nT(Q.turn),t!==uS)return!0;if(!r)return iw(void 0),n&&Z.settle(e),!0}if($.mode===`ai`){let i=uS,a=await bw(e,t,r);if(i!==uS)return!0;if(!a)return iw(void 0),n&&Z.settle(e),!0}return await Sw(e,t,r,n),!0}var ow=0,sw=-9e9,cw=new Set,lw=0,uw,dw=-9,fw=null,pw={bestGap:0,worstLoss:0},mw=!1,hw=!1,gw=!1,_w=!1;function vw(e,t=!1,n=``){let r=performance.now();if(!$||!t&&r-sw<2400)return;sw=r,dw=Q.ply;let i=h5(m5(e),n);document.querySelector(`.bubble`)?.remove();let a=J(`div.bar.top.say.bubble.pop`,{},r9(),J(`p`,{role:`status`},i.d));hS.append(a),g5(i),clearTimeout(ow),ow=window.setTimeout(()=>a.remove(),4200)}function yw(){if($.mode!==`ai`||fw?.ply===Q.ply)return;let e=cS.analyse(Q.fen,{depth:11,multipv:2,movetime:600});e.catch(()=>{}),fw={ply:Q.ply,lines:e}}async function bw(e,t,n){let r=uS,i=fw;if(!i||i.ply!==Q.ply)return!0;lS=!0,mw=_w=!1,uw=void 0;try{let a=await i.lines;if(r!==uS)return!1;let o=new mb(Q.fen),s=o.move(e,t,n);if(!s||o.status().over)return!0;let c=await cS.analyse(o.fen,{depth:9,multipv:1,movetime:260});if(r!==uS)return!1;let l=Cx(a,c,o.fen,e+t+(n??``));if(a[0].cp<-250&&(hw=!0),hw&&-c[0].cp>100&&(hw=!1,gw=!0),_w=l.loss<25&&!l.warn,uw=-c[0].cp,$.coach&&l.warn){let e=h5(m5(l.warn),l.piece?bx[l.piece]:``),t=await new Promise(t=>{let n=!0;tx(`oops`),g5(e);let r=mx(`One moment!`,[J(`div.warnrow`,{},r9(`mid`),J(`p`,{},e.d)),J(`div.stack`,{},Y(`primary`,`Think again`,()=>r()),Y(`secondary`,`Play it anyway`,()=>{n=!1,r()}))],()=>t(n))});if(r!==uS)return!1;if(t)return fw={ply:Q.ply,lines:Promise.resolve(a)},!1}if(l.great){mw=!0;let e=a[0].cp-(a[1]?.cp??0);e>pw.bestGap&&(pw.bestGap=e,pw.best=s.san)}return l.loss>150&&l.loss>pw.worstLoss&&(pw.worstLoss=l.loss,pw.kind=l.warn===`warnMate`?`mate`:l.warn===`warn`?`safe`:`plan`),!0}catch(e){return console.error(e),!0}finally{r===uS&&(lS=!1)}}function xw(e){if(!$||Q.status().over)return;let t=$.mode===`two`||e.color===$.human,n=$.mode===`ai`&&!!$.coach;t&&(lw=_w?lw+1:0);let r=nS({move:e,chess:Q.chess,before:Q.chess.history({verbose:!0}).at(-2),mine:t,helped:n,since:Q.ply-dw,praise:mw,came:gw,fine:_w,score:uw,said:cw,good:lw},q.talkative,Math.random());r&&vw(r.e,r.big),t&&(mw=gw=!1)}async function Sw(e,t,n,r){let i=uS,a=Q.move(e,t,n);a&&(dS=void 0,Z.lift(),Z.hot.clear(),$.moves=Q.uciMoves(),q.game=$,r8(),Z.mark({last:[a.from,a.to]}),lS=!0,ew(),await Z.play(a,Q.chess,r),i===uS&&(lS=!1,a.promotion&&tx(`promote`),Q.status().check&&(tx(`check`),Q.status().over||Z.strike(a.to,Q.kingSquare(Q.turn))),tw(),xw(a),await Cw()))}async function Cw(){if(Q.status().over){rT();return}if(tw(),$.mode===`two`){$.turn&&Z.setSide(Q.turn,.9),ew();return}if(Q.turn===$.human){ew(),yw();return}lS=!0,ew();let e=uS,t=hb[$.level-1],n=performance.now();try{let r=await cS.analyse(Q.fen,t);if(e!==uS)return;let i=yb(Q.chess,r,t);if(await new Promise(e=>setTimeout(e,Math.max(0,650-(performance.now()-n),Z.showUntil-performance.now()))),e!==uS)return;await Sw(i.slice(0,2),i.slice(2,4),i[4],!1)}catch(t){if(console.error(t),e!==uS)return;lS=!1,ew();let n=mx(`The computer player did not start`,[J(`p`,{},`Your game is safe.`),Y(`primary`,`Try again`,()=>{n(),Cw()})])}}async function ww(){if(!nw())return;if(mS?.ply===Q.ply){mS.step=Math.min(3,mS.step+1),tw();let e=h5(m5(mS.step===2?`hint2`:`hint3`));tx(`pick`),Tw(e);return}let e=uS,t=Q.ply;try{let n=(await cS.analyse(Q.fen,{depth:12,multipv:1,movetime:900}))[0]?.move;if(!n||e!==uS||t!==Q.ply)return;dS=void 0,Z.lift(),$.mode===`ai`&&($.helped=!0,r8()),mS={ply:t,from:n.slice(0,2),to:n.slice(2,4),step:1},tx(`pick`),tw(),Tw(h5(m5(wx(Q.fen,n))))}catch{gx(`The hint did not load. Please try again.`)}}function Tw(e){document.querySelector(`.bubble`)?.remove();let t=J(`div.bar.top.say.bubble.pop`,{},r9(),J(`p`,{role:`status`},e.d));hS.append(t),g5(e),clearTimeout(ow),ow=window.setTimeout(()=>t.remove(),4200)}var Ew=()=>$.mode===`two`?Q.ply>0:Q.ply>($.human===`w`?0:1);function eT(){Ew()&&($.mode===`ai`&&!pS&&($.helped=!0),uS++,cS.cancel(),Z.finish(),pS=lS=!1,dS=void 0,Q.undo($.mode===`ai`&&Q.turn===$.human?2:1),$.moves=Q.uciMoves(),q.game=$,r8(),fw=mS=null,dw=Math.min(dw,Q.ply-4),document.querySelector(`.endcard`)?.remove(),Z.sync(Q.chess),$.turn&&Z.setSide(Q.turn,.6),tw(),ew(),Cw())}function tT(){let e=mx(`Menu`,[J(`h3`,{},`World`),xS(()=>{tw(),ew()}),J(`div.stack`,{},Y(`secondary`,`New game`,()=>{e(),$.mode===`ai`?sC():uC()}),Y(`secondary`,`Sound`,()=>{e(),dC()}),Y(`secondary`,`Home`,()=>{e(),TS()})),J(`p.hint`,{},`Your game is saved by itself.`)])}function nT(e){return new Promise(t=>{let n,r={q:`Queen`,r:`Rook`,b:`Bishop`,n:`Knight`},i=mx(`Your pawn made it! Choose a piece`,[J(`div.promo`,{},...[`q`,`r`,`b`,`n`].map(t=>Y(``,[lx(t,e),J(`span`,{},r[t])],()=>{n=t,i()})))],()=>t(n))})}function rT(){if(pS)return;pS=!0,tw(),ew();let e=Q.status(),t=uS,n=e.winner&&($.mode===`two`||e.winner===$.human);$.mode===`ai`&&n&&!$.retry&&(q.wins[$.level]=(q.wins[$.level]??0)+1);let r=``;if($.mode===`ai`&&$.helped)r=`Practice game: rating stays `+q.rating;else if($.mode===`ai`){let t=q.rating;q.rating=function(e,t,n,r){return Math.max(100,Math.round(e+(t<5?80:t<20?40:24)*(r-bb(e,n))))}(t,q.rated++,hb[$.level-1].elo,e.winner?+!!n:.5),q.past=[...q.past,q.rating].slice(-60);let i=q.rating-t;r=`Rating ${q.rating}${i?` (${i>0?`+`:`−`}${Math.abs(i)})`:``}`,$.helped=!0}let i=n&&e.reason===`checkmate`&&wC(e.winner)?{moves:Q.uciMoves(),fen:$.fen,human:e.winner,vs:$.mode===`two`?$.p2:hb[$.level-1].name,day:new Date().toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`})}:null;i&&(q.best=[i,...q.best.filter(e=>e.moves.join()!==i.moves.join())].slice(0,8)),q.last={moves:Q.uciMoves(),fen:$.fen,human:$.mode===`ai`?$.human:`w`,ai:$.mode===`ai`,level:$.level,coach:$.coach,names:{w:CC(`w`),b:CC(`b`)}},q.game=null,r8(),yx(),tx(e.winner?n?`win`:`lose`:`draw`);let a=e.reason===`checkmate`?Q.kingSquare(e.winner===`w`?`b`:`w`):void 0,o=n&&a?Z.finale(a,e.winner):new Promise(e=>setTimeout(e,n?1900:900));n&&!a?Z.celebrate(e.winner):a&&!n&&Z.bow(a),n&&a&&vw(`mate`,!0);let s={checkmate:`Checkmate`,stalemate:`Stalemate: no legal move left, and no check`,repetition:`Same position three times`,fifty:`50 moves with no capture or pawn move`,material:`Not enough pieces left to checkmate`}[e.reason],c=e.winner?n?wC(e.winner)&&q.pet?`Super ${q.pet}!`:`${CC(e.winner)} wins!`:q.pet?`Parava illa ${q.pet}!`:`Good fight!`:`It’s a draw`,l=n&&$.mode===`ai`&&$.level<hb.length;o.then(()=>{t!==uS||fS!==`game`||document.querySelector(`.endcard`)||(($.mode===`ai`||!e.winner||wC(e.winner))&&g5(h5(m5(e.winner?n?`won`:`lost`:`draw`))),document.querySelector(`.bubble`)?.remove(),hS.append(J(`div.endcard`,{role:`dialog`,"aria-label":c},n&&wC(e.winner)?px(`big`,!0):n?J(`span.portrait.mid.piece`,{},lx(`k`,e.winner)):px(`mid`),J(`h2`,{},c),J(`p`,{},s),r&&J(`p.news`,{},r),$.mode===`ai`&&J(`div.lesson`,{},pw.best&&J(`p`,{},J(`b`,{},`Your best move: `),pw.best),J(`p`,{},J(`b`,{},`Try next time: `),Tx[pw.kind??`none`])),J(`div.stack`,{},l?Y(`primary`,`Try level ${$.level+1}`,()=>yC({...$,moves:[],retry:void 0,helped:$.coach,level:q.level=$.level+1})):null,Y(l?`secondary`:`primary`,`Play again`,()=>yC({...$,moves:[],retry:void 0,helped:$.coach})),q.last.moves.length>3?Y(`secondary`,[dx.search(),`Review my game`],()=>lC(q.last)):null,J(`div.row`,{},i?Y(`secondary`,`Watch it again`,()=>cC(i)):Y(`secondary`,`Undo last move`,eT),Y(`secondary`,`Home`,TS))))))})}Z.onTap=e=>{if(fS===`adv`)tC.tap(e);else if(nw()){if(dS&&e&&e!==dS){let t=dS;if(Q.legalFrom(t).some(t=>t.to===e)){aw(t,e,!1);return}}e&&rw(e)&&e!==dS?(tx(`pick`),Q.legalFrom(e).length||tx(`no`),iw(e)):iw(void 0)}},Z.canPick=e=>fS===`adv`?tC.own(e):nw()&&rw(e),Z.onDragStart=e=>fS===`adv`?tC.drag(e):!nw()||!rw(e)?!1:(tx(`pick`),dS=e,tw(),!0),Z.onDrop=(e,t)=>{fS===`adv`?tC.drop(e,t):!t||t===e||!nw()||!Q.legalFrom(e).some(e=>e.to===t)?(Z.settle(e),t&&t!==e&&tx(`no`)):aw(e,t,!0)},Z.onSound=e=>tx(e===`move`?`land`:e);function iT(){Z.resize();let e=hS.querySelector(`.stage`);if(fS!==`home`&&e){let t=e.getBoundingClientRect();Z.setStage(t.left,t.top,t.width,t.height)}}addEventListener(`resize`,iT),new ResizeObserver(iT).observe(vC),addEventListener(`pointerdown`,d8),addEventListener(`keydown`,e=>{d8(),e.key===`Escape`&&hx()}),addEventListener(`contextmenu`,e=>e.preventDefault()),Object.assign(window,{vcNative:(e,t)=>{e===`update`&&wS(),e===`tts`&&l5(t)},vcBack:()=>hx()||(fS===`game`?(TS(),!0):fS===`adv`?(tC.back(),!0):fS===`replay`||fS===`review`?(TS(),!0):!1),vc:{replay:cC,view:Z,store:q,adv:tC,adventure:nC,stops:t5.map(e=>e.id),get game(){return Q},get busy(){return lS},load:(e,t={})=>yC({mode:`two`,moves:e,human:`w`,level:1,p2:`Friend`,turn:!1,...t})}}),yS(q.theme),TS(),document.getElementById(`boot`).classList.add(`gone`),setTimeout(()=>document.getElementById(`boot`)?.remove(),600),f5(),requestAnimationFrame(()=>requestAnimationFrame(()=>CS?.started())),cS.start().catch(()=>{}),`serviceWorker`in navigator&&!CS&&navigator.serviceWorker.register(`./sw.js`);