import{c as Fl,N as _n,S as pa,C as tt,F as _s,V as He,R as Bl,a as wt,w as kr,M as Jn,W as ka,b as jn,d as pt,L as pi,H as cr,U as Gn,D as Mt,B as Vt,e as xi,f as fr,p as Gl,E as Hl,g as xt,P as gi,A as Vl,h as Sr,i as cn,j as Zi,k as ha,l as Ai,m as Ri,n as ms,o as kl,q as Wn,r as Qi,s as zl,t as Wl,u as ui,O as Xl,v as Yl,x as ql,y as Kl,z as $l,G as Zl,I as Ql,J as Jl,K as jl,Q as ec,T as tc,X as nc,Y as ic,Z as rc,_ as ac,$ as oc,a0 as sc,a1 as lc,a2 as Er,a3 as Xn,a4 as Gi,a5 as cc,a6 as vi,a7 as fc,a8 as uc,a9 as dc,aa as pc,ab as gs,ac as hc,ad as _c,ae as mc,af as gc,ag as Xe,ah as vc,ai as Sc,aj as Ec,ak as Qt,al as ur,am as Si,an as Ke,ao as vs,ap as In,aq as on,ar as Ji,as as Ss,at as Es,au as Ms,av as _a,aw as Mc,ax as Tc,ay as xc,az as Ac,aA as Ts,aB as Ln,aC as Rc,aD as bc,aE as Cc,aF as xs,aG as wc,aH as As,aI as Rs,aJ as Mr,aK as Tr,aL as xr,aM as Ar,aN as it,aO as za,aP as Wa,aQ as Xa,aR as Ya,aS as qa,aT as Ka,aU as $a,aV as Za,aW as Qa,aX as Ja,aY as ja,aZ as eo,a_ as to,a$ as no,b0 as io,b1 as ro,b2 as ao,b3 as oo,b4 as so,b5 as lo,b6 as co,b7 as fo,b8 as uo,b9 as po,ba as ho,bb as _o,bc as mo,bd as go,be as zr,bf as Wr,bg as Xr,bh as Yr,bi as qr,bj as Kr,bk as $r,bl as Pc,bm as vo,bn as yc,bo as Xi,bp as Dc,bq as So,br as Eo,bs as ei,bt as Zr,bu as Qr,bv as Lc,bw as bs,bx as Uc,by as dr,bz as Ic,bA as Nc,bB as Cs,bC as Zt,bD as Mo,bE as ws,bF as To,bG as Ps,bH as bi,bI as ti,bJ as Oc,bK as ni,bL as Fc,bM as Bc,bN as Gc,bO as xo,bP as Ct,bQ as Hc,bR as Vc,bS as kc,bT as zc,bU as Wc,bV as Xc,bW as Yc,bX as qc,bY as Kc,bZ as $c,b_ as Zc,b$ as Qc,c0 as Jc,c1 as jc,c2 as ef,c3 as tf,c4 as nf,c5 as rf,c6 as ii,c7 as vt,c8 as ji,c9 as ys,ca as Ao,cb as Jr,cc as jr,cd as af,ce as of,cf as sf,cg as lf,ch as ma,ci as cf,cj as ff,ck as uf,cl as df,cm as pf,cn as Rr,co as hf,cp as br,cq as _f,cr as mf,cs as gf,ct as vf,cu as Sf,cv as Ro}from"./three-core-D0WcQIiI.js";import{w as Ef,c as Mf,p as Tf}from"./index-CpMCJTuV.js";function Ds(){let n=null,e=!1,t=null,i=null;function r(a,o){t(a,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function xf(n){const e=new WeakMap;function t(s,c){const l=s.array,u=s.usage,p=l.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,l,u),s.onUploadCallback();let v;if(l instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)v=n.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?v=n.HALF_FLOAT:v=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)v=n.SHORT;else if(l instanceof Uint32Array)v=n.UNSIGNED_INT;else if(l instanceof Int32Array)v=n.INT;else if(l instanceof Int8Array)v=n.BYTE;else if(l instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:_,type:v,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:p}}function i(s,c,l){const u=c.array,p=c.updateRanges;if(n.bindBuffer(l,s),p.length===0)n.bufferSubData(l,0,u);else{p.sort((v,A)=>v.start-A.start);let _=0;for(let v=1;v<p.length;v++){const A=p[_],g=p[v];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++_,p[_]=g)}p.length=_+1;for(let v=0,A=p.length;v<A;v++){const g=p[v];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=e.get(s);c&&(n.deleteBuffer(c.buffer),e.delete(s))}function o(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:r,remove:a,update:o}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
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
#endif`,$f=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ru=`#ifdef USE_ENVMAP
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
#endif`,au=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,su=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uu=`#ifdef USE_GRADIENTMAP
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
}`,du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_u=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,mu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mu=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,xu=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Au=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Du=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uu=`#if defined( USE_POINTS_UV )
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
#endif`,Iu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gu=`#ifdef USE_MORPHTARGETS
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
#endif`,Hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yu=`#ifdef USE_NORMALMAP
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
#endif`,qu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$u=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ju=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ju=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,od=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ld=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dd=`#ifdef USE_SKINNING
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
#endif`,pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gd=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vd=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ad=`uniform sampler2D t2D;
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pd=`#include <common>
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
}`,yd=`#if DEPTH_PACKING == 3200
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
}`,Dd=`#define DISTANCE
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
}`,Ld=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Id=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nd=`uniform float scale;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Bd=`uniform vec3 diffuse;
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
}`,Gd=`#define LAMBERT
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
}`,Hd=`#define LAMBERT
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
}`,Vd=`#define MATCAP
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
}`,kd=`#define MATCAP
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
}`,zd=`#define NORMAL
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
}`,Wd=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xd=`#define PHONG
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
}`,Yd=`#define PHONG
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
}`,qd=`#define STANDARD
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
}`,Kd=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,$d=`#define TOON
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
}`,Zd=`#define TOON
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
}`,Qd=`uniform float size;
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
}`,Jd=`uniform vec3 diffuse;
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
}`,jd=`#include <common>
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
}`,ep=`uniform vec3 color;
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
}`,tp=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:bf,alphamap_pars_fragment:Cf,alphatest_fragment:wf,alphatest_pars_fragment:Pf,aomap_fragment:yf,aomap_pars_fragment:Df,batching_pars_vertex:Lf,batching_vertex:Uf,begin_vertex:If,beginnormal_vertex:Nf,bsdfs:Of,iridescence_fragment:Ff,bumpmap_pars_fragment:Bf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:kf,color_fragment:zf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:Yf,common:qf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Zf,displacementmap_vertex:Qf,emissivemap_fragment:Jf,emissivemap_pars_fragment:jf,colorspace_fragment:eu,colorspace_pars_fragment:tu,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:ru,envmap_pars_vertex:au,envmap_physical_pars_fragment:mu,envmap_vertex:ou,fog_vertex:su,fog_pars_vertex:lu,fog_fragment:cu,fog_pars_fragment:fu,gradientmap_pars_fragment:uu,lightmap_pars_fragment:du,lights_lambert_fragment:pu,lights_lambert_pars_fragment:hu,lights_pars_begin:_u,lights_toon_fragment:gu,lights_toon_pars_fragment:vu,lights_phong_fragment:Su,lights_phong_pars_fragment:Eu,lights_physical_fragment:Mu,lights_physical_pars_fragment:Tu,lights_fragment_begin:xu,lights_fragment_maps:Au,lights_fragment_end:Ru,logdepthbuf_fragment:bu,logdepthbuf_pars_fragment:Cu,logdepthbuf_pars_vertex:wu,logdepthbuf_vertex:Pu,map_fragment:yu,map_pars_fragment:Du,map_particle_fragment:Lu,map_particle_pars_fragment:Uu,metalnessmap_fragment:Iu,metalnessmap_pars_fragment:Nu,morphinstance_vertex:Ou,morphcolor_vertex:Fu,morphnormal_vertex:Bu,morphtarget_pars_vertex:Gu,morphtarget_vertex:Hu,normal_fragment_begin:Vu,normal_fragment_maps:ku,normal_pars_fragment:zu,normal_pars_vertex:Wu,normal_vertex:Xu,normalmap_pars_fragment:Yu,clearcoat_normal_fragment_begin:qu,clearcoat_normal_fragment_maps:Ku,clearcoat_pars_fragment:$u,iridescence_pars_fragment:Zu,opaque_fragment:Qu,packing:Ju,premultiplied_alpha_fragment:ju,project_vertex:ed,dithering_fragment:td,dithering_pars_fragment:nd,roughnessmap_fragment:id,roughnessmap_pars_fragment:rd,shadowmap_pars_fragment:ad,shadowmap_pars_vertex:od,shadowmap_vertex:sd,shadowmask_pars_fragment:ld,skinbase_vertex:cd,skinning_pars_vertex:fd,skinning_vertex:ud,skinnormal_vertex:dd,specularmap_fragment:pd,specularmap_pars_fragment:hd,tonemapping_fragment:_d,tonemapping_pars_fragment:md,transmission_fragment:gd,transmission_pars_fragment:vd,uv_pars_fragment:Sd,uv_pars_vertex:Ed,uv_vertex:Md,worldpos_vertex:Td,background_vert:xd,background_frag:Ad,backgroundCube_vert:Rd,backgroundCube_frag:bd,cube_vert:Cd,cube_frag:wd,depth_vert:Pd,depth_frag:yd,distanceRGBA_vert:Dd,distanceRGBA_frag:Ld,equirect_vert:Ud,equirect_frag:Id,linedashed_vert:Nd,linedashed_frag:Od,meshbasic_vert:Fd,meshbasic_frag:Bd,meshlambert_vert:Gd,meshlambert_frag:Hd,meshmatcap_vert:Vd,meshmatcap_frag:kd,meshnormal_vert:zd,meshnormal_frag:Wd,meshphong_vert:Xd,meshphong_frag:Yd,meshphysical_vert:qd,meshphysical_frag:Kd,meshtoon_vert:$d,meshtoon_frag:Zd,points_vert:Qd,points_frag:Jd,shadow_vert:jd,shadow_frag:ep,sprite_vert:tp,sprite_frag:np},oe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},en={basic:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new tt(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ct([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ct([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new tt(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ct([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ct([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ct([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ct([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ct([oe.common,oe.displacementmap,{referencePosition:{value:new He},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ct([oe.lights,oe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};en.physical={uniforms:Ct([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Hi={r:0,b:0,g:0},An=new ws,ip=new Jn;function rp(n,e,t,i,r,a,o){const s=new tt(0);let c=a===!0?0:1,l,u,p=null,_=0,v=null;function A(R){let T=R.isScene===!0?R.background:null;return T&&T.isTexture&&(T=(R.backgroundBlurriness>0?t:e).get(T)),T}function g(R){let T=!1;const M=A(R);M===null?f(s,c):M&&M.isColor&&(f(M,1),T=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(R,T){const M=A(T);M&&(M.isCubeTexture||M.mapping===dr)?(u===void 0&&(u=new Ke(new Zt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Mo(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),An.copy(T.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(An)),u.material.toneMapped=pt.getTransfer(M.colorSpace)!==it,(p!==M||_!==M.version||v!==n.toneMapping)&&(u.material.needsUpdate=!0,p=M,_=M.version,v=n.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ke(new _a(2,2),new Qt({name:"BackgroundMaterial",uniforms:Mo(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pt.getTransfer(M.colorSpace)!==it,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||_!==M.version||v!==n.toneMapping)&&(l.material.needsUpdate=!0,p=M,_=M.version,v=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function f(R,T){R.getRGB(Hi,Cs(n)),i.buffers.color.setClear(Hi.r,Hi.g,Hi.b,T,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(R,T=1){s.set(R),c=T,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,f(s,c)},render:g,addToRenderList:d,dispose:C}}function ap(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,o=!1;function s(S,w,U,G,z){let X=!1;const k=p(G,U,w);a!==k&&(a=k,l(a.object)),X=v(S,G,U,z),X&&A(S,G,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,T(S,w,U,G),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function p(S,w,U){const G=U.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let X=z[w.id];X===void 0&&(X={},z[w.id]=X);let k=X[G];return k===void 0&&(k=_(c()),X[G]=k),k}function _(S){const w=[],U=[],G=[];for(let z=0;z<t;z++)w[z]=0,U[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:G,object:S,attributes:{},index:null}}function v(S,w,U,G){const z=a.attributes,X=w.attributes;let k=0;const Z=U.getAttributes();for(const H in Z)if(Z[H].location>=0){const ge=z[H];let xe=X[H];if(xe===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),ge===void 0||ge.attribute!==xe||xe&&ge.data!==xe.data)return!0;k++}return a.attributesNum!==k||a.index!==G}function A(S,w,U,G){const z={},X=w.attributes;let k=0;const Z=U.getAttributes();for(const H in Z)if(Z[H].location>=0){let ge=X[H];ge===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));const xe={};xe.attribute=ge,ge&&ge.data&&(xe.data=ge.data),z[H]=xe,k++}a.attributes=z,a.attributesNum=k,a.index=G}function g(){const S=a.newAttributes;for(let w=0,U=S.length;w<U;w++)S[w]=0}function d(S){f(S,0)}function f(S,w){const U=a.newAttributes,G=a.enabledAttributes,z=a.attributeDivisors;U[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),z[S]!==w&&(n.vertexAttribDivisor(S,w),z[S]=w)}function C(){const S=a.newAttributes,w=a.enabledAttributes;for(let U=0,G=w.length;U<G;U++)w[U]!==S[U]&&(n.disableVertexAttribArray(U),w[U]=0)}function R(S,w,U,G,z,X,k){k===!0?n.vertexAttribIPointer(S,w,U,z,X):n.vertexAttribPointer(S,w,U,G,z,X)}function T(S,w,U,G){g();const z=G.attributes,X=U.getAttributes(),k=w.defaultAttributeValues;for(const Z in X){const H=X[Z];if(H.location>=0){let ue=z[Z];if(ue===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){const ge=ue.normalized,xe=ue.itemSize,Ue=e.get(ue);if(Ue===void 0)continue;const Be=Ue.buffer,Ge=Ue.type,Fe=Ue.bytesPerElement,Y=Ge===n.INT||Ge===n.UNSIGNED_INT||ue.gpuType===Ts;if(ue.isInterleavedBufferAttribute){const Q=ue.data,de=Q.stride,Pe=ue.offset;if(Q.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)f(H.location+Ee,Q.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)d(H.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Ee=0;Ee<H.locationSize;Ee++)R(H.location+Ee,xe/H.locationSize,Ge,ge,de*Fe,(Pe+xe/H.locationSize*Ee)*Fe,Y)}else{if(ue.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)f(H.location+Q,ue.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Q=0;Q<H.locationSize;Q++)d(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Q=0;Q<H.locationSize;Q++)R(H.location+Q,xe/H.locationSize,Ge,ge,xe*Fe,xe/H.locationSize*Q*Fe,Y)}}else if(k!==void 0){const ge=k[Z];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(H.location,ge);break;case 3:n.vertexAttrib3fv(H.location,ge);break;case 4:n.vertexAttrib4fv(H.location,ge);break;default:n.vertexAttrib1fv(H.location,ge)}}}}C()}function M(){D();for(const S in i){const w=i[S];for(const U in w){const G=w[U];for(const z in G)u(G[z].object),delete G[z];delete w[U]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const w=i[S.id];for(const U in w){const G=w[U];for(const z in G)u(G[z].object),delete G[z];delete w[U]}delete i[S.id]}function P(S){for(const w in i){const U=i[w];if(U[S.id]===void 0)continue;const G=U[S.id];for(const z in G)u(G[z].object),delete G[z];delete U[S.id]}}function D(){m(),o=!0,a!==r&&(a=r,l(a.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:D,resetDefaultState:m,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:d,disableUnusedAttributes:C}}function op(n,e,t){let i;function r(l){i=l}function a(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,p){p!==0&&(n.drawArraysInstanced(i,l,u,p),t.update(u,i,p))}function s(l,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,p);let v=0;for(let A=0;A<p;A++)v+=u[A];t.update(v,i,1)}function c(l,u,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let A=0;A<l.length;A++)o(l[A],u[A],_[A]);else{v.multiDrawArraysInstancedWEBGL(i,l,0,u,0,_,0,p);let A=0;for(let g=0;g<p;g++)A+=u[g]*_[g];t.update(A,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function sp(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==cn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(P){const D=P===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Gn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ln&&!D)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const p=t.logarithmicDepthBuffer===!0,_=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=A>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:_,maxTextures:v,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:M,maxSamples:b}}function lp(n){const e=this;let t=null,i=0,r=!1,a=!1;const o=new gc,s=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const v=p.length!==0||_||i!==0||r;return r=_,i=p.length,v},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,_){t=u(p,_,0)},this.setState=function(p,_,v){const A=p.clippingPlanes,g=p.clipIntersection,d=p.clipShadows,f=n.get(p);if(!r||A===null||A.length===0||a&&!d)a?u(null):l();else{const C=a?0:i,R=C*4;let T=f.clippingState||null;c.value=T,T=u(A,_,R,v);for(let M=0;M!==R;++M)T[M]=t[M];f.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,_,v,A){const g=p!==null?p.length:0;let d=null;if(g!==0){if(d=c.value,A!==!0||d===null){const f=v+g*4,C=_.matrixWorldInverse;s.getNormalMatrix(C),(d===null||d.length<f)&&(d=new Float32Array(f));for(let R=0,T=v;R!==g;++R,T+=4)o.copy(p[R]).applyMatrix4(C,s),o.normal.toArray(d,T),d[T+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,d}}function cp(n){let e=new WeakMap;function t(o,s){return s===Zr?o.mapping=bi:s===Qr&&(o.mapping=ti),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===Zr||s===Qr)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Lc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const s=o.target;s.removeEventListener("dispose",r);const c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const Yn=4,bo=[.125,.215,.35,.446,.526,.582],Dn=20,Cr=new Oc,Co=new tt;let wr=null,Pr=0,yr=0,Dr=!1;const wn=(1+Math.sqrt(5))/2,kn=1/wn,wo=[new He(-wn,kn,0),new He(wn,kn,0),new He(-kn,0,wn),new He(kn,0,wn),new He(0,wn,-kn),new He(0,wn,kn),new He(-1,1,-1),new He(1,1,-1),new He(-1,1,1),new He(1,1,1)],fp=new He;class Po{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=fp}=a;wr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),yr=this._renderer.getActiveMipmapLevel(),Dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Do(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wr,Pr,yr),this._renderer.xr.enabled=Dr,e.scissorTest=!1,Vi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bi||e.mapping===ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),yr=this._renderer.getActiveMipmapLevel(),Dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:cr,format:cn,colorSpace:fr,depthBuffer:!1},r=yo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yo(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=up(a)),this._blurMaterial=dp(a,e,t)}return r}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Cr)}_sceneToCubeUV(e,t,i,r,a){const c=new gi(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,v=p.toneMapping;p.getClearColor(Co),p.toneMapping=_n,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null));const g=new ni({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),d=new Ke(new Zt,g);let f=!1;const C=e.background;C?C.isColor&&(g.color.copy(C),e.background=null,f=!0):(g.color.copy(Co),f=!0);for(let R=0;R<6;R++){const T=R%3;T===0?(c.up.set(0,l[R],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+u[R],a.y,a.z)):T===1?(c.up.set(0,0,l[R]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+u[R],a.z)):(c.up.set(0,l[R],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+u[R]));const M=this._cubeSize;Vi(r,T*M,R>2?M:0,M,M),p.setRenderTarget(r),f&&p.render(d,c),p.render(e,c)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=v,p.autoClear=_,e.background=C}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===bi||e.mapping===ti;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Do());const a=r?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;const c=this._cubeSize;Vi(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Cr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=wo[(r-a-1)%wo.length];this._blur(e,a-1,a,o,s)}t.autoClear=i}_blur(e,t,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",a),this._halfBlur(o,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,o,s){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,p=new Ke(this._lodPlanes[r],l),_=l.uniforms,v=this._sizeLods[i]-1,A=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Dn-1),g=a/A,d=isFinite(a)?1+Math.floor(u*g):Dn;d>Dn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Dn}`);const f=[];let C=0;for(let P=0;P<Dn;++P){const D=P/g,m=Math.exp(-D*D/2);f.push(m),P===0?C+=m:P<d&&(C+=2*m)}for(let P=0;P<f.length;P++)f[P]=f[P]/C;_.envMap.value=e.texture,_.samples.value=d,_.weights.value=f,_.latitudinal.value=o==="latitudinal",s&&(_.poleAxis.value=s);const{_lodMax:R}=this;_.dTheta.value=A,_.mipInt.value=R-i;const T=this._sizeLods[r],M=3*T*(r>R-Yn?r-R+Yn:0),b=4*(this._cubeSize-T);Vi(t,M,b,3*T,2*T),c.setRenderTarget(t),c.render(p,Cr)}}function up(n){const e=[],t=[],i=[];let r=n;const a=n-Yn+1+bo.length;for(let o=0;o<a;o++){const s=Math.pow(2,r);t.push(s);let c=1/s;o>n-Yn?c=bo[o-n+Yn-1]:o===0&&(c=0),i.push(c);const l=1/(s-2),u=-l,p=1+l,_=[u,u,p,u,p,p,u,u,p,p,u,p],v=6,A=6,g=3,d=2,f=1,C=new Float32Array(g*A*v),R=new Float32Array(d*A*v),T=new Float32Array(f*A*v);for(let b=0;b<v;b++){const P=b%3*2/3-1,D=b>2?0:-1,m=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];C.set(m,g*A*b),R.set(_,d*A*b);const S=[b,b,b,b,b,b];T.set(S,f*A*b)}const M=new ur;M.setAttribute("position",new Si(C,g)),M.setAttribute("uv",new Si(R,d)),M.setAttribute("faceIndex",new Si(T,f)),e.push(M),r>Yn&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function yo(n,e,t){const i=new jn(n,e,t);return i.texture.mapping=dr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vi(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function dp(n,e,t){const i=new Float32Array(Dn),r=new He(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Dn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ga(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Do(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Lo(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function ga(){return`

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
	`}function pp(n){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const c=s.mapping,l=c===Zr||c===Qr,u=c===bi||c===ti;if(l||u){let p=e.get(s);const _=p!==void 0?p.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==_)return t===null&&(t=new Po(n)),p=l?t.fromEquirectangular(s,p):t.fromCubemap(s,p),p.texture.pmremVersion=s.pmremVersion,e.set(s,p),p.texture;if(p!==void 0)return p.texture;{const v=s.image;return l&&v&&v.height>0||u&&v&&r(v)?(t===null&&(t=new Po(n)),p=l?t.fromEquirectangular(s):t.fromCubemap(s),p.texture.pmremVersion=s.pmremVersion,e.set(s,p),s.addEventListener("dispose",a),p.texture):null}}}return s}function r(s){let c=0;const l=6;for(let u=0;u<l;u++)s[u]!==void 0&&c++;return c===l}function a(s){const c=s.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function hp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&kr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function _p(n,e,t,i){const r={},a=new WeakMap;function o(p){const _=p.target;_.index!==null&&e.remove(_.index);for(const A in _.attributes)e.remove(_.attributes[A]);_.removeEventListener("dispose",o),delete r[_.id];const v=a.get(_);v&&(e.remove(v),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function s(p,_){return r[_.id]===!0||(_.addEventListener("dispose",o),r[_.id]=!0,t.memory.geometries++),_}function c(p){const _=p.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function l(p){const _=[],v=p.index,A=p.attributes.position;let g=0;if(v!==null){const C=v.array;g=v.version;for(let R=0,T=C.length;R<T;R+=3){const M=C[R+0],b=C[R+1],P=C[R+2];_.push(M,b,b,P,P,M)}}else if(A!==void 0){const C=A.array;g=A.version;for(let R=0,T=C.length/3-1;R<T;R+=3){const M=R+0,b=R+1,P=R+2;_.push(M,b,b,P,P,M)}}else return;const d=new(Gc(_)?Fc:Bc)(_,1);d.version=g;const f=a.get(p);f&&e.remove(f),a.set(p,d)}function u(p){const _=a.get(p);if(_){const v=p.index;v!==null&&_.version<v.version&&l(p)}else l(p);return a.get(p)}return{get:s,update:c,getWireframeAttribute:u}}function mp(n,e,t){let i;function r(_){i=_}let a,o;function s(_){a=_.type,o=_.bytesPerElement}function c(_,v){n.drawElements(i,v,a,_*o),t.update(v,i,1)}function l(_,v,A){A!==0&&(n.drawElementsInstanced(i,v,a,_*o,A),t.update(v,i,A))}function u(_,v,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,_,0,A);let d=0;for(let f=0;f<A;f++)d+=v[f];t.update(d,i,1)}function p(_,v,A,g){if(A===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<_.length;f++)l(_[f]/o,v[f],g[f]);else{d.multiDrawElementsInstancedWEBGL(i,v,0,a,_,0,g,0,A);let f=0;for(let C=0;C<A;C++)f+=v[C]*g[C];t.update(f,i,1)}}this.setMode=r,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function gp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=s*(a/3);break;case n.LINES:t.lines+=s*(a/2);break;case n.LINE_STRIP:t.lines+=s*(a-1);break;case n.LINE_LOOP:t.lines+=s*a;break;case n.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vp(n,e,t){const i=new WeakMap,r=new wt;function a(o,s,c){const l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,p=u!==void 0?u.length:0;let _=i.get(s);if(_===void 0||_.count!==p){let m=function(){P.dispose(),i.delete(s),s.removeEventListener("dispose",m)};_!==void 0&&_.texture.dispose();const v=s.morphAttributes.position!==void 0,A=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],C=s.morphAttributes.color||[];let R=0;v===!0&&(R=1),A===!0&&(R=2),g===!0&&(R=3);let T=s.attributes.position.count*R,M=1;T>e.maxTextureSize&&(M=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const b=new Float32Array(T*M*4*p),P=new bs(b,T,M,p);P.type=Ln,P.needsUpdate=!0;const D=R*4;for(let S=0;S<p;S++){const w=d[S],U=f[S],G=C[S],z=T*M*4*S;for(let X=0;X<w.count;X++){const k=X*D;v===!0&&(r.fromBufferAttribute(w,X),b[z+k+0]=r.x,b[z+k+1]=r.y,b[z+k+2]=r.z,b[z+k+3]=0),A===!0&&(r.fromBufferAttribute(U,X),b[z+k+4]=r.x,b[z+k+5]=r.y,b[z+k+6]=r.z,b[z+k+7]=0),g===!0&&(r.fromBufferAttribute(G,X),b[z+k+8]=r.x,b[z+k+9]=r.y,b[z+k+10]=r.z,b[z+k+11]=G.itemSize===4?r.w:1)}}_={count:p,texture:P,size:new xt(T,M)},i.set(s,_),s.addEventListener("dispose",m)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const A=s.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",A),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}return{update:a}}function Sp(n,e,t,i){let r=new WeakMap;function a(c){const l=i.render.frame,u=c.geometry,p=e.get(c,u);if(r.get(p)!==l&&(e.update(p),r.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const _=c.skeleton;r.get(_)!==l&&(_.update(),r.set(_,l))}return p}function o(){r=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}const Ls=new Qc,Uo=new ms(1,1),Us=new bs,Is=new Zc,Ns=new $c,Io=[],No=[],Oo=new Float32Array(16),Fo=new Float32Array(9),Bo=new Float32Array(4);function ci(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=Io[r];if(a===void 0&&(a=new Float32Array(r),Io[r]=a),e!==0){i.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,n[o].toArray(a,s)}return a}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pr(n,e){let t=No[e];t===void 0&&(t=new Int32Array(e),No[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ep(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function Tp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function xp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function Ap(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Bo.set(i),n.uniformMatrix2fv(this.addr,!1,Bo),gt(t,i)}}function Rp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Fo.set(i),n.uniformMatrix3fv(this.addr,!1,Fo),gt(t,i)}}function bp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Oo.set(i),n.uniformMatrix4fv(this.addr,!1,Oo),gt(t,i)}}function Cp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function Pp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function yp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function Dp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function Up(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function Ip(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function Np(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Uo.compareFunction=gs,a=Uo):a=Ls,t.setTexture2D(e||a,r)}function Op(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Is,r)}function Fp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ns,r)}function Bp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Us,r)}function Gp(n){switch(n){case 5126:return Ep;case 35664:return Mp;case 35665:return Tp;case 35666:return xp;case 35674:return Ap;case 35675:return Rp;case 35676:return bp;case 5124:case 35670:return Cp;case 35667:case 35671:return wp;case 35668:case 35672:return Pp;case 35669:case 35673:return yp;case 5125:return Dp;case 36294:return Lp;case 36295:return Up;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Bp}}function Hp(n,e){n.uniform1fv(this.addr,e)}function Vp(n,e){const t=ci(e,this.size,2);n.uniform2fv(this.addr,t)}function kp(n,e){const t=ci(e,this.size,3);n.uniform3fv(this.addr,t)}function zp(n,e){const t=ci(e,this.size,4);n.uniform4fv(this.addr,t)}function Wp(n,e){const t=ci(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xp(n,e){const t=ci(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yp(n,e){const t=ci(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qp(n,e){n.uniform1iv(this.addr,e)}function Kp(n,e){n.uniform2iv(this.addr,e)}function $p(n,e){n.uniform3iv(this.addr,e)}function Zp(n,e){n.uniform4iv(this.addr,e)}function Qp(n,e){n.uniform1uiv(this.addr,e)}function Jp(n,e){n.uniform2uiv(this.addr,e)}function jp(n,e){n.uniform3uiv(this.addr,e)}function eh(n,e){n.uniform4uiv(this.addr,e)}function th(n,e,t){const i=this.cache,r=e.length,a=pr(t,r);mt(i,a)||(n.uniform1iv(this.addr,a),gt(i,a));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ls,a[o])}function nh(n,e,t){const i=this.cache,r=e.length,a=pr(t,r);mt(i,a)||(n.uniform1iv(this.addr,a),gt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Is,a[o])}function ih(n,e,t){const i=this.cache,r=e.length,a=pr(t,r);mt(i,a)||(n.uniform1iv(this.addr,a),gt(i,a));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ns,a[o])}function rh(n,e,t){const i=this.cache,r=e.length,a=pr(t,r);mt(i,a)||(n.uniform1iv(this.addr,a),gt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Us,a[o])}function ah(n){switch(n){case 5126:return Hp;case 35664:return Vp;case 35665:return kp;case 35666:return zp;case 35674:return Wp;case 35675:return Xp;case 35676:return Yp;case 5124:case 35670:return qp;case 35667:case 35671:return Kp;case 35668:case 35672:return $p;case 35669:case 35673:return Zp;case 5125:return Qp;case 36294:return Jp;case 36295:return jp;case 36296:return eh;case 35678:case 36198:case 36298:case 36306:case 35682:return th;case 35679:case 36299:case 36307:return nh;case 35680:case 36300:case 36308:case 36293:return ih;case 36289:case 36303:case 36311:case 36292:return rh}}class oh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gp(t.type)}}class sh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ah(t.type)}}class lh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(e,t[s.id],i)}}}const Lr=/(\w+)(\])?(\[|\.)?/g;function Go(n,e){n.seq.push(e),n.map[e.id]=e}function ch(n,e,t){const i=n.name,r=i.length;for(Lr.lastIndex=0;;){const a=Lr.exec(i),o=Lr.lastIndex;let s=a[1];const c=a[2]==="]",l=a[3];if(c&&(s=s|0),l===void 0||l==="["&&o+2===r){Go(t,l===void 0?new oh(s,n,e):new sh(s,n,e));break}else{let p=t.map[s];p===void 0&&(p=new lh(s),Go(t,p)),t=p}}}class Yi{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);ch(a,o,this)}}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],c=i[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ho(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const fh=37297;let uh=0;function dh(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const Vo=new Xe;function ph(n){pt._getMatrix(Vo,pt.workingColorSpace,n);const e=`mat3( ${Vo.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ko(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+dh(n.getShaderSource(e),s)}else return a}function hh(n,e){const t=ph(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _h(n,e){let t;switch(e){case Kc:t="Linear";break;case qc:t="Reinhard";break;case Yc:t="Cineon";break;case Xc:t="ACESFilmic";break;case Wc:t="AgX";break;case zc:t="Neutral";break;case kc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ki=new He;function mh(){pt.getLuminanceCoefficients(ki);const n=ki.x.toFixed(4),e=ki.y.toFixed(4),t=ki.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gh(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hi).join(`
`)}function vh(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sh(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),o=a.name;let s=1;a.type===n.FLOAT_MAT2&&(s=2),a.type===n.FLOAT_MAT3&&(s=3),a.type===n.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:n.getAttribLocation(e,o),locationSize:s}}return t}function hi(n){return n!==""}function zo(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wo(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Eh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ea(n){return n.replace(Eh,Th)}const Mh=new Map;function Th(n,e){let t=Oe[e];if(t===void 0){const i=Mh.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ea(t)}const xh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xo(n){return n.replace(xh,Ah)}function Ah(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yo(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rh(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vs?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===on&&(e="SHADOWMAP_TYPE_VSM"),e}function bh(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bi:case ti:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ch(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ti&&(e="ENVMAP_MODE_REFRACTION"),e}function wh(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tf:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case jc:e="ENVMAP_BLENDING_ADD";break}return e}function Ph(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yh(n,e,t,i){const r=n.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const c=Rh(t),l=bh(t),u=Ch(t),p=wh(t),_=Ph(t),v=gh(t),A=vh(a),g=r.createProgram();let d,f,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(hi).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(hi).join(`
`),f.length>0&&(f+=`
`)):(d=[Yo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hi).join(`
`),f=[Yo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?Oe.tonemapping_pars_fragment:"",t.toneMapping!==_n?_h("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,hh("linearToOutputTexel",t.outputColorSpace),mh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hi).join(`
`)),o=ea(o),o=zo(o,t),o=Wo(o,t),s=ea(s),s=zo(s,t),s=Wo(s,t),o=Xo(o),s=Xo(s),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,d=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const R=C+d+o,T=C+f+s,M=Ho(r,r.VERTEX_SHADER,R),b=Ho(r,r.FRAGMENT_SHADER,T);r.attachShader(g,M),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function P(w){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(b)||"",X=U.trim(),k=G.trim(),Z=z.trim();let H=!0,ue=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,b);else{const ge=ko(r,M,"vertex"),xe=ko(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+X+`
`+ge+`
`+xe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(k===""||Z==="")&&(ue=!1);ue&&(w.diagnostics={runnable:H,programLog:X,vertexShader:{log:k,prefix:d},fragmentShader:{log:Z,prefix:f}})}r.deleteShader(M),r.deleteShader(b),D=new Yi(r,g),m=Sh(r,g)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let m;this.getAttributes=function(){return m===void 0&&P(this),m};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,fh)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uh++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}let Dh=0;class Lh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Uh(e),t.set(e,i)),i}}class Uh{constructor(e){this.id=Dh++,this.code=e,this.usedTimes=0}}function Ih(n,e,t,i,r,a,o){const s=new Hc,c=new Lh,l=new Set,u=[],p=r.logarithmicDepthBuffer,_=r.vertexTextures;let v=r.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,S,w,U,G){const z=U.fog,X=G.geometry,k=m.isMeshStandardMaterial?U.environment:null,Z=(m.isMeshStandardMaterial?t:e).get(m.envMap||k),H=Z&&Z.mapping===dr?Z.image.height:null,ue=A[m.type];m.precision!==null&&(v=r.getMaxPrecision(m.precision),v!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",v,"instead."));const ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=ge!==void 0?ge.length:0;let Ue=0;X.morphAttributes.position!==void 0&&(Ue=1),X.morphAttributes.normal!==void 0&&(Ue=2),X.morphAttributes.color!==void 0&&(Ue=3);let Be,Ge,Fe,Y;if(ue){const Ye=en[ue];Be=Ye.vertexShader,Ge=Ye.fragmentShader}else Be=m.vertexShader,Ge=m.fragmentShader,c.update(m),Fe=c.getVertexShaderID(m),Y=c.getFragmentShaderID(m);const Q=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Pe=G.isInstancedMesh===!0,Ee=G.isBatchedMesh===!0,Ve=!!m.map,_t=!!m.matcap,y=!!Z,Qe=!!m.aoMap,ye=!!m.lightMap,be=!!m.bumpMap,pe=!!m.normalMap,qe=!!m.displacementMap,_e=!!m.emissiveMap,Ie=!!m.metalnessMap,ie=!!m.roughnessMap,Ae=m.anisotropy>0,x=m.clearcoat>0,h=m.dispersion>0,O=m.iridescence>0,W=m.sheen>0,K=m.transmission>0,V=Ae&&!!m.anisotropyMap,J=x&&!!m.clearcoatMap,q=x&&!!m.clearcoatNormalMap,ae=x&&!!m.clearcoatRoughnessMap,se=O&&!!m.iridescenceMap,j=O&&!!m.iridescenceThicknessMap,le=W&&!!m.sheenColorMap,Ce=W&&!!m.sheenRoughnessMap,Me=!!m.specularMap,ce=!!m.specularColorMap,Ne=!!m.specularIntensityMap,L=K&&!!m.transmissionMap,ne=K&&!!m.thicknessMap,re=!!m.gradientMap,me=!!m.alphaMap,ee=m.alphaTest>0,$=!!m.alphaHash,Se=!!m.extensions;let Le=_n;m.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Le=n.toneMapping);const et={shaderID:ue,shaderType:m.type,shaderName:m.name,vertexShader:Be,fragmentShader:Ge,defines:m.defines,customVertexShaderID:Fe,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:v,batching:Ee,batchingColor:Ee&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:fr,alphaToCoverage:!!m.alphaToCoverage,map:Ve,matcap:_t,envMap:y,envMapMode:y&&Z.mapping,envMapCubeUVHeight:H,aoMap:Qe,lightMap:ye,bumpMap:be,normalMap:pe,displacementMap:_&&qe,emissiveMap:_e,normalMapObjectSpace:pe&&m.normalMapType===Nc,normalMapTangentSpace:pe&&m.normalMapType===Ic,metalnessMap:Ie,roughnessMap:ie,anisotropy:Ae,anisotropyMap:V,clearcoat:x,clearcoatMap:J,clearcoatNormalMap:q,clearcoatRoughnessMap:ae,dispersion:h,iridescence:O,iridescenceMap:se,iridescenceThicknessMap:j,sheen:W,sheenColorMap:le,sheenRoughnessMap:Ce,specularMap:Me,specularColorMap:ce,specularIntensityMap:Ne,transmission:K,transmissionMap:L,thicknessMap:ne,gradientMap:re,opaque:m.transparent===!1&&m.blending===Xi&&m.alphaToCoverage===!1,alphaMap:me,alphaTest:ee,alphaHash:$,combine:m.combine,mapUv:Ve&&g(m.map.channel),aoMapUv:Qe&&g(m.aoMap.channel),lightMapUv:ye&&g(m.lightMap.channel),bumpMapUv:be&&g(m.bumpMap.channel),normalMapUv:pe&&g(m.normalMap.channel),displacementMapUv:qe&&g(m.displacementMap.channel),emissiveMapUv:_e&&g(m.emissiveMap.channel),metalnessMapUv:Ie&&g(m.metalnessMap.channel),roughnessMapUv:ie&&g(m.roughnessMap.channel),anisotropyMapUv:V&&g(m.anisotropyMap.channel),clearcoatMapUv:J&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:q&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:j&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(m.sheenRoughnessMap.channel),specularMapUv:Me&&g(m.specularMap.channel),specularColorMapUv:ce&&g(m.specularColorMap.channel),specularIntensityMapUv:Ne&&g(m.specularIntensityMap.channel),transmissionMapUv:L&&g(m.transmissionMap.channel),thicknessMapUv:ne&&g(m.thicknessMap.channel),alphaMapUv:me&&g(m.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(pe||Ae),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(Ve||me),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:de,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ve&&m.map.isVideoTexture===!0&&pt.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:_e&&m.emissiveMap.isVideoTexture===!0&&pt.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Mt,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Se&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&m.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function f(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const w in m.defines)S.push(w),S.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(C(S,m),R(S,m),S.push(n.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()}function C(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapCubeUVHeight),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.morphAttributeCount),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbes),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function R(m,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),S.gradientMap&&s.enable(22),m.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),m.push(s.mask)}function T(m){const S=A[m.type];let w;if(S){const U=en[S];w=Uc.clone(U.uniforms)}else w=m.uniforms;return w}function M(m,S){let w;for(let U=0,G=u.length;U<G;U++){const z=u[U];if(z.cacheKey===S){w=z,++w.usedTimes;break}}return w===void 0&&(w=new yh(n,S,m,a),u.push(w)),w}function b(m){if(--m.usedTimes===0){const S=u.indexOf(m);u[S]=u[u.length-1],u.pop(),m.destroy()}}function P(m){c.remove(m)}function D(){c.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:T,acquireProgram:M,releaseProgram:b,releaseShaderCache:P,programs:u,dispose:D}}function Nh(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let s=n.get(o);return s===void 0&&(s={},n.set(o,s)),s}function i(o){n.delete(o)}function r(o,s,c){n.get(o)[s]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function Oh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qo(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ko(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function o(p,_,v,A,g,d){let f=n[e];return f===void 0?(f={id:p.id,object:p,geometry:_,material:v,groupOrder:A,renderOrder:p.renderOrder,z:g,group:d},n[e]=f):(f.id=p.id,f.object=p,f.geometry=_,f.material=v,f.groupOrder=A,f.renderOrder=p.renderOrder,f.z=g,f.group=d),e++,f}function s(p,_,v,A,g,d){const f=o(p,_,v,A,g,d);v.transmission>0?i.push(f):v.transparent===!0?r.push(f):t.push(f)}function c(p,_,v,A,g,d){const f=o(p,_,v,A,g,d);v.transmission>0?i.unshift(f):v.transparent===!0?r.unshift(f):t.unshift(f)}function l(p,_){t.length>1&&t.sort(p||Oh),i.length>1&&i.sort(_||qo),r.length>1&&r.sort(_||qo)}function u(){for(let p=e,_=n.length;p<_;p++){const v=n[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:s,unshift:c,finish:u,sort:l}}function Fh(){let n=new WeakMap;function e(i,r){const a=n.get(i);let o;return a===void 0?(o=new Ko,n.set(i,[o])):r>=a.length?(o=new Ko,a.push(o)):o=a[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bh(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new He,color:new tt};break;case"SpotLight":t={position:new He,direction:new He,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new He,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new He,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new He,halfWidth:new He,halfHeight:new He};break}return n[e.id]=t,t}}}function Gh(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Hh=0;function Vh(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kh(n){const e=new Bh,t=Gh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new He);const r=new He,a=new Jn,o=new Jn;function s(l){let u=0,p=0,_=0;for(let m=0;m<9;m++)i.probe[m].set(0,0,0);let v=0,A=0,g=0,d=0,f=0,C=0,R=0,T=0,M=0,b=0,P=0;l.sort(Vh);for(let m=0,S=l.length;m<S;m++){const w=l[m],U=w.color,G=w.intensity,z=w.distance,X=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=U.r*G,p+=U.g*G,_+=U.b*G;else if(w.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(w.sh.coefficients[k],G);P++}else if(w.isDirectionalLight){const k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Z=w.shadow,H=t.get(w);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[v]=H,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=w.shadow.matrix,C++}i.directional[v]=k,v++}else if(w.isSpotLight){const k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(U).multiplyScalar(G),k.distance=z,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,i.spot[g]=k;const Z=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,Z.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[g]=Z.matrix,w.castShadow){const H=t.get(w);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=X,T++}g++}else if(w.isRectAreaLight){const k=e.get(w);k.color.copy(U).multiplyScalar(G),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),i.rectArea[d]=k,d++}else if(w.isPointLight){const k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){const Z=w.shadow,H=t.get(w);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[A]=H,i.pointShadowMap[A]=X,i.pointShadowMatrix[A]=w.shadow.matrix,R++}i.point[A]=k,A++}else if(w.isHemisphereLight){const k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(G),k.groundColor.copy(w.groundColor).multiplyScalar(G),i.hemi[f]=k,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=_;const D=i.hash;(D.directionalLength!==v||D.pointLength!==A||D.spotLength!==g||D.rectAreaLength!==d||D.hemiLength!==f||D.numDirectionalShadows!==C||D.numPointShadows!==R||D.numSpotShadows!==T||D.numSpotMaps!==M||D.numLightProbes!==P)&&(i.directional.length=v,i.spot.length=g,i.rectArea.length=d,i.point.length=A,i.hemi.length=f,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=T+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=P,D.directionalLength=v,D.pointLength=A,D.spotLength=g,D.rectAreaLength=d,D.hemiLength=f,D.numDirectionalShadows=C,D.numPointShadows=R,D.numSpotShadows=T,D.numSpotMaps=M,D.numLightProbes=P,i.version=Hh++)}function c(l,u){let p=0,_=0,v=0,A=0,g=0;const d=u.matrixWorldInverse;for(let f=0,C=l.length;f<C;f++){const R=l[f];if(R.isDirectionalLight){const T=i.directional[p];T.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),p++}else if(R.isSpotLight){const T=i.spot[v];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),v++}else if(R.isRectAreaLight){const T=i.rectArea[A];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),o.identity(),a.copy(R.matrixWorld),a.premultiply(d),o.extractRotation(a),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(R.isPointLight){const T=i.point[_];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),_++}else if(R.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(d),g++}}}return{setup:s,setupView:c,state:i}}function $o(n){const e=new kh(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function s(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function zh(n){let e=new WeakMap;function t(r,a=0){const o=e.get(r);let s;return o===void 0?(s=new $o(n),e.set(r,[s])):a>=o.length?(s=new $o(n),o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const Wh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xh=`uniform sampler2D shadow_pass;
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
}`;function Yh(n,e,t){let i=new _s;const r=new xt,a=new xt,o=new wt,s=new vc({depthPacking:Sc}),c=new Ec,l={},u=t.maxTextureSize,p={[xi]:Vt,[Vt]:xi,[Mt]:Mt},_=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Wh,fragmentShader:Xh}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const A=new ur;A.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ke(A,_),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let f=this.type;this.render=function(b,P,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;const m=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),U=n.state;U.setBlending(In),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=f!==on&&this.type===on,z=f===on&&this.type!==on;for(let X=0,k=b.length;X<k;X++){const Z=b[X],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ue=H.getFrameExtents();if(r.multiply(ue),a.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/ue.x),r.x=a.x*ue.x,H.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/ue.y),r.y=a.y*ue.y,H.mapSize.y=a.y)),H.map===null||G===!0||z===!0){const xe=this.type!==on?{minFilter:vi,magFilter:vi}:{};H.map!==null&&H.map.dispose(),H.map=new jn(r.x,r.y,xe),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ge=H.getViewportCount();for(let xe=0;xe<ge;xe++){const Ue=H.getViewport(xe);o.set(a.x*Ue.x,a.y*Ue.y,a.x*Ue.z,a.y*Ue.w),U.viewport(o),H.updateMatrices(Z,xe),i=H.getFrustum(),T(P,D,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===on&&C(H,D),H.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(m,S,w)};function C(b,P){const D=e.update(g);_.defines.VSM_SAMPLES!==b.blurSamples&&(_.defines.VSM_SAMPLES=b.blurSamples,v.defines.VSM_SAMPLES=b.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(r.x,r.y)),_.uniforms.shadow_pass.value=b.map.texture,_.uniforms.resolution.value=b.mapSize,_.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(P,null,D,_,g,null),v.uniforms.shadow_pass.value=b.mapPass.texture,v.uniforms.resolution.value=b.mapSize,v.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(P,null,D,v,g,null)}function R(b,P,D,m){let S=null;const w=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)S=w;else if(S=D.isPointLight===!0?c:s,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const U=S.uuid,G=P.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let X=z[G];X===void 0&&(X=S.clone(),z[G]=X,P.addEventListener("dispose",M)),S=X}if(S.visible=P.visible,S.wireframe=P.wireframe,m===on?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:p[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=n.properties.get(S);U.light=D}return S}function T(b,P,D,m,S){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===on)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const G=e.update(b),z=b.material;if(Array.isArray(z)){const X=G.groups;for(let k=0,Z=X.length;k<Z;k++){const H=X[k],ue=z[H.materialIndex];if(ue&&ue.visible){const ge=R(b,ue,m,S);b.onBeforeShadow(n,b,P,D,G,ge,H),n.renderBufferDirect(D,null,G,ge,b,H),b.onAfterShadow(n,b,P,D,G,ge,H)}}}else if(z.visible){const X=R(b,z,m,S);b.onBeforeShadow(n,b,P,D,G,X,null),n.renderBufferDirect(D,null,G,X,b,null),b.onAfterShadow(n,b,P,D,G,X,null)}}const U=b.children;for(let G=0,z=U.length;G<z;G++)T(U[G],P,D,m,S)}function M(b){b.target.removeEventListener("dispose",M);for(const D in l){const m=l[D],S=b.target.uuid;S in m&&(m[S].dispose(),delete m[S])}}}const qh={[$r]:Kr,[qr]:Wr,[Yr]:zr,[Qi]:Xr,[Kr]:$r,[Wr]:qr,[zr]:Yr,[Xr]:Qi};function Kh(n,e){function t(){let L=!1;const ne=new wt;let re=null;const me=new wt(0,0,0,0);return{setMask:function(ee){re!==ee&&!L&&(n.colorMask(ee,ee,ee,ee),re=ee)},setLocked:function(ee){L=ee},setClear:function(ee,$,Se,Le,et){et===!0&&(ee*=Le,$*=Le,Se*=Le),ne.set(ee,$,Se,Le),me.equals(ne)===!1&&(n.clearColor(ee,$,Se,Le),me.copy(ne))},reset:function(){L=!1,re=null,me.set(-1,0,0,0)}}}function i(){let L=!1,ne=!1,re=null,me=null,ee=null;return{setReversed:function($){if(ne!==$){const Se=e.get("EXT_clip_control");$?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ne=$;const Le=ee;ee=null,this.setClear(Le)}},getReversed:function(){return ne},setTest:function($){$?Q(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function($){re!==$&&!L&&(n.depthMask($),re=$)},setFunc:function($){if(ne&&($=qh[$]),me!==$){switch($){case $r:n.depthFunc(n.NEVER);break;case Kr:n.depthFunc(n.ALWAYS);break;case qr:n.depthFunc(n.LESS);break;case Qi:n.depthFunc(n.LEQUAL);break;case Yr:n.depthFunc(n.EQUAL);break;case Xr:n.depthFunc(n.GEQUAL);break;case Wr:n.depthFunc(n.GREATER);break;case zr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=$}},setLocked:function($){L=$},setClear:function($){ee!==$&&(ne&&($=1-$),n.clearDepth($),ee=$)},reset:function(){L=!1,re=null,me=null,ee=null,ne=!1}}}function r(){let L=!1,ne=null,re=null,me=null,ee=null,$=null,Se=null,Le=null,et=null;return{setTest:function(Ye){L||(Ye?Q(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(Ye){ne!==Ye&&!L&&(n.stencilMask(Ye),ne=Ye)},setFunc:function(Ye,an,Jt){(re!==Ye||me!==an||ee!==Jt)&&(n.stencilFunc(Ye,an,Jt),re=Ye,me=an,ee=Jt)},setOp:function(Ye,an,Jt){($!==Ye||Se!==an||Le!==Jt)&&(n.stencilOp(Ye,an,Jt),$=Ye,Se=an,Le=Jt)},setLocked:function(Ye){L=Ye},setClear:function(Ye){et!==Ye&&(n.clearStencil(Ye),et=Ye)},reset:function(){L=!1,ne=null,re=null,me=null,ee=null,$=null,Se=null,Le=null,et=null}}}const a=new t,o=new i,s=new r,c=new WeakMap,l=new WeakMap;let u={},p={},_=new WeakMap,v=[],A=null,g=!1,d=null,f=null,C=null,R=null,T=null,M=null,b=null,P=new tt(0,0,0),D=0,m=!1,S=null,w=null,U=null,G=null,z=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Z>=2);let ue=null,ge={};const xe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Be=new wt().fromArray(xe),Ge=new wt().fromArray(Ue);function Fe(L,ne,re,me){const ee=new Uint8Array(4),$=n.createTexture();n.bindTexture(L,$),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<re;Se++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(ne+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return $}const Y={};Y[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Qi),be(!1),pe(vo),Q(n.CULL_FACE),Qe(In);function Q(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function de(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Pe(L,ne){return p[L]!==ne?(n.bindFramebuffer(L,ne),p[L]=ne,L===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ne),L===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ee(L,ne){let re=v,me=!1;if(L){re=_.get(ne),re===void 0&&(re=[],_.set(ne,re));const ee=L.textures;if(re.length!==ee.length||re[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Se=ee.length;$<Se;$++)re[$]=n.COLOR_ATTACHMENT0+$;re.length=ee.length,me=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,me=!0);me&&n.drawBuffers(re)}function Ve(L){return A!==L?(n.useProgram(L),A=L,!0):!1}const _t={[ui]:n.FUNC_ADD,[Wl]:n.FUNC_SUBTRACT,[zl]:n.FUNC_REVERSE_SUBTRACT};_t[nf]=n.MIN,_t[rf]=n.MAX;const y={[ac]:n.ZERO,[rc]:n.ONE,[ic]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[tc]:n.SRC_ALPHA_SATURATE,[ec]:n.DST_COLOR,[jl]:n.DST_ALPHA,[Jl]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[Zl]:n.ONE_MINUS_DST_COLOR,[$l]:n.ONE_MINUS_DST_ALPHA,[Kl]:n.CONSTANT_COLOR,[ql]:n.ONE_MINUS_CONSTANT_COLOR,[Yl]:n.CONSTANT_ALPHA,[Xl]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(L,ne,re,me,ee,$,Se,Le,et,Ye){if(L===In){g===!0&&(de(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),L!==Dc){if(L!==d||Ye!==m){if((f!==ui||T!==ui)&&(n.blendEquation(n.FUNC_ADD),f=ui,T=ui),Ye)switch(L){case Xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case Eo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case So:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}C=null,R=null,M=null,b=null,P.set(0,0,0),D=0,d=L,m=Ye}return}ee=ee||ne,$=$||re,Se=Se||me,(ne!==f||ee!==T)&&(n.blendEquationSeparate(_t[ne],_t[ee]),f=ne,T=ee),(re!==C||me!==R||$!==M||Se!==b)&&(n.blendFuncSeparate(y[re],y[me],y[$],y[Se]),C=re,R=me,M=$,b=Se),(Le.equals(P)===!1||et!==D)&&(n.blendColor(Le.r,Le.g,Le.b,et),P.copy(Le),D=et),d=L,m=!1}function ye(L,ne){L.side===Mt?de(n.CULL_FACE):Q(n.CULL_FACE);let re=L.side===Vt;ne&&(re=!re),be(re),L.blending===Xi&&L.transparent===!1?Qe(In):Qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),a.setMask(L.colorWrite);const me=L.stencilWrite;s.setTest(me),me&&(s.setMask(L.stencilWriteMask),s.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),s.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function pe(L){L!==Pc?(Q(n.CULL_FACE),L!==w&&(L===vo?n.cullFace(n.BACK):L===yc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),w=L}function qe(L){L!==U&&(k&&n.lineWidth(L),U=L)}function _e(L,ne,re){L?(Q(n.POLYGON_OFFSET_FILL),(G!==ne||z!==re)&&(n.polygonOffset(ne,re),G=ne,z=re)):de(n.POLYGON_OFFSET_FILL)}function Ie(L){L?Q(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function ie(L){L===void 0&&(L=n.TEXTURE0+X-1),ue!==L&&(n.activeTexture(L),ue=L)}function Ae(L,ne,re){re===void 0&&(ue===null?re=n.TEXTURE0+X-1:re=ue);let me=ge[re];me===void 0&&(me={type:void 0,texture:void 0},ge[re]=me),(me.type!==L||me.texture!==ne)&&(ue!==re&&(n.activeTexture(re),ue=re),n.bindTexture(L,ne||Y[L]),me.type=L,me.texture=ne)}function x(){const L=ge[ue];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function h(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(L){Be.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Be.copy(L))}function Ce(L){Ge.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Ge.copy(L))}function Me(L,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let me=re.get(L);me===void 0&&(me=n.getUniformBlockIndex(ne,L.name),re.set(L,me))}function ce(L,ne){const me=l.get(ne).get(L);c.get(ne)!==me&&(n.uniformBlockBinding(ne,me,L.__bindingPointIndex),c.set(ne,me))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,ge={},p={},_=new WeakMap,v=[],A=null,g=!1,d=null,f=null,C=null,R=null,T=null,M=null,b=null,P=new tt(0,0,0),D=0,m=!1,S=null,w=null,U=null,G=null,z=null,Be.set(0,0,n.canvas.width,n.canvas.height),Ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:Q,disable:de,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:Ve,setBlending:Qe,setMaterial:ye,setFlipSided:be,setCullFace:pe,setLineWidth:qe,setPolygonOffset:_e,setScissorTest:Ie,activeTexture:ie,bindTexture:Ae,unbindTexture:x,compressedTexImage2D:h,compressedTexImage3D:O,texImage2D:se,texImage3D:j,updateUBOMapping:Me,uniformBlockBinding:ce,texStorage2D:q,texStorage3D:ae,texSubImage2D:W,texSubImage3D:K,compressedTexSubImage2D:V,compressedTexSubImage3D:J,scissor:le,viewport:Ce,reset:Ne}}function $h(n,e,t,i,r,a,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap;let p;const _=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(x,h){return v?new OffscreenCanvas(x,h):Jc("canvas")}function g(x,h,O){let W=1;const K=Ae(x);if((K.width>O||K.height>O)&&(W=O/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const V=Math.floor(W*K.width),J=Math.floor(W*K.height);p===void 0&&(p=A(V,J));const q=h?A(V,J):p;return q.width=V,q.height=J,q.getContext("2d").drawImage(x,0,0,V,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+V+"x"+J+")."),q}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),x;return x}function d(x){return x.generateMipmaps}function f(x){n.generateMipmap(x)}function C(x){return x.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?n.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(x,h,O,W,K=!1){if(x!==null){if(n[x]!==void 0)return n[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let V=h;if(h===n.RED&&(O===n.FLOAT&&(V=n.R32F),O===n.HALF_FLOAT&&(V=n.R16F),O===n.UNSIGNED_BYTE&&(V=n.R8)),h===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(V=n.R8UI),O===n.UNSIGNED_SHORT&&(V=n.R16UI),O===n.UNSIGNED_INT&&(V=n.R32UI),O===n.BYTE&&(V=n.R8I),O===n.SHORT&&(V=n.R16I),O===n.INT&&(V=n.R32I)),h===n.RG&&(O===n.FLOAT&&(V=n.RG32F),O===n.HALF_FLOAT&&(V=n.RG16F),O===n.UNSIGNED_BYTE&&(V=n.RG8)),h===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(V=n.RG8UI),O===n.UNSIGNED_SHORT&&(V=n.RG16UI),O===n.UNSIGNED_INT&&(V=n.RG32UI),O===n.BYTE&&(V=n.RG8I),O===n.SHORT&&(V=n.RG16I),O===n.INT&&(V=n.RG32I)),h===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(V=n.RGB8UI),O===n.UNSIGNED_SHORT&&(V=n.RGB16UI),O===n.UNSIGNED_INT&&(V=n.RGB32UI),O===n.BYTE&&(V=n.RGB8I),O===n.SHORT&&(V=n.RGB16I),O===n.INT&&(V=n.RGB32I)),h===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),O===n.UNSIGNED_INT&&(V=n.RGBA32UI),O===n.BYTE&&(V=n.RGBA8I),O===n.SHORT&&(V=n.RGBA16I),O===n.INT&&(V=n.RGBA32I)),h===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),h===n.RGBA){const J=K?Ps:pt.getTransfer(W);O===n.FLOAT&&(V=n.RGBA32F),O===n.HALF_FLOAT&&(V=n.RGBA16F),O===n.UNSIGNED_BYTE&&(V=J===it?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function T(x,h){let O;return x?h===null||h===Ri||h===Ai?O=n.DEPTH24_STENCIL8:h===Ln?O=n.DEPTH32F_STENCIL8:h===Ji&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Ri||h===Ai?O=n.DEPTH_COMPONENT24:h===Ln?O=n.DEPTH_COMPONENT32F:h===Ji&&(O=n.DEPTH_COMPONENT16),O}function M(x,h){return d(x)===!0||x.isFramebufferTexture&&x.minFilter!==vi&&x.minFilter!==Xn?Math.log2(Math.max(h.width,h.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?h.mipmaps.length:1}function b(x){const h=x.target;h.removeEventListener("dispose",b),D(h),h.isVideoTexture&&u.delete(h)}function P(x){const h=x.target;h.removeEventListener("dispose",P),S(h)}function D(x){const h=i.get(x);if(h.__webglInit===void 0)return;const O=x.source,W=_.get(O);if(W){const K=W[h.__cacheKey];K.usedTimes--,K.usedTimes===0&&m(x),Object.keys(W).length===0&&_.delete(O)}i.remove(x)}function m(x){const h=i.get(x);n.deleteTexture(h.__webglTexture);const O=x.source,W=_.get(O);delete W[h.__cacheKey],o.memory.textures--}function S(x){const h=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(h.__webglFramebuffer[W]))for(let K=0;K<h.__webglFramebuffer[W].length;K++)n.deleteFramebuffer(h.__webglFramebuffer[W][K]);else n.deleteFramebuffer(h.__webglFramebuffer[W]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[W])}else{if(Array.isArray(h.__webglFramebuffer))for(let W=0;W<h.__webglFramebuffer.length;W++)n.deleteFramebuffer(h.__webglFramebuffer[W]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let W=0;W<h.__webglColorRenderbuffer.length;W++)h.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[W]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}const O=x.textures;for(let W=0,K=O.length;W<K;W++){const V=i.get(O[W]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(O[W])}i.remove(x)}let w=0;function U(){w=0}function G(){const x=w;return x>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+r.maxTextures),w+=1,x}function z(x){const h=[];return h.push(x.wrapS),h.push(x.wrapT),h.push(x.wrapR||0),h.push(x.magFilter),h.push(x.minFilter),h.push(x.anisotropy),h.push(x.internalFormat),h.push(x.format),h.push(x.type),h.push(x.generateMipmaps),h.push(x.premultiplyAlpha),h.push(x.flipY),h.push(x.unpackAlignment),h.push(x.colorSpace),h.join()}function X(x,h){const O=i.get(x);if(x.isVideoTexture&&Ie(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&O.__version!==x.version){const W=x.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,x,h);return}}else x.isExternalTexture&&(O.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+h)}function k(x,h){const O=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&O.__version!==x.version){Y(O,x,h);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+h)}function Z(x,h){const O=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&O.__version!==x.version){Y(O,x,h);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+h)}function H(x,h){const O=i.get(x);if(x.version>0&&O.__version!==x.version){Q(O,x,h);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+h)}const ue={[lc]:n.REPEAT,[sc]:n.CLAMP_TO_EDGE,[oc]:n.MIRRORED_REPEAT},ge={[vi]:n.NEAREST,[cc]:n.NEAREST_MIPMAP_NEAREST,[Gi]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Er]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},xe={[mc]:n.NEVER,[_c]:n.ALWAYS,[hc]:n.LESS,[gs]:n.LEQUAL,[pc]:n.EQUAL,[dc]:n.GEQUAL,[uc]:n.GREATER,[fc]:n.NOTEQUAL};function Ue(x,h){if(h.type===Ln&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===Xn||h.magFilter===Er||h.magFilter===Gi||h.magFilter===pi||h.minFilter===Xn||h.minFilter===Er||h.minFilter===Gi||h.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(x,n.TEXTURE_WRAP_S,ue[h.wrapS]),n.texParameteri(x,n.TEXTURE_WRAP_T,ue[h.wrapT]),(x===n.TEXTURE_3D||x===n.TEXTURE_2D_ARRAY)&&n.texParameteri(x,n.TEXTURE_WRAP_R,ue[h.wrapR]),n.texParameteri(x,n.TEXTURE_MAG_FILTER,ge[h.magFilter]),n.texParameteri(x,n.TEXTURE_MIN_FILTER,ge[h.minFilter]),h.compareFunction&&(n.texParameteri(x,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(x,n.TEXTURE_COMPARE_FUNC,xe[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===vi||h.minFilter!==Gi&&h.minFilter!==pi||h.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(x,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Be(x,h){let O=!1;x.__webglInit===void 0&&(x.__webglInit=!0,h.addEventListener("dispose",b));const W=h.source;let K=_.get(W);K===void 0&&(K={},_.set(W,K));const V=z(h);if(V!==x.__cacheKey){K[V]===void 0&&(K[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[V].usedTimes++;const J=K[x.__cacheKey];J!==void 0&&(K[x.__cacheKey].usedTimes--,J.usedTimes===0&&m(h)),x.__cacheKey=V,x.__webglTexture=K[V].texture}return O}function Ge(x,h,O){return Math.floor(Math.floor(x/O)/h)}function Fe(x,h,O,W){const V=x.updateRanges;if(V.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,O,W,h.data);else{V.sort((j,le)=>j.start-le.start);let J=0;for(let j=1;j<V.length;j++){const le=V[J],Ce=V[j],Me=le.start+le.count,ce=Ge(Ce.start,h.width,4),Ne=Ge(le.start,h.width,4);Ce.start<=Me+1&&ce===Ne&&Ge(Ce.start+Ce.count-1,h.width,4)===ce?le.count=Math.max(le.count,Ce.start+Ce.count-le.start):(++J,V[J]=Ce)}V.length=J+1;const q=n.getParameter(n.UNPACK_ROW_LENGTH),ae=n.getParameter(n.UNPACK_SKIP_PIXELS),se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let j=0,le=V.length;j<le;j++){const Ce=V[j],Me=Math.floor(Ce.start/4),ce=Math.ceil(Ce.count/4),Ne=Me%h.width,L=Math.floor(Me/h.width),ne=ce,re=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Ne,L,ne,re,O,W,h.data)}x.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,q),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function Y(x,h,O){let W=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(W=n.TEXTURE_3D);const K=Be(x,h),V=h.source;t.bindTexture(W,x.__webglTexture,n.TEXTURE0+O);const J=i.get(V);if(V.version!==J.__version||K===!0){t.activeTexture(n.TEXTURE0+O);const q=pt.getPrimaries(pt.workingColorSpace),ae=h.colorSpace===Wn?null:pt.getPrimaries(h.colorSpace),se=h.colorSpace===Wn||q===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let j=g(h.image,!1,r.maxTextureSize);j=ie(h,j);const le=a.convert(h.format,h.colorSpace),Ce=a.convert(h.type);let Me=R(h.internalFormat,le,Ce,h.colorSpace,h.isVideoTexture);Ue(W,h);let ce;const Ne=h.mipmaps,L=h.isVideoTexture!==!0,ne=J.__version===void 0||K===!0,re=V.dataReady,me=M(h,j);if(h.isDepthTexture)Me=T(h.format===Zi,h.type),ne&&(L?t.texStorage2D(n.TEXTURE_2D,1,Me,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,Me,j.width,j.height,0,le,Ce,null));else if(h.isDataTexture)if(Ne.length>0){L&&ne&&t.texStorage2D(n.TEXTURE_2D,me,Me,Ne[0].width,Ne[0].height);for(let ee=0,$=Ne.length;ee<$;ee++)ce=Ne[ee],L?re&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ce.width,ce.height,le,Ce,ce.data):t.texImage2D(n.TEXTURE_2D,ee,Me,ce.width,ce.height,0,le,Ce,ce.data);h.generateMipmaps=!1}else L?(ne&&t.texStorage2D(n.TEXTURE_2D,me,Me,j.width,j.height),re&&Fe(h,j,le,Ce)):t.texImage2D(n.TEXTURE_2D,0,Me,j.width,j.height,0,le,Ce,j.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){L&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Me,Ne[0].width,Ne[0].height,j.depth);for(let ee=0,$=Ne.length;ee<$;ee++)if(ce=Ne[ee],h.format!==cn)if(le!==null)if(L){if(re)if(h.layerUpdates.size>0){const Se=To(ce.width,ce.height,h.format,h.type);for(const Le of h.layerUpdates){const et=ce.data.subarray(Le*Se/ce.data.BYTES_PER_ELEMENT,(Le+1)*Se/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Le,ce.width,ce.height,1,le,et)}h.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,j.depth,le,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Me,ce.width,ce.height,j.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,j.depth,le,Ce,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Me,ce.width,ce.height,j.depth,0,le,Ce,ce.data)}else{L&&ne&&t.texStorage2D(n.TEXTURE_2D,me,Me,Ne[0].width,Ne[0].height);for(let ee=0,$=Ne.length;ee<$;ee++)ce=Ne[ee],h.format!==cn?le!==null?L?re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,ce.width,ce.height,le,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Me,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?re&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ce.width,ce.height,le,Ce,ce.data):t.texImage2D(n.TEXTURE_2D,ee,Me,ce.width,ce.height,0,le,Ce,ce.data)}else if(h.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Me,j.width,j.height,j.depth),re)if(h.layerUpdates.size>0){const ee=To(j.width,j.height,h.format,h.type);for(const $ of h.layerUpdates){const Se=j.data.subarray($*ee/j.data.BYTES_PER_ELEMENT,($+1)*ee/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,j.width,j.height,1,le,Ce,Se)}h.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,Ce,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,j.width,j.height,j.depth,0,le,Ce,j.data);else if(h.isData3DTexture)L?(ne&&t.texStorage3D(n.TEXTURE_3D,me,Me,j.width,j.height,j.depth),re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,Ce,j.data)):t.texImage3D(n.TEXTURE_3D,0,Me,j.width,j.height,j.depth,0,le,Ce,j.data);else if(h.isFramebufferTexture){if(ne)if(L)t.texStorage2D(n.TEXTURE_2D,me,Me,j.width,j.height);else{let ee=j.width,$=j.height;for(let Se=0;Se<me;Se++)t.texImage2D(n.TEXTURE_2D,Se,Me,ee,$,0,le,Ce,null),ee>>=1,$>>=1}}else if(Ne.length>0){if(L&&ne){const ee=Ae(Ne[0]);t.texStorage2D(n.TEXTURE_2D,me,Me,ee.width,ee.height)}for(let ee=0,$=Ne.length;ee<$;ee++)ce=Ne[ee],L?re&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,le,Ce,ce):t.texImage2D(n.TEXTURE_2D,ee,Me,le,Ce,ce);h.generateMipmaps=!1}else if(L){if(ne){const ee=Ae(j);t.texStorage2D(n.TEXTURE_2D,me,Me,ee.width,ee.height)}re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ce,j)}else t.texImage2D(n.TEXTURE_2D,0,Me,le,Ce,j);d(h)&&f(W),J.__version=V.version,h.onUpdate&&h.onUpdate(h)}x.__version=h.version}function Q(x,h,O){if(h.image.length!==6)return;const W=Be(x,h),K=h.source;t.bindTexture(n.TEXTURE_CUBE_MAP,x.__webglTexture,n.TEXTURE0+O);const V=i.get(K);if(K.version!==V.__version||W===!0){t.activeTexture(n.TEXTURE0+O);const J=pt.getPrimaries(pt.workingColorSpace),q=h.colorSpace===Wn?null:pt.getPrimaries(h.colorSpace),ae=h.colorSpace===Wn||J===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const se=h.isCompressedTexture||h.image[0].isCompressedTexture,j=h.image[0]&&h.image[0].isDataTexture,le=[];for(let $=0;$<6;$++)!se&&!j?le[$]=g(h.image[$],!0,r.maxCubemapSize):le[$]=j?h.image[$].image:h.image[$],le[$]=ie(h,le[$]);const Ce=le[0],Me=a.convert(h.format,h.colorSpace),ce=a.convert(h.type),Ne=R(h.internalFormat,Me,ce,h.colorSpace),L=h.isVideoTexture!==!0,ne=V.__version===void 0||W===!0,re=K.dataReady;let me=M(h,Ce);Ue(n.TEXTURE_CUBE_MAP,h);let ee;if(se){L&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Ne,Ce.width,Ce.height);for(let $=0;$<6;$++){ee=le[$].mipmaps;for(let Se=0;Se<ee.length;Se++){const Le=ee[Se];h.format!==cn?Me!==null?L?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,Le.width,Le.height,Me,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,Ne,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,Le.width,Le.height,Me,ce,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,Ne,Le.width,Le.height,0,Me,ce,Le.data)}}}else{if(ee=h.mipmaps,L&&ne){ee.length>0&&me++;const $=Ae(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Ne,$.width,$.height)}for(let $=0;$<6;$++)if(j){L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,le[$].width,le[$].height,Me,ce,le[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,le[$].width,le[$].height,0,Me,ce,le[$].data);for(let Se=0;Se<ee.length;Se++){const et=ee[Se].image[$].image;L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,et.width,et.height,Me,ce,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,Ne,et.width,et.height,0,Me,ce,et.data)}}else{L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Me,ce,le[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,Me,ce,le[$]);for(let Se=0;Se<ee.length;Se++){const Le=ee[Se];L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,Me,ce,Le.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,Ne,Me,ce,Le.image[$])}}}d(h)&&f(n.TEXTURE_CUBE_MAP),V.__version=K.version,h.onUpdate&&h.onUpdate(h)}x.__version=h.version}function de(x,h,O,W,K,V){const J=a.convert(O.format,O.colorSpace),q=a.convert(O.type),ae=R(O.internalFormat,J,q,O.colorSpace),se=i.get(h),j=i.get(O);if(j.__renderTarget=h,!se.__hasExternalTextures){const le=Math.max(1,h.width>>V),Ce=Math.max(1,h.height>>V);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,V,ae,le,Ce,h.depth,0,J,q,null):t.texImage2D(K,V,ae,le,Ce,0,J,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,x),_e(h)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,K,j.__webglTexture,0,qe(h)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,K,j.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(x,h,O){if(n.bindRenderbuffer(n.RENDERBUFFER,x),h.depthBuffer){const W=h.depthTexture,K=W&&W.isDepthTexture?W.type:null,V=T(h.stencilBuffer,K),J=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=qe(h);_e(h)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,q,V,h.width,h.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,q,V,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,V,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,x)}else{const W=h.textures;for(let K=0;K<W.length;K++){const V=W[K],J=a.convert(V.format,V.colorSpace),q=a.convert(V.type),ae=R(V.internalFormat,J,q,V.colorSpace),se=qe(h);O&&_e(h)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ae,h.width,h.height):_e(h)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,ae,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,ae,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(x,h){if(h&&h.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,x),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(h.depthTexture);W.__renderTarget=h,(!W.__webglTexture||h.depthTexture.image.width!==h.width||h.depthTexture.image.height!==h.height)&&(h.depthTexture.image.width=h.width,h.depthTexture.image.height=h.height,h.depthTexture.needsUpdate=!0),X(h.depthTexture,0);const K=W.__webglTexture,V=qe(h);if(h.depthTexture.format===ha)_e(h)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(h.depthTexture.format===Zi)_e(h)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ve(x){const h=i.get(x),O=x.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==x.depthTexture){const W=x.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),W){const K=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),h.__depthDisposeCallback=K}h.__boundDepthTexture=W}if(x.depthTexture&&!h.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=x.texture.mipmaps;W&&W.length>0?Ee(h.__webglFramebuffer[0],x):Ee(h.__webglFramebuffer,x)}else if(O){h.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[W]),h.__webglDepthbuffer[W]===void 0)h.__webglDepthbuffer[W]=n.createRenderbuffer(),Pe(h.__webglDepthbuffer[W],x,!1);else{const K=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=h.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,V)}}else{const W=x.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Pe(h.__webglDepthbuffer,x,!1);else{const K=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,V)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(x,h,O){const W=i.get(x);h!==void 0&&de(W.__webglFramebuffer,x,x.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ve(x)}function y(x){const h=x.texture,O=i.get(x),W=i.get(h);x.addEventListener("dispose",P);const K=x.textures,V=x.isWebGLCubeRenderTarget===!0,J=K.length>1;if(J||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=h.version,o.memory.textures++),V){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let ae=0;ae<h.mipmaps.length;ae++)O.__webglFramebuffer[q][ae]=n.createFramebuffer()}else O.__webglFramebuffer[q]=n.createFramebuffer()}else{if(h.mipmaps&&h.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<h.mipmaps.length;q++)O.__webglFramebuffer[q]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(J)for(let q=0,ae=K.length;q<ae;q++){const se=i.get(K[q]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(x.samples>0&&_e(x)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){const ae=K[q];O.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const se=a.convert(ae.format,ae.colorSpace),j=a.convert(ae.type),le=R(ae.internalFormat,se,j,ae.colorSpace,x.isXRRenderTarget===!0),Ce=qe(x);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,le,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,O.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),x.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(O.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,h);for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0)for(let ae=0;ae<h.mipmaps.length;ae++)de(O.__webglFramebuffer[q][ae],x,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ae);else de(O.__webglFramebuffer[q],x,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);d(h)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){for(let q=0,ae=K.length;q<ae;q++){const se=K[q],j=i.get(se);let le=n.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(le=x.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),Ue(le,se),de(O.__webglFramebuffer,x,se,n.COLOR_ATTACHMENT0+q,le,0),d(se)&&f(le)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(q=x.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,W.__webglTexture),Ue(q,h),h.mipmaps&&h.mipmaps.length>0)for(let ae=0;ae<h.mipmaps.length;ae++)de(O.__webglFramebuffer[ae],x,h,n.COLOR_ATTACHMENT0,q,ae);else de(O.__webglFramebuffer,x,h,n.COLOR_ATTACHMENT0,q,0);d(h)&&f(q),t.unbindTexture()}x.depthBuffer&&Ve(x)}function Qe(x){const h=x.textures;for(let O=0,W=h.length;O<W;O++){const K=h[O];if(d(K)){const V=C(x),J=i.get(K).__webglTexture;t.bindTexture(V,J),f(V),t.unbindTexture()}}}const ye=[],be=[];function pe(x){if(x.samples>0){if(_e(x)===!1){const h=x.textures,O=x.width,W=x.height;let K=n.COLOR_BUFFER_BIT;const V=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=i.get(x),q=h.length>1;if(q)for(let se=0;se<h.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer);const ae=x.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let se=0;se<h.length;se++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const j=i.get(h[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,O,W,0,0,O,W,K,n.NEAREST),c===!0&&(ye.length=0,be.length=0,ye.push(n.COLOR_ATTACHMENT0+se),x.depthBuffer&&x.resolveDepthBuffer===!1&&(ye.push(V),be.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let se=0;se<h.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const j=i.get(h[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){const h=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function qe(x){return Math.min(r.maxSamples,x.samples)}function _e(x){const h=i.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Ie(x){const h=o.render.frame;u.get(x)!==h&&(u.set(x,h),x.update())}function ie(x,h){const O=x.colorSpace,W=x.format,K=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||O!==fr&&O!==Wn&&(pt.getTransfer(O)===it?(W!==cn||K!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),h}function Ae(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=_t,this.setupRenderTarget=y,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e}function Zh(n,e){function t(i,r=Wn){let a;const o=pt.getTransfer(r);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Ss)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Es)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xc)return n.BYTE;if(i===Ac)return n.SHORT;if(i===Ji)return n.UNSIGNED_SHORT;if(i===Ts)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===Rc)return n.ALPHA;if(i===bc)return n.RGB;if(i===cn)return n.RGBA;if(i===ha)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===xs)return n.RED_INTEGER;if(i===wc)return n.RG;if(i===As)return n.RG_INTEGER;if(i===Rs)return n.RGBA_INTEGER;if(i===Mr||i===Tr||i===xr||i===Ar)if(o===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Mr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Mr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===Wa||i===Xa||i===Ya)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===za)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Ka||i===$a)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===qa||i===Ka)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===$a)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Za||i===Qa||i===Ja||i===ja||i===eo||i===to||i===no||i===io||i===ro||i===ao||i===oo||i===so||i===lo||i===co)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Za)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===to)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===no)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===io)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ro)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ao)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===co)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fo||i===uo||i===po)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===fo)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===po)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ho||i===_o||i===mo||i===go)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ho)return a.COMPRESSED_RED_RGTC1_EXT;if(i===_o)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===go)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ai?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Qh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jh=`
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

}`;class jh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ms(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qt({vertexShader:Qh,fragmentShader:Jh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new _a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e_ extends Hl{constructor(e,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",c=1,l=null,u=null,p=null,_=null,v=null,A=null;const g=typeof XRWebGLBinding<"u",d=new jh,f={},C=t.getContextAttributes();let R=null,T=null;const M=[],b=[],P=new xt;let D=null;const m=new gi;m.viewport=new wt;const S=new gi;S.viewport=new wt;const w=[m,S],U=new Vl;let G=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=M[Y];return Q===void 0&&(Q=new Sr,M[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=M[Y];return Q===void 0&&(Q=new Sr,M[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=M[Y];return Q===void 0&&(Q=new Sr,M[Y]=Q),Q.getHandSpace()};function X(Y){const Q=b.indexOf(Y.inputSource);if(Q===-1)return;const de=M[Q];de!==void 0&&(de.update(Y.inputSource,Y.frame,l||o),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<M.length;Y++){const Q=b[Y];Q!==null&&(b[Y]=null,M[Y].disconnect(Q))}G=null,z=null,d.reset();for(const Y in f)delete f[Y];e.setRenderTarget(R),v=null,_=null,p=null,r=null,T=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return A},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Z),C.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Pe=null,Ee=null;C.depth&&(Ee=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=C.stencil?Zi:ha,Pe=C.stencil?Ai:Ri);const Ve={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};p=this.getBinding(),_=p.createProjectionLayer(Ve),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new jn(_.textureWidth,_.textureHeight,{format:cn,type:Gn,depthTexture:new ms(_.textureWidth,_.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const de={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new jn(v.framebufferWidth,v.framebufferHeight,{format:cn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Z(Y){for(let Q=0;Q<Y.removed.length;Q++){const de=Y.removed[Q],Pe=b.indexOf(de);Pe>=0&&(b[Pe]=null,M[Pe].disconnect(de))}for(let Q=0;Q<Y.added.length;Q++){const de=Y.added[Q];let Pe=b.indexOf(de);if(Pe===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=b.length){b.push(de),Pe=Ve;break}else if(b[Ve]===null){b[Ve]=de,Pe=Ve;break}if(Pe===-1)break}const Ee=M[Pe];Ee&&Ee.connect(de)}}const H=new He,ue=new He;function ge(Y,Q,de){H.setFromMatrixPosition(Q.matrixWorld),ue.setFromMatrixPosition(de.matrixWorld);const Pe=H.distanceTo(ue),Ee=Q.projectionMatrix.elements,Ve=de.projectionMatrix.elements,_t=Ee[14]/(Ee[10]-1),y=Ee[14]/(Ee[10]+1),Qe=(Ee[9]+1)/Ee[5],ye=(Ee[9]-1)/Ee[5],be=(Ee[8]-1)/Ee[0],pe=(Ve[8]+1)/Ve[0],qe=_t*be,_e=_t*pe,Ie=Pe/(-be+pe),ie=Ie*-be;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(Ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ee[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ae=_t+Ie,x=y+Ie,h=qe-ie,O=_e+(Pe-ie),W=Qe*y/x*Ae,K=ye*y/x*Ae;Y.projectionMatrix.makePerspective(h,O,W,K,Ae,x),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function xe(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,de=Y.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(de=d.depthFar)),U.near=S.near=m.near=Q,U.far=S.far=m.far=de,(G!==U.near||z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,z=U.far),U.layers.mask=Y.layers.mask|6,m.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Pe=Y.parent,Ee=U.cameras;xe(U,Pe);for(let Ve=0;Ve<Ee.length;Ve++)xe(Ee[Ve],Pe);Ee.length===2?ge(U,m,S):U.projectionMatrix.copy(m.projectionMatrix),Ue(Y,U,Pe)};function Ue(Y,Q,de){de===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=kl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&v===null))return c},this.setFoveation=function(Y){c=Y,_!==null&&(_.fixedFoveation=Y),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(Y){return f[Y]};let Be=null;function Ge(Y,Q){if(u=Q.getViewerPose(l||o),A=Q,u!==null){const de=u.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let Pe=!1;de.length!==U.cameras.length&&(U.cameras.length=0,Pe=!0);for(let y=0;y<de.length;y++){const Qe=de[y];let ye=null;if(v!==null)ye=v.getViewport(Qe);else{const pe=p.getViewSubImage(_,Qe);ye=pe.viewport,y===0&&(e.setRenderTargetTextures(T,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(T))}let be=w[y];be===void 0&&(be=new gi,be.layers.enable(y),be.viewport=new wt,w[y]=be),be.matrix.fromArray(Qe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Qe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ye.x,ye.y,ye.width,ye.height),y===0&&(U.matrix.copy(be.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pe===!0&&U.cameras.push(be)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){p=i.getBinding();const y=p.getDepthInformation(de[0]);y&&y.isValid&&y.texture&&d.init(y,r.renderState)}if(Ee&&Ee.includes("camera-access")&&g){e.state.unbindTexture(),p=i.getBinding();for(let y=0;y<de.length;y++){const Qe=de[y].camera;if(Qe){let ye=f[Qe];ye||(ye=new Ms,f[Qe]=ye);const be=p.getCameraImage(Qe);ye.sourceTexture=be}}}}for(let de=0;de<M.length;de++){const Pe=b[de],Ee=M[de];Pe!==null&&Ee!==void 0&&Ee.update(Pe,Q,l||o)}Be&&Be(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),A=null}const Fe=new Ds;Fe.setAnimationLoop(Ge),this.setAnimationLoop=function(Y){Be=Y},this.dispose=function(){}}}const Rn=new ws,t_=new Jn;function n_(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,Cs(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function r(d,f,C,R,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(d,f):f.isMeshToonMaterial?(a(d,f),p(d,f)):f.isMeshPhongMaterial?(a(d,f),u(d,f)):f.isMeshStandardMaterial?(a(d,f),_(d,f),f.isMeshPhysicalMaterial&&v(d,f,T)):f.isMeshMatcapMaterial?(a(d,f),A(d,f)):f.isMeshDepthMaterial?a(d,f):f.isMeshDistanceMaterial?(a(d,f),g(d,f)):f.isMeshNormalMaterial?a(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&s(d,f)):f.isPointsMaterial?c(d,f,C,R):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Vt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Vt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const C=e.get(f),R=C.envMap,T=C.envMapRotation;R&&(d.envMap.value=R,Rn.copy(T),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),d.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Rn)),d.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function s(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,C,R){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*C,d.scale.value=R*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function p(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function _(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function v(d,f,C){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=C.texture,d.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function A(d,f){f.matcap&&(d.matcap.value=f.matcap)}function g(d,f){const C=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(C.matrixWorld),d.nearDistance.value=C.shadow.camera.near,d.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function i_(n,e,t,i){let r={},a={},o=[];const s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,R){const T=R.program;i.uniformBlockBinding(C,T)}function l(C,R){let T=r[C.id];T===void 0&&(A(C),T=u(C),r[C.id]=T,C.addEventListener("dispose",d));const M=R.program;i.updateUBOMapping(C,M);const b=e.render.frame;a[C.id]!==b&&(_(C),a[C.id]=b)}function u(C){const R=p();C.__bindingPointIndex=R;const T=n.createBuffer(),M=C.__size,b=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,T),T}function p(){for(let C=0;C<s;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(C){const R=r[C.id],T=C.uniforms,M=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let b=0,P=T.length;b<P;b++){const D=Array.isArray(T[b])?T[b]:[T[b]];for(let m=0,S=D.length;m<S;m++){const w=D[m];if(v(w,b,m,M)===!0){const U=w.__offset,G=Array.isArray(w.value)?w.value:[w.value];let z=0;for(let X=0;X<G.length;X++){const k=G[X],Z=g(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,U+z,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function v(C,R,T,M){const b=C.value,P=R+"_"+T;if(M[P]===void 0)return typeof b=="number"||typeof b=="boolean"?M[P]=b:M[P]=b.clone(),!0;{const D=M[P];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return M[P]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function A(C){const R=C.uniforms;let T=0;const M=16;for(let P=0,D=R.length;P<D;P++){const m=Array.isArray(R[P])?R[P]:[R[P]];for(let S=0,w=m.length;S<w;S++){const U=m[S],G=Array.isArray(U.value)?U.value:[U.value];for(let z=0,X=G.length;z<X;z++){const k=G[z],Z=g(k),H=T%M,ue=H%Z.boundary,ge=H+ue;T+=ue,ge!==0&&M-ge<Z.storage&&(T+=M-ge),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=Z.storage}}}const b=T%M;return b>0&&(T+=M-b),C.__size=T,C.__cache={},this}function g(C){const R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function d(C){const R=C.target;R.removeEventListener("dispose",d);const T=o.indexOf(R.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[R.id]),delete r[R.id],delete a[R.id]}function f(){for(const C in r)n.deleteBuffer(r[C]);o=[],r={},a={}}return{bind:c,update:l,dispose:f}}class r_{constructor(e={}){const{canvas:t=Fl(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const A=new Uint32Array(4),g=new Int32Array(4);let d=null,f=null;const C=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let M=!1;this._outputColorSpace=pa;let b=0,P=0,D=null,m=-1,S=null;const w=new wt,U=new wt;let G=null;const z=new tt(0);let X=0,k=t.width,Z=t.height,H=1,ue=null,ge=null;const xe=new wt(0,0,k,Z),Ue=new wt(0,0,k,Z);let Be=!1;const Ge=new _s;let Fe=!1,Y=!1;const Q=new Jn,de=new He,Pe=new wt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function _t(){return D===null?H:1}let y=i;function Qe(E,I){return t.getContext(E,I)}try{const E={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bl}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ee,!1),y===null){const I="webgl2";if(y=Qe(I,E),y===null)throw Qe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ye,be,pe,qe,_e,Ie,ie,Ae,x,h,O,W,K,V,J,q,ae,se,j,le,Ce,Me,ce,Ne;function L(){ye=new hp(y),ye.init(),Me=new Zh(y,ye),be=new sp(y,ye,e,Me),pe=new Kh(y,ye),be.reversedDepthBuffer&&_&&pe.buffers.depth.setReversed(!0),qe=new gp(y),_e=new Nh,Ie=new $h(y,ye,pe,_e,be,Me,qe),ie=new cp(T),Ae=new pp(T),x=new xf(y),ce=new ap(y,x),h=new _p(y,x,qe,ce),O=new Sp(y,h,x,qe),j=new vp(y,be,Ie),q=new lp(_e),W=new Ih(T,ie,Ae,ye,be,ce,q),K=new n_(T,_e),V=new Fh,J=new zh(ye),se=new rp(T,ie,Ae,pe,O,v,c),ae=new Yh(T,O,be),Ne=new i_(y,qe,be,pe),le=new op(y,ye,qe),Ce=new mp(y,ye,qe),qe.programs=W.programs,T.capabilities=be,T.extensions=ye,T.properties=_e,T.renderLists=V,T.shadowMap=ae,T.state=pe,T.info=qe}L();const ne=new e_(T,y);this.xr=ne,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(k,Z,!1))},this.getSize=function(E){return E.set(k,Z)},this.setSize=function(E,I,F=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Z=I,t.width=Math.floor(E*H),t.height=Math.floor(I*H),F===!0&&(t.style.width=E+"px",t.style.height=I+"px"),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(k*H,Z*H).floor()},this.setDrawingBufferSize=function(E,I,F){k=E,Z=I,H=F,t.width=Math.floor(E*F),t.height=Math.floor(I*F),this.setViewport(0,0,E,I)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,I,F,B){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,I,F,B),pe.viewport(w.copy(xe).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,I,F,B){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,I,F,B),pe.scissor(U.copy(Ue).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(E){pe.setScissorTest(Be=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,F=!0){let B=0;if(E){let N=!1;if(D!==null){const te=D.texture.format;N=te===Rs||te===As||te===xs}if(N){const te=D.texture.type,fe=te===Gn||te===Ri||te===Ji||te===Ai||te===Ss||te===Es,ve=se.getClearColor(),he=se.getClearAlpha(),we=ve.r,De=ve.g,Te=ve.b;fe?(A[0]=we,A[1]=De,A[2]=Te,A[3]=he,y.clearBufferuiv(y.COLOR,0,A)):(g[0]=we,g[1]=De,g[2]=Te,g[3]=he,y.clearBufferiv(y.COLOR,0,g))}else B|=y.COLOR_BUFFER_BIT}I&&(B|=y.DEPTH_BUFFER_BIT),F&&(B|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),se.dispose(),V.dispose(),J.dispose(),_e.dispose(),ie.dispose(),Ae.dispose(),O.dispose(),ce.dispose(),Ne.dispose(),W.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Jt),ne.removeEventListener("sessionend",Oa),Tn.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const E=qe.autoReset,I=ae.enabled,F=ae.autoUpdate,B=ae.needsUpdate,N=ae.type;L(),qe.autoReset=E,ae.enabled=I,ae.autoUpdate=F,ae.needsUpdate=B,ae.type=N}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){const I=E.target;I.removeEventListener("dispose",$),Se(I)}function Se(E){Le(E),_e.remove(E)}function Le(E){const I=_e.get(E).programs;I!==void 0&&(I.forEach(function(F){W.releaseProgram(F)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,F,B,N,te){I===null&&(I=Ee);const fe=N.isMesh&&N.matrixWorld.determinant()<0,ve=Dl(E,I,F,B,N);pe.setMaterial(B,fe);let he=F.index,we=1;if(B.wireframe===!0){if(he=h.getWireframeAttribute(F),he===void 0)return;we=2}const De=F.drawRange,Te=F.attributes.position;let ke=De.start*we,$e=(De.start+De.count)*we;te!==null&&(ke=Math.max(ke,te.start*we),$e=Math.min($e,(te.start+te.count)*we)),he!==null?(ke=Math.max(ke,0),$e=Math.min($e,he.count)):Te!=null&&(ke=Math.max(ke,0),$e=Math.min($e,Te.count));const ft=$e-ke;if(ft<0||ft===1/0)return;ce.setup(N,B,ve,F,he);let nt,Je=le;if(he!==null&&(nt=x.get(he),Je=Ce,Je.setIndex(nt)),N.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*_t()),Je.setMode(y.LINES)):Je.setMode(y.TRIANGLES);else if(N.isLine){let Re=B.linewidth;Re===void 0&&(Re=1),pe.setLineWidth(Re*_t()),N.isLineSegments?Je.setMode(y.LINES):N.isLineLoop?Je.setMode(y.LINE_LOOP):Je.setMode(y.LINE_STRIP)}else N.isPoints?Je.setMode(y.POINTS):N.isSprite&&Je.setMode(y.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))Je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Re=N._multiDrawStarts,at=N._multiDrawCounts,We=N._multiDrawCount,Nt=he?x.get(he).bytesPerElement:1,Vn=_e.get(B).currentProgram.getUniforms();for(let Ot=0;Ot<We;Ot++)Vn.setValue(y,"_gl_DrawID",Ot),Je.render(Re[Ot]/Nt,at[Ot])}else if(N.isInstancedMesh)Je.renderInstances(ke,ft,N.count);else if(F.isInstancedBufferGeometry){const Re=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,at=Math.min(F.instanceCount,Re);Je.renderInstances(ke,ft,at)}else Je.render(ke,ft)};function et(E,I,F){E.transparent===!0&&E.side===Mt&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,Bi(E,I,F),E.side=xi,E.needsUpdate=!0,Bi(E,I,F),E.side=Mt):Bi(E,I,F)}this.compile=function(E,I,F=null){F===null&&(F=E),f=J.get(F),f.init(I),R.push(f),F.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),E!==F&&E.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const B=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let fe=0;fe<te.length;fe++){const ve=te[fe];et(ve,F,N),B.add(ve)}else et(te,F,N),B.add(te)}),f=R.pop(),B},this.compileAsync=function(E,I,F=null){const B=this.compile(E,I,F);return new Promise(N=>{function te(){if(B.forEach(function(fe){_e.get(fe).currentProgram.isReady()&&B.delete(fe)}),B.size===0){N(E);return}setTimeout(te,10)}ye.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ye=null;function an(E){Ye&&Ye(E)}function Jt(){Tn.stop()}function Oa(){Tn.start()}const Tn=new Ds;Tn.setAnimationLoop(an),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(E){Ye=E,ne.setAnimationLoop(E),E===null?Tn.stop():Tn.start()},ne.addEventListener("sessionstart",Jt),ne.addEventListener("sessionend",Oa),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,I,D),f=J.get(E,R.length),f.init(I),R.push(f),Q.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ge.setFromProjectionMatrix(Q,ka,I.reversedDepth),Y=this.localClippingEnabled,Fe=q.init(this.clippingPlanes,Y),d=V.get(E,C.length),d.init(),C.push(d),ne.enabled===!0&&ne.isPresenting===!0){const te=T.xr.getDepthSensingMesh();te!==null&&gr(te,I,-1/0,T.sortObjects)}gr(E,I,0,T.sortObjects),d.finish(),T.sortObjects===!0&&d.sort(ue,ge),Ve=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ve&&se.addToRenderList(d,E),this.info.render.frame++,Fe===!0&&q.beginShadows();const F=f.state.shadowsArray;ae.render(F,E,I),Fe===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=d.opaque,N=d.transmissive;if(f.setupLights(),I.isArrayCamera){const te=I.cameras;if(N.length>0)for(let fe=0,ve=te.length;fe<ve;fe++){const he=te[fe];Ba(B,N,E,he)}Ve&&se.render(E);for(let fe=0,ve=te.length;fe<ve;fe++){const he=te[fe];Fa(d,E,he,he.viewport)}}else N.length>0&&Ba(B,N,E,I),Ve&&se.render(E),Fa(d,E,I);D!==null&&P===0&&(Ie.updateMultisampleRenderTarget(D),Ie.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(T,E,I),ce.resetDefaultState(),m=-1,S=null,R.pop(),R.length>0?(f=R[R.length-1],Fe===!0&&q.setGlobalState(T.clippingPlanes,f.state.camera)):f=null,C.pop(),C.length>0?d=C[C.length-1]:d=null};function gr(E,I,F,B){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)F=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ge.intersectsSprite(E)){B&&Pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);const fe=O.update(E),ve=E.material;ve.visible&&d.push(E,fe,ve,F,Pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ge.intersectsObject(E))){const fe=O.update(E),ve=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pe.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Pe.copy(fe.boundingSphere.center)),Pe.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(ve)){const he=fe.groups;for(let we=0,De=he.length;we<De;we++){const Te=he[we],ke=ve[Te.materialIndex];ke&&ke.visible&&d.push(E,fe,ke,F,Pe.z,Te)}}else ve.visible&&d.push(E,fe,ve,F,Pe.z,null)}}const te=E.children;for(let fe=0,ve=te.length;fe<ve;fe++)gr(te[fe],I,F,B)}function Fa(E,I,F,B){const N=E.opaque,te=E.transmissive,fe=E.transparent;f.setupLightsView(F),Fe===!0&&q.setGlobalState(T.clippingPlanes,F),B&&pe.viewport(w.copy(B)),N.length>0&&Fi(N,I,F),te.length>0&&Fi(te,I,F),fe.length>0&&Fi(fe,I,F),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ba(E,I,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new jn(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?cr:Gn,minFilter:pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const te=f.state.transmissionRenderTarget[B.id],fe=B.viewport||w;te.setSize(fe.z*T.transmissionResolutionScale,fe.w*T.transmissionResolutionScale);const ve=T.getRenderTarget(),he=T.getActiveCubeFace(),we=T.getActiveMipmapLevel();T.setRenderTarget(te),T.getClearColor(z),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),Ve&&se.render(F);const De=T.toneMapping;T.toneMapping=_n;const Te=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),Fe===!0&&q.setGlobalState(T.clippingPlanes,B),Fi(E,F,B),Ie.updateMultisampleRenderTarget(te),Ie.updateRenderTargetMipmap(te),ye.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let $e=0,ft=I.length;$e<ft;$e++){const nt=I[$e],Je=nt.object,Re=nt.geometry,at=nt.material,We=nt.group;if(at.side===Mt&&Je.layers.test(B.layers)){const Nt=at.side;at.side=Vt,at.needsUpdate=!0,Ga(Je,F,B,Re,at,We),at.side=Nt,at.needsUpdate=!0,ke=!0}}ke===!0&&(Ie.updateMultisampleRenderTarget(te),Ie.updateRenderTargetMipmap(te))}T.setRenderTarget(ve,he,we),T.setClearColor(z,X),Te!==void 0&&(B.viewport=Te),T.toneMapping=De}function Fi(E,I,F){const B=I.isScene===!0?I.overrideMaterial:null;for(let N=0,te=E.length;N<te;N++){const fe=E[N],ve=fe.object,he=fe.geometry,we=fe.group;let De=fe.material;De.allowOverride===!0&&B!==null&&(De=B),ve.layers.test(F.layers)&&Ga(ve,I,F,he,De,we)}}function Ga(E,I,F,B,N,te){E.onBeforeRender(T,I,F,B,N,te),E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(T,I,F,B,E,te),N.transparent===!0&&N.side===Mt&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,T.renderBufferDirect(F,I,B,N,E,te),N.side=xi,N.needsUpdate=!0,T.renderBufferDirect(F,I,B,N,E,te),N.side=Mt):T.renderBufferDirect(F,I,B,N,E,te),E.onAfterRender(T,I,F,B,N,te)}function Bi(E,I,F){I.isScene!==!0&&(I=Ee);const B=_e.get(E),N=f.state.lights,te=f.state.shadowsArray,fe=N.state.version,ve=W.getParameters(E,N.state,te,I,F),he=W.getProgramCacheKey(ve);let we=B.programs;B.environment=E.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(E.isMeshStandardMaterial?Ae:ie).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,we===void 0&&(E.addEventListener("dispose",$),we=new Map,B.programs=we);let De=we.get(he);if(De!==void 0){if(B.currentProgram===De&&B.lightsStateVersion===fe)return Va(E,ve),De}else ve.uniforms=W.getUniforms(E),E.onBeforeCompile(ve,T),De=W.acquireProgram(ve,he),we.set(he,De),B.uniforms=ve.uniforms;const Te=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=q.uniform),Va(E,ve),B.needsLights=Ul(E),B.lightsStateVersion=fe,B.needsLights&&(Te.ambientLightColor.value=N.state.ambient,Te.lightProbe.value=N.state.probe,Te.directionalLights.value=N.state.directional,Te.directionalLightShadows.value=N.state.directionalShadow,Te.spotLights.value=N.state.spot,Te.spotLightShadows.value=N.state.spotShadow,Te.rectAreaLights.value=N.state.rectArea,Te.ltc_1.value=N.state.rectAreaLTC1,Te.ltc_2.value=N.state.rectAreaLTC2,Te.pointLights.value=N.state.point,Te.pointLightShadows.value=N.state.pointShadow,Te.hemisphereLights.value=N.state.hemi,Te.directionalShadowMap.value=N.state.directionalShadowMap,Te.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Te.spotShadowMap.value=N.state.spotShadowMap,Te.spotLightMatrix.value=N.state.spotLightMatrix,Te.spotLightMap.value=N.state.spotLightMap,Te.pointShadowMap.value=N.state.pointShadowMap,Te.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=De,B.uniformsList=null,De}function Ha(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=Yi.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Va(E,I){const F=_e.get(E);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.batchingColor=I.batchingColor,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.instancingMorph=I.instancingMorph,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function Dl(E,I,F,B,N){I.isScene!==!0&&(I=Ee),Ie.resetTextureUnits();const te=I.fog,fe=B.isMeshStandardMaterial?I.environment:null,ve=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fr,he=(B.isMeshStandardMaterial?Ae:ie).get(B.envMap||fe),we=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,De=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!F.morphAttributes.position,ke=!!F.morphAttributes.normal,$e=!!F.morphAttributes.color;let ft=_n;B.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ft=T.toneMapping);const nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Je=nt!==void 0?nt.length:0,Re=_e.get(B),at=f.state.lights;if(Fe===!0&&(Y===!0||E!==S)){const Rt=E===S&&B.id===m;q.setState(B,E,Rt)}let We=!1;B.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==at.state.version||Re.outputColorSpace!==ve||N.isBatchedMesh&&Re.batching===!1||!N.isBatchedMesh&&Re.batching===!0||N.isBatchedMesh&&Re.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Re.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Re.instancing===!1||!N.isInstancedMesh&&Re.instancing===!0||N.isSkinnedMesh&&Re.skinning===!1||!N.isSkinnedMesh&&Re.skinning===!0||N.isInstancedMesh&&Re.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Re.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Re.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Re.instancingMorph===!1&&N.morphTexture!==null||Re.envMap!==he||B.fog===!0&&Re.fog!==te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==q.numPlanes||Re.numIntersection!==q.numIntersection)||Re.vertexAlphas!==we||Re.vertexTangents!==De||Re.morphTargets!==Te||Re.morphNormals!==ke||Re.morphColors!==$e||Re.toneMapping!==ft||Re.morphTargetsCount!==Je)&&(We=!0):(We=!0,Re.__version=B.version);let Nt=Re.currentProgram;We===!0&&(Nt=Bi(B,I,N));let Vn=!1,Ot=!1,fi=!1;const ot=Nt.getUniforms(),Xt=Re.uniforms;if(pe.useProgram(Nt.program)&&(Vn=!0,Ot=!0,fi=!0),B.id!==m&&(m=B.id,Ot=!0),Vn||S!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ot.setValue(y,"projectionMatrix",E.projectionMatrix),ot.setValue(y,"viewMatrix",E.matrixWorldInverse);const bt=ot.map.cameraPosition;bt!==void 0&&bt.setValue(y,de.setFromMatrixPosition(E.matrixWorld)),be.logarithmicDepthBuffer&&ot.setValue(y,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ot.setValue(y,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Ot=!0,fi=!0)}if(N.isSkinnedMesh){ot.setOptional(y,N,"bindMatrix"),ot.setOptional(y,N,"bindMatrixInverse");const Rt=N.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ot.setValue(y,"boneTexture",Rt.boneTexture,Ie))}N.isBatchedMesh&&(ot.setOptional(y,N,"batchingTexture"),ot.setValue(y,"batchingTexture",N._matricesTexture,Ie),ot.setOptional(y,N,"batchingIdTexture"),ot.setValue(y,"batchingIdTexture",N._indirectTexture,Ie),ot.setOptional(y,N,"batchingColorTexture"),N._colorsTexture!==null&&ot.setValue(y,"batchingColorTexture",N._colorsTexture,Ie));const Yt=F.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&j.update(N,F,Nt),(Ot||Re.receiveShadow!==N.receiveShadow)&&(Re.receiveShadow=N.receiveShadow,ot.setValue(y,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Xt.envMap.value=he,Xt.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(Xt.envMapIntensity.value=I.environmentIntensity),Ot&&(ot.setValue(y,"toneMappingExposure",T.toneMappingExposure),Re.needsLights&&Ll(Xt,fi),te&&B.fog===!0&&K.refreshFogUniforms(Xt,te),K.refreshMaterialUniforms(Xt,B,H,Z,f.state.transmissionRenderTarget[E.id]),Yi.upload(y,Ha(Re),Xt,Ie)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Yi.upload(y,Ha(Re),Xt,Ie),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ot.setValue(y,"center",N.center),ot.setValue(y,"modelViewMatrix",N.modelViewMatrix),ot.setValue(y,"normalMatrix",N.normalMatrix),ot.setValue(y,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Rt=B.uniformsGroups;for(let bt=0,vr=Rt.length;bt<vr;bt++){const xn=Rt[bt];Ne.update(xn,Nt),Ne.bind(xn,Nt)}}return Nt}function Ll(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function Ul(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,I,F){const B=_e.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),_e.get(E.texture).__webglTexture=I,_e.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:F,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const F=_e.get(E);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0};const Il=y.createFramebuffer();this.setRenderTarget=function(E,I=0,F=0){D=E,b=I,P=F;let B=!0,N=null,te=!1,fe=!1;if(E){const he=_e.get(E);if(he.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(y.FRAMEBUFFER,null),B=!1;else if(he.__webglFramebuffer===void 0)Ie.setupRenderTarget(E);else if(he.__hasExternalTextures)Ie.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Te=E.depthTexture;if(he.__boundDepthTexture!==Te){if(Te!==null&&_e.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(E)}}const we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(fe=!0);const De=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(De[I])?N=De[I][F]:N=De[I],te=!0):E.samples>0&&Ie.useMultisampledRTT(E)===!1?N=_e.get(E).__webglMultisampledFramebuffer:Array.isArray(De)?N=De[F]:N=De,w.copy(E.viewport),U.copy(E.scissor),G=E.scissorTest}else w.copy(xe).multiplyScalar(H).floor(),U.copy(Ue).multiplyScalar(H).floor(),G=Be;if(F!==0&&(N=Il),pe.bindFramebuffer(y.FRAMEBUFFER,N)&&B&&pe.drawBuffers(E,N),pe.viewport(w),pe.scissor(U),pe.setScissorTest(G),te){const he=_e.get(E.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+I,he.__webglTexture,F)}else if(fe){const he=I;for(let we=0;we<E.textures.length;we++){const De=_e.get(E.textures[we]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+we,De.__webglTexture,F,he)}}else if(E!==null&&F!==0){const he=_e.get(E.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,he.__webglTexture,F)}m=-1},this.readRenderTargetPixels=function(E,I,F,B,N,te,fe,ve=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(he=he[fe]),he){pe.bindFramebuffer(y.FRAMEBUFFER,he);try{const we=E.textures[ve],De=we.format,Te=we.type;if(!be.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-B&&F>=0&&F<=E.height-N&&(E.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+ve),y.readPixels(I,F,B,N,Me.convert(De),Me.convert(Te),te))}finally{const we=D!==null?_e.get(D).__webglFramebuffer:null;pe.bindFramebuffer(y.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,I,F,B,N,te,fe,ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(he=he[fe]),he)if(I>=0&&I<=E.width-B&&F>=0&&F<=E.height-N){pe.bindFramebuffer(y.FRAMEBUFFER,he);const we=E.textures[ve],De=we.format,Te=we.type;if(!be.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,ke),y.bufferData(y.PIXEL_PACK_BUFFER,te.byteLength,y.STREAM_READ),E.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+ve),y.readPixels(I,F,B,N,Me.convert(De),Me.convert(Te),0);const $e=D!==null?_e.get(D).__webglFramebuffer:null;pe.bindFramebuffer(y.FRAMEBUFFER,$e);const ft=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Gl(y,ft,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,ke),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,te),y.deleteBuffer(ke),y.deleteSync(ft),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,F=0){const B=Math.pow(2,-F),N=Math.floor(E.image.width*B),te=Math.floor(E.image.height*B),fe=I!==null?I.x:0,ve=I!==null?I.y:0;Ie.setTexture2D(E,0),y.copyTexSubImage2D(y.TEXTURE_2D,F,0,0,fe,ve,N,te),pe.unbindTexture()};const Nl=y.createFramebuffer(),Ol=y.createFramebuffer();this.copyTextureToTexture=function(E,I,F=null,B=null,N=0,te=null){te===null&&(N!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let fe,ve,he,we,De,Te,ke,$e,ft;const nt=E.isCompressedTexture?E.mipmaps[te]:E.image;if(F!==null)fe=F.max.x-F.min.x,ve=F.max.y-F.min.y,he=F.isBox3?F.max.z-F.min.z:1,we=F.min.x,De=F.min.y,Te=F.isBox3?F.min.z:0;else{const Yt=Math.pow(2,-N);fe=Math.floor(nt.width*Yt),ve=Math.floor(nt.height*Yt),E.isDataArrayTexture?he=nt.depth:E.isData3DTexture?he=Math.floor(nt.depth*Yt):he=1,we=0,De=0,Te=0}B!==null?(ke=B.x,$e=B.y,ft=B.z):(ke=0,$e=0,ft=0);const Je=Me.convert(I.format),Re=Me.convert(I.type);let at;I.isData3DTexture?(Ie.setTexture3D(I,0),at=y.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ie.setTexture2DArray(I,0),at=y.TEXTURE_2D_ARRAY):(Ie.setTexture2D(I,0),at=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,I.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,I.unpackAlignment);const We=y.getParameter(y.UNPACK_ROW_LENGTH),Nt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Vn=y.getParameter(y.UNPACK_SKIP_PIXELS),Ot=y.getParameter(y.UNPACK_SKIP_ROWS),fi=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,nt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,nt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,we),y.pixelStorei(y.UNPACK_SKIP_ROWS,De),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Te);const ot=E.isDataArrayTexture||E.isData3DTexture,Xt=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const Yt=_e.get(E),Rt=_e.get(I),bt=_e.get(Yt.__renderTarget),vr=_e.get(Rt.__renderTarget);pe.bindFramebuffer(y.READ_FRAMEBUFFER,bt.__webglFramebuffer),pe.bindFramebuffer(y.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let xn=0;xn<he;xn++)ot&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,N,Te+xn),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,_e.get(I).__webglTexture,te,ft+xn)),y.blitFramebuffer(we,De,fe,ve,ke,$e,fe,ve,y.DEPTH_BUFFER_BIT,y.NEAREST);pe.bindFramebuffer(y.READ_FRAMEBUFFER,null),pe.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||_e.has(E)){const Yt=_e.get(E),Rt=_e.get(I);pe.bindFramebuffer(y.READ_FRAMEBUFFER,Nl),pe.bindFramebuffer(y.DRAW_FRAMEBUFFER,Ol);for(let bt=0;bt<he;bt++)ot?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Yt.__webglTexture,N,Te+bt):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Yt.__webglTexture,N),Xt?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Rt.__webglTexture,te,ft+bt):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Rt.__webglTexture,te),N!==0?y.blitFramebuffer(we,De,fe,ve,ke,$e,fe,ve,y.COLOR_BUFFER_BIT,y.NEAREST):Xt?y.copyTexSubImage3D(at,te,ke,$e,ft+bt,we,De,fe,ve):y.copyTexSubImage2D(at,te,ke,$e,we,De,fe,ve);pe.bindFramebuffer(y.READ_FRAMEBUFFER,null),pe.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Xt?E.isDataTexture||E.isData3DTexture?y.texSubImage3D(at,te,ke,$e,ft,fe,ve,he,Je,Re,nt.data):I.isCompressedArrayTexture?y.compressedTexSubImage3D(at,te,ke,$e,ft,fe,ve,he,Je,nt.data):y.texSubImage3D(at,te,ke,$e,ft,fe,ve,he,Je,Re,nt):E.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,te,ke,$e,fe,ve,Je,Re,nt.data):E.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,te,ke,$e,nt.width,nt.height,Je,nt.data):y.texSubImage2D(y.TEXTURE_2D,te,ke,$e,fe,ve,Je,Re,nt);y.pixelStorei(y.UNPACK_ROW_LENGTH,We),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Nt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Vn),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ot),y.pixelStorei(y.UNPACK_SKIP_IMAGES,fi),te===0&&I.generateMipmaps&&y.generateMipmap(at),pe.unbindTexture()},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&Ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ie.setTextureCube(E,0):E.isData3DTexture?Ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ie.setTexture2DArray(E,0):Ie.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){b=0,P=0,D=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ka}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}function sn(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Os(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}var kt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ci={duration:.5,overwrite:!1,delay:0},va,Et,rt,Kt=1e8,Ze=1/Kt,ta=Math.PI*2,a_=ta/4,o_=0,Fs=Math.sqrt,s_=Math.cos,l_=Math.sin,St=function(e){return typeof e=="string"},ut=function(e){return typeof e=="function"},fn=function(e){return typeof e=="number"},Sa=function(e){return typeof e>"u"},rn=function(e){return typeof e=="object"},yt=function(e){return e!==!1},Ea=function(){return typeof window<"u"},zi=function(e){return ut(e)||St(e)},Bs=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},At=Array.isArray,c_=/random\([^)]+\)/g,f_=/,\s*/g,Zo=/(?:-?\.?\d|\.)+/gi,Gs=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,qn=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ur=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hs=/[+-]=-?[.\d]+/,u_=/[^,'"\[\]\s]+/gi,d_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,lt,jt,na,Ma,zt={},er={},Vs,ks=function(e){return(er=ri(e,zt))&&It},Ta=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},wi=function(e,t){return!t&&console.warn(e)},zs=function(e,t){return e&&(zt[e]=t)&&er&&(er[e]=t)||zt},Pi=function(){return 0},p_={suppressEvents:!0,isStart:!0,kill:!1},qi={suppressEvents:!0,kill:!1},h_={suppressEvents:!0},xa={},mn=[],ia={},Ws,Ft={},Ir={},Qo=30,Ki=[],Aa="",Ra=function(e){var t=e[0],i,r;if(rn(t)||ut(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Ki.length;r--&&!Ki[r].targetTest(t););i=Ki[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new dl(e[r],i)))||e.splice(r,1);return e},Nn=function(e){return e._gsap||Ra($t(e))[0]._gsap},Xs=function(e,t,i){return(i=e[t])&&ut(i)?e[t]():Sa(i)&&e.getAttribute&&e.getAttribute(t)||i},Dt=function(e,t){return(e=e.split(",")).forEach(t)||e},dt=function(e){return Math.round(e*1e5)/1e5||0},st=function(e){return Math.round(e*1e7)/1e7||0},$n=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},__=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},tr=function(){var e=mn.length,t=mn.slice(0),i,r;for(ia={},mn.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ba=function(e){return!!(e._initted||e._startAt||e.add)},Ys=function(e,t,i,r){mn.length&&!Et&&tr(),e.render(t,i,!!(Et&&t<0&&ba(e))),mn.length&&!Et&&tr()},qs=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(u_).length<2?t:St(e)?e.trim():e},Ks=function(e){return e},Wt=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},m_=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},ri=function(e,t){for(var i in t)e[i]=t[i];return e},Jo=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=rn(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},nr=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Ei=function(e){var t=e.parent||lt,i=e.keyframes?m_(At(e.keyframes)):Wt;if(yt(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},g_=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},$s=function(e,t,i,r,a){var o=e[r],s;if(a)for(s=t[a];o&&o[a]>s;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},hr=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var a=t._prev,o=t._next;a?a._next=o:e[i]===t&&(e[i]=o),o?o._prev=a:e[r]===t&&(e[r]=a),t._next=t._prev=t.parent=null},vn=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},On=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},v_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ra=function(e,t,i,r){return e._startAt&&(Et?e._startAt.revert(qi):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},S_=function n(e){return!e||e._ts&&n(e.parent)},jo=function(e){return e._repeat?ai(e._tTime,e=e.duration()+e._rDelay)*e:0},ai=function(e,t){var i=Math.floor(e=st(e/t));return e&&i===e?i-1:i},ir=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},_r=function(e){return e._end=st(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ze)||0))},mr=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=st(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),_r(e),i._dirty||On(i,e)),e},Zs=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=ir(e.rawTime(),t),(!t._dur||Oi(0,t.totalDuration(),i)-t._tTime>Ze)&&t.render(i,!0)),On(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ze}},tn=function(e,t,i,r){return t.parent&&vn(t),t._start=st((fn(i)?i:!i&&rr(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==lt?qt(e,i,t):e._time)+t._delay),t._end=st(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),$s(e,t,"_first","_last",e._sort?"_start":0),rr(t)||(e._recent=t),r||Zs(e,t),e._ts<0&&mr(e,e._tTime),e},Qs=function(e,t){return(zt.ScrollTrigger||Ta("scrollTrigger",t))&&zt.ScrollTrigger.create(t,e)},Js=function(e,t,i,r,a){if(wa(e,t,a),!e._initted)return 1;if(!i&&e._pt&&!Et&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ws!==Bt.frame)return mn.push(e),e._lazy=[a,r],1},E_=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},rr=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},M_=function(e,t,i,r){var a=e.ratio,o=t<0||!t&&(!e._start&&E_(e)&&!(!e._initted&&rr(e))||(e._ts<0||e._dp._ts<0)&&!rr(e))?0:1,s=e._rDelay,c=0,l,u,p;if(s&&e._repeat&&(c=Oi(0,e._tDur,t),u=ai(c,s),e._yoyo&&u&1&&(o=1-o),u!==ai(e._tTime,s)&&(a=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==a||Et||r||e._zTime===Ze||!t&&e._zTime){if(!e._initted&&Js(e,t,r,i,c))return;for(p=e._zTime,e._zTime=t||(i?Ze:0),i||(i=t&&!p),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=c,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&ra(e,t,i,!0),e._onUpdate&&!i&&Gt(e,"onUpdate"),c&&e._repeat&&!i&&e.parent&&Gt(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&vn(e,1),!i&&!Et&&(Gt(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},T_=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},oi=function(e,t,i,r){var a=e._repeat,o=st(t)||0,s=e._tTime/e._tDur;return s&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=a?a<0?1e10:st(o*(a+1)+e._rDelay*a):o,s>0&&!r&&mr(e,e._tTime=e._tDur*s),e.parent&&_r(e),i||On(e.parent,e),e},es=function(e){return e instanceof Pt?On(e):oi(e,e._dur)},x_={_start:0,endTime:Pi,totalDuration:Pi},qt=function n(e,t,i){var r=e.labels,a=e._recent||x_,o=e.duration()>=Kt?a.endTime(!1):e._dur,s,c,l;return St(t)&&(isNaN(t)||t in r)?(c=t.charAt(0),l=t.substr(-1)==="%",s=t.indexOf("="),c==="<"||c===">"?(s>=0&&(t=t.replace(/=/,"")),(c==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(s<0?a:i).totalDuration()/100:1)):s<0?(t in r||(r[t]=o),r[t]):(c=parseFloat(t.charAt(s-1)+t.substr(s+1)),l&&i&&(c=c/100*(At(i)?i[0]:i).totalDuration()),s>1?n(e,t.substr(0,s-1),i)+c:o+c)):t==null?o:+t},Mi=function(e,t,i){var r=fn(t[1]),a=(r?2:1)+(e<2?0:1),o=t[a],s,c;if(r&&(o.duration=t[1]),o.parent=i,e){for(s=o,c=i;c&&!("immediateRender"in s);)s=c.vars.defaults||{},c=yt(c.vars.inherit)&&c.parent;o.immediateRender=yt(s.immediateRender),e<2?o.runBackwards=1:o.startAt=t[a-1]}return new ht(t[0],o,t[a+1])},Mn=function(e,t){return e||e===0?t(e):t},Oi=function(e,t,i){return i<e?e:i>t?t:i},Tt=function(e,t){return!St(e)||!(t=d_.exec(e))?"":t[1]},A_=function(e,t,i){return Mn(i,function(r){return Oi(e,t,r)})},aa=[].slice,js=function(e,t){return e&&rn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&rn(e[0]))&&!e.nodeType&&e!==jt},R_=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var a;return St(r)&&!t||js(r,1)?(a=i).push.apply(a,$t(r)):i.push(r)})||i},$t=function(e,t,i){return rt&&!t&&rt.selector?rt.selector(e):St(e)&&!i&&(na||!si())?aa.call((t||Ma).querySelectorAll(e),0):At(e)?R_(e,i):js(e)?aa.call(e,0):e?[e]:[]},oa=function(e){return e=$t(e)[0]||wi("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return $t(t,i.querySelectorAll?i:i===e?wi("Invalid scope")||Ma.createElement("div"):e)}},el=function(e){return e.sort(function(){return .5-Math.random()})},tl=function(e){if(ut(e))return e;var t=rn(e)?e:{each:e},i=Fn(t.ease),r=t.from||0,a=parseFloat(t.base)||0,o={},s=r>0&&r<1,c=isNaN(r)||s,l=t.axis,u=r,p=r;return St(r)?u=p={center:.5,edges:.5,end:1}[r]||0:!s&&c&&(u=r[0],p=r[1]),function(_,v,A){var g=(A||t).length,d=o[g],f,C,R,T,M,b,P,D,m;if(!d){if(m=t.grid==="auto"?0:(t.grid||[1,Kt])[1],!m){for(P=-Kt;P<(P=A[m++].getBoundingClientRect().left)&&m<g;);m<g&&m--}for(d=o[g]=[],f=c?Math.min(m,g)*u-.5:r%m,C=m===Kt?0:c?g*p/m-.5:r/m|0,P=0,D=Kt,b=0;b<g;b++)R=b%m-f,T=C-(b/m|0),d[b]=M=l?Math.abs(l==="y"?T:R):Fs(R*R+T*T),M>P&&(P=M),M<D&&(D=M);r==="random"&&el(d),d.max=P-D,d.min=D,d.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(m>g?g-1:l?l==="y"?g/m:m:Math.max(m,g/m))||0)*(r==="edges"?-1:1),d.b=g<0?a-g:a,d.u=Tt(t.amount||t.each)||0,i=i&&g<0?B_(i):i}return g=(d[_]-d.min)/d.max||0,st(d.b+(i?i(g):g)*d.v)+d.u}},sa=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=st(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(fn(i)?0:Tt(i))}},nl=function(e,t){var i=At(e),r,a;return!i&&rn(e)&&(r=i=e.radius||Kt,e.values?(e=$t(e.values),(a=!fn(e[0]))&&(r*=r)):e=sa(e.increment)),Mn(t,i?ut(e)?function(o){return a=e(o),Math.abs(a-o)<=r?a:o}:function(o){for(var s=parseFloat(a?o.x:o),c=parseFloat(a?o.y:0),l=Kt,u=0,p=e.length,_,v;p--;)a?(_=e[p].x-s,v=e[p].y-c,_=_*_+v*v):_=Math.abs(e[p]-s),_<l&&(l=_,u=p);return u=!r||l<=r?e[u]:o,a||u===o||fn(o)?u:u+Tt(o)}:sa(e))},il=function(e,t,i,r){return Mn(At(e)?!t:i===!0?!!(i=0):!r,function(){return At(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},b_=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(a,o){return o(a)},r)}},C_=function(e,t){return function(i){return e(parseFloat(i))+(t||Tt(i))}},w_=function(e,t,i){return al(e,t,0,1,i)},rl=function(e,t,i){return Mn(i,function(r){return e[~~t(r)]})},P_=function n(e,t,i){var r=t-e;return At(e)?rl(e,n(0,e.length),t):Mn(i,function(a){return(r+(a-e)%r)%r+e})},y_=function n(e,t,i){var r=t-e,a=r*2;return At(e)?rl(e,n(0,e.length-1),t):Mn(i,function(o){return o=(a+(o-e)%a)%a||0,e+(o>r?a-o:o)})},yi=function(e){return e.replace(c_,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(f_);return il(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},al=function(e,t,i,r,a){var o=t-e,s=r-i;return Mn(a,function(c){return i+((c-e)/o*s||0)})},D_=function n(e,t,i,r){var a=isNaN(e+t)?0:function(v){return(1-v)*e+v*t};if(!a){var o=St(e),s={},c,l,u,p,_;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(At(e)&&!At(t)){for(u=[],p=e.length,_=p-2,l=1;l<p;l++)u.push(n(e[l-1],e[l]));p--,a=function(A){A*=p;var g=Math.min(_,~~A);return u[g](A-g)},i=t}else r||(e=ri(At(e)?[]:{},e));if(!u){for(c in t)Ca.call(s,e,c,"get",t[c]);a=function(A){return Da(A,s)||(o?e.p:e)}}}return Mn(i,a)},ts=function(e,t,i){var r=e.labels,a=Kt,o,s,c;for(o in r)s=r[o]-t,s<0==!!i&&s&&a>(s=Math.abs(s))&&(c=o,a=s);return c},Gt=function(e,t,i){var r=e.vars,a=r[t],o=rt,s=e._ctx,c,l,u;if(a)return c=r[t+"Params"],l=r.callbackScope||e,i&&mn.length&&tr(),s&&(rt=s),u=c?a.apply(l,c):a.call(l),rt=o,u},_i=function(e){return vn(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Et),e.progress()<1&&Gt(e,"onInterrupt"),e},Kn,ol=[],sl=function(e){if(e)if(e=!e.name&&e.default||e,Ea()||e.headless){var t=e.name,i=ut(e),r=t&&!i&&e.init?function(){this._props=[]}:e,a={init:Pi,render:Da,add:Ca,kill:K_,modifier:q_,rawVars:0},o={targetTest:0,get:0,getSetter:ya,aliases:{},register:0};if(si(),e!==r){if(Ft[t])return;Wt(r,Wt(nr(e,a),o)),ri(r.prototype,ri(a,nr(e,o))),Ft[r.prop=t]=r,e.targetTest&&(Ki.push(r),xa[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}zs(t,r),e.register&&e.register(It,r,Lt)}else ol.push(e)},je=255,mi={aqua:[0,je,je],lime:[0,je,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,je],navy:[0,0,128],white:[je,je,je],olive:[128,128,0],yellow:[je,je,0],orange:[je,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[je,0,0],pink:[je,192,203],cyan:[0,je,je],transparent:[je,je,je,0]},Nr=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*je+.5|0},ll=function(e,t,i){var r=e?fn(e)?[e>>16,e>>8&je,e&je]:0:mi.black,a,o,s,c,l,u,p,_,v,A;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),mi[e])r=mi[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),o=e.charAt(2),s=e.charAt(3),e="#"+a+a+o+o+s+s+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&je,r&je,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&je,e&je]}else if(e.substr(0,3)==="hsl"){if(r=A=e.match(Zo),!t)c=+r[0]%360/360,l=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(l+1):u+l-u*l,a=u*2-o,r.length>3&&(r[3]*=1),r[0]=Nr(c+1/3,a,o),r[1]=Nr(c,a,o),r[2]=Nr(c-1/3,a,o);else if(~e.indexOf("="))return r=e.match(Gs),i&&r.length<4&&(r[3]=1),r}else r=e.match(Zo)||mi.transparent;r=r.map(Number)}return t&&!A&&(a=r[0]/je,o=r[1]/je,s=r[2]/je,p=Math.max(a,o,s),_=Math.min(a,o,s),u=(p+_)/2,p===_?c=l=0:(v=p-_,l=u>.5?v/(2-p-_):v/(p+_),c=p===a?(o-s)/v+(o<s?6:0):p===o?(s-a)/v+2:(a-o)/v+4,c*=60),r[0]=~~(c+.5),r[1]=~~(l*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},cl=function(e){var t=[],i=[],r=-1;return e.split(gn).forEach(function(a){var o=a.match(qn)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},ns=function(e,t,i){var r="",a=(e+r).match(gn),o=t?"hsla(":"rgba(",s=0,c,l,u,p;if(!a)return e;if(a=a.map(function(_){return(_=ll(_,t,1))&&o+(t?_[0]+","+_[1]+"%,"+_[2]+"%,"+_[3]:_.join(","))+")"}),i&&(u=cl(e),c=i.c,c.join(r)!==u.c.join(r)))for(l=e.replace(gn,"1").split(qn),p=l.length-1;s<p;s++)r+=l[s]+(~c.indexOf(s)?a.shift()||o+"0,0,0,0)":(u.length?u:a.length?a:i).shift());if(!l)for(l=e.split(gn),p=l.length-1;s<p;s++)r+=l[s]+a[s];return r+l[p]},gn=(function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in mi)n+="|"+e+"\\b";return new RegExp(n+")","gi")})(),L_=/hsl[a]?\(/,fl=function(e){var t=e.join(" "),i;if(gn.lastIndex=0,gn.test(t))return i=L_.test(t),e[1]=ns(e[1],i),e[0]=ns(e[0],i,cl(e[1])),!0},Di,Bt=(function(){var n=Date.now,e=500,t=33,i=n(),r=i,a=1e3/240,o=a,s=[],c,l,u,p,_,v,A=function g(d){var f=n()-r,C=d===!0,R,T,M,b;if((f>e||f<0)&&(i+=f-t),r+=f,M=r-i,R=M-o,(R>0||C)&&(b=++p.frame,_=M-p.time*1e3,p.time=M=M/1e3,o+=R+(R>=a?0:a-R),T=1),C||(c=l(g)),T)for(v=0;v<s.length;v++)s[v](M,_,b,d)};return p={time:0,frame:0,tick:function(){A(!0)},deltaRatio:function(d){return _/(1e3/(d||60))},wake:function(){Vs&&(!na&&Ea()&&(jt=na=window,Ma=jt.document||{},zt.gsap=It,(jt.gsapVersions||(jt.gsapVersions=[])).push(It.version),ks(er||jt.GreenSockGlobals||!jt.gsap&&jt||{}),ol.forEach(sl)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&p.sleep(),l=u||function(d){return setTimeout(d,o-p.time*1e3+1|0)},Di=1,A(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Di=0,l=Pi},lagSmoothing:function(d,f){e=d||1/0,t=Math.min(f||33,e)},fps:function(d){a=1e3/(d||240),o=p.time*1e3+a},add:function(d,f,C){var R=f?function(T,M,b,P){d(T,M,b,P),p.remove(R)}:d;return p.remove(d),s[C?"unshift":"push"](R),si(),R},remove:function(d,f){~(f=s.indexOf(d))&&s.splice(f,1)&&v>=f&&v--},_listeners:s},p})(),si=function(){return!Di&&Bt.wake()},ze={},U_=/^[\d.\-M][\d.\-,\s]/,I_=/["']/g,N_=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],a=1,o=i.length,s,c,l;a<o;a++)c=i[a],s=a!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,s),t[r]=isNaN(l)?l.replace(I_,"").trim():+l,r=c.substr(s+1).trim();return t},O_=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},F_=function(e){var t=(e+"").split("("),i=ze[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[N_(t[1])]:O_(e).split(",").map(qs)):ze._CE&&U_.test(e)?ze._CE("",e):i},B_=function(e){return function(t){return 1-e(1-t)}},Fn=function(e,t){return e&&(ut(e)?e:ze[e]||F_(e))||t},Hn=function(e,t,i,r){i===void 0&&(i=function(c){return 1-t(1-c)}),r===void 0&&(r=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var a={easeIn:t,easeOut:i,easeInOut:r},o;return Dt(e,function(s){ze[s]=zt[s]=a,ze[o=s.toLowerCase()]=i;for(var c in a)ze[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=ze[s+"."+c]=a[c]}),a},ul=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Or=function n(e,t,i){var r=t>=1?t:1,a=(i||(e?.3:.45))/(t<1?t:1),o=a/ta*(Math.asin(1/r)||0),s=function(u){return u===1?1:r*Math.pow(2,-10*u)*l_((u-o)*a)+1},c=e==="out"?s:e==="in"?function(l){return 1-s(1-l)}:ul(s);return a=ta/a,c.config=function(l,u){return n(e,l,u)},c},Fr=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(a){return 1-i(1-a)}:ul(i);return r.config=function(a){return n(e,a)},r};Dt("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;Hn(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});ze.Linear.easeNone=ze.none=ze.Linear.easeIn;Hn("Elastic",Or("in"),Or("out"),Or());(function(n,e){var t=1/e,i=2*t,r=2.5*t,a=function(s){return s<t?n*s*s:s<i?n*Math.pow(s-1.5/e,2)+.75:s<r?n*(s-=2.25/e)*s+.9375:n*Math.pow(s-2.625/e,2)+.984375};Hn("Bounce",function(o){return 1-a(1-o)},a)})(7.5625,2.75);Hn("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Hn("Circ",function(n){return-(Fs(1-n*n)-1)});Hn("Sine",function(n){return n===1?1:-s_(n*a_)+1});Hn("Back",Fr("in"),Fr("out"),Fr());ze.SteppedEase=ze.steps=zt.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),a=t?1:0,o=1-Ze;return function(s){return((r*Oi(0,o,s)|0)+a)*i}}};Ci.ease=ze["quad.out"];Dt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Aa+=n+","+n+"Params,"});var dl=function(e,t){this.id=o_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Xs,this.set=t?t.getSetter:ya},Li=(function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,oi(this,+t.duration,1,1),this.data=t.data,rt&&(this._ctx=rt,rt.data.push(this)),Di||Bt.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,oi(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(si(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(mr(this,i),!a._dp||a.parent||Zs(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&tn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Ze||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Ys(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+jo(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+jo(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*a,r):this._repeat?ai(this._tTime,a)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Ze?0:this._rts;if(this._rts===i)return this;var a=this.parent&&this._ts?ir(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ze?0:this._rts;var s=this.totalDuration();return(o!==this._rts<0||a>0&&a<s)&&this.totalTime(Oi(-Math.abs(this._delay),s,a),r!==!1),_r(this),v_(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{si(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==Ze,o;if(a)for(this._tTime-=Ze,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+Ze){a=!1;break}o=o._next}this.totalTime(r,a)}return this},e.startTime=function(i){if(arguments.length){this._start=st(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&tn(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(yt(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ir(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=h_);var r=Et;return Et=i,ba(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Et=r,this},e.globalTime=function(i){for(var r=this,a=arguments.length?i:r.rawTime();r;)a=r._start+a/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):a},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,es(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,es(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(qt(this,i),yt(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,yt(r)),this._dur||(this._zTime=-Ze),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ze:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ze,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,a;return!!(!i||this._ts&&this._initted&&i.isActive()&&(a=i.rawTime(!0))>=r&&a<this.endTime(!0)-Ze)},e.eventCallback=function(i,r,a){var o=this.vars;return arguments.length>1?(r?(o[i]=r,a&&(o[i+"Params"]=a),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,a=r._prom;return new Promise(function(o){var s=ut(i)?i:Ks,c=function(){var u=r.then;r.then=null,a&&a(),ut(s)&&(s=s(r))&&(s.then||s===r)&&(r.then=u),o(s),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?c():r._prom=c})},e.kill=function(){_i(this)},n})();Wt(Li.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ze,_prom:0,_ps:!1,_rts:1});var Pt=(function(n){Os(e,n);function e(i,r){var a;return i===void 0&&(i={}),a=n.call(this,i)||this,a.labels={},a.smoothChildTiming=!!i.smoothChildTiming,a.autoRemoveChildren=!!i.autoRemoveChildren,a._sort=yt(i.sortChildren),lt&&tn(i.parent||lt,sn(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),i.scrollTrigger&&Qs(sn(a),i.scrollTrigger),a}var t=e.prototype;return t.to=function(r,a,o){return Mi(0,arguments,this),this},t.from=function(r,a,o){return Mi(1,arguments,this),this},t.fromTo=function(r,a,o,s){return Mi(2,arguments,this),this},t.set=function(r,a,o){return a.duration=0,a.parent=this,Ei(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new ht(r,a,qt(this,o),1),this},t.call=function(r,a,o){return tn(this,ht.delayedCall(0,r,a),o)},t.staggerTo=function(r,a,o,s,c,l,u){return o.duration=a,o.stagger=o.stagger||s,o.onComplete=l,o.onCompleteParams=u,o.parent=this,new ht(r,o,qt(this,c)),this},t.staggerFrom=function(r,a,o,s,c,l,u){return o.runBackwards=1,Ei(o).immediateRender=yt(o.immediateRender),this.staggerTo(r,a,o,s,c,l,u)},t.staggerFromTo=function(r,a,o,s,c,l,u,p){return s.startAt=o,Ei(s).immediateRender=yt(s.immediateRender),this.staggerTo(r,a,s,c,l,u,p)},t.render=function(r,a,o){var s=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=r<=0?0:st(r),p=this._zTime<0!=r<0&&(this._initted||!l),_,v,A,g,d,f,C,R,T,M,b,P;if(this!==lt&&u>c&&r>=0&&(u=c),u!==this._tTime||o||p){if(s!==this._time&&l&&(u+=this._time-s,r+=this._time-s),_=u,T=this._start,R=this._ts,f=!R,p&&(l||(s=this._zTime),(r||!a)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,d=l+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(d*100+r,a,o);if(_=st(u%d),u===c?(g=this._repeat,_=l):(M=st(u/d),g=~~M,g&&g===M&&(_=l,g--),_>l&&(_=l)),M=ai(this._tTime,d),!s&&this._tTime&&M!==g&&this._tTime-M*d-this._dur<=0&&(M=g),b&&g&1&&(_=l-_,P=1),g!==M&&!this._lock){var D=b&&M&1,m=D===(b&&g&1);if(g<M&&(D=!D),s=D?0:u%l?l:u,this._lock=1,this.render(s||(P?0:st(g*d)),a,!l)._lock=0,this._tTime=u,!a&&this.parent&&Gt(this,"onRepeat"),this.vars.repeatRefresh&&!P&&(this.invalidate()._lock=1,M=g),s&&s!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,m&&(this._lock=2,s=D?l:-1e-4,this.render(s,!0),this.vars.repeatRefresh&&!P&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(C=T_(this,st(s),st(_)),C&&(u-=_-(_=C._start))),this._tTime=u,this._time=_,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,s=0),!s&&u&&l&&!a&&!M&&(Gt(this,"onStart"),this._tTime!==u))return this;if(_>=s&&r>=0)for(v=this._first;v;){if(A=v._next,(v._act||_>=v._start)&&v._ts&&C!==v){if(v.parent!==this)return this.render(r,a,o);if(v.render(v._ts>0?(_-v._start)*v._ts:(v._dirty?v.totalDuration():v._tDur)+(_-v._start)*v._ts,a,o),_!==this._time||!this._ts&&!f){C=0,A&&(u+=this._zTime=-Ze);break}}v=A}else{v=this._last;for(var S=r<0?r:_;v;){if(A=v._prev,(v._act||S<=v._end)&&v._ts&&C!==v){if(v.parent!==this)return this.render(r,a,o);if(v.render(v._ts>0?(S-v._start)*v._ts:(v._dirty?v.totalDuration():v._tDur)+(S-v._start)*v._ts,a,o||Et&&ba(v)),_!==this._time||!this._ts&&!f){C=0,A&&(u+=this._zTime=S?-Ze:Ze);break}}v=A}}if(C&&!a&&(this.pause(),C.render(_>=s?0:-Ze)._zTime=_>=s?1:-1,this._ts))return this._start=T,_r(this),this.render(r,a,o);this._onUpdate&&!a&&Gt(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&s)&&(T===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((r||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&vn(this,1),!a&&!(r<0&&!s)&&(u||s||!c)&&(Gt(this,u===c&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,a){var o=this;if(fn(a)||(a=qt(this,a,r)),!(r instanceof Li)){if(At(r))return r.forEach(function(s){return o.add(s,a)}),this;if(St(r))return this.addLabel(r,a);if(ut(r))r=ht.delayedCall(0,r);else return this}return this!==r?tn(this,r,a):this},t.getChildren=function(r,a,o,s){r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=!0),s===void 0&&(s=-Kt);for(var c=[],l=this._first;l;)l._start>=s&&(l instanceof ht?a&&c.push(l):(o&&c.push(l),r&&c.push.apply(c,l.getChildren(!0,a,o)))),l=l._next;return c},t.getById=function(r){for(var a=this.getChildren(1,1,1),o=a.length;o--;)if(a[o].vars.id===r)return a[o]},t.remove=function(r){return St(r)?this.removeLabel(r):ut(r)?this.killTweensOf(r):(r.parent===this&&hr(this,r),r===this._recent&&(this._recent=this._last),On(this))},t.totalTime=function(r,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=st(Bt.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,a),this._forcing=0,this):this._tTime},t.addLabel=function(r,a){return this.labels[r]=qt(this,a),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,a,o){var s=ht.delayedCall(0,a||Pi,o);return s.data="isPause",this._hasPause=1,tn(this,s,qt(this,r))},t.removePause=function(r){var a=this._first;for(r=qt(this,r);a;)a._start===r&&a.data==="isPause"&&vn(a),a=a._next},t.killTweensOf=function(r,a,o){for(var s=this.getTweensOf(r,o),c=s.length;c--;)dn!==s[c]&&s[c].kill(r,a);return this},t.getTweensOf=function(r,a){for(var o=[],s=$t(r),c=this._first,l=fn(a),u;c;)c instanceof ht?__(c._targets,s)&&(l?(!dn||c._initted&&c._ts)&&c.globalTime(0)<=a&&c.globalTime(c.totalDuration())>a:!a||c.isActive())&&o.push(c):(u=c.getTweensOf(s,a)).length&&o.push.apply(o,u),c=c._next;return o},t.tweenTo=function(r,a){a=a||{};var o=this,s=qt(o,r),c=a,l=c.startAt,u=c.onStart,p=c.onStartParams,_=c.immediateRender,v,A=ht.to(o,Wt({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:s,overwrite:"auto",duration:a.duration||Math.abs((s-(l&&"time"in l?l.time:o._time))/o.timeScale())||Ze,onStart:function(){if(o.pause(),!v){var d=a.duration||Math.abs((s-(l&&"time"in l?l.time:o._time))/o.timeScale());A._dur!==d&&oi(A,d,0,1).render(A._time,!0,!0),v=1}u&&u.apply(A,p||[])}},a));return _?A.render(0):A},t.tweenFromTo=function(r,a,o){return this.tweenTo(a,Wt({startAt:{time:qt(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),ts(this,qt(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),ts(this,qt(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Ze)},t.shiftChildren=function(r,a,o){o===void 0&&(o=0);var s=this._first,c=this.labels,l;for(r=st(r);s;)s._start>=o&&(s._start+=r,s._end+=r),s=s._next;if(a)for(l in c)c[l]>=o&&(c[l]+=r);return On(this)},t.invalidate=function(r){var a=this._first;for(this._lock=0;a;)a.invalidate(r),a=a._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var a=this._first,o;a;)o=a._next,this.remove(a),a=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),On(this)},t.totalDuration=function(r){var a=0,o=this,s=o._last,c=Kt,l,u,p;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(p=o.parent;s;)l=s._prev,s._dirty&&s.totalDuration(),u=s._start,u>c&&o._sort&&s._ts&&!o._lock?(o._lock=1,tn(o,s,u-s._delay,1)._lock=0):c=u,u<0&&s._ts&&(a-=u,(!p&&!o._dp||p&&p.smoothChildTiming)&&(o._start+=st(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),c=0),s._end>a&&s._ts&&(a=s._end),s=l;oi(o,o===lt&&o._time>a?o._time:a,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(lt._ts&&(Ys(lt,ir(r,lt)),Ws=Bt.frame),Bt.frame>=Qo){Qo+=kt.autoSleep||120;var a=lt._first;if((!a||!a._ts)&&kt.autoSleep&&Bt._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||Bt.sleep()}}},e})(Li);Wt(Pt.prototype,{_lock:0,_hasPause:0,_forcing:0});var G_=function(e,t,i,r,a,o,s){var c=new Lt(this._pt,e,t,0,1,gl,null,a),l=0,u=0,p,_,v,A,g,d,f,C;for(c.b=i,c.e=r,i+="",r+="",(f=~r.indexOf("random("))&&(r=yi(r)),o&&(C=[i,r],o(C,e,t),i=C[0],r=C[1]),_=i.match(Ur)||[];p=Ur.exec(r);)A=p[0],g=r.substring(l,p.index),v?v=(v+1)%5:g.substr(-5)==="rgba("&&(v=1),A!==_[u++]&&(d=parseFloat(_[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:d,c:A.charAt(1)==="="?$n(d,A)-d:parseFloat(A)-d,m:v&&v<4?Math.round:0},l=Ur.lastIndex);return c.c=l<r.length?r.substring(l,r.length):"",c.fp=s,(Hs.test(r)||f)&&(c.e=0),this._pt=c,c},Ca=function(e,t,i,r,a,o,s,c,l,u){ut(r)&&(r=r(a||0,e,o));var p=e[t],_=i!=="get"?i:ut(p)?l?e[t.indexOf("set")||!ut(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():p,v=ut(p)?l?W_:_l:Pa,A;if(St(r)&&(~r.indexOf("random(")&&(r=yi(r)),r.charAt(1)==="="&&(A=$n(_,r)+(Tt(_)||0),(A||A===0)&&(r=A))),!u||_!==r||la)return!isNaN(_*r)&&r!==""?(A=new Lt(this._pt,e,t,+_||0,r-(_||0),typeof p=="boolean"?Y_:ml,0,v),l&&(A.fp=l),s&&A.modifier(s,this,e),this._pt=A):(!p&&!(t in e)&&Ta(t,r),G_.call(this,e,t,_,r,v,c||kt.stringFilter,l))},H_=function(e,t,i,r,a){if(ut(e)&&(e=Ti(e,a,t,i,r)),!rn(e)||e.style&&e.nodeType||At(e)||Bs(e))return St(e)?Ti(e,a,t,i,r):e;var o={},s;for(s in e)o[s]=Ti(e[s],a,t,i,r);return o},pl=function(e,t,i,r,a,o){var s,c,l,u;if(Ft[e]&&(s=new Ft[e]).init(a,s.rawVars?t[e]:H_(t[e],r,a,o,i),i,r,o)!==!1&&(i._pt=c=new Lt(i._pt,a,e,0,1,s.render,s,0,s.priority),i!==Kn))for(l=i._ptLookup[i._targets.indexOf(a)],u=s._props.length;u--;)l[s._props[u]]=c;return s},dn,la,wa=function n(e,t,i){var r=e.vars,a=r.ease,o=r.startAt,s=r.immediateRender,c=r.lazy,l=r.onUpdate,u=r.runBackwards,p=r.yoyoEase,_=r.keyframes,v=r.autoRevert,A=e._dur,g=e._startAt,d=e._targets,f=e.parent,C=f&&f.data==="nested"?f.vars.targets:d,R=e._overwrite==="auto"&&!va,T=e.timeline,M=r.easeReverse||p,b,P,D,m,S,w,U,G,z,X,k,Z,H;if(T&&(!_||!a)&&(a="none"),e._ease=Fn(a,Ci.ease),e._rEase=M&&(Fn(M)||e._ease),e._from=!T&&!!r.runBackwards,e._from&&(e.ratio=1),!T||_&&!r.stagger){if(G=d[0]?Nn(d[0]).harness:0,Z=G&&r[G.prop],b=nr(r,xa),g&&(g._zTime<0&&g.progress(1),t<0&&u&&s&&!v?g.render(-1,!0):g.revert(u&&A?qi:p_),g._lazy=0),o){if(vn(e._startAt=ht.set(d,Wt({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!g&&yt(c),startAt:null,delay:0,onUpdate:l&&function(){return Gt(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Et||!s&&!v)&&e._startAt.revert(qi),s&&A&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&A&&!g){if(t&&(s=!1),D=Wt({overwrite:!1,data:"isFromStart",lazy:s&&!g&&yt(c),immediateRender:s,stagger:0,parent:f},b),Z&&(D[G.prop]=Z),vn(e._startAt=ht.set(d,D)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Et?e._startAt.revert(qi):e._startAt.render(-1,!0)),e._zTime=t,!s)n(e._startAt,Ze,Ze);else if(!t)return}for(e._pt=e._ptCache=0,c=A&&yt(c)||c&&!A,P=0;P<d.length;P++){if(S=d[P],U=S._gsap||Ra(d)[P]._gsap,e._ptLookup[P]=X={},ia[U.id]&&mn.length&&tr(),k=C===d?P:C.indexOf(S),G&&(z=new G).init(S,Z||b,e,k,C)!==!1&&(e._pt=m=new Lt(e._pt,S,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(ue){X[ue]=m}),z.priority&&(w=1)),!G||Z)for(D in b)Ft[D]&&(z=pl(D,b,e,k,S,C))?z.priority&&(w=1):X[D]=m=Ca.call(e,S,D,"get",b[D],k,C,0,r.stringFilter);e._op&&e._op[P]&&e.kill(S,e._op[P]),R&&e._pt&&(dn=e,lt.killTweensOf(S,X,e.globalTime(t)),H=!e.parent,dn=0),e._pt&&c&&(ia[U.id]=1)}w&&vl(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!H,_&&t<=0&&T.render(Kt,!0,!0)},V_=function(e,t,i,r,a,o,s,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,p,_,v;if(!l)for(l=e._ptCache[t]=[],_=e._ptLookup,v=e._targets.length;v--;){if(u=_[v][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return la=1,e.vars[t]="+=0",wa(e,s),la=0,c?wi(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(u)}for(v=l.length;v--;)p=l[v],u=p._pt||p,u.s=(r||r===0)&&!a?r:u.s+(r||0)+o*u.c,u.c=i-u.s,p.e&&(p.e=dt(i)+Tt(p.e)),p.b&&(p.b=u.s+Tt(p.b))},k_=function(e,t){var i=e[0]?Nn(e[0]).harness:0,r=i&&i.aliases,a,o,s,c;if(!r)return t;a=ri({},t);for(o in r)if(o in a)for(c=r[o].split(","),s=c.length;s--;)a[c[s]]=a[o];return a},z_=function(e,t,i,r){var a=t.ease||r||"power1.inOut",o,s;if(At(t))s=i[e]||(i[e]=[]),t.forEach(function(c,l){return s.push({t:l/(t.length-1)*100,v:c,e:a})});else for(o in t)s=i[o]||(i[o]=[]),o==="ease"||s.push({t:parseFloat(e),v:t[o],e:a})},Ti=function(e,t,i,r,a){return ut(e)?e.call(t,i,r,a):St(e)&&~e.indexOf("random(")?yi(e):e},ar=Aa+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",hl={};Dt(ar+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return hl[n]=1});ar=ar.split(",");var ht=(function(n){Os(e,n);function e(i,r,a,o){var s;typeof r=="number"&&(a.duration=r,r=a,a=null),s=n.call(this,o?r:Ei(r))||this;var c=s.vars,l=c.duration,u=c.delay,p=c.immediateRender,_=c.stagger,v=c.overwrite,A=c.keyframes,g=c.defaults,d=c.scrollTrigger,f=r.parent||lt,C=(At(i)||Bs(i)?fn(i[0]):"length"in r)?[i]:$t(i),R,T,M,b,P,D,m,S;if(s._targets=C.length?Ra(C):wi("GSAP target "+i+" not found. https://gsap.com",!kt.nullTargetWarn)||[],s._ptLookup=[],s._overwrite=v,A||_||zi(l)||zi(u)){r=s.vars;var w=r.easeReverse||r.yoyoEase;if(R=s.timeline=new Pt({data:"nested",defaults:g||{},targets:f&&f.data==="nested"?f.vars.targets:C}),R.kill(),R.parent=R._dp=sn(s),R._start=0,_||zi(l)||zi(u)){if(b=C.length,m=_&&tl(_),rn(_))for(P in _)~ar.indexOf(P)&&(S||(S={}),S[P]=_[P]);for(T=0;T<b;T++)M=nr(r,hl),M.stagger=0,w&&(M.easeReverse=w),S&&ri(M,S),D=C[T],M.duration=+Ti(l,sn(s),T,D,C),M.delay=(+Ti(u,sn(s),T,D,C)||0)-s._delay,!_&&b===1&&M.delay&&(s._delay=u=M.delay,s._start+=u,M.delay=0),R.to(D,M,m?m(T,D,C):0),R._ease=ze.none;R.duration()?l=u=0:s.timeline=0}else if(A){Ei(Wt(R.vars.defaults,{ease:"none"})),R._ease=Fn(A.ease||r.ease||"none");var U=0,G,z,X;if(At(A))A.forEach(function(k){return R.to(C,k,">")}),R.duration();else{M={};for(P in A)P==="ease"||P==="easeEach"||z_(P,A[P],M,A.easeEach);for(P in M)for(G=M[P].sort(function(k,Z){return k.t-Z.t}),U=0,T=0;T<G.length;T++)z=G[T],X={ease:z.e,duration:(z.t-(T?G[T-1].t:0))/100*l},X[P]=z.v,R.to(C,X,U),U+=X.duration;R.duration()<l&&R.to({},{duration:l-R.duration()})}}l||s.duration(l=R.duration())}else s.timeline=0;return v===!0&&!va&&(dn=sn(s),lt.killTweensOf(C),dn=0),tn(f,sn(s),a),r.reversed&&s.reverse(),r.paused&&s.paused(!0),(p||!l&&!A&&s._start===st(f._time)&&yt(p)&&S_(sn(s))&&f.data!=="nested")&&(s._tTime=-Ze,s.render(Math.max(0,-u)||0)),d&&Qs(sn(s),d),s}var t=e.prototype;return t.render=function(r,a,o){var s=this._time,c=this._tDur,l=this._dur,u=r<0,p=r>c-Ze&&!u?c:r<Ze?0:r,_,v,A,g,d,f,C,R;if(!l)M_(this,r,a,o);else if(p!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(_=p,R=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,a,o);if(_=st(p%g),p===c?(A=this._repeat,_=l):(d=st(p/g),A=~~d,A&&A===d?(_=l,A--):_>l&&(_=l)),f=this._yoyo&&A&1,f&&(_=l-_),d=ai(this._tTime,g),_===s&&!o&&this._initted&&A===d)return this._tTime=p,this;A!==d&&this.vars.repeatRefresh&&!f&&!this._lock&&_!==g&&this._initted&&(this._lock=o=1,this.render(st(g*A),!0).invalidate()._lock=0)}if(!this._initted){if(Js(this,u?r:_,o,a,p))return this._tTime=0,this;if(s!==this._time&&!(o&&this.vars.repeatRefresh&&A!==d))return this;if(l!==this._dur)return this.render(r,a,o)}if(this._rEase){var T=_<s;if(T!==this._inv){var M=T?s:l-s;this._inv=T,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=s,this._invRecip=M?(T?-1:1)/M:0,this._invScale=T?-this.ratio:1-this.ratio,this._invEase=T?this._rEase:this._ease}this.ratio=C=this._invRatio+this._invScale*this._invEase((_-this._invTime)*this._invRecip)}else this.ratio=C=this._ease(_/l);if(this._from&&(this.ratio=C=1-C),this._tTime=p,this._time=_,!this._act&&this._ts&&(this._act=1,this._lazy=0),!s&&p&&!a&&!d&&(Gt(this,"onStart"),this._tTime!==p))return this;for(v=this._pt;v;)v.r(C,v.d),v=v._next;R&&R.render(r<0?r:R._dur*R._ease(_/this._dur),a,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!a&&(u&&ra(this,r,a,o),Gt(this,"onUpdate")),this._repeat&&A!==d&&this.vars.onRepeat&&!a&&this.parent&&Gt(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(u&&!this._onUpdate&&ra(this,r,!0,!0),(r||!l)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&vn(this,1),!a&&!(u&&!s)&&(p||s||f)&&(Gt(this,p===c?"onComplete":"onReverseComplete",!0),this._prom&&!(p<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,a,o,s,c){Di||Bt.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||wa(this,l),u=this._ease(l/this._dur),V_(this,r,a,o,s,u,l,c)?this.resetTo(r,a,o,s,1):(mr(this,0),this.parent||$s(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,a){if(a===void 0&&(a="all"),!r&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?_i(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Et),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,a,dn&&dn.vars.overwrite!==!0)._first||_i(this),this.parent&&o!==this.timeline.totalDuration()&&oi(this,this._dur*this.timeline._tDur/o,0,1),this}var s=this._targets,c=r?$t(r):s,l=this._ptLookup,u=this._pt,p,_,v,A,g,d,f;if((!a||a==="all")&&g_(s,c))return a==="all"&&(this._pt=0),_i(this);for(p=this._op=this._op||[],a!=="all"&&(St(a)&&(g={},Dt(a,function(C){return g[C]=1}),a=g),a=k_(s,a)),f=s.length;f--;)if(~c.indexOf(s[f])){_=l[f],a==="all"?(p[f]=a,A=_,v={}):(v=p[f]=p[f]||{},A=a);for(g in A)d=_&&_[g],d&&((!("kill"in d.d)||d.d.kill(g)===!0)&&hr(this,d,"_pt"),delete _[g]),v!=="all"&&(v[g]=1)}return this._initted&&!this._pt&&u&&_i(this),this},e.to=function(r,a){return new e(r,a,arguments[2])},e.from=function(r,a){return Mi(1,arguments)},e.delayedCall=function(r,a,o,s){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:a,onReverseComplete:a,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:s})},e.fromTo=function(r,a,o){return Mi(2,arguments)},e.set=function(r,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(r,a)},e.killTweensOf=function(r,a,o){return lt.killTweensOf(r,a,o)},e})(Li);Wt(ht.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Dt("staggerTo,staggerFrom,staggerFromTo",function(n){ht[n]=function(){var e=new Pt,t=aa.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Pa=function(e,t,i){return e[t]=i},_l=function(e,t,i){return e[t](i)},W_=function(e,t,i,r){return e[t](r.fp,i)},X_=function(e,t,i){return e.setAttribute(t,i)},ya=function(e,t){return ut(e[t])?_l:Sa(e[t])&&e.setAttribute?X_:Pa},ml=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Y_=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},gl=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Da=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},q_=function(e,t,i,r){for(var a=this._pt,o;a;)o=a._next,a.p===r&&a.modifier(e,t,i),a=o},K_=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?hr(this,t,"_pt"):t.dep||(i=1),t=r;return!i},$_=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},vl=function(e){for(var t=e._pt,i,r,a,o;t;){for(i=t._next,r=a;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:a=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=a},Lt=(function(){function n(t,i,r,a,o,s,c,l,u){this.t=i,this.s=a,this.c=o,this.p=r,this.r=s||ml,this.d=c||this,this.set=l||Pa,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,a){this.mSet=this.mSet||this.set,this.set=$_,this.m=i,this.mt=a,this.tween=r},n})();Dt(Aa+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return xa[n]=1});zt.TweenMax=zt.TweenLite=ht;zt.TimelineLite=zt.TimelineMax=Pt;lt=new Pt({sortChildren:!1,defaults:Ci,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});kt.stringFilter=fl;var Bn=[],$i={},Z_=[],is=0,Q_=0,Br=function(e){return($i[e]||Z_).map(function(t){return t()})},Ui=function(){var e=Date.now(),t=[];e-is>2&&(Br("matchMediaInit"),Bn.forEach(function(i){var r=i.queries,a=i.conditions,o,s,c,l;for(s in r)o=jt.matchMedia(r[s]).matches,o&&(c=1),o!==a[s]&&(a[s]=o,l=1);l&&(i.revert(),c&&t.push(i))}),Br("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),is=e,Br("matchMedia"))},Sl=(function(){function n(t,i){this.selector=i&&oa(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Q_++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,a){ut(i)&&(a=r,r=i,i=ut);var o=this,s=function(){var l=rt,u=o.selector,p;return l&&l!==o&&l.data.push(o),a&&(o.selector=oa(a)),rt=o,p=r.apply(o,arguments),ut(p)&&o._r.push(p),rt=l,o.selector=u,o.isReverted=!1,p};return o.last=s,i===ut?s(o,function(c){return o.add(null,c)}):i?o[i]=s:s},e.ignore=function(i){var r=rt;rt=null,i(this),rt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof ht&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var a=this;if(i?(function(){for(var s=a.getTweens(),c=a.data.length,l;c--;)l=a.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return s.splice(s.indexOf(u),1)}));for(s.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,p){return p.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),c=a.data.length;c--;)l=a.data[c],l instanceof Pt?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof ht)&&l.revert&&l.revert(i);a._r.forEach(function(u){return u(i,a)}),a.isReverted=!0})():this.data.forEach(function(s){return s.kill&&s.kill()}),this.clear(),r){for(var o=Bn.length;o--;)Bn[o].id===this.id&&Bn.splice(o,1);this._mqs&&this._mqs.forEach(function(s){return s.removeListener?s.removeListener(Ui):s.removeEventListener("change",Ui)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n})(),J_=(function(){function n(t){this.contexts=[],this.scope=t,rt&&rt.data.push(this)}var e=n.prototype;return e.add=function(i,r,a){rn(i)||(i={matches:i});var o=new Sl(0,a||this.scope),s=o.conditions={},c,l,u;rt&&!o.selector&&(o.selector=rt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(l in i)l==="all"?u=1:(c=jt.matchMedia(i[l]),c&&(Bn.indexOf(o)<0&&Bn.push(o),(s[l]=c.matches)&&(u=1),c.addListener?c.addListener(Ui):c.addEventListener("change",Ui),(o._mqs||(o._mqs=[])).push(c)));return u&&r(o,function(p){return o.add(null,p)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n})(),or={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return sl(r)})},timeline:function(e){return new Pt(e)},getTweensOf:function(e,t){return lt.getTweensOf(e,t)},getProperty:function(e,t,i,r){St(e)&&(e=$t(e)[0]);var a=Nn(e||{}).get,o=i?Ks:qs;return i==="native"&&(i=""),e&&(t?o((Ft[t]&&Ft[t].get||a)(e,t,i,r)):function(s,c,l){return o((Ft[s]&&Ft[s].get||a)(e,s,c,l))})},quickSetter:function(e,t,i){if(e=$t(e),e.length>1){var r=e.map(function(u){return It.quickSetter(u,t,i)}),a=r.length;return function(u){for(var p=a;p--;)r[p](u)}}e=e[0]||{};var o=Ft[t],s=Nn(e),c=s.harness&&(s.harness.aliases||{})[t]||t,l=o?function(u){var p=new o;Kn._pt=0,p.init(e,i?u+i:u,Kn,0,[e]),p.render(1,p),Kn._pt&&Da(1,Kn)}:s.set(e,c);return o?l:function(u){return l(e,c,i?u+i:u,s,1)}},quickTo:function(e,t,i){var r,a=It.to(e,Wt((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(c,l,u){return a.resetTo(t,c,l,u)};return o.tween=a,o},isTweening:function(e){return lt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Fn(e.ease,Ci.ease)),Jo(Ci,e||{})},config:function(e){return Jo(kt,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,a=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(s){return s&&!Ft[s]&&!zt[s]&&wi(t+" effect requires "+s+" plugin.")}),Ir[t]=function(s,c,l){return i($t(s),Wt(c||{},a),l)},o&&(Pt.prototype[t]=function(s,c,l){return this.add(Ir[t](s,rn(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){ze[e]=Fn(t)},parseEase:function(e,t){return arguments.length?Fn(e,t):ze},getById:function(e){return lt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Pt(e),r,a;for(i.smoothChildTiming=yt(e.smoothChildTiming),lt.remove(i),i._dp=0,i._time=i._tTime=lt._time,r=lt._first;r;)a=r._next,(t||!(!r._dur&&r instanceof ht&&r.vars.onComplete===r._targets[0]))&&tn(i,r,r._start-r._delay),r=a;return tn(lt,i,0),i},context:function(e,t){return e?new Sl(e,t):rt},matchMedia:function(e){return new J_(e)},matchMediaRefresh:function(){return Bn.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Ui()},addEventListener:function(e,t){var i=$i[e]||($i[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=$i[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:P_,wrapYoyo:y_,distribute:tl,random:il,snap:nl,normalize:w_,getUnit:Tt,clamp:A_,splitColor:ll,toArray:$t,selector:oa,mapRange:al,pipe:b_,unitize:C_,interpolate:D_,shuffle:el},install:ks,effects:Ir,ticker:Bt,updateRoot:Pt.updateRoot,plugins:Ft,globalTimeline:lt,core:{PropTween:Lt,globals:zs,Tween:ht,Timeline:Pt,Animation:Li,getCache:Nn,_removeLinkedListItem:hr,reverting:function(){return Et},context:function(e){return e&&rt&&(rt.data.push(e),e._ctx=rt),rt},suppressOverwrites:function(e){return va=e}}};Dt("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return or[n]=ht[n]});Bt.add(Pt.updateRoot);Kn=or.to({},{duration:0});var j_=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},em=function(e,t){var i=e._targets,r,a,o;for(r in t)for(a=i.length;a--;)o=e._ptLookup[a][r],o&&(o=o.d)&&(o._pt&&(o=j_(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[a],r))},Gr=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,a,o){o._onInit=function(s){var c,l;if(St(a)&&(c={},Dt(a,function(u){return c[u]=1}),a=c),t){c={};for(l in a)c[l]=t(a[l]);a=c}em(s,a)}}}},It=or.registerPlugin({name:"attr",init:function(e,t,i,r,a){var o,s,c;this.tween=i;for(o in t)c=e.getAttribute(o)||"",s=this.add(e,"setAttribute",(c||0)+"",t[o],r,a,0,0,o),s.op=o,s.b=c,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)Et?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Gr("roundProps",sa),Gr("modifiers"),Gr("snap",nl))||or;ht.version=Pt.version=It.version="3.15.1";Vs=1;Ea()&&si();ze.Power0;ze.Power1;ze.Power2;ze.Power3;ze.Power4;ze.Linear;ze.Quad;ze.Cubic;ze.Quart;ze.Quint;ze.Strong;ze.Elastic;ze.Back;ze.SteppedEase;ze.Bounce;ze.Sine;ze.Expo;ze.Circ;var rs,pn,Zn,La,Un,as,Ua,tm=function(){return typeof window<"u"},un={},Pn=180/Math.PI,Qn=Math.PI/180,zn=Math.atan2,os=1e8,Ia=/([A-Z])/g,nm=/(left|right|width|margin|padding|x)/i,im=/[\s,\(]\S/,nn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ca=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},rm=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},am=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},om=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},sm=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},El=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Ml=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},lm=function(e,t,i){return e.style[t]=i},cm=function(e,t,i){return e.style.setProperty(t,i)},fm=function(e,t,i){return e._gsap[t]=i},um=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},dm=function(e,t,i,r,a){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(a,o)},pm=function(e,t,i,r,a){var o=e._gsap;o[t]=i,o.renderTransform(a,o)},ct="transform",Ut=ct+"Origin",hm=function n(e,t){var i=this,r=this.target,a=r.style,o=r._gsap;if(e in un&&a){if(this.tfm=this.tfm||{},e!=="transform")e=nn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(s){return i.tfm[s]=ln(r,s)}):this.tfm[e]=o.x?o[e]:ln(r,e),e===Ut&&(this.tfm.zOrigin=o.zOrigin);else return nn.transform.split(",").forEach(function(s){return n.call(i,s,t)});if(this.props.indexOf(ct)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ut,t,"")),e=ct}(a||t)&&this.props.push(e,t,a[e])},Tl=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},_m=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,a,o;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?i[e[a]]=e[a+2]:i.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(Ia,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=Ua(),(!a||!a.isStart)&&!i[ct]&&(Tl(i),r.zOrigin&&i[Ut]&&(i[Ut]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},xl=function(e,t){var i={target:e,props:[],revert:_m,save:hm};return e._gsap||It.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},Al,fa=function(e,t){var i=pn.createElementNS?pn.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):pn.createElement(e);return i&&i.style?i:pn.createElement(e)},Ht=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Ia,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,li(t)||t,1)||""},ss="O,Moz,ms,Ms,Webkit".split(","),li=function(e,t,i){var r=t||Un,a=r.style,o=5;if(e in a&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(ss[o]+e in a););return o<0?null:(o===3?"ms":o>=0?ss[o]:"")+e},ua=function(){tm()&&window.document&&(rs=window,pn=rs.document,Zn=pn.documentElement,Un=fa("div")||{style:{}},fa("div"),ct=li(ct),Ut=ct+"Origin",Un.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Al=!!li("perspective"),Ua=It.core.reverting,La=1)},ls=function(e){var t=e.ownerSVGElement,i=fa("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),a;r.style.display="block",i.appendChild(r),Zn.appendChild(i);try{a=r.getBBox()}catch{}return i.removeChild(r),Zn.removeChild(i),a},cs=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Rl=function(e){var t,i;try{t=e.getBBox()}catch{t=ls(e),i=1}return t&&(t.width||t.height)||i||(t=ls(e)),t&&!t.width&&!t.x&&!t.y?{x:+cs(e,["x","cx","x1"])||0,y:+cs(e,["y","cy","y1"])||0,width:0,height:0}:t},bl=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Rl(e))},Sn=function(e,t){if(t){var i=e.style,r;t in un&&t!==Ut&&(t=ct),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Ia,"-$1").toLowerCase())):i.removeAttribute(t)}},hn=function(e,t,i,r,a,o){var s=new Lt(e._pt,t,i,0,1,o?Ml:El);return e._pt=s,s.b=r,s.e=a,e._props.push(i),s},fs={deg:1,rad:1,turn:1},mm={grid:1,flex:1},En=function n(e,t,i,r){var a=parseFloat(i)||0,o=(i+"").trim().substr((a+"").length)||"px",s=Un.style,c=nm.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),p=100,_=r==="px",v=r==="%",A,g,d,f;if(r===o||!a||fs[r]||fs[o])return a;if(o!=="px"&&!_&&(a=n(e,t,i,"px")),f=e.getCTM&&bl(e),(v||o==="%")&&(un[t]||~t.indexOf("adius")))return A=f?e.getBBox()[c?"width":"height"]:e[u],dt(v?a/A*p:a/100*A);if(s[c?"width":"height"]=p+(_?o:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!l?e:e.parentNode,f&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===pn||!g.appendChild)&&(g=pn.body),d=g._gsap,d&&v&&d.width&&c&&d.time===Bt.time&&!d.uncache)return dt(a/d.width*p);if(v&&(t==="height"||t==="width")){var C=e.style[t];e.style[t]=p+r,A=e[u],C?e.style[t]=C:Sn(e,t)}else(v||o==="%")&&!mm[Ht(g,"display")]&&(s.position=Ht(e,"position")),g===e&&(s.position="static"),g.appendChild(Un),A=Un[u],g.removeChild(Un),s.position="absolute";return c&&v&&(d=Nn(g),d.time=Bt.time,d.width=g[u]),dt(_?A*a/p:A&&a?p/A*a:0)},ln=function(e,t,i,r){var a;return La||ua(),t in nn&&t!=="transform"&&(t=nn[t],~t.indexOf(",")&&(t=t.split(",")[0])),un[t]&&t!=="transform"?(a=Ni(e,r),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:lr(Ht(e,Ut))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||r||~(a+"").indexOf("calc("))&&(a=sr[t]&&sr[t](e,t,i)||Ht(e,t)||Xs(e,t)||(t==="opacity"?1:0))),i&&!~(a+"").trim().indexOf(" ")?En(e,t,a,i)+i:a},gm=function(e,t,i,r){if(!i||i==="none"){var a=li(t,e,1),o=a&&Ht(e,a,1);o&&o!==i?(t=a,i=o):t==="borderColor"&&(i=Ht(e,"borderTopColor"))}var s=new Lt(this._pt,e.style,t,0,1,gl),c=0,l=0,u,p,_,v,A,g,d,f,C,R,T,M;if(s.b=i,s.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Ht(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=Ht(e,t)||r,g?e.style[t]=g:Sn(e,t)),u=[i,r],fl(u),i=u[0],r=u[1],_=i.match(qn)||[],M=r.match(qn)||[],M.length){for(;p=qn.exec(r);)d=p[0],C=r.substring(c,p.index),A?A=(A+1)%5:(C.substr(-5)==="rgba("||C.substr(-5)==="hsla(")&&(A=1),d!==(g=_[l++]||"")&&(v=parseFloat(g)||0,T=g.substr((v+"").length),d.charAt(1)==="="&&(d=$n(v,d)+T),f=parseFloat(d),R=d.substr((f+"").length),c=qn.lastIndex-R.length,R||(R=R||kt.units[t]||T,c===r.length&&(r+=R,s.e+=R)),T!==R&&(v=En(e,t,g,R)||0),s._pt={_next:s._pt,p:C||l===1?C:",",s:v,c:f-v,m:A&&A<4||t==="zIndex"?Math.round:0});s.c=c<r.length?r.substring(c,r.length):""}else s.r=t==="display"&&r==="none"?Ml:El;return Hs.test(r)&&(s.e=0),this._pt=s,s},us={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vm=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=us[i]||i,t[1]=us[r]||r,t.join(" ")},Sm=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,a=t.u,o=i._gsap,s,c,l;if(a==="all"||a===!0)r.cssText="",c=1;else for(a=a.split(","),l=a.length;--l>-1;)s=a[l],un[s]&&(c=1,s=s==="transformOrigin"?Ut:ct),Sn(i,s);c&&(Sn(i,ct),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Ni(i,1),o.uncache=1,Tl(r)))}},sr={clearProps:function(e,t,i,r,a){if(a.data!=="isFromStart"){var o=e._pt=new Lt(e._pt,t,i,0,0,Sm);return o.u=r,o.pr=-10,o.tween=a,e._props.push(i),1}}},Ii=[1,0,0,1,0,0],Cl={},wl=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},ds=function(e){var t=Ht(e,ct);return wl(t)?Ii:t.substr(7).match(Gs).map(dt)},Na=function(e,t){var i=e._gsap||Nn(e),r=e.style,a=ds(e),o,s,c,l;return i.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,a=[c.a,c.b,c.c,c.d,c.e,c.f],a.join(",")==="1,0,0,1,0,0"?Ii:a):(a===Ii&&!e.offsetParent&&e!==Zn&&!i.svg&&(c=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,s=e.nextElementSibling,Zn.appendChild(e)),a=ds(e),c?r.display=c:Sn(e,"display"),l&&(s?o.insertBefore(e,s):o?o.appendChild(e):Zn.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},da=function(e,t,i,r,a,o){var s=e._gsap,c=a||Na(e,!0),l=s.xOrigin||0,u=s.yOrigin||0,p=s.xOffset||0,_=s.yOffset||0,v=c[0],A=c[1],g=c[2],d=c[3],f=c[4],C=c[5],R=t.split(" "),T=parseFloat(R[0])||0,M=parseFloat(R[1])||0,b,P,D,m;i?c!==Ii&&(P=v*d-A*g)&&(D=T*(d/P)+M*(-g/P)+(g*C-d*f)/P,m=T*(-A/P)+M*(v/P)-(v*C-A*f)/P,T=D,M=m):(b=Rl(e),T=b.x+(~R[0].indexOf("%")?T/100*b.width:T),M=b.y+(~(R[1]||R[0]).indexOf("%")?M/100*b.height:M)),r||r!==!1&&s.smooth?(f=T-l,C=M-u,s.xOffset=p+(f*v+C*g)-f,s.yOffset=_+(f*A+C*d)-C):s.xOffset=s.yOffset=0,s.xOrigin=T,s.yOrigin=M,s.smooth=!!r,s.origin=t,s.originIsAbsolute=!!i,e.style[Ut]="0px 0px",o&&(hn(o,s,"xOrigin",l,T),hn(o,s,"yOrigin",u,M),hn(o,s,"xOffset",p,s.xOffset),hn(o,s,"yOffset",_,s.yOffset)),e.setAttribute("data-svg-origin",T+" "+M)},Ni=function(e,t){var i=e._gsap||new dl(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,a=i.scaleX<0,o="px",s="deg",c=getComputedStyle(e),l=Ht(e,Ut)||"0",u,p,_,v,A,g,d,f,C,R,T,M,b,P,D,m,S,w,U,G,z,X,k,Z,H,ue,ge,xe,Ue,Be,Ge,Fe;return u=p=_=g=d=f=C=R=T=0,v=A=1,i.svg=!!(e.getCTM&&bl(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(r[ct]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[ct]!=="none"?c[ct]:"")),r.scale=r.rotate=r.translate="none"),P=Na(e,i.svg),i.svg&&(i.uncache?(H=e.getBBox(),l=i.xOrigin-H.x+"px "+(i.yOrigin-H.y)+"px",Z=""):Z=!t&&e.getAttribute("data-svg-origin"),da(e,Z||l,!!Z||i.originIsAbsolute,i.smooth!==!1,P)),M=i.xOrigin||0,b=i.yOrigin||0,P!==Ii&&(w=P[0],U=P[1],G=P[2],z=P[3],u=X=P[4],p=k=P[5],P.length===6?(v=Math.sqrt(w*w+U*U),A=Math.sqrt(z*z+G*G),g=w||U?zn(U,w)*Pn:0,C=G||z?zn(G,z)*Pn+g:0,C&&(A*=Math.abs(Math.cos(C*Qn))),i.svg&&(u-=M-(M*w+b*G),p-=b-(M*U+b*z))):(Fe=P[6],Be=P[7],ge=P[8],xe=P[9],Ue=P[10],Ge=P[11],u=P[12],p=P[13],_=P[14],D=zn(Fe,Ue),d=D*Pn,D&&(m=Math.cos(-D),S=Math.sin(-D),Z=X*m+ge*S,H=k*m+xe*S,ue=Fe*m+Ue*S,ge=X*-S+ge*m,xe=k*-S+xe*m,Ue=Fe*-S+Ue*m,Ge=Be*-S+Ge*m,X=Z,k=H,Fe=ue),D=zn(-G,Ue),f=D*Pn,D&&(m=Math.cos(-D),S=Math.sin(-D),Z=w*m-ge*S,H=U*m-xe*S,ue=G*m-Ue*S,Ge=z*S+Ge*m,w=Z,U=H,G=ue),D=zn(U,w),g=D*Pn,D&&(m=Math.cos(D),S=Math.sin(D),Z=w*m+U*S,H=X*m+k*S,U=U*m-w*S,k=k*m-X*S,w=Z,X=H),d&&Math.abs(d)+Math.abs(g)>359.9&&(d=g=0,f=180-f),v=dt(Math.sqrt(w*w+U*U+G*G)),A=dt(Math.sqrt(k*k+Fe*Fe)),D=zn(X,k),C=Math.abs(D)>2e-4?D*Pn:0,T=Ge?1/(Ge<0?-Ge:Ge):0),i.svg&&(Z=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!wl(Ht(e,ct)),Z&&e.setAttribute("transform",Z))),Math.abs(C)>90&&Math.abs(C)<270&&(a?(v*=-1,C+=g<=0?180:-180,g+=g<=0?180:-180):(A*=-1,C+=C<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=p-((i.yPercent=p&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-p)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=_+o,i.scaleX=dt(v),i.scaleY=dt(A),i.rotation=dt(g)+s,i.rotationX=dt(d)+s,i.rotationY=dt(f)+s,i.skewX=C+s,i.skewY=R+s,i.transformPerspective=T+o,(i.zOrigin=parseFloat(l.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Ut]=lr(l)),i.xOffset=i.yOffset=0,i.force3D=kt.force3D,i.renderTransform=i.svg?Mm:Al?Pl:Em,i.uncache=0,i},lr=function(e){return(e=e.split(" "))[0]+" "+e[1]},Hr=function(e,t,i){var r=Tt(t);return dt(parseFloat(t)+parseFloat(En(e,"x",i+"px",r)))+r},Em=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Pl(e,t)},bn="0deg",di="0px",Cn=") ",Pl=function(e,t){var i=t||this,r=i.xPercent,a=i.yPercent,o=i.x,s=i.y,c=i.z,l=i.rotation,u=i.rotationY,p=i.rotationX,_=i.skewX,v=i.skewY,A=i.scaleX,g=i.scaleY,d=i.transformPerspective,f=i.force3D,C=i.target,R=i.zOrigin,T="",M=f==="auto"&&e&&e!==1||f===!0;if(R&&(p!==bn||u!==bn)){var b=parseFloat(u)*Qn,P=Math.sin(b),D=Math.cos(b),m;b=parseFloat(p)*Qn,m=Math.cos(b),o=Hr(C,o,P*m*-R),s=Hr(C,s,-Math.sin(b)*-R),c=Hr(C,c,D*m*-R+R)}d!==di&&(T+="perspective("+d+Cn),(r||a)&&(T+="translate("+r+"%, "+a+"%) "),(M||o!==di||s!==di||c!==di)&&(T+=c!==di||M?"translate3d("+o+", "+s+", "+c+") ":"translate("+o+", "+s+Cn),l!==bn&&(T+="rotate("+l+Cn),u!==bn&&(T+="rotateY("+u+Cn),p!==bn&&(T+="rotateX("+p+Cn),(_!==bn||v!==bn)&&(T+="skew("+_+", "+v+Cn),(A!==1||g!==1)&&(T+="scale("+A+", "+g+Cn),C.style[ct]=T||"translate(0, 0)"},Mm=function(e,t){var i=t||this,r=i.xPercent,a=i.yPercent,o=i.x,s=i.y,c=i.rotation,l=i.skewX,u=i.skewY,p=i.scaleX,_=i.scaleY,v=i.target,A=i.xOrigin,g=i.yOrigin,d=i.xOffset,f=i.yOffset,C=i.forceCSS,R=parseFloat(o),T=parseFloat(s),M,b,P,D,m;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=Qn,l*=Qn,M=Math.cos(c)*p,b=Math.sin(c)*p,P=Math.sin(c-l)*-_,D=Math.cos(c-l)*_,l&&(u*=Qn,m=Math.tan(l-u),m=Math.sqrt(1+m*m),P*=m,D*=m,u&&(m=Math.tan(u),m=Math.sqrt(1+m*m),M*=m,b*=m)),M=dt(M),b=dt(b),P=dt(P),D=dt(D)):(M=p,D=_,b=P=0),(R&&!~(o+"").indexOf("px")||T&&!~(s+"").indexOf("px"))&&(R=En(v,"x",o,"px"),T=En(v,"y",s,"px")),(A||g||d||f)&&(R=dt(R+A-(A*M+g*P)+d),T=dt(T+g-(A*b+g*D)+f)),(r||a)&&(m=v.getBBox(),R=dt(R+r/100*m.width),T=dt(T+a/100*m.height)),m="matrix("+M+","+b+","+P+","+D+","+R+","+T+")",v.setAttribute("transform",m),C&&(v.style[ct]=m)},Tm=function(e,t,i,r,a){var o=360,s=St(a),c=parseFloat(a)*(s&&~a.indexOf("rad")?Pn:1),l=c-r,u=r+l+"deg",p,_;return s&&(p=a.split("_")[1],p==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),p==="cw"&&l<0?l=(l+o*os)%o-~~(l/o)*o:p==="ccw"&&l>0&&(l=(l-o*os)%o-~~(l/o)*o)),e._pt=_=new Lt(e._pt,t,i,r,l,rm),_.e=u,_.u="deg",e._props.push(i),_},ps=function(e,t){for(var i in t)e[i]=t[i];return e},xm=function(e,t,i){var r=ps({},i._gsap),a="perspective,force3D,transformOrigin,svgOrigin",o=i.style,s,c,l,u,p,_,v,A;r.svg?(l=i.getAttribute("transform"),i.setAttribute("transform",""),o[ct]=t,s=Ni(i,1),Sn(i,ct),i.setAttribute("transform",l)):(l=getComputedStyle(i)[ct],o[ct]=t,s=Ni(i,1),o[ct]=l);for(c in un)l=r[c],u=s[c],l!==u&&a.indexOf(c)<0&&(v=Tt(l),A=Tt(u),p=v!==A?En(i,c,l,A):parseFloat(l),_=parseFloat(u),e._pt=new Lt(e._pt,s,c,p,_-p,ca),e._pt.u=A||0,e._props.push(c));ps(s,r)};Dt("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",a="Left",o=(e<3?[t,i,r,a]:[t+a,t+i,r+i,r+a]).map(function(s){return e<2?n+s:"border"+s+n});sr[e>1?"border"+n:n]=function(s,c,l,u,p){var _,v;if(arguments.length<4)return _=o.map(function(A){return ln(s,A,l)}),v=_.join(" "),v.split(_[0]).length===5?_[0]:v;_=(u+"").split(" "),v={},o.forEach(function(A,g){return v[A]=_[g]=_[g]||_[(g-1)/2|0]}),s.init(c,v,p)}});var yl={name:"css",register:ua,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,a){var o=this._props,s=e.style,c=i.vars.startAt,l,u,p,_,v,A,g,d,f,C,R,T,M,b,P,D,m;La||ua(),this.styles=this.styles||xl(e),D=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(Ft[g]&&pl(g,t,i,r,e,a)))){if(v=typeof u,A=sr[g],v==="function"&&(u=u.call(i,r,e,a),v=typeof u),v==="string"&&~u.indexOf("random(")&&(u=yi(u)),A)A(this,e,g,u,i)&&(P=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",gn.lastIndex=0,gn.test(l)||(d=Tt(l),f=Tt(u),f?d!==f&&(l=En(e,g,l,f)+f):d&&(u+=d)),this.add(s,"setProperty",l,u,r,a,0,0,g),o.push(g),D.push(g,0,s[g]);else if(v!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(i,r,e,a):c[g],St(l)&&~l.indexOf("random(")&&(l=yi(l)),Tt(l+"")||l==="auto"||(l+=kt.units[g]||Tt(ln(e,g))||""),(l+"").charAt(1)==="="&&(l=ln(e,g))):l=ln(e,g),_=parseFloat(l),C=v==="string"&&u.charAt(1)==="="&&u.substr(0,2),C&&(u=u.substr(2)),p=parseFloat(u),g in nn&&(g==="autoAlpha"&&(_===1&&ln(e,"visibility")==="hidden"&&p&&(_=0),D.push("visibility",0,s.visibility),hn(this,s,"visibility",_?"inherit":"hidden",p?"inherit":"hidden",!p)),g!=="scale"&&g!=="transform"&&(g=nn[g],~g.indexOf(",")&&(g=g.split(",")[0]))),R=g in un,R){if(this.styles.save(g),m=u,v==="string"&&u.substring(0,6)==="var(--"){if(u=Ht(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var S=e.style.perspective;e.style.perspective=u,u=Ht(e,"perspective"),S?e.style.perspective=S:Sn(e,"perspective")}p=parseFloat(u)}if(T||(M=e._gsap,M.renderTransform&&!t.parseTransform||Ni(e,t.parseTransform),b=t.smoothOrigin!==!1&&M.smooth,T=this._pt=new Lt(this._pt,s,ct,0,1,M.renderTransform,M,0,-1),T.dep=1),g==="scale")this._pt=new Lt(this._pt,M,"scaleY",M.scaleY,(C?$n(M.scaleY,C+p):p)-M.scaleY||0,ca),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){D.push(Ut,0,s[Ut]),u=vm(u),M.svg?da(e,u,0,b,0,this):(f=parseFloat(u.split(" ")[2])||0,f!==M.zOrigin&&hn(this,M,"zOrigin",M.zOrigin,f),hn(this,s,g,lr(l),lr(u)));continue}else if(g==="svgOrigin"){da(e,u,1,b,0,this);continue}else if(g in Cl){Tm(this,M,g,_,C?$n(_,C+u):u);continue}else if(g==="smoothOrigin"){hn(this,M,"smooth",M.smooth,u);continue}else if(g==="force3D"){M[g]=u;continue}else if(g==="transform"){xm(this,u,e);continue}}else g in s||(g=li(g)||g);if(R||(p||p===0)&&(_||_===0)&&!im.test(u)&&g in s)d=(l+"").substr((_+"").length),p||(p=0),f=Tt(u)||(g in kt.units?kt.units[g]:d),d!==f&&(_=En(e,g,l,f)),this._pt=new Lt(this._pt,R?M:s,g,_,(C?$n(_,C+p):p)-_,!R&&(f==="px"||g==="zIndex")&&t.autoRound!==!1?sm:ca),this._pt.u=f||0,R&&m!==u?(this._pt.b=l,this._pt.e=m,this._pt.r=om):d!==f&&f!=="%"&&(this._pt.b=l,this._pt.r=am);else if(g in s)gm.call(this,e,g,l,C?C+u:u);else if(g in e)this.add(e,g,l||e[g],C?C+u:u,r,a);else if(g!=="parseTransform"){Ta(g,u);continue}R||(g in s?D.push(g,0,s[g]):typeof e[g]=="function"?D.push(g,2,e[g]()):D.push(g,1,l||e[g])),o.push(g)}}P&&vl(this)},render:function(e,t){if(t.tween._time||!Ua())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:ln,aliases:nn,getSetter:function(e,t,i){var r=nn[t];return r&&r.indexOf(",")<0&&(t=r),t in un&&t!==Ut&&(e._gsap.x||ln(e,"x"))?i&&as===i?t==="scale"?um:fm:(as=i||{})&&(t==="scale"?dm:pm):e.style&&!Sa(e.style[t])?lm:~t.indexOf("-")?cm:ya(e,t)},core:{_removeProperty:Sn,_getMatrix:Na}};It.utils.checkPrefix=li;It.core.getStyleSaver=xl;(function(n,e,t,i){var r=Dt(n+","+e+","+t,function(a){un[a]=1});Dt(e,function(a){kt.units[a]="deg",Cl[a]=1}),nn[r[13]]=n+","+e,Dt(i,function(a){var o=a.split(":");nn[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Dt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){kt.units[n]="px"});It.registerPlugin(yl);var yn=It.registerPlugin(yl)||It;yn.core.Tween;const Am=`varying vec2 vUv;
varying float edge;
void main(){
  vUv=uv;
  vec4 p=modelViewMatrix*vec4(position,1.);
  edge=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));
  gl_Position=projectionMatrix*p;
}
`,Rm=`varying vec2 vUv;
varying float edge;
uniform float pulse;
void main(){
  float y=vUv.y;
  float core=pow(edge,3.);
  float wave=sin(45.*y+pulse*12.);
  float ripple=.88+.12*wave;
  vec3 jet=mix(vec3(.01,.2,1.),vec3(.04,.86,1.),y);
  jet+=vec3(.95,.6,.38)*pow(y,5.)*core;
  gl_FragColor=vec4(jet,pow(y,2.7)*ripple*(.18*edge+core*1.26));
}
`,bm=Math.PI*2;function Wi(n,e){const t=[],i=[],r=[],a=n[0][0],o=n[n.length-1][0]-a;for(const[l,u,p,_=0]of n)for(let v=0;v<=e;v++){const A=bm*(v+.5)/e;t.push(l,_+Math.cos(A)*u,Math.sin(A)*p),r.push((l-a)/o,v/e)}for(let l=0;l<n.length-1;l++)for(let u=0;u<e;u++){const p=l*(e+1)+u,_=p+1;i.push(p,_,p+e+1,_,_+e+1,p+e+1)}for(let l=1;l<e-1;l++){const u=(n.length-1)*(e+1);i.push(0,l+1,l,u,u+l,u+l+1)}const s=new ur;s.setAttribute("position",new Ao(t,3)),s.setAttribute("uv",new Ao(r,2)),s.setIndex(i);const c=s.toNonIndexed();return s.dispose(),c.computeVertexNormals(),c}function Cm(){const n=document.createElement("canvas");n.width=768,n.height=512;const e=n.getContext("2d");let t=8491;function i(){return t=t*16807%2147483647,t/2147483647}e.fillStyle="#8b94a5",e.fillRect(0,0,n.width,n.height);for(let a=0;a<8;a++)for(let o=-(a%2)*44;o<n.width;){const s=51+Math.ceil(i()*57),c=a*64,l=191+Math.round(i()*37),u=e.createLinearGradient(o,c,o,c+64);if(u.addColorStop(0,`rgb(${l+19} ${l+24} ${l+34})`),u.addColorStop(.47,`rgb(${l} ${l+6} ${l+20})`),u.addColorStop(1,`rgb(${l-19} ${l-13} ${l+1})`),e.fillStyle="#687180",e.fillRect(o,c,s,64),e.fillStyle=u,e.fillRect(o+2,c+2,s-3,61),e.fillStyle="#303a4a",e.fillRect(o+7,c+8,3,2),e.fillRect(o+s-10,c+8,3,2),e.fillRect(o+7,c+54,3,2),i()>.56){e.fillStyle="#5d6980",e.fillRect(o+14,c+26,Math.min(s-24,33),10);for(let p=0;p<5;p++)e.fillStyle="#38475b",e.fillRect(o+16+p*4,c+27,2,7)}o+=s}for(let a=0;a<2300;a++)e.fillStyle=i()<.52?"#18233515":"#eff6ff1b",e.fillRect(i()*n.width,i()*n.height,i()*8+1,1);const r=new ys(n);return r.colorSpace=pa,r.anisotropy=4,r}function wm(){const n=new ii,e=Cm(),t=new vt({color:"#e8edf9",map:e,bumpMap:e,bumpScale:.04,metalness:.26,roughness:.51,side:Mt}),i=new vt({color:"#b6c4d6",metalness:.69,roughness:.34,side:Mt}),r=new vt({color:"#d7dce7",metalness:.34,roughness:.38,side:Mt}),a=new vt({color:"#28334a",metalness:.67,roughness:.35,side:Mt}),o=new vt({color:"#131821",metalness:.4,roughness:.53}),s=new vt({color:"#0e2746",metalness:.69,roughness:.16,emissive:"#123451",emissiveIntensity:.35,side:Mt}),c=new vt({color:"#ff5b16",metalness:.24,roughness:.37}),l=new ni({color:"#9be4ff"}),u=new ni({color:"#edffff"}),p=new Qt({transparent:!0,depthWrite:!1,side:Mt,blending:ei,uniforms:{pulse:{value:1}},vertexShader:Am,fragmentShader:Rm});let _=3;function v(M,b,P,D,m){const S=new Ke(M,b);return S.position.set(P,D,m),S.userData.system=_,n.add(S),S}function A(M,b,P,D,m,S,w){return v(new Zt(D,m,S),w,M,b,P)}function g(M,b,P,D){const m=b.clone().sub(M),S=M.clone().lerp(b,.5),w=v(new Jr(P,P,m.length(),8),D,S.x,S.y,S.z);return w.quaternion.setFromUnitVectors(new He(0,1,0),m.normalize()),w}function d(M,b,P,D,m,S,w){const U=v(new Jr(D,m,S,14),w,M,b,P);return U.rotation.z=-Math.PI/2,U}function f(M,b,P,D,m,S){const w=v(new jr(D,m,6,20),S,M,b,P);return w.rotation.y=Math.PI/2,w}function C(M,b,P,D){const m=new af;M.forEach(([w,U],G)=>{G===0?m.moveTo(w,-U):m.lineTo(w,-U)}),m.closePath();const S=v(new of(m,{depth:b,bevelEnabled:!0,bevelSegments:1,bevelSize:.028,bevelThickness:.028}),P,0,D,0);return S.userData.wing=Math.sign(M[0][1]),S.rotation.x=-Math.PI/2,S}v(Wi([[-3.2,.51,.74],[-2.92,.72,.98],[-1.87,.74,1.03],[-1.76,.62,.89],[-.5,.65,.88],[.6,.72,.92],[1.28,.61,.79],[2.58,.42,.57,-.09],[3.58,.17,.23,-.14]],8),t,0,0,0),_=1,v(Wi([[.45,.16,.68,.56],[.86,.3,.62,.59],[1.72,.25,.5,.51],[2.63,.1,.33,.23]],8),a,0,0,0),v(Wi([[.96,.05,.46,.79],[1.22,.085,.48,.78],[1.84,.09,.44,.71],[2.46,.04,.3,.4]],8),s,0,0,0),A(1.55,.817,0,.032,.055,.89,a).rotation.z=-.18,A(.36,.687,.03,.32,.095,.89,r),_=4,A(-1.05,.627,0,1.55,.145,.65,a),A(-1.18,.733,0,.69,.12,.4,i),A(-1.23,.804,.08,.39,.058,.12,c),_=2,A(.1,-.62,0,1.84,.17,.74,a);for(const M of[-1,1]){_=0;const b=M*1.07;v(Wi([[-3.42,.33,.32],[-3.13,.43,.41],[-2.19,.43,.43],[-1.48,.41,.43],[-.82,.33,.38],[-.02,.19,.17]],8),M===1?r:i,0,.02,b),d(-3.29,.025,b,.32,.43,.67,a),d(-3.67,.025,b,.41,.35,.22,o),f(-3.777,.025,b,.329,.044,c),d(-3.798,.025,b,.23,.24,.033,u);const P=d(-6,.025,b,.32,.19,4.4,p);P.name="exhaust";for(const w of[-3.08,-2.78,-2.43])f(w,.025,b,.385,.033,a);for(const w of[-2.85,-2.27,-1.69,-1.12,-.5])A(w,.34,M*1.17,.39,.12,.24,w===-1.69?c:a),A(w+.18,.063,M*1.48,.045,.21,.031,i);for(const w of[-1.65,-1.5,-1.35,-1.2,-1.05,-.9])A(w,.19,M*1.501,.036,.121,.033,o);const D=new He(-2.85,.32,b),m=new He(-1.3,.49,M*.78);g(D,m,.039,c),g(new He(-2.85,-.33,b),new He(-.58,-.41,M*.76),.04,a);for(const w of[-2.07,-1.95,-1.83,-1.71])f(w,.02,b,.424,.067,c);_=5,C([[.16,M*1.28],[-.94,M*3.03],[-2.1,M*3.31],[-2.73,M*1.39]],.13,a,-.18),C([[-.03,M*1.52],[-1.01,M*2.96],[-1.93,M*3.15],[-2.37,M*1.55]],.04,r,-.018),C([[.25,M*1.18],[-.45,M*2.37],[-.81,M*2.61],[-.36,M*1.17]],.065,i,-.04),C([[-.84,M*2.64],[-1.04,M*2.96],[-1.92,M*3.13],[-2.01,M*2.84]],.018,c,.054);for(let w=0;w<4;w++){const U=M*(1.6+w*.183),G=-2.23+w*.043,z=-.25-w*.101;g(new He(G,.036,U),new He(z,.036,U),.012,i)}const S=v(new ji(.058,10,8),M===1?l:u,-1.98,-.01,M*3.27);S.scale.x=1.8,_=3,A(.3,.015,M*.85,1.8,.17,.07,c).rotation.y=M*.055;for(let w=0;w<9;w++)A(-1.64+w*.083,.03,M*.84,.044,.27,.08,a);_=1,A(1.86,.375,M*.436,.47,.031,.032,l).rotation.z=-.24,A(2.32,-.11,M*.495,.37,.052,.022,c).rotation.y=M*.22}_=2,d(-1.8,-.42,0,.34,.34,2.54,a);for(let M=0;M<10;M++)f(-2.94+M*.22,-.42,0,.35,.049,M%3?l:c);const R=d(-3.19,-.18,0,.37,.33,.28,a);R.scale.z=.8,f(-3.355,-.18,0,.28,.025,c);const T=d(-3.362,-.18,0,.2,.2,.024,u);return T.scale.z=.69,_=4,g(new He(-2.21,.57,-.35),new He(-2.55,1.23,-.35),.024,i),v(new ji(.052,8,7),l,-2.55,1.23,-.35),{ship:n,flame:p,plating:e}}const hs=`varying vec3 localPoint;
varying vec3 worldPoint;
varying vec3 surfaceNormal;
void main() {
  localPoint = position;
  worldPoint = (modelMatrix * vec4(position, 1.0)).xyz;
  surfaceNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPoint, 1.0);
}
`,Pm=`uniform vec3 baseColor;
uniform vec3 airColor;
uniform float bands;
uniform float seconds;
uniform float terrainType;
varying vec3 localPoint;
varying vec3 worldPoint;
varying vec3 surfaceNormal;

float hash(vec3 p) {
  p = fract(p * .3183099 + vec3(.11, .29, .41));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x), f.y),
    mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x), f.y),
    f.z
  );
}
float turbulence(vec3 p) {
  float f = .54 * noise(p);
  f += .27 * noise(p * 2.07 + 6.5);
  f += .13 * noise(p * 4.18 - 3.2);
  f += .06 * noise(p * 8.21);
  return f;
}
float crater(vec3 p, vec3 center, float radius) {
  float d = distance(p, normalize(center)) / radius;
  float bowl = (1.0 - smoothstep(.2,.83,d)) * -.45;
  float edge = smoothstep(.57,.83,d) * (1.0 - smoothstep(.83,1.15,d)) * .35;
  return bowl + edge;
}
void main() {
  vec3 p = normalize(localPoint);
  vec3 n = normalize(surfaceNormal);
  vec3 eye = normalize(cameraPosition - worldPoint);
  vec3 lightDir = normalize(vec3(-.64,.72,1.0));
  float incidence = dot(n, lightDir);

  float flow = turbulence(p * 4.3 + vec3(7, -3, 8));
  float detail = turbulence(p * 8.0 + vec3(flow * 2.4));
  vec3 surface;
  float gloss = .02;
  if (terrainType > 3.5) {
    surface=mix(baseColor*.09,airColor,smoothstep(.28,.82,detail+flow*.2));
    surface+=vec3(.6)*smoothstep(.61,.71,turbulence(p*15.+flow*4.));
    gloss=.48;
  } else if (terrainType < .5) {
    float continent = turbulence(p * 3.25 + vec3(.3,4.8,2.1));
    float landMask = smoothstep(.49,.527,continent + detail * .16);
    vec3 water = mix(baseColor * .2, baseColor * .69, detail);
    vec3 land = mix(vec3(.022,.145,.072),vec3(.59,.47,.20),smoothstep(.4,.71,detail));
    surface = mix(water,land,landMask);
    float coast = smoothstep(.463,.496,continent + detail * .16) * (1.0 - landMask);
    surface += airColor * coast * .14;
    float clouds = smoothstep(.53,.71,turbulence(p * 6.3 + vec3(6.5,-4.1,1.8)));
    surface = mix(surface, vec3(.67,.81,.91), clouds * .88);
    surface = mix(surface,vec3(.76,.9,1.),smoothstep(.77,.95,abs(p.y) + flow*.09));
    gloss = (1.0 - landMask) * .28;
  } else if (terrainType < 1.5) {
    float impacts = crater(p,vec3(.37,.18,.87),.26) + crater(p,vec3(-.41,.47,.79),.19);
    impacts += crater(p,vec3(.12,-.52,.84),.22) + crater(p,vec3(-.57,-.17,.78),.13);
    impacts += crater(p,vec3(.72,-.35,.71),.11) + crater(p,vec3(.0,.69,.78),.14);
    float rock = clamp(flow*.69 + detail*.38 + impacts + noise(p*46.)*.12,0.,1.);
    surface = mix(vec3(.085,.014,.022), mix(baseColor,airColor,.26), rock);
    surface += baseColor * smoothstep(.55,.77,detail) * .25;
  } else if (terrainType < 2.5) {
    float latitude = p.y * (22.0 + 9.0 * bands) + flow * 5.8 + detail * 2.3;
    float stripe = sin(latitude) * .5 + .5;
    float fine = sin(latitude * 2.75 + detail*4.0) * .5 + .5;
    surface = mix(baseColor * .27, mix(baseColor,airColor,.45),smoothstep(.16,.84,stripe));
    surface += airColor * smoothstep(.64,.96,fine) * .19;
    float storm = length((p.xy - vec2(.07,-.24)) * vec2(.65,1.9));
    surface += airColor * (1.0 - smoothstep(.1,.31,storm + flow*.23)) * smoothstep(.28,.75,p.z) * .39;
  } else {
    vec3 q = p * 8.0 + vec3(flow * 2.5,detail * 2.2,flow * 3.7);
    float crack = abs(sin(q.x + q.z * .41) * sin(q.y - q.z));
    float seam = smoothstep(.015,.18,crack);
    surface = mix(baseColor * .52,mix(baseColor,airColor,.69),smoothstep(.28,.73,detail + flow*.15));
    surface = mix(baseColor * .21,surface,seam);
    surface += airColor * smoothstep(.59,.75,noise(q * 3.0))*.19;
    gloss = .13;
  }
  float light = .13 + .91 * smoothstep(-.29,.91,incidence);
  float rim = pow(1.0 - clamp(dot(n,eye),0.0,1.0),3.27);
  float specular = pow(max(dot(reflect(-lightDir,n),eye),0.0),24.0) * gloss;
  vec3 color = surface * light + airColor * (rim * (.12 + .48 * max(incidence,0.0)) + specular);
  if (terrainType < .5){
    float a=atan(p.z,p.x);
    float curtain=abs(abs(p.y)-.77-.05*sin(6.*a+seconds*.37)-.025*sin(14.*a-seconds*.41));
    color+=vec3(.01,.84,.58)*exp(-curtain*33.)*(.5+.5*noise(p*85.+seconds*.3))*(1.-light);
  }
  gl_FragColor = vec4(color,1.0);
  #include <colorspace_fragment>
}
`,ym=`uniform vec3 airColor;
varying vec3 surfaceNormal;
varying vec3 worldPoint;
void main() {
  vec3 n = normalize(surfaceNormal);
  vec3 eye = normalize(cameraPosition - worldPoint);
  float rim = pow(1.0 - abs(dot(n,eye)), 3.5);
  float light = .28 + .72 * max(dot(n, normalize(vec3(-.7,.8,1.0))),0.0);
  gl_FragColor = vec4(airColor, rim * light * .77);
  #include <colorspace_fragment>
}
`,Dm=`varying float radius;
varying vec2 planePoint;
void main() {
  radius = length(position.xy);
  planePoint = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Lm=`uniform vec3 airColor;
uniform float strength;
varying float radius;
varying vec2 planePoint;
void main() {
  float r = (radius - 1.78) / .81;
  float envelope = smoothstep(.015,.2,r) * (1.0 - smoothstep(.65,1.0,r));
  float strands = .22 + .24 * sin(radius * 153.0) + .32 * sin(radius * 44.0);
  float gap = .22 + .78 * smoothstep(0.0,.015,abs(r-.44));
  float light = .64 + dot(normalize(planePoint), vec2(-.35,.24));
  gl_FragColor = vec4(airColor, max(0.0,strands+.22) * envelope * light * strength * gap);
  #include <colorspace_fragment>
}
`,Um=[[0,0,0],[1342691,5561855,0],[16732197,16756579,1],[1341817,5767130,3],[23213,65535,4],[6503380,15309055,3],[14977328,16768910,2]];function Im(){const n=new ii,e=new vt({color:11322072,metalness:.5}),t=new vt({color:1780033}),i=new ni({color:7404287});for(const o of[.68,1.23,1.43])for(const s of[-.09,.09]){const c=new Ke(new jr(o,.046,8,88),s>0?e:i);c.position.z=s,n.add(c)}for(let o=0;o<24;o++){const s=new ii;s.rotation.z=o*Math.PI/12,n.add(s);const c=new Ke(new Zt(.27,.29,.36),o%3?e:t);if(c.position.x=1.33,s.add(c),o%4===0){const l=new Ke(new Zt(1.27,.084,.12),e);l.position.x=.64,s.add(l)}}const r=new Ke(new Jr(.3,.37,1.3,16),t);r.rotation.x=Math.PI/2,n.add(r);const a=new Ke(new jr(.27,.035,8,32),i);return a.position.z=.66,n.add(a),n}function Nm(n){if(n===7)return Im();const e=new ii,[t,i,r]=Um[n],a={seconds:{value:0},baseColor:{value:new tt(t)},airColor:{value:new tt(i)},terrainType:{value:r},bands:{value:.68}},o=new ji(1.47,72,52),s=new Ke(o,new Qt({vertexShader:hs,fragmentShader:Pm,uniforms:a}));s.name="surface",e.add(s);const c=new Ke(o,new Qt({vertexShader:hs,fragmentShader:ym,uniforms:a,side:Vt,transparent:!0,depthWrite:!1,blending:ei}));if(c.scale.setScalar(1.05),e.add(c),n===6){const l=new Ke(new sf(1.78,2.59,140,2),new Qt({vertexShader:Dm,fragmentShader:Lm,uniforms:{...a,strength:{value:2}},side:Mt,transparent:!0,depthWrite:!1}));l.rotation.x=-1.18,e.add(l)}if(n===3&&e.add(new Ke(new lf(1.51,3),new ni({color:i,wireframe:!0}))),n===5||n===2){const l=n===5,u=new ma(l?new cf(.14,.62,5):new ff(.065),new vt({color:t,flatShading:!0,metalness:.3}),l?60:340),p=new uf;for(let _=0;_<u.count;_++){const v=l?1.46:1.82+Math.random()*.45;p.position.setFromSphericalCoords(v,l?Math.acos(1-2*_/u.count):Math.PI/2+(Math.random()-.5)*.1,_*2.4),p.quaternion.setFromUnitVectors(new He(0,1,0),p.position.clone().normalize()),p.scale.setScalar(.25+Math.random()*.87),p.updateMatrix(),u.setMatrixAt(_,p.matrix)}e.add(u)}if(n===1||n===4){const l=new Ke(new ji(.174,24,16),new vt({color:11385806}));l.name="moon",l.position.x=2,e.add(l)}return e}function Om(){const n=new ii,e=new Ke(new Zt(3.68,2.26,.1),new vt({color:2306370})),t=new df().load(Ef);t.colorSpace=pa;const i=new Ke(new _a(3.56,2.13),new ni({map:t}));i.position.z=.056;const r=new Ke(new Zt(3.72,.075,1.9),new vt({color:8294568}));r.position.set(0,-1.14,.92);const a=new ma(new Zt(.18,.035,.155),new vt({color:1055012}),75);for(let s=0;s<5;s++)for(let c=0;c<15;c++)a.setMatrixAt(s*15+c,new Jn().makeTranslation((c-7)*.216,-1.09,.24+s*.195));const o=new Ke(new Zt(1,.012,.58),new vt({color:5662080}));return o.position.set(0,-1.1,1.51),n.add(e,i,r,a,o),n}const Fm=[[-1.42,-.55,0],[1,1.48,0],[.74,-1.65,0],[0,0,0],[-.95,1.84,0],[0,0,1.45]],Vr=He;function Bm(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"white"),t.addColorStop(.2,"#1bebffaf"),t.addColorStop(.5,"#008cff3a"),t.addColorStop(1,"#005aff00"),e.fillStyle=t,e.fillRect(0,0,128,128),new ys(n)}function Vm(n,e,t){const i=new r_({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),r=new pf,a=new gi(33,1,.1,100);a.position.z=15;const o=matchMedia("(prefers-reduced-motion: reduce)"),{ship:s,flame:c}=wm(),l=new Rr(16773599,3.6);l.position.set(4,7,3);const u=new Rr(7196415,5);u.position.set(-4,2,-3);const p=new Rr(5741567,2);p.position.set(1,-3,2),r.add(s,l,u,p,new hf(14938111,3428480,1.42));const _=Mf.map((ie,Ae)=>Ae?Nm(Ae):s);_.slice(1).forEach(ie=>r.add(ie));const v=Tf.projects.map((ie,Ae)=>{const x=new ii,h=new Ke(new Zt(.22,.31,.2),new vt({color:16768426}));x.add(h);for(const O of[-1,1]){const W=new Ke(new Zt(.3,.18,.04),new vt({color:3633151}));W.position.x=O*.28,x.add(W)}return x.userData.project=Ae,r.add(x),x});let A;const g=Bm();for(const ie of[-1,1]){const Ae=new br(new _f({map:g,blending:ei,depthWrite:!1}));Ae.position.set(-3.94,.025,ie*1.07),Ae.userData.system=0,Ae.scale.setScalar(2.35),s.add(Ae)}const d=s.children.map((ie,Ae)=>{const x=ie.position.clone(),h=ie.userData.system,O=new Vr(...Fm[h]);h===5&&(O.z*=ie.userData.wing||Math.sign(x.z));const W=new Vr(Math.sin(Ae*8),Math.cos(Ae*3),Math.sin(Ae*7)).multiplyScalar(4+Ae%4),K=ie instanceof Ke&&ie.material instanceof vt?ie.material:null,V=K?.clone();return V&&V.emissive.setHex(36520),{mesh:ie,system:h,origin:x,offset:O,scatter:W,base:K,highlight:V}}),f=new Float32Array(1800*6),C=new ur;C.setAttribute("position",new Si(f,3));const R=new mf(C,new gf({color:10148863,transparent:!0,blending:ei}));R.frustumCulled=!1,r.add(R);let T=1,M=1,b=1,P=0,D=0,m=1,S=Math.min(devicePixelRatio,1.75),w=!1,U=-1,G=null,z=[],X=0,k=0,Z=0,H=0,ue=0,ge=0,xe=!1,Ue=!1;const Be={assembly:o.matches?0:1,flight:1,explode:0};function Ge(){T=n.clientWidth,M=n.clientHeight;const ie=e.getBoundingClientRect();P=ie.left+ie.width/2,D=ie.top+ie.height/2,m=Math.min(ie.width,ie.height*1.3),z=Array.from(document.querySelectorAll(".atlas i"),Ae=>Ae.getBoundingClientRect()),b=30*Math.tan(a.fov*Math.PI/360)/M,i.setPixelRatio(S),i.setSize(T,M,!1)}const Fe=new ResizeObserver(Ge);window.addEventListener("resize",Ge),Fe.observe(e),Fe.observe(n);function Y(ie,Ae,x){if(G=Ae,ie===U&&w===x)return;const h=U>=0&&!x&&!o.matches;U=ie,w=x,X=k=ue=ge=qe=0,y=-1,e.style.cursor="",yn.killTweensOf(Be),(U!==0||h||w)&&(Be.assembly=0),Be.assembly&&yn.to(Be,{assembly:0,duration:1.65,ease:"power3.out"}),Be.flight=h?0:1,yn.to(Be,{flight:1,duration:1.18,ease:"power2.inOut"}),yn.to(Be,{explode:ie===3&&!w?1:0,duration:o.matches?0:.6,delay:h&&ie===3?.72:0}),ie===4&&!A&&(A=Om(),r.add(A)),Ge()}function Q(){yn.killTweensOf(Be),Be.flight=1,Be.assembly=0,Be.explode=U===3&&!w?1:0}const de=new vf;function Pe(){return de.intersectObject(s).find(ie=>ie.object.visible)?.object.userData.system}function Ee(ie){Z=ie.clientX/T-.5,H=ie.clientY/M-.5,!xe&&U===3&&!w&&ie.target===e?(de.setFromCamera(new xt(Z*2,-H*2),a),y=Pe()??-1,e.style.cursor=y===-1?"grab":"pointer"):y=-1,xe&&(X+=ie.movementX*.012,k=Ro.clamp(k+ie.movementY*.012,-1.3,1.3),Math.hypot(ie.clientX-Ve,ie.clientY-_t)>5&&(Ue=!0))}let Ve=0,_t=0,y=-1;function Qe(ie){Ve=ie.clientX,_t=ie.clientY,xe=!0,Ue=!1,e.setPointerCapture(ie.pointerId)}function ye(ie){if(xe=!1,!(Ue||ie.type==="pointercancel"||ie.target!==e))if(Q(),de.setFromCamera(new xt(ie.clientX/T*2-1,1-ie.clientY/M*2),a),U===3){const Ae=Pe();Ae!==void 0&&t(Ae)}else if(U===2){const Ae=de.intersectObjects(v)[0];Ae&&t(Ae.object.parent.userData.project)}else U===4?t(0):X+=Math.PI/2}window.addEventListener("pointermove",Ee),e.addEventListener("pointerdown",Qe),e.addEventListener("pointerup",ye),e.addEventListener("pointercancel",ye);let be=0,pe=0,qe=0;const _e=new Vr;function Ie(ie){if(document.hidden||U<0)return;const Ae=ie-be;if(Ae<15||o.matches&&Ae<65)return;be=ie,pe=Ae>33&&Ae<150?pe+1:Math.max(0,pe-1),pe>40&&S>.85&&!o.matches&&(S=Math.max(.85,S*.8),pe=0,Ge());const x=o.matches?0:ie*.001,{flight:h,assembly:O,explode:W}=Be,K=Math.sin(h*Math.PI),V=Ro.smoothstep(h,.3,1);if(ue+=(X+(o.matches?0:Z*.34)-ue)*(o.matches?1:.1),ge+=(k+(o.matches?0:H*.33)-ge)*(o.matches?1:.1),a.setViewOffset(T,M,w?0:T/2-P,w?0:M/2-D,T,M),a.position.z=15-K*3,a.rotation.z=K*.16,a.updateMatrixWorld(),_.forEach((J,q)=>{if(J.visible=w||q===U,!J.visible)return;const ae=z[q];w&&ae?(J.position.set((ae.left+ae.width/2-T/2)*b,(M/2-ae.top-ae.height/2)*b,0),J.scale.setScalar(ae.width*b/(q===0?8:q===6?4.8:3.6)),J.rotation.set(.28,q===6?0:x*.14+q,-.32,"ZXY")):(J.position.set(0,0,0),J.scale.setScalar(m*b*V*(q===6?.19:q===3?.083:q===4?.155:q===2?.172:.207)),J.rotation.set(.3+ge,ue+(q===7?-.62:0),q===7?x*.09:-.31,"ZXY"),(q===4||q===3)&&J.position.set(m*b*(q===3?.39:.19),m*b*(q===3?.26:.14),-3));const se=J.getObjectByName("surface");se instanceof Ke&&(se.rotation.y=x*.085+q*.6,se.material.uniforms.seconds.value=x);const j=J.getObjectByName("moon");j&&j.position.set(2*Math.cos(x*.23),.58*Math.sin(x*.23),2*Math.sin(x*.23))}),A&&(A.visible=U===4&&!w,A.position.y=m*b*.02,A.scale.setScalar(m*b*.18*V),A.rotation.set(.18+ge,-.26+ue,.015)),A?.visible&&(A.rotation.x+=.025*Math.cos(x*.9),A.rotation.y+=.08*Math.sin(x*.7)),s.visible=w||U===0||U===3||U===7||h<1,w)s.rotation.set(.8,.2,.64,"ZXY");else{const J=U===7,q=U===0||U===3,ae=q?K:1-h,se=(q?.114-W*.036:J?.045:0)*(1-K*.65)+(q?0:ae*.111);s.scale.setScalar(m*b*se),s.position.set(m*b*(J?-.136*V:0),m*b*(.014*Math.sin(x*1.35)-ae*.12),J?2:0),s.rotation.set(.56+ge+.04*Math.sin(x*.86),.42+ue+K*1.18,(J?.17:.47)-W*.32-K*.38,"ZXY")}c.uniforms.pulse.value=x;for(const{mesh:J,origin:q,system:ae,offset:se,scatter:j,base:le,highlight:Ce}of d)J.position.copy(q).addScaledVector(se,W).addScaledVector(j,O),J.name==="exhaust"&&(J.scale.y=1+K*1.3,J.position.x-=2.2*(J.scale.y-1)),(J.name==="exhaust"||J instanceof br)&&(J.visible=W<.1&&O<.3&&U!==7),J instanceof Ke&&le&&(J.material=!w&&U===3&&(G===ae||y===ae)?Ce:le);if(qe+=(X-qe)*.15,v.forEach((J,q)=>{if(J.visible=U===2&&!w,!J.visible)return;const ae=q*Math.PI*2/v.length+x*.074+qe;J.position.set(Math.cos(ae)*.38*m*b,Math.sin(ae)*.335*m*b,1.1),J.scale.setScalar(m*b*(q===G?.19:.12)*V),J.rotation.z=ae+.42;const se=e.children[q];se&&(se.style.opacity=String(V),_e.copy(J.position).project(a),se.style.transform="translate(-50%,0) translate("+((_e.x+1)*.5*T-P)+"px,"+((1-_e.y)*M*.5-D+m*.026)+"px)")}),R.visible=K>.001||O>.01,R.visible){R.material.opacity=.76*(K+O);for(let J=0;J<f.length;J+=6){const q=J*1.618,ae=.2+(J*73.142+x*18)%13;for(const se of[0,3]){const j=ae*(1+se*(K*.1+O*.008));f[J+se]=Math.cos(q)*j,f[J+se+1]=Math.sin(q)*j,f[J+se+2]=J%11-6}}C.attributes.position.needsUpdate=!0}i.render(r,a)}return i.setAnimationLoop(Ie),{change:Y,skip:Q,turn(){Q(),X+=Math.PI/2},dispose(){i.setAnimationLoop(null),Fe.disconnect(),window.removeEventListener("resize",Ge),window.removeEventListener("pointermove",Ee),e.removeEventListener("pointerdown",Qe),e.removeEventListener("pointerup",ye),e.removeEventListener("pointercancel",ye),yn.killTweensOf(Be),r.traverse(ie=>{ie instanceof ma&&ie.dispose(),(ie instanceof Ke||ie instanceof br||ie instanceof Sf)&&(ie.geometry.dispose(),ie.material.map?.dispose(),ie.material.dispose())}),d.forEach(ie=>{ie.highlight?.dispose(),ie.base?.dispose()}),i.dispose()}}}export{Vm as mission};
