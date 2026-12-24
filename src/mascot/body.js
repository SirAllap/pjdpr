/* ---- the cursor, soft: a real little solid (a pillowy box, lit), hung on springs so it wobbles when he lands ---- */
export const JELLY = (() => {
	const N = 40,
		V = [],
		I = []; /* six faces of a grid, pushed onto a rounded box */
	for (const [a, b, c, f] of [
		[0, 1, 2, 1],
		[0, 1, 2, -1],
		[1, 2, 0, 1],
		[1, 2, 0, -1],
		[2, 0, 1, 1],
		[2, 0, 1, -1],
	]) {
		const o = V.length / 3;
		for (let j = 0; j <= N; j++)
			for (let i = 0; i <= N; i++) {
				const p = [0, 0, 0],
					e = t => Math.sin(((((t / N) * 2 - 1) * Math.PI) / 2) * 0.92) / Math.sin((Math.PI / 2) * 0.92);
				p[a] = e(i);
				p[b] = e(j);
				p[c] = f;
				V.push(...p);
			}
		for (let j = 0; j < N; j++)
			for (let i = 0; i < N; i++) {
				const k = o + j * (N + 1) + i;
				f > 0 ? I.push(k, k + 1, k + N + 2, k, k + N + 2, k + N + 1) : I.push(k, k + N + 2, k + 1, k, k + N + 1, k + N + 2);
			}
	}
	const VS = `attribute vec3 a;uniform vec4 m;uniform vec4 d;uniform vec3 h;uniform float rd;varying vec3 n,o,w;
    /* m: half size x,y,z, round. d: lean x, lean z, squash, twist. h: yaw, pitch, roll */
    vec3 rot(vec3 p){float c=cos(h.x),s=sin(h.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(h.y);s=sin(h.y);p.yz=mat2(c,s,-s,c)*p.yz;c=cos(h.z);s=sin(h.z);p.xy=mat2(c,s,-s,c)*p.xy;return p;}
    vec3 soft(vec3 p){float t=(p.y+m.y)/(2.*m.y),q=d.z;/* volume is kept: shorter means fatter, most at the belly */
      float fat=1./sqrt(max(.35,1.+q));fat=mix(1.,fat,.55+.9*t*(1.-t)*2.);p.xz*=fat*(1.+.10*sin(t*3.1416)-.04);p.y=-m.y+(p.y+m.y)*(1.+q);
      float tw=d.w*t;float c=cos(tw),s=sin(tw);p.xz=mat2(c,-s,s,c)*p.xz;p.x+=d.x*t*t*m.y*2.;p.z+=d.y*t*t*m.y*2.;p.y-=(d.x*d.x+d.y*d.y)*t*t*m.y*.8;return p;}
    float k(){return 1.45/m.w;}/* one curve all the way round: no flat side meeting a corner */
    vec3 box(vec3 q){float e=k();vec3 a=abs(q);return q*m.xyz/pow(pow(a.x,e)+pow(a.y,e)+pow(a.z,e),1./e);}
    void main(){vec3 q=a,p=box(q);vec3 u=p/m.xyz;vec3 r=normalize(sign(u)*pow(abs(u)+1e-5,vec3(k()-1.))/m.xyz);vec3 t1=normalize(cross(r,abs(r.y)<.9?vec3(0,1,0):vec3(1,0,0))),t2=cross(r,t1);
      vec3 P=soft(p),A=soft(p+t1*.02)-P,B=soft(p+t2*.02)-P;n=rot(normalize(cross(A,B)));if(dot(n,rot(r))<0.)n=-n;o=p;P=rot(P+vec3(0,0,0));w=P;float z=1./(1.-P.z*.16);gl_Position=vec4(P.x*z/1.5,P.y*z/1.5,-P.z*.3,1.);}`;
	const FS = `precision highp float;varying vec3 n,o,w;uniform vec4 m;uniform vec3 col,ink;uniform vec4 f;uniform vec4 g;uniform float lite,bk,pa;
    /* f: look x, look y, open, smile. g: wide, love, wink */
    float cap(vec2 p,float h,float r){p.y-=clamp(p.y,-h,h);return length(p)-r;}
    float arc(vec2 p,float R,float w){p.y+=R*.35;float a=clamp(atan(p.x,p.y),-1.25,1.25);return length(p-R*vec2(sin(a),cos(a)))-w;}
    float hash(vec3 p){return fract(sin(dot(floor(p*46.),vec3(12.99,78.23,37.7)))*43758.5);}
    void main(){vec3 N=normalize(n),L=normalize(vec3(-.45,.85,.62)),E=normalize(vec3(-w.xy*.16,1.));
      float nl=dot(N,L),wr=clamp((nl+.55)/1.55,0.,1.),up=N.y*.5+.5,fr=pow(1.-max(0.,dot(N,E)),2.6);
      float dark=1.-smoothstep(.12,.5,dot(col,vec3(.33)));
      vec3 lo=mix(vec3(.70,.655,.70),vec3(.45,.46,.52),dark);vec3 c=mix(col*lo,col*1.035,smoothstep(.02,.80,wr))*(.93+.07*up);
      /* sugar: the faintest grain, so it never reads as plastic */
      c*=1.+(hash(o)-.5)*.035*(1.-dark);
      /* light that gets inside and comes out at the thin edges */
      c+=(1.-dark)*(vec3(.17,.105,.09)*(1.-wr)*(.25+fr)+vec3(.05,.045,.05)*fr);float sky=smoothstep(.05,.95,N.y),soft2=smoothstep(.30,.95,dot(N,normalize(vec3(-.38,.80,.46))));c+=dark*(vec3(.115,.120,.135)*soft2+vec3(.045,.047,.053)*sky+vec3(.10,.104,.115)*pow(1.-max(0.,dot(N,E)),4.)*smoothstep(-.2,.9,N.y)*.7);
      float sp=pow(max(0.,dot(N,normalize(L+E))),18.);c+=sp*mix(.02,.045,dark);
      c*=mix(vec3(.80,.77,.80),vec3(1.),smoothstep(-m.y*1.02,-m.y*.45,o.y));/* it darkens where it touches the ground */
      if(o.z>0.&&bk<.5){vec2 p=o.xy-vec2(f.x,f.y+.16);float s=m.x/.5,aa=pa;p/=s;float gx=.165+.02*g.x;vec2 q=vec2(abs(p.x)-gx,p.y);
        float hh=.135*(1.+.25*g.x)*min(f.z,1.-g.z*step(0.,p.x)*.95),ey=cap(q,max(.004,hh-.02),.066+.012*g.x),ha=arc(q*vec2(1.,1.),.098,.030),d=mix(ey,ha,step(.5,f.w));
        float k=1.-smoothstep(-aa,aa,d);c=mix(c,ink,k);
        /* a wet dot of light on each eye */
        float gl=1.-smoothstep(.012,.03,length(q-vec2(-.012,hh*.55)));c=mix(c,mix(vec3(1.),col*.6,dark),gl*k*step(f.w,.5)*smoothstep(.35,.7,f.z)*.75*(1.-dark));
        float ch=1.-smoothstep(.02,.085,length((p-vec2(sign(p.x)*.30,-.17))*vec2(.8,1.15)));c=mix(c,vec3(1.,.52,.62),ch*g.y*.85);}
      gl_FragColor=vec4(c,1.);}`;
	const SV = `attribute vec2 a;varying vec2 v;uniform vec4 s;void main(){v=a;gl_Position=vec4(a*s.zw+s.xy,.9,1.);}`,
		SF = `precision mediump float;varying vec2 v;uniform float k;void main(){float d=length(v);gl_FragColor=vec4(0.,0.,0.,k*pow(max(0.,1.-d),1.6));}`;
	const make = cv => {
		const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
		if (!gl) return null;
		const pr = (v, f) => {
			const p = gl.createProgram();
			for (const [t, s] of [
				[gl.VERTEX_SHADER, v],
				[gl.FRAGMENT_SHADER, f],
			]) {
				const o = gl.createShader(t);
				gl.shaderSource(o, s);
				gl.compileShader(o);
				if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o));
				gl.attachShader(p, o);
			}
			gl.bindAttribLocation(p, 0, 'a');
			gl.linkProgram(p);
			if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
			const u = {},
				n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
			for (let i = 0; i < n; i++) {
				const a = gl.getActiveUniform(p, i).name;
				u[a] = gl.getUniformLocation(p, a);
			}
			return { p, u };
		};
		const A = pr(VS, FS),
			B = pr(SV, SF);
		if (!A || !B) return null;
		const buf = (t, d) => {
				const b = gl.createBuffer();
				gl.bindBuffer(t, b);
				gl.bufferData(t, d, gl.STATIC_DRAW);
				return b;
			},
			vb = buf(gl.ARRAY_BUFFER, new Float32Array(V)),
			ib = buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I)),
			qb = buf(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
		gl.enableVertexAttribArray(0);
		gl.enable(gl.DEPTH_TEST);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		const Q = pr(
			'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}',
			`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 px;void main(){vec4 s=vec4(0.);float W=0.;for(int j=0;j<6;j++)for(int i=0;i<6;i++){vec2 o=(vec2(float(i),float(j))-2.5)/4.;vec2 w=max(vec2(0.),1.-abs(o)*1.15);float k=w.x*w.y;s+=texture2D(t,v+o*px)*k;W+=k;}gl_FragColor=s/W;}`,
		);
		if (!Q) return null;
		/* drawn four times finer on a sheet of its own, then brought down to the exact pixels of the screen */
		const tex = gl.createTexture(),
			fb = gl.createFramebuffer(),
			rb = gl.createRenderbuffer();
		let W = 0;
		const room = w => {
			if (w === W) return;
			W = w;
			gl.bindTexture(gl.TEXTURE_2D, tex);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, w, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			for (const [k, x] of [
				[gl.TEXTURE_MIN_FILTER, gl.LINEAR],
				[gl.TEXTURE_MAG_FILTER, gl.LINEAR],
				[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
				[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
			])
				gl.texParameteri(gl.TEXTURE_2D, k, x);
			gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
			gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, w);
			gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
			gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
		};
		return s => {
			const big = Math.min(1600, cv.width * (cv.width <= 420 ? 4 : cv.width <= 620 ? 3 : 2));
			room(big);
			gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
			gl.enable(gl.DEPTH_TEST);
			gl.viewport(0, 0, big, big);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
			if (s.shadow > 0) {
				gl.disable(gl.DEPTH_TEST);
				gl.enable(gl.BLEND);
				gl.useProgram(B.p);
				gl.bindBuffer(gl.ARRAY_BUFFER, qb);
				gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
				const w = 0.5 / Math.sqrt(Math.max(0.4, 1 + s.d[2]));
				gl.uniform4f(B.u.s, 0.04, -0.455, w, 0.13);
				gl.uniform1f(B.u.k, s.shadow);
				gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
				gl.disable(gl.BLEND);
				gl.enable(gl.DEPTH_TEST);
			}
			gl.useProgram(A.p);
			gl.bindBuffer(gl.ARRAY_BUFFER, vb);
			gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
			gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
			const u = A.u;
			gl.uniform4f(u.m, ...s.m);
			gl.uniform4f(u.d, ...s.d);
			gl.uniform3f(u.h, ...s.h);
			gl.uniform3f(u.col, ...s.col);
			gl.uniform3f(u.ink, ...s.ink);
			gl.uniform4f(u.f, ...s.f);
			gl.uniform4f(u.g, ...s.g);
			gl.uniform1f(u.lite, s.lite);
			gl.uniform1f(u.bk, s.bk || 0);
			gl.uniform1f(u.pa, Math.max(0.002, 4.2 / big));
			gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, cv.width, cv.height);
			gl.disable(gl.DEPTH_TEST);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.useProgram(Q.p);
			gl.bindBuffer(gl.ARRAY_BUFFER, qb);
			gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
			gl.uniform2f(Q.u.px, 1 / cv.width, 1 / cv.height);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		};
	};
	/* the body he lives in: springs, not keyframes */
	const mount = (b, body, pane, calm) => {
		const c = document.createElement('canvas'),
			C = 104,
			D = Math.min(3, devicePixelRatio || 1);
		let need = 1,
			moved = performance.now(),
			laid = false,
			lp = '';
		const res = () => Math.min(900, Math.max(64, Math.round(C * need * D)));
		c.width = c.height = res();
		c.className = 'soft';
		c.setAttribute('aria-hidden', 'true');
		let draw;
		try {
			draw = make(c);
		} catch {}
		if (!draw) return null;
		body.prepend(c);
		b.classList.add('m3');
		c.addEventListener('webglcontextlost', e => {
			e.preventDefault();
			b.classList.remove('m3');
			dead = 1;
			c.remove();
		});
		let dead = 0,
			raf = 0,
			nap = 0,
			last = 0,
			lx = null,
			ly = 0,
			sq = 0,
			hot = 0,
			wk = 0,
			see = true,
			cs = '',
			col = [1, 1, 1],
			ink = [0, 0, 0],
			age = 0,
			next = performance.now() + 3000,
			bl = 0,
			sp = null;
		const spr = (k, d) => ({ v: 0, p: 0, t: 0, k, d }),
			A = {
				l: spr(250, 8.5),
				q: spr(330, 8.5),
				z: spr(200, 9),
				w: spr(130, 15),
				i: spr(130, 15),
				x: spr(200, 20),
				y: spr(200, 20),
				s: spr(260, 24),
				g: spr(260, 24),
				h: spr(160, 20),
				sh: spr(120, 20),
			};
		const probe = document.createElement('i'),
			px = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
		probe.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden;background:var(--acc);color:var(--on)';
		b.append(probe);
		const rgb = v => {
			px.clearRect(0, 0, 1, 1);
			px.fillStyle = v;
			px.fillRect(0, 0, 1, 1);
			return [...px.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n / 255);
		};
		const paint = () => {
			const g = getComputedStyle(probe),
				k = g.backgroundColor + g.color + b.className;
			if (k === cs) return;
			cs = k;
			const L = n => b.classList.contains(n);
			col = rgb(g.backgroundColor);
			ink = rgb(g.color);
			if (L('swap')) [col, ink] = [ink, col];
			if (L('duck')) {
				col = [1, 0.85, 0.29];
				ink = [0.08, 0.08, 0.09];
			}
		};
		const clamp = (v, m) => Math.max(-m, Math.min(m, v));
		const step = n => {
			raf = 0;
			clearTimeout(nap);
			nap = 0;
			if (dead) return;
			const dt = Math.min(0.034, Math.max(0.004, (n - last) / 1000));
			last = n;
			const L = k => b.classList.contains(k),
				r = pose;
			const rest = n - moved > 180;
			{
				const w = res();
				if (w !== c.width && (rest || w > c.width * 1.04 || w < c.width * 0.7)) c.width = c.height = w;
			}
			/* standing still, his pixels sit exactly on the screen's */
			if (rest !== laid) {
				laid = rest;
				c.style.translate = '';
				if (rest) {
					const q = c.getBoundingClientRect(),
						f = v => Math.round(v * D) / D - v;
					c.style.translate = `${f(q.left) / need}px ${f(q.top) / need}px`;
				}
			}
			if (++age % 12 === 1) paint();
			let vx = 0,
				vy = 0;
			if (r) {
				if (lx !== null && Math.hypot(r.x - lx, r.y - ly) < 170) {
					vx = (r.x - lx) / dt / r.s;
					vy = (r.y - ly) / dt / r.s;
				}
				lx = r.x;
				ly = r.y;
			}
			const awake = L('awake'),
				duck = L('duck'),
				air = L('air') || L('grab');
			A.l.t = clamp(-vx * 0.00042, 0.42);
			A.q.t = clamp(sq * 0.85, 0.34) + Math.min(0.16, Math.abs(vy) * 0.00013) + (awake && !calm.matches ? Math.sin(n / 620) * 0.011 : 0);
			A.z.t = 0;
			const side = r && r.x > innerWidth * 0.5 ? -1 : 1;
			let yaw = !awake || duck ? 0 : side * 0.2,
				pit = awake ? 0.17 : 0.05;
			if (L('back')) yaw = Math.PI * side;
			yaw += ex * 0.1 + (pane.matches('.busy') && awake ? Math.sin(n / 170) * 0.42 : 0);
			pit += ey * 0.045;
			A.w.t = yaw;
			A.i.t = pit;
			A.x.t = ex * 0.011;
			A.y.t = -ey * 0.011;
			A.s.t = L('happy') ? 1 : 0;
			A.g.t = L('love') ? 1 : 0;
			A.h.t = L('wide') ? 1 : 0;
			A.sh.t = air || !awake ? 0 : 1;
			let e = 0;
			for (const k in A) {
				const a = A[k],
					m = dt / 2;
				for (let i = 0; i < 2; i++) {
					a.v += ((a.t - a.p) * a.k - a.v * a.d) * m;
					a.p += a.v * m;
				}
				if (calm.matches) {
					a.p = a.t;
					a.v = 0;
				}
				e += Math.abs(a.v) + Math.abs(a.t - a.p) * 4;
			}
			A.q.p = Math.max(-0.42, Math.min(0.34, A.q.p));
			A.l.p = clamp(A.l.p, 0.42);
			A.q.v = clamp(A.q.v, 7);
			A.l.v = clamp(A.l.v, 5);
			/* he gives, but he never stops being himself: the more he is pushed, the less he yields */
			const sat = (v, m) => m * Math.tanh(v / m),
				qd = A.q.p < 0 ? sat(A.q.p, 0.2) : sat(A.q.p, 0.17),
				ld = sat(A.l.p, 0.17) * (1 + Math.min(0, qd) * 2);
			if (n > next) {
				bl = n;
				next = n + 2600 + Math.random() * 3400;
			}
			const bt = (n - bl) / 170;
			let open = L('shut') || !awake || L('blank') ? 0.03 : bt < 1 ? Math.max(0.04, Math.abs(bt * 2 - 1)) : 1;
			const wi = n < wk ? 1 : 0;
			let sw = 0,
				si = 0;
			if (sp) {
				const u = (n - sp.t) / sp.ms;
				if (u >= 1) sp = null;
				else {
					const v = (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2) * Math.PI * 2 * sp.n;
					sp.ax === 'w' ? (sw = v) : (si = v);
				}
			}
			const lum = col[0] * 0.3 + col[1] * 0.6 + col[2] * 0.1,
				lite = lum < 0.4 ? 1 : 0,
				R = duck ? 0.44 : 0.345;
			draw({
				m: [0.5, 0.66, 0.4, awake ? R : 0.2],
				d: [ld, 0, qd, clamp(A.w.v * 0.035, 0.16)],
				h: [A.w.p + sw, A.i.p + si, A.z.p],
				col,
				ink,
				f: [A.x.p, A.y.p, open, A.s.p > 0.5 ? 1 : 0],
				g: [Math.max(0, A.h.p), Math.max(0, Math.min(1, A.g.p)), wi, 0],
				lite,
				shadow: Math.max(0, A.sh.p) * (lite ? 0.34 : 0.6),
				bk: !awake || L('blank') ? 1 : 0,
			});
			if (document.hidden || !see || calm.matches) return;
			if (e > 0.09 || n < hot || bt < 1 || wi || sp || air || pane.matches('.busy')) raf = requestAnimationFrame(step);
			else
				nap = setTimeout(() => {
					nap = 0;
					raf = requestAnimationFrame(step);
				}, 55);
		};
		const go = ms => {
			if (dead) return;
			hot = Math.max(hot, performance.now() + (ms || 0));
			if (nap) {
				clearTimeout(nap);
				nap = 0;
			}
			if (!raf) {
				if (performance.now() - last > 120) last = performance.now() - 16;
				raf = requestAnimationFrame(step);
			}
		};
		let pose = null,
			ex = 0,
			ey = 0;
		new MutationObserver(() => {
			age = 0;
			go(60);
		}).observe(b, { attributes: true, attributeFilter: ['class'] });
		new MutationObserver(() => {
			age = 0;
			cs = '';
			go(60);
		}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'class', 'style'] });
		new IntersectionObserver(([q]) => {
			see = q.isIntersecting;
			if (see) go();
		}).observe(b);
		document.addEventListener('visibilitychange', () => go());
		/* the page moves, he wobbles with it */
		let sy = scrollY;
		addEventListener(
			'scroll',
			() => {
				const d = scrollY - sy;
				sy = scrollY;
				moved = performance.now();
				if (calm.matches || !see) return;
				A.q.v += clamp(d * 0.035, 1.6);
				A.i.v += clamp(d * 0.03, 1.2);
				go(30);
			},
			{ passive: true },
		);
		go(400);
		return {
			at: (x, y, s, sy) => {
				pose = { x, y, s };
				const kp = x.toFixed(1) + y.toFixed(1) + s.toFixed(3);
				if (kp !== lp) {
					lp = kp;
					moved = performance.now();
				}
				if (s !== need) {
					need = s;
					go();
				}
				if (sq !== sy - 1 || lx === null || Math.abs(x - lx) + Math.abs(y - ly) > 0.3) {
					sq = sy - 1;
					go();
				}
			},
			look: (x, y) => {
				ex = x;
				ey = y;
				go();
			},
			kick: (q, l = 0) => {
				if (calm.matches) return;
				A.q.v += q;
				A.l.v += l;
				go(80);
			},
			spin: (ms, ax = 'w', n = 1) => {
				if (!calm.matches) {
					sp = { t: performance.now(), ms, ax, n };
					go(ms);
				}
			},
			wink: () => {
				wk = performance.now() + 300;
				go(320);
			},
		};
	};
	/* one still of him, for wherever else he shows up */
	const still = (c, o = {}) => {
		const d = make(c);
		if (!d) return false;
		const p = document.createElement('i');
		p.style.cssText = 'position:absolute;background:var(--acc);color:var(--on)';
		document.body.append(p);
		const g = getComputedStyle(p),
			x = document.createElement('canvas').getContext('2d'),
			rgb = v => {
				x.fillStyle = v;
				x.fillRect(0, 0, 1, 1);
				return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n / 255);
			},
			col = rgb(g.backgroundColor),
			ink = rgb(g.color);
		p.remove();
		d({
			m: [0.5, 0.66, 0.4, 0.345],
			d: [-0.12, 0, 0.04, 0],
			h: [0.42, 0.14, 0],
			col,
			ink,
			f: [0.04, 0, 1, 0],
			g: [0, 0, 0, 0],
			lite: col[1] < 0.4 ? 1 : 0,
			shadow: 0,
			bk: 0,
			...o,
		});
		return true;
	};
	return { make, mount, still };
})();
