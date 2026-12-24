import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';

/* ---- you can pet the dog: her head follows the hand, her ear flicks, her eyes half close. A small warp over the drawing, no second image ---- */
(() => {
	const fig = $('#about figure'),
		calmly = matchMedia('(prefers-reduced-motion: reduce)');
	fig.style.position = 'relative';
	const c = document.createElement('canvas');
	c.setAttribute('aria-hidden', 'true');
	c.className = 'pet';
	fig.append(c);
	const gl = c.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: true, depth: true });
	let ready = false,
		seen = false;
	const HX = 0.806,
		HY = 0.725;
	/* the street, him, and her body are flat; her head is a solid dressed with two drawings, one from the side and one from the front. Every point of it knows where it falls in each, so the frames in between were never drawn and still are true */
	const LAY = [];
	let asked = false,
		M = null,
		G = null;
	const fetchLayers = () => {
		if (asked || !gl || calmly.matches) return;
		asked = true;
		Promise.all([
			...['p0', 'p1', 'p2', 'p3'].map((n, i) => {
				const m = new Image();
				m.src = `/img/lu-${n}.webp`;
				LAY[i] = m;
				return m.decode();
			}),
			import('../../data/luna.json').then(m => {
				M = m.default;
			}),
		]).then(
			() => {
				setup();
				go();
			},
			() => {},
		);
	};
	const YA = 0.8203,
		RB = -0.2705,
		TA = [516, 539],
		TB = [577.5, 531.5];
	const setup = () => {
		if (!gl || ready || !M || LAY.length < 4 || LAY.some(m => !m?.naturalWidth)) return;
		const sh = (t, s) => {
				const o = gl.createShader(t);
				gl.shaderSource(o, s);
				gl.compileShader(o);
				if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o));
				return o;
			},
			prog = (v, f) => {
				const p = gl.createProgram();
				gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
				gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
				gl.linkProgram(p);
				if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
				const u = {},
					n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
				for (let i = 0; i < n; i++) {
					const a = gl.getActiveUniform(p, i).name;
					u[a] = gl.getUniformLocation(p, a);
				}
				return { p, u, a: n => gl.getAttribLocation(p, n) };
			};
		const flat = prog(
			'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
			`precision highp float;varying vec2 v;uniform sampler2D t0,t1,t2;uniform float k,w;uniform vec2 l;
      vec2 turn(vec2 p,vec2 c,float r){p-=c;return c+vec2(p.x*cos(r)-p.y*sin(r),p.x*sin(r)+p.y*cos(r));}
      vec4 on(vec4 b,vec4 f){return f+b*(1.-f.a);}
      void main(){vec2 p=vec2(v.x,v.y*k);float s0=sin(w),s1=sin(w-.45),s2=sin(w-.95),s3=sin(w*2.-.6);
        vec2 b=(p-vec2(.5,.5))*.978+vec2(.5,.5)+vec2(.0065*s0,.0016*s1);vec4 c=vec4(texture2D(t0,vec2(b.x,b.y/k)).rgb,1.);
        float up=smoothstep(1.082,.42,p.y);vec2 body=vec2(-.0052*s0,.0046*s1)*up;
        vec2 m=p-body;float h=1.-smoothstep(1.,1.38,length((p-vec2(.45,.29))/vec2(.245,.315)));m=turn(m,vec2(.455,.665),.0165*s1*h);
        float f=1.-smoothstep(.075,.17,distance(p,vec2(.355,.80)));m=turn(m,vec2(.375,.80),.034*s2*f);
        c=on(c,texture2D(t1,vec2(m.x,m.y/k)));
        vec2 g=p-vec2(-.0040*s0,.0030*s1);float nk=smoothstep(.95,.76,p.y)*smoothstep(.62,.70,p.x);vec2 s=g-l*nk*.6;
        float rb=smoothstep(.75,.70,p.x)*smoothstep(.85,.97,p.y)*step(p.y,1.03);s.x+=.013*s3*rb;
        float y=1.-smoothstep(.05,.12,distance(p,vec2(.665,1.055)));s=turn(s,vec2(.74,1.09),.075*sin(w*3.)*y);
        gl_FragColor=vec4(on(c,texture2D(t2,vec2(s.x,s.y/k))).rgb,1.);}`,
		);
		/* q: which piece (0 the solid, 1 the ear you always see, 2 the one that comes out from behind) */
		const head = prog(
			`attribute vec3 a;attribute vec2 pa,pb;attribute vec4 n;uniform float b,q,k,ea,el;uniform vec3 d;uniform vec2 o;uniform vec2 za;varying vec2 A,B;varying vec4 N;
      mat3 ry(float t){float c=cos(t),s=sin(t);return mat3(c,0.,s,0.,1.,0.,-s,0.,c);}mat3 rx(float t){float c=cos(t),s=sin(t);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}mat3 rz(float t){float c=cos(t),s=sin(t);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
      vec2 turn(vec2 p,vec2 c,float r){p-=c;return c+vec2(p.x*cos(r)-p.y*sin(r),p.x*sin(r)+p.y*cos(r));}
      void main(){A=pa;B=pb;N=n;vec3 P;mat3 R=rz(${RB}*b)*ry(${YA}*(1.-b));vec2 T=mix(vec2(${TA}),vec2(${TB}),b);
        if(q<.5){vec3 r=R*a;vec2 ra=pa-(ry(${YA})*a).xy-vec2(${TA}),rb=pb-(rz(${RB})*a).xy-vec2(${TB});P=vec3(r.xy+T+mix(ra,rb,b),r.z);}
        else if(q<1.5){vec2 c=mix(vec2(642.,500.),vec2(640.,478.),b);P=vec3(turn(mix(pa,pb,b)+vec2(0.,-9.*sin(3.1416*b)),c,ea),-30.);}
        else{vec3 h=R*vec3(-60.,-43.,-62.);float t=smoothstep(.12,.94,b);vec2 e=pb-vec2(508.,505.);e.x*=mix(-.12,1.,t);e.y*=mix(.62,1.,t);e=turn(e,vec2(0.),(1.-t)*.35+el);P=vec3(h.xy+T+e+vec2(508.,505.)-((rz(${RB})*vec3(-60.,-43.,-62.)).xy+vec2(${TB}))*1.,h.z);}
        /* the hand moves the whole head, about the neck */
        vec3 z=vec3(616.,604.,-52.);P=z+rz(d.z)*rx(d.y)*ry(d.x)*(P-z);P.xy+=o;
        gl_Position=vec4(P.x/360.-1.,1.-P.y/(360.*k),-P.z/400.,1.);}`,
			`precision highp float;varying vec2 A,B;varying vec4 N;uniform sampler2D t3;uniform float b,q,lid;
      vec2 at(vec2 p,vec2 c){return((clamp(p-vec2(${'${X}'}),vec2(.5),vec2(${'${WH}'})-.5))+c*vec2(${'${WH}'}))/(vec2(${'${WH}'})*vec2(4.,2.));}
      void eye(inout vec3 c,vec2 p,vec2 e,float t){if(lid<.02)return;vec2 u=p-e;float s=sin(t),k=cos(t);u=vec2(u.x*k+u.y*s,-u.x*s+u.y*k);float r=length(u/vec2(16.2,15.)),z=smoothstep(.62,.95,lid),in_=1.-smoothstep(mix(.82,.9,z),mix(.94,1.12,z),r),h=sqrt(max(0.,1.-u.x*u.x/225.)),y=mix(-13.6*h,5.6-8.6*(1.-h),lid),up=1.-smoothstep(y-.6,y+.6,u.y);
        vec3 f=mix(vec3(.088,.089,.083),vec3(.165,.142,.115),smoothstep(-9.,5.,u.y)*(1.-.5*abs(u.x)/15.));c=mix(c,mix(f,vec3(.09,.09,.083),smoothstep(.7,1.05,r)),up*in_);
        c=mix(c,vec3(.092,.09,.082),smoothstep(y+.6,y+1.6,u.y)*in_*z);float w=smoothstep(15.,10.,abs(u.x)),l=u.y-y;
        c=mix(c,vec3(.02,.018,.018),(1.-smoothstep(.7,1.7,abs(l)))*in_*w);c=mix(c,vec3(.43,.29,.17),(1.-smoothstep(.5,1.5,abs(l-2.6)))*in_*w*z*.85);c=mix(c,vec3(.28,.2,.135),(1.-smoothstep(.4,1.4,abs(l+3.6)))*in_*w*z*.5);}
      void main(){if(q>1.5){vec4 e=texture2D(t3,at(B,vec2(1.,1.)));gl_FragColor=e*smoothstep(.05,.2,b);return;}
        if(q>.5){float s=smoothstep(.22,.78,b);vec4 x=texture2D(t3,at(A,vec2(2.,0.))),y=texture2D(t3,at(B,vec2(0.,1.)));vec4 z=mix(x,y,s);gl_FragColor=vec4(z.rgb/max(z.a,.01),1.)*smoothstep(.12,.88,z.a);return;}
        float wa=smoothstep(.0,.34,N.x)*(1.-smoothstep(.15,.85,b))+.0004,wb=smoothstep(.0,.34,N.y)*smoothstep(.15,.85,b)+.0004*b;vec3 x=texture2D(t3,at(A,vec2(0.))).rgb,y=texture2D(t3,at(B,vec2(1.,0.))).rgb;
        vec3 c=(x*wa+y*wb)/(wa+wb);eye(c,B,vec2(614.5,521.3),-.36);eye(c,B,vec2(536.6,544.4),-.1);
        vec4 f=texture2D(t3,at(A,vec2(2.,1.))),g=texture2D(t3,at(B,vec2(3.,1.)));float h0=mix(.49,-.45,smoothstep(.0,.2,b)),h1=mix(-.45,.49,smoothstep(.8,1.,b)),fa=min(f.r,.25+max(N.z*8.,N.z*.6)),fb=min(g.r,.25+max(N.w*8.,N.w*.6)),al=smoothstep(h0-.07,h0+.07,fa)*smoothstep(h1-.07,h1+.07,fb);
        if(al<.02)discard;gl_FragColor=vec4(c*al,al);}`
				.replaceAll('${X}', M.box.slice(0, 2) + '')
				.replaceAll('${WH}', M.box.slice(2) + ''),
		);
		if (!flat || !head) return;
		const buf = (d, t = gl.ARRAY_BUFFER) => {
				const b = gl.createBuffer();
				gl.bindBuffer(t, b);
				gl.bufferData(t, d, gl.STATIC_DRAW);
				return b;
			},
			vb = (pa, pb, v, N = []) => {
				const n = pa.length / 2,
					o = new Float32Array(n * 11);
				for (let i = 0; i < n; i++)
					o.set(
						[
							v ? v[i * 3] : 0,
							v ? v[i * 3 + 1] : 0,
							v ? v[i * 3 + 2] : 0,
							pa[i * 2],
							pa[i * 2 + 1],
							pb[i * 2],
							pb[i * 2 + 1],
							...[0, 1, 2, 3].map(k => (N[k] ? N[k][i] : 1)),
						],
						i * 11,
					);
				return buf(o);
			},
			ib = f => [buf(new Uint16Array(f), gl.ELEMENT_ARRAY_BUFFER), f.length];
		G = {
			flat,
			head,
			quad: buf(new Float32Array([-1, -1, 3, -1, -1, 3])),
			parts: [
				[vb(M.gl, M.gl), ...ib(M.fl), 2],
				[vb(M.qa, M.qb, M.v, [M.wa, M.wb, M.na, M.nb]), ...ib(M.f), 0],
				[vb(M.ga, M.gb), ...ib(M.fe), 1],
			],
		};
		gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
		LAY.forEach((m, n) => {
			gl.activeTexture(gl.TEXTURE0 + n);
			gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m);
			for (const [x, y] of [
				[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
				[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
				[gl.TEXTURE_MIN_FILTER, gl.LINEAR],
				[gl.TEXTURE_MAG_FILTER, gl.LINEAR],
			])
				gl.texParameteri(gl.TEXTURE_2D, x, y);
		});
		gl.useProgram(flat.p);
		['t0', 't1', 't2'].forEach((n, i) => gl.uniform1i(flat.u[n], i));
		gl.useProgram(head.p);
		gl.uniform1i(head.u.t3, 3);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		ready = true;
	};
	const K = 779 / 720,
		paint = s => {
			const w = s.w,
				s0 = Math.sin(w),
				s1 = Math.sin(w - 0.45),
				s2 = Math.sin(w - 0.95),
				s3 = Math.sin(w * 2 - 0.6);
			gl.viewport(0, 0, c.width, c.height);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
			gl.disable(gl.BLEND);
			gl.disable(gl.DEPTH_TEST);
			gl.useProgram(G.flat.p);
			gl.bindBuffer(gl.ARRAY_BUFFER, G.quad);
			for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i);
			let a = G.flat.a('a');
			gl.enableVertexAttribArray(a);
			gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
			gl.uniform1f(G.flat.u.k, K);
			gl.uniform1f(G.flat.u.w, w);
			gl.uniform2f(G.flat.u.l, s.lx, s.ly);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			gl.enable(gl.BLEND);
			const H = G.head,
				u = H.u;
			gl.useProgram(H.p);
			gl.uniform1f(u.b, s.r);
			gl.uniform1f(u.k, K);
			gl.uniform1f(u.lid, s.lid);
			gl.uniform3f(u.d, s.yaw, s.pit, s.rol + 0.012 * s2);
			gl.uniform2f(u.o, 720 * (-0.004 * s0 + s.lx), 720 * (0.003 * s1 + s.ly));
			gl.uniform1f(u.ea, s.e * 0.8 + 0.035 * s3);
			gl.uniform1f(u.el, -s.e * 0.8 - 0.03 * s3);
			for (const [v, f, n, q] of G.parts) {
				if (q === 2 && s.r < 0.05) continue;
				gl.bindBuffer(gl.ARRAY_BUFFER, v);
				gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, f);
				[
					['a', 3, 0],
					['pa', 2, 12],
					['pb', 2, 20],
					['n', 4, 28],
				].forEach(([m, z, o]) => {
					const l = H.a(m);
					if (l < 0) return;
					gl.enableVertexAttribArray(l);
					gl.vertexAttribPointer(l, z, gl.FLOAT, false, 44, o);
				});
				q ? gl.disable(gl.DEPTH_TEST) : gl.enable(gl.DEPTH_TEST);
				gl.uniform1f(u.q, q);
				gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0);
			}
		};
	const S = { a: 0, lx: 0, ly: 0, q: 0, e: 0, ev: 0, r: 0, z: 0, zv: 0 },
		T = { a: 0, lx: 0, ly: 0, q: 0 };
	let turned = 0,
		tilt = 0,
		side = 1;
	let raf = 0,
		last = 0,
		joy = 0,
		wave = 0,
		wink = 0;
	const go = () => {
		if (calmly.matches) return;
		setup();
		if (ready && !raf) {
			last = performance.now();
			raf = requestAnimationFrame(step);
		}
	};
	const step = n => {
		raf = 0;
		const d = Math.min(0.04, (n - last) / 1000);
		last = n;
		const f = 1 - Math.exp(-d * 9);
		for (const k in T) S[k] += (T[k] - S[k]) * f;
		S.ev += (-S.e * 260 - S.ev * 13) * d;
		S.e += S.ev * d;
		S.r += Math.sign(turned - S.r) * Math.min(Math.abs(turned - S.r), d * 1.5);
		const rr = window.__rr ?? S.r * S.r * (3 - 2 * S.r);
		S.zv += ((tilt - S.z) * 70 - S.zv * 9) * d;
		S.z += S.zv * d;
		const SS = Math.min(2, Math.max(1.6, devicePixelRatio)),
			w = Math.round(c.clientWidth * SS),
			h = Math.round(c.clientHeight * SS);
		if (!w) return;
		if (c.width !== w || c.height !== h) {
			c.width = w;
			c.height = h;
		}
		/* a boomerang: out and back, always the same 4.6 seconds, eased in from the still drawing */
		wave += d * 1.366;
		wink -= d;
		if (wink < -3.6 - Math.sin(wave * 0.7)) wink = 0.16;
		const b = wink > 0 ? Math.sin((wink / 0.16) * Math.PI) : 0;
		const mid = Math.max(0, 1 - Math.abs(rr - 0.42) / 0.26);
		paint({
			w: wave,
			r: rr,
			e: S.e,
			lx: S.lx,
			ly: S.ly + 0.01 * Math.sin(Math.PI * rr),
			lid: Math.min(1, Math.max(S.q, b, mid * 0.75)),
			yaw: -S.a * 1.5 + S.zv * 0.02,
			pit: S.ly * 2.2,
			rol: S.a * 0.75 + S.z,
		});
		c.style.opacity = 1;
		if (seen || T.q || prev) raf = requestAnimationFrame(step);
	};
	const flick = v => {
		S.ev += v;
		go();
	};
	const on = e => {
		const r = fig.getBoundingClientRect(),
			x = (e.clientX - r.left) / r.width,
			y = (e.clientY - r.top) / r.width;
		return { x, y, in: Math.hypot(x - HX, y - HY) < 0.23 };
	};
	let prev = null,
		idle = 0,
		been = 0,
		back8 = 0,
		had = 0;
	/* she turns and looks at you. Asked for with the eyes: head to one side, then the other */
	const gaze = (ms, ask) => {
		if (calmly.matches || !ready) return;
		clearTimeout(back8);
		clearTimeout(gaze.t);
		turned = 1;
		side = -side;
		tilt = 0.02;
		go();
		gaze.t = setTimeout(() => {
			tilt = 0.115 * side;
			flick(3.2);
			if (ask)
				gaze.t = setTimeout(() => {
					if (!prev) {
						side = -side;
						tilt = 0.1 * side;
						flick(-3);
					}
				}, 1500);
		}, 420);
		back8 = setTimeout(() => {
			if (prev) return;
			tilt = 0;
			turned = 0;
			had = 0;
		}, ms);
	};
	const thanks = () => {
		if (joy < 0.55) return;
		joy = -9e9;
		BOT.petted();
	};
	let asks = 0;
	const more = () => {
		if (prev || had < 0.3) return;
		gaze(4200, 1);
		if (BOT.at('FIGURE'))
			setTimeout(() => {
				if (prev) return;
				const L = [
					['Don’t stop now', 'No pares ahora'],
					['She wants more', 'Quiere más mimos'],
					['That look works on him too', 'Esa mirada también funciona con él'],
				][asks++ % 3];
				BOT.say(BOT.tr(...L), 2600);
			}, 650);
	};
	const rest = () => {
		T.a = T.lx = T.ly = T.q = 0;
		prev = null;
		flick(-3.4);
		clearTimeout(idle);
		idle = setTimeout(() => {
			thanks();
			more();
		}, 380);
	};
	const pet = e => {
		const p = on(e);
		if (!p.in) {
			if (prev) rest();
			return;
		}
		if (prev) {
			const m = Math.hypot(p.x - prev.x, p.y - prev.y);
			joy += m;
			been += m;
			had += m;
			if (been > 0.5) {
				been = 0;
				puff(p);
				flick(m > 0.02 ? 2.4 : 1.2);
			}
		}
		prev = p;
		T.a = Math.max(-0.15, Math.min(0.15, (HX - p.x) * -1.15));
		T.lx = (p.x - HX) * 0.14;
		T.ly = (p.y - HY) * 0.09 + 0.016;
		T.q = 1;
		clearTimeout(back8);
		clearTimeout(gaze.t);
		if (turned) tilt *= 0.4;
		clearTimeout(idle);
		idle = setTimeout(rest, 1100);
		go();
	};
	const puff = p => {
		if (calmly.matches) return;
		const h = document.createElementNS('http://www.w3.org/2000/svg', 'svg'),
			k = document.createElementNS('http://www.w3.org/2000/svg', 'path');
		h.setAttribute('viewBox', '0 0 24 24');
		h.setAttribute('class', 'puff');
		k.setAttribute('d', 'M12 21C5 15.4 2 12 2 8a5.2 5.2 0 0 1 10-2.2A5.2 5.2 0 0 1 22 8c0 4-3 7.4-10 13z');
		h.append(k);
		fig.append(h);
		h.style.left = p.x * 100 + '%';
		h.style.top = p.y * fig.clientWidth + 'px';
		const x = (Math.random() - 0.5) * 46;
		h.animate(
			[
				{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 },
				{ transform: `translate(calc(-50% + ${x * 0.5}px),-190%) scale(1)`, opacity: 1, offset: 0.3 },
				{ transform: `translate(calc(-50% + ${x}px),-420%) scale(.8)`, opacity: 0 },
			],
			{ duration: 1300, easing: 'ease-out', fill: 'both' },
		).finished.then(
			() => h.remove(),
			() => h.remove(),
		);
	};
	let down = null;
	fig.addEventListener('pointerdown', e => {
		down = on(e).in ? e.pointerId : null;
		if (down !== null) pet(e);
	});
	fig.addEventListener('pointermove', e => {
		if (e.pointerType === 'mouse' || down === e.pointerId) pet(e);
	});
	for (const k of ['pointerup', 'pointercancel', 'pointerleave'])
		fig.addEventListener(k, e => {
			down = null;
			if (prev && (k !== 'pointerup' || e.pointerType !== 'mouse')) {
				clearTimeout(idle);
				idle = setTimeout(rest, k === 'pointerup' ? 420 : 60);
			}
		});
	fig.addEventListener(
		'click',
		e => {
			const p = on(e);
			if (!p.in) return;
			e.stopImmediatePropagation();
			joy += 0.3;
			had += 0.3;
			puff(p);
			pet(e);
			clearTimeout(idle);
			idle = setTimeout(rest, 620);
		},
		true,
	);
	addEventListener('chomp', () => {
		T.a = 0.12;
		T.ly = 0.05;
		T.q = 1;
		flick(4);
		go();
		setTimeout(() => {
			T.a = -0.05;
			flick(-4);
		}, 180);
		setTimeout(rest, 620);
	});
	addEventListener('botpet', () => {
		BOT.back(0);
		BOT.perch(0);
		setTimeout(() => BOT.react('mine', 1), calmly.matches ? 0 : 780);
	});
	/* she is alive on her own too: an ear, now and then */
	new IntersectionObserver(
		([x]) => {
			if (x.isIntersecting) fetchLayers();
		},
		{ rootMargin: '900px 0px' },
	).observe(fig);
	new IntersectionObserver(
		([x]) => {
			seen = x.isIntersecting;
			if (seen) go();
		},
		{ threshold: 0.05 },
	).observe(fig);
	let hi = 0;
	new IntersectionObserver(
		([x]) => {
			if (x.isIntersecting && !hi)
				hi = setTimeout(() => {
					if (seen && !prev && !turned) gaze(2600);
				}, 1500);
		},
		{ threshold: 0.6 },
	).observe(fig);
	setInterval(() => {
		if (seen && !prev && !document.hidden) flick(Math.random() < 0.5 ? 3.2 : -3.2);
	}, 3800);
	window.__pet = S;
	window.__gaze = gaze;
	/* on a desktop the bar steps aside while you read down, and comes back when you look up */
	/* the letters: the first dent earns a tip */
	addEventListener('lunadog', () => {
		BOT.shock();
		setTimeout(() => BOT.say(BOT.tr('And that is his Luna', 'Y esa es su Luna'), 2400), 500);
	});
	addEventListener('faced', () => {
		BOT.shock();
		setTimeout(() => BOT.say(BOT.tr('Hey, that is me', 'Eh, ese soy yo'), 1900), 500);
	});
	let told = 0;
	addEventListener('poked', () => {
		BOT.shock();
		if (told++ < 2)
			setTimeout(
				() =>
					BOT.say(told % 2 ? BOT.tr('Now press and hold one', 'Ahora mantén una pulsada') : BOT.tr('Tell me your name', 'Dime cómo te llamas'), 2600),
				700,
			);
	});
	addEventListener('balloon', e => {
		BOT.watch(e.detail.x, e.detail.y);
	});
})();
